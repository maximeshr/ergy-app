// Waits until App Store Connect has processed one uploaded build of Ergy for iPhone and iPad and made it available to
// the internal TestFlight testers, then writes ios-published.json for maximeshr/ergy's server to announce it.
//
// Reads, from the environment: APPLE_API_KEY (the key id), APPLE_API_ISSUER, APPLE_API_KEY_P8 (the private key's
// PEM), APP_ID (App Store Connect's id of the app), VERSION (x.y.z), BUILD (the build number uploaded) and OUT (the
// file to write). WAIT_MINUTES bounds the wait (60 unless set) and POLL_SECONDS the pause between reads (30).
//
// This repository's run logs are public: the script prints only the states Apple names (processingState,
// internalBuildState) and HTTP statuses, never a response body, a token or the key.
import { createPrivateKey, sign } from "node:crypto";
import { writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

/** App Store Connect's API; ASC_API_URL points it at a local stand-in to try the script, never set in the workflow */
const API = process.env.ASC_API_URL ?? "https://api.appstoreconnect.apple.com";

const fail = (message) => {
  console.log(`::error::${message}`);
  process.exit(1);
};

const required = (name) => {
  const value = process.env[name];

  if (value === undefined || value === "") {
    fail(`${name} is not set.`);
  }

  return value;
};

const keyId = required("APPLE_API_KEY");
const issuer = required("APPLE_API_ISSUER");
const appId = required("APP_ID");
const version = required("VERSION");
const build = required("BUILD");
const out = required("OUT");
const waitMinutes = Number(process.env.WAIT_MINUTES ?? "60");
const pollSeconds = Number(process.env.POLL_SECONDS ?? "30");

if (!/^\d+\.\d+\.\d+$/u.test(version)) {
  fail("VERSION is not major.minor.patch.");
}

if (!/^\d+$/u.test(build)) {
  fail("BUILD is not a number.");
}

let key;

try {
  key = createPrivateKey(required("APPLE_API_KEY_P8"));
} catch {
  fail("APPLE_API_KEY_P8 is not a private key.");
}

const base64url = (value) => Buffer.from(value).toString("base64url");

/** A token of Apple's form: ES256 over the key, raw r || s, valid 15 minutes (Apple's maximum is 20) */
const token = () => {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "ES256", kid: keyId, typ: "JWT" }));
  const payload = base64url(
    JSON.stringify({ aud: "appstoreconnect-v1", exp: now + 15 * 60, iat: now, iss: issuer }),
  );
  const signature = sign("sha256", Buffer.from(`${header}.${payload}`), {
    dsaEncoding: "ieee-p1363",
    key,
  });

  return `${header}.${payload}.${base64url(signature)}`;
};

const query = new URLSearchParams({
  "fields[buildBetaDetails]": "internalBuildState",
  "fields[builds]": "processingState,version,buildBetaDetail",
  "filter[app]": appId,
  "filter[preReleaseVersion.version]": version,
  "filter[version]": build,
  include: "buildBetaDetail",
  limit: "1",
});

/** The build's two states, undefined while App Store Connect does not list it yet */
const readStates = async () => {
  const response = await fetch(`${API}/v1/builds?${query}`, {
    headers: { authorization: `Bearer ${token()}` },
    signal: AbortSignal.timeout(30_000),
  });

  if (response.status === 401 || response.status === 403) {
    fail(
      `App Store Connect answered ${response.status}: the release key cannot read this app's builds.`,
    );
  }

  if (!response.ok) {
    return { retry: `App Store Connect answered ${response.status}` };
  }

  const body = await response.json();
  const listed = body?.data?.[0];

  if (listed === undefined) {
    return { retry: "not listed yet" };
  }

  const detailId = listed.relationships?.buildBetaDetail?.data?.id;
  const detail = body.included?.find(
    (item) => item.type === "buildBetaDetails" && item.id === detailId,
  );

  return {
    internal: String(detail?.attributes?.internalBuildState ?? "unknown"),
    processing: String(listed.attributes?.processingState ?? "unknown"),
  };
};

/** The internal states after which the build never becomes available without a human */
const STUCK = new Set(["EXPIRED", "MISSING_EXPORT_COMPLIANCE", "PROCESSING_EXCEPTION"]);

const deadline = Date.now() + waitMinutes * 60_000;
let last = "";

for (;;) {
  let states;

  try {
    states = await readStates();
  } catch (error) {
    states = { retry: error instanceof Error ? error.name : "failed" };
  }

  const said =
    states.retry ?? `processingState ${states.processing}, internalBuildState ${states.internal}`;

  if (said !== last) {
    console.log(`${version} (${build}): ${said}`);
    last = said;
  }

  if (states.retry === undefined) {
    if (states.processing === "FAILED" || states.processing === "INVALID") {
      fail(`App Store Connect could not process ${version} (${build}): ${states.processing}.`);
    }

    if (STUCK.has(states.internal)) {
      fail(`${version} (${build}) is not available to internal testers: ${states.internal}.`);
    }

    if (states.processing === "VALID" && states.internal === "IN_BETA_TESTING") {
      writeFileSync(out, `${JSON.stringify({ build, version })}\n`);
      console.log(`✔ ${version} (${build}) is available to internal testers`);
      process.exit(0);
    }
  }

  if (Date.now() + pollSeconds * 1000 > deadline) {
    fail(
      `${version} (${build}) was not available to internal testers after ${waitMinutes} minutes: ${last}.`,
    );
  }

  await sleep(pollSeconds * 1000);
}
