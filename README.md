# Abandoned Villa 8.0 · Preview R4.1

A first-person horror game from **2007 Studio**. Follow Arman into a shuttered photographic studio, keep the cameras running, and decide what to do with the last reel. Includes English and Persian text, five chapters and three endings.

[Play 8.0 in landscape](https://khatoneshan1-prog.github.io/va/preview-8-80005/) · [Android APK 80005](https://raw.githubusercontent.com/khatoneshan1-prog/va/v8.0.0-dev.5-files/downloads/Villa8-R4.1-Preview.apk) · [Implementation and test report](REPORT-8-R4.md) · [Screenshots with spoilers](design/8.0/r4/) · [Stable 6.0](https://khatoneshan1-prog.github.io/va/) · [7.0 preview](https://khatoneshan1-prog.github.io/va/preview-7/)

![A first look at the villa](design/8.0/r4/menu.jpg)

[R4.1 fabric comparison](design/8.0/r4/cloth-repair.jpg) · [R4 motion review with spoilers and sudden sound](design/8.0/r4/motion-spoilers.mp4)

## Before you enter

Use a WebGL 2 browser with Web Audio. Start at a comfortable volume. The game contains threatening imagery, sudden sounds and light changes. Reduced motion and flashing are available in Settings. The stream and camera exist entirely inside the game. Your real camera and microphone are never needed.

On iPhone or iPad, open the numbered link in Safari, turn sideways and check for **V 8.0 • PREVIEW R4.1 · 80005**. An older Home Screen shortcut can still serve the original preview. Keep website data intact. Both 8.0 paths use the same save in the same Safari profile. Close the other game before continuing. Home Screen apps can have their own storage. To install a new shortcut, use Share → Add to Home Screen from the numbered link. Open it online once and wait for the small green offline indicator. Versions 6.0 and 7.0 keep their separate saves.

The Android app is **Villa 8 Preview**. Check the menu for **PREVIEW R4.1**. A different preview certificate can prevent upgrading an earlier test APK. Uninstalling deletes that app’s data.

Choose a name and a difficulty. Normal and Hard keep local checkpoints. Starting another regular game replaces the current 8.0 campaign. Nightmare leaves the prior checkpoint alone and saves no progress of its own. Enable **Show resolution and FPS** to see the current internal size, frame rate and 95th-percentile frame interval in milliseconds. Pause during play and open **Performance during play** or **عملکرد حین بازی** to check frame intervals, stalls and input delay. Input delay ends at the start of rendering. These samples stay in memory and reset on a new game or checkpoint load. Medium starts with a 1080-pixel short-edge cap and dynamic scaling. Select Native and turn off Dynamic resolution for a fixed device-sized buffer if the hardware can sustain it.

| Action | Touch | Desktop |
| --- | --- | --- |
| Move and look | Left joystick and drag in empty space | WASD, drag or arrow keys. Double-click for mouse capture where supported |
| Interact, inspect or hide | Hand or prompt | E or Space |
| Reveal or advance dialogue | Tap the subtitle | Enter or Space |
| Sprint | Runner toggle | Hold Shift |
| Crouch | Crouching figure | C |
| Flashlight | Torch | F |
| Phone | Phone | P |
| Record | Video camera | R |
| Inventory and journal | Bag | I |
| Pause | Pause | Esc |

Hold a subtitle during exploration to skip the exchange. Cinematics have a separate Skip control. Enabling automatic dialogue or turning off subtitles lets the conversation proceed hands-free. The house stays active during ordinary dialogue.

## Build and verify

Use Node 22 or later. Run `npm ci`, `npm run build` and `npm test` from the repository root. Serve this checkout on a dedicated local origin with `python3 -m http.server 3178 --bind 127.0.0.1`. The branch uses the historical storage format. Only the Pages export applies the separate preview namespace.

* Run `node standalone.mjs Villa.html` for the self-contained HTML. Keep the whole file together and open it directly in a modern desktop browser.
* The [browser workflow](.github/workflows/test-overhaul.yml) installs the browser dependencies and runs scripted checks. The QA bundle is created outside the site by `node tests/playthrough.mjs`. With the local server running, use `python3 tests/walk.py` and `python3 tests/challenge.py` for the campaign routes. Run `python3 tests/pickups.py` for loot and audio recovery and `python3 tests/desktop.py` for keyboard and mouse controls. Use `python3 tests/continuity.py` to check the mixer and lighting over time in the foyer.
* With the QA bundle and server running, use `python3 tests/contact.py` to capture the cloth and table checks. Run `python3 tests/rendered_touch.py` for five wall-clock minutes of rendered movement and equipment checks. It uses synthetic pointer events, automatic camera placement and GPU readback.
* Use `bash android/preview.sh` with the SDK described in the browser workflow. It builds a separate package using a throwaway signing identity. No release credentials belong in this repository.
* For Windows, generate `platforms/Windows/Game.html` with standalone.mjs, build Villa.csproj in Release mode and keep all output files together. See [runtime requirements](platforms/Windows/README.txt).
* For iOS, iPadOS and macOS see the [SwiftUI project](platforms/Apple/README.md). The alternate [universal Mac build](platforms/Mac/README.txt) uses AppKit and WKWebView. Run `ZIG=/path/to/zig python3 platforms/Mac/build.py Villa.html Villa-Mac.zip` with Zig 0.14.1 on Linux.
* To reproduce the isolated Pages export, run `python3 platforms/pages.py /path/to/va` against a separate checkout of the Pages branch. Pass the parent of that checkout to `python3 tests/pages.py` for a three-version offline check. After fetching the history of main, run `python3 tests/preview_upgrade.py /path/to/va/preview-8` to test offline migration from the original 8.0 preview. Repeat with `python3 tests/preview_upgrade.py /path/to/va/preview-8 --r2` for saves from R2, then repeat with `--r3` and `--r4` for later checkpoints. Run `python3 tests/phone_report.py /path/to/va/preview-8` to check the timing readout in both languages against the exported files. Publish only the preview-8 directory.

## Attribution and archive

See the [model licenses](assets/Models-LICENSE.txt), [Three.js license](assets/Three-LICENSE.txt), and [fonts and license files](assets/fonts/). The standalone HTML embeds these notices. Menus and endings credit 2007 Studio. The art and audio include work generated for this project. The [7.0 development history](https://github.com/khatoneshan1-prog/va/tree/rebuild-7), earlier release notes, and historical source remain available. Historical release instructions and test results refer to their respective older versions.

For this specific build, run `python3 tests/pin_preview.py /path/to/va` after the Pages export. Run `python3 tests/preview_upgrade.py /path/to/va/preview-8 --pinned` to exercise an old worker, a waiting update and the numbered link together. Add `--r4` to start with R4.
