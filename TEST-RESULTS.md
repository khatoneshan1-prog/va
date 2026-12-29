# Abandoned Villa 7.0 · Development verification

**2007 Studio** · [Tested code](https://github.com/khatoneshan1-prog/va/commit/e4f24af308d338f39fedf7d894c971841971e59c) · [GitHub Actions run](https://github.com/khatoneshan1-prog/va/actions/runs/52501179238) · [Rendered frames with spoilers](design/7.0/) · [Reproduction commands](README.md#browser-checks) · [Stable 6.0 report](https://github.com/khatoneshan1-prog/va/blob/v6.0.0/TEST-RESULTS.md)

**Development build 7.0.0-dev.1.** The public game and its Android release remain on 6.0. All ten development jobs passed. The browser checks use two complementary approaches. Chrome and WebKit run the production game for startup, touch, offline and recording checks where indicated. A separate Chrome test bundle can position the player, step the clock and trigger encounters for repeatable checks. Those controls are excluded from the distributed game.

## What the tests established

| Area | Evidence |
| --- | --- |
| Build | Clean rebuild of game.js and sw.js on Node 22. All 60 Node tests passed. |
| Structure and collisions | Upward rays sample the shell across all four levels and three tracks along each staircase. Checked the attic landing, wall backing at three points on each frame, moving door panels, reach through open doorways, cupboard slide, worktop, sink, lights and tripod footprints. |
| People and vehicle | Checked Arman’s routes through closed doors and over stairs, hunter sight, sound, search and hiding. Checked tyre height, windscreen, hands on the wheel and driver footwell. At 29 points in the ending, the hunter’s feet stayed on the rear seat and a ray from above the highest head vertex hit the roof with clearance. |
| Story on High | Controlled Chrome playback reached stages 0–13 and credits. Tested the fuse, breaker, filming, departure, pursuit, death and retry, letter, attic negative, vault, projector and return to the car. The journal retained both distinct recorded clue frames across a retry and a new recording. |
| Supernatural encounters | Inspected the upstairs light, mirror, corridor figure, three camera exposures, cut television, changing darkroom print, music box, gramophone, wardrobe visitor and attack. Separate tests cover interruption by a real pursuit. |
| Dialogue | Chrome held the first line for 6.1 seconds and advanced six lines per language on the production build. The controlled test held and tapped through all 14 departure and ending lines across both languages at 736 × 298. Rapid taps still let Arman leave and the camera turn. Hiding captions preserved the voice cues and Arman’s speaking state. |
| Sound | Chrome decoded 35 MP3s plus a generated noise buffer. Checked the live audio context, 120 clip starts during the controlled story run and the two offsets of the final whisper. Tests cover seven surface types, distance-based gait and muffling across floors. Vocal cues are intentionally indistinct. |
| Touch | Chrome 158 and Linux WebKit 26.0 checked touch input, reduced motion, Persian layout, recording and pause. Tested 390 × 844, 844 × 390, 667 × 375 and 932 × 430. WebKit used separate mobile launches in each orientation and a resizable touch window for rotation. Hiding checks cover HUD visibility, hit testing, touch and keyboard exits. |
| Offline and saves | Chrome cached 68 resources, restarted offline, moved and looked simultaneously, opened the gate, recorded, played and sought footage, resumed and recovered the earlier checkpoint after corruption. The self-contained HTML reached play and saved a recording in an offline file URL session without external requests in CI. Local browser policy blocked the file URL here. The delivered HTML matches the CI export byte for byte. |
| Android preview | The isolated preview compiled with API 35 and verified v2 and v3 signatures using a temporary identity. The 68 embedded game files matched both local and CI builds. The web archive matched all 69 site files including the service worker. The two preview APKs have different temporary signatures. |

## Updating an installed web copy

A separate local Chromium run used the unmodified game from the `v6.0.0` tag on an isolated loopback origin. With Persian selected, the test changed graphics quality, opened the gate by touch, made a recording and paused. The 7.0 service worker installed while the 6.0 tab remained active. After that tab closed, 7.0 loaded offline, retired the previous cache and kept all 68 current resources. Continue restored the second objective, the door states and the previous checkpoint. The saved clip was byte-identical and its frames opened in the journal.

This covers an early checkpoint and the browser update path. Save positions later in the campaign and native package upgrades need separate device checks. See [the local upgrade test](tests/upgrade.py).

## Two routes through the villa

The walk test supplied steering and key presses at 30 updates per simulated second, with collision, stamina, doors, targeting and the hunter active. It used earned checkpoints after capture. Both choices passed all 14 stages. These figures include retries and vary between runs.

| Camera placement | Distance in this run | Captured at stages |
| --- | --- | --- |
| Lounge | 350 m | 8, 10 |
| Dining room | 333 m | 8, 12 |

A second test used controlled interaction poses followed by continuous steering and sprinting from the last objective. All six runs reached the car. Cells give simulated escape time and stamina left.

| Location and language | 24 updates/s | 30 updates/s | 60 updates/s |
| --- | --- | --- | --- |
| Lounge, English | 4.875 s, 27.9% | 4.833 s, 28.5% | 4.817 s, 28.7% |
| Dining room, Persian | 4.333 s, 35.9% | 4.300 s, 36.4% | 4.283 s, 36.6% |

Drawing was disabled during these movement loops. The figures measure simulation behavior. Rendering performance on hardware remains open.

## Visual inspection

The full review set contains 55 browser captures from this run and 158 inspection frames from successive builds. The linked gallery preserves a selection. The review covered the exterior, both sides of the vehicle, the cabin, twelve main rooms, cellar, attic, all three stair flights and their undersides, eighteen door and gate positions, and eighteen approaches to ten hiding places. The player camera was sampled with the lights off, power restored, torch on, and through the recording viewfinder. Close-ups use authored camera positions and may hide the HUD. Screenshots capture individual moments and cannot rule out every possible intersection or light leak during movement.

The inspection led to corrections to the attic sightline and landing, picture backing, the sliding pantry front, driver posture, hair at the temples, the last camera turn and the passenger’s position under the roof. The geometry test counts 388 geometries, 690,976 triangles, 669,902 vertices and 23,177,080 bytes of attribute and index data for its constructed scene. This excludes texture storage, render targets, audio and browser overhead.

## Before release

- Play complete sessions on physical iPhones in Safari and the installed web app, and on Android in Chrome and the preview WebView. Check rotation, screen cutouts, interruption and resume, audio recovery, offline relaunch, thermal throttling, frame pacing and memory pressure.
- With first-time players in both languages, check clue discovery, legibility, pursuit difficulty, dialogue timing, emotional impact and whether scares become predictable. Review the mix on headphones and phone speakers at safe levels.
- Try late-game saves on both phone platforms. Verify upgrade behavior using the stable Android package only in a controlled release test. The preview has its own application ID and storage.

No physical handset or store acceptance test is claimed. The production signing key is outside the repository and was not used to create the preview.
