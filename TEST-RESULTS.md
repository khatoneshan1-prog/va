# Abandoned Villa 6.0 — Verification report

**2007 Studio** · [Browser and build run](https://github.com/khatoneshan1-prog/va/actions/runs/52236129882) · [Test instructions](README.md) · [Changes](CHANGELOG.md)

Both GitHub Actions jobs passed at `86c6f94`. The last runtime change was `0625646`. The later changes in the tested revision cover the WebKit test and release notes. The public package uses the production JavaScript. Camera positioning and other test hooks live in separate test bundles.

## Campaign and mechanics

| Check | Result | Scope |
| --- | --- | --- |
| Clean rebuild | Passed | Node 22 on Ubuntu rebuilt game.js and sw.js without differences. All 29 automated tests passed. |
| Map, actors and doors | Passed | Gate halves, furniture and wall collision, locks, swing direction, obstructed openings and closings, routes across floors, Arman following through doors and stairs, hunter patrol and sight through doors. |
| Five chapters | Passed | The Chromium story test visited stages 0 through 13 on High, from the drive through the car ending. It exercised the fuse, portrait, departure, death and retry, attic negative, projection room and escape. |
| Supernatural cues | Passed | Tests covered gaze in the mirror, the upstairs light, disappearing handle, corridor figure, music box, changes to the photograph, interruptions during pursuit and sounds while hiding. |
| Hiding | Passed | Checked the wardrobe in English and Persian and the under-bed view in English. The objective and reticle stayed above the mask. Touch targets remained in bounds and reachable. Touch and keyboard exits were exercised. |
| Audio | Passed | All 15 MP3s decoded and the noise buffer was present. The AudioContext ran and the story test counted 57 clip starts. Simulation tests covered six walking surfaces and distance-based stride timing. |
| Visual review | Completed | The screenshot set includes 24 staged story captures at 1120 × 600 and three Persian interface captures at 844 × 390. The story captures include spoilers. |

The story test positions the player near interactions, advances cinematic time and deliberately triggers some encounters. It checks targeting, actions and progression. Separate route tests cover movement. These checks do not measure how easily a new player can find each clue or survive a randomly timed encounter.

### Escape routes

Six scripted runs reached the car. Each collected the optional notes, attempted a wrong lock combination and checked that using the other filming location could not finish the chapter. After the final objective the test steered continuously with movement and sprint keys, using normal collision, stamina, door and hunter updates. Drawing was disabled for this measurement.

| Filming location and language | 24 updates/s | 30 updates/s | 60 updates/s |
| --- | --- | --- | --- |
| Lounge, English | 4.875 s, 27.9% left | 4.833 s, 28.5% left | 4.817 s, 28.7% left |
| Dining room, Persian | 4.333 s, 35.9% left | 4.300 s, 36.4% left | 4.283 s, 36.6% left |

Times are simulated seconds to reach the car. Percentages show remaining stamina. Update rates are scripted inputs and say nothing about rendering speed on a phone.

## Production browser checks

- **Chromium and Chrome 158** passed offline restart with 39 cached resources, Persian settings, simultaneous move and look input, gate interaction, recording, pausing and seeking in the journal, resume and recovery of an earlier checkpoint after corrupting the current save. Unit tests also read older 5.0 door states and exercise storage limits.
- **Single-file HTML** opened in a clean Chrome context from a local file URL with the network disabled. The game reached play and saved a recording without external requests or reported JavaScript errors.
- **Touch and rotation** passed in mobile Chromium and a resizable touch window in Linux WebKit 26.0 at 390 × 844, 844 × 390, 667 × 375 and 932 × 430. The tests compared the interface bounds with the viewport and checked the center of each control for obstructions. They also checked Persian text direction, reduced motion, game start, recording and pause.
- **Mobile WebKit emulation** passed separate portrait and landscape launches. An earlier resize left a portrait layout in a landscape window. The canvas and controls now share the measured viewport. Mobile emulation still gave inconsistent hit tests after a live resize, so the resize sequence was checked in a touch-enabled desktop WebKit window. Live iPhone rotation needs a device check.

## Android and distribution

The signed release APK retained package `studio.s2007.abandonedvilla`, with version code 60000, version 6.0.0, minimum API 26 and target API 35. The manifest requests no permissions. Alignment and Android v2 and v3 signature verification passed. Its public signing certificate matched the previous 5.0 RC 1 certificate.

| SHA-256 | Value |
| --- | --- |
| Public signing certificate | `4ed33b0589abc3777e5c86185021d26ef6aa960311d951615c74d55357f4c806` |
| 6.0 APK | `bc393b7ba5a7e13c6b1948c7488ff3df29bdb444dff5b75438c0f5306262802d` |
| Hosted web ZIP | `2a51158bc29723ff67f2e282ece36ff6a6ac64a1d8095f26d8231de893799487` |
| Standalone HTML | `b0d36bf66572dc3b34ac13bafbb319bd6f6bd900d77b9afb817da88a42456285` |

The distribution test matched all 39 game files inside the signed APK and all 40 files in the hosted archive, including the service worker, against the tested build. It checked the embedded resources in the HTML. The separate CI preview APK uses a disposable key. Only the release APK uses the original signing identity. No private signing credentials are included in these downloads.

## Remaining checks before store distribution

1. Install over 5.0 on a physical Android device and verify saved progress, WebView compatibility, audio focus, back navigation and suspend/resume. Test phone speaker and headphone levels.
2. On iPhone Safari and the installed Home Screen app, check rotation during play, safe areas, browser bars, interruption recovery and offline reopening after closing the app.
3. Measure sustained frame rates, thermal behavior and memory use on mid-range Android and iPhone hardware. A sustained 30 FPS target is unverified.
4. Play through without test assistance in both languages to judge timing, dialogue, sound balance, fear and difficulty. Characters use articulated procedural geometry. Dialogue uses subtitles. Journal footage is a short, silent sequence of sampled frames.
5. Confirm Myket requirements and age rating before store submission. No store submission was made.
