<div align="center">

<img src=".github/assets/ergy-app-icon.png" alt="Ergy's app icon" width="128" height="128">

# Ergy for Mac

**Your AI writes the plan. Ergy runs it on your erg.**

Concept2 PM5 · Tunturi · Bluetooth FTMS rowers

[![Download for Mac](https://img.shields.io/badge/Download-for%20Mac-111827?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/maximeshr/ergy-app/releases/latest) [![ergy.coach](https://img.shields.io/badge/ergy.coach-website-111827?style=for-the-badge)](https://ergy.coach)

![macOS 13.5+](https://img.shields.io/badge/macOS-13.5%2B-6b7280?style=flat-square) ![Apple silicon](https://img.shields.io/badge/Apple%20silicon-arm64-6b7280?style=flat-square) ![Free beta](https://img.shields.io/badge/beta-free-6b7280?style=flat-square)

<br>

<img src=".github/assets/live-session.webp" alt="Ergy's Live screen during a workout: the power, large, on a screen in its zone's color, green to red as the effort climbs, blue at rest." width="800">

<sub>The app on a simulated rower. Example figures.</sub>

</div>

## What Ergy does

You row alone: no club, no coach in the living room at 6am. Ergy gives you a plan for today and runs it with you.

- 🗣️ **Ask Ergy.** The AI coach in the app reads your sessions and your progress, answers in plain words, and saves the workout it writes, ready to row.
- 📅 **Follow a program.** Ergy's First 12 weeks, the Beginner Pete Plan and the Pete Plan. The next session waits in Focus.
- 🧱 **Build it yourself.** Six built-in workouts, or your own from blocks: warm up, work, rest, cool down, repeats.
- 🎨 **Row by zone.** Ergy runs the workout interval by interval, and the whole screen takes the color of your power zone, from an easy blue to an all-out red.
- 📈 **See the weeks add up.** Each recap shows your time in each zone, every interval and your 500 m splits; Progress follows your fitness and your records.
- 📤 **Export to Strava or intervals.icu.** Any session as a FIT file, from its recap.

<table>
  <tr>
    <td width="50%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset=".github/assets/coach-dark.webp">
        <img src=".github/assets/coach-light.webp" alt="Ergy, the coach, beside the Focus page: it saved a workout of 3 × 8 minutes in zone 4, ready to row.">
      </picture>
      <p align="center"><b>Ask Ergy</b></p>
    </td>
    <td width="50%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset=".github/assets/programs-dark.webp">
        <img src=".github/assets/programs-light.webp" alt="Ergy's Programs page: week 1 of 24 of the Beginner Pete Plan, its five sessions, and Row it on the next one.">
      </picture>
      <p align="center"><b>Follow a program</b></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset=".github/assets/recap-dark.webp">
        <img src=".github/assets/recap-light.webp" alt="A session's recap: distance, time, split, power, stroke rate and heart rate, the power over the session in its zones, and the time in each zone.">
      </picture>
      <p align="center"><b>Every session's recap</b></p>
    </td>
    <td width="50%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset=".github/assets/progress-dark.webp">
        <img src=".github/assets/progress-light.webp" alt="Ergy's Progress page: the program's weeks as a calendar, sessions this week, weeks rowed and fitness, then the minutes rowed each week by zone.">
      </picture>
      <p align="center"><b>Progress</b></p>
    </td>
  </tr>
</table>

## Install

1. Download the latest `.dmg` from [Releases](https://github.com/maximeshr/ergy-app/releases/latest).
2. Open it and drag Ergy into your **Applications** folder.
3. Open Ergy and sign in with your Ergy account; the app does nothing signed out.

The [install guide](https://ergy.coach/install) walks you through it step by step, Bluetooth included. Ergy runs on Apple silicon Macs with macOS 13.5 or later.

## Updates

Once Ergy is in your Applications folder, it updates itself. A new version downloads in the background, then a small icon at the bottom of the sidebar tells you it is ready: hover it for what changed, click it to restart on the new version. Nothing installs until you click, and never during a session.

Each version's notes are in [CHANGELOG.md](CHANGELOG.md) and on its [release](https://github.com/maximeshr/ergy-app/releases).

## Report a problem

[Open an issue](https://github.com/maximeshr/ergy-app/issues/new/choose). A bug report asks for your macOS version, Ergy's version (Settings › Account) and your rower model. Ideas are welcome too, as a feature request.

> [!WARNING]
> Issues here are public: never paste your email, a sign-in link or anything from your Keychain.

## About this repository

This is where Ergy for Mac is released: its builds, its release notes and its issues. Ergy's source code is not here.

Ergy for Android's signed APK is published here too, apart from the Mac's releases: each version on its `mobile-v<version>` release, and the newest one always at [releases/download/android-latest/Ergy.apk](https://github.com/maximeshr/ergy-app/releases/download/android-latest/Ergy.apk). Neither is ever marked Latest, which stays the Mac's release and its update feed.

Once a phone's build can be installed, its version is published here too, for Ergy's server to tell the phones: [android-published.json](https://github.com/maximeshr/ergy-app/releases/download/android-latest/android-published.json) beside the APK, and [ios-published.json](https://github.com/maximeshr/ergy-app/releases/download/ios-latest/ios-published.json) on the fixed `ios-latest` release once TestFlight's internal testers have the build.

Ergy for Mac is free to use during the beta, under its [license](LICENSE): redistribution is prohibited.

<div align="center">
<sub>Made for rowers who train alone · <a href="https://ergy.coach">ergy.coach</a> · <a href="https://ergy.coach/privacy">Privacy</a></sub>
</div>
