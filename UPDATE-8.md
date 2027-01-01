# Abandoned Villa 8.0 · Implementation and test report

Historical report for the first 8.0 preview. See the [current R4.1 report](REPORT-8-R4.md) for the latest changes, verification and limitations.

**2007 Studio** · Public test build 8.0.0-dev.1

[Play in landscape](https://khatoneshan1-prog.github.io/va/preview-8/) · [8.0 source](https://github.com/khatoneshan1-prog/va/tree/overhaul-8) · [Screenshots](https://github.com/khatoneshan1-prog/va/tree/overhaul-8/design/8.0) · [Controls and build instructions](https://github.com/khatoneshan1-prog/va/blob/overhaul-8/README.md)

Development continued from [the saved 7.0 build](https://github.com/khatoneshan1-prog/va/commit/2afce48). The playable code and assets correspond to [e685d26](https://github.com/khatoneshan1-prog/va/commit/e685d26). Later commits add platform packaging, test coverage, review images and documentation. [Pages commit 42537f7](https://github.com/khatoneshan1-prog/va/commit/42537f7) adds only the preview-8 directory. The [6.0 release](https://khatoneshan1-prog.github.io/va/) and [7.0 preview](https://khatoneshan1-prog.github.io/va/preview-7/) remain available. Neither was replaced.

On iPhone or iPad, open the 8.0 link in Safari and turn the device sideways. Start with Medium and dynamic resolution. For offline use, add the game to the Home Screen, launch that copy online and wait for its offline indicator. A new installation may have its own saves. Use the setting **Show resolution and FPS** to see how the actual game buffer changes while moving. The physical screen resolution alone cannot tell you what the browser is rendering.

## 1 · Rendering and performance

These are measured WebGL 2 drawing buffers on a 960 × 540 CSS viewport with a pixel ratio of 3, dynamic resolution off and resolution set to match each preset. All four presets reported antialiasing and the checks returned no GL errors. Antialiasing depends on browser support.

| Preset | Measured pixels | Flashlight depth map | Median warm frame with synchronous pixel readback |
| --- | ---: | ---: | ---: |
| Low | 1173 × 660 | Off | 3,029 ms |
| Medium | 1920 × 1080 | 1024 × 1024 | 7,009 ms |
| High | 2560 × 1440 | 2048 × 2048 | 14,900 ms |
| Ultra | 2880 × 1620 | 4096 × 4096 | 22,669 ms |

The test forced a readback after each render in Chromium using SwiftShader software rendering. The median uses the three frames after warm-up at each preset. The times show the cost of increasing resolution on this CPU renderer. They cannot establish GPU speed or mobile frame pacing. **60 FPS and high refresh rates remain unverified targets.** No physical-device benchmark was available.

Resolution and lighting quality can be set independently. The 1080 and 1440 options cap the short edge while preserving aspect ratio. Native uses the visual viewport and device pixel ratio, bounded by WebGL limits. For example, 844 × 390 at 3× gives a calculated 2532 × 1170 at fixed Native. Actual iPhone dimensions depend on browser chrome, zoom and device. Adaptive scaling can reduce each axis to 60% under sustained load and recovers gradually after stable frames. A single stall has limited influence.

* Flashlight shadows use an off-axis emitter, a depth comparison filter and a near-surface falloff. High and Ultra sample light scattering along the view ray. The projector has its own volume. Dust, rain, a moving sky, lamp glow and indirect window light give the dark areas depth.
* Material response uses surface relief, roughness, Fresnel and GGX highlights. Rain beads clear under the wipers. Road reflections use sky and streetlight terms. Bathroom mirrors render the scene from a reflected viewpoint. Metal and polished finishes use approximations. The engine does not trace every reflection or solve full dynamic global illumination.
* The renderer groups static meshes by room, tests camera and lamp visibility separately, accounts for door openings and intervening slabs, and limits distant detail. It preserves shared vertices, packs normals and colors into bytes and stores UVs and material controls in half precision. In the same foyer view, draw calls fell from 172 to 154 and submitted triangles from 497,952 to 407,796. This comparison covers the main view only.
* WebP reduces transfer size. The base and relief atlases are 1536 × 1536, the fabric atlas is 1024 × 1024 and the new title image is 1903 × 826. The game reuses earlier texture and character assets. It uses mipmaps and quality-dependent anisotropic filtering. Dedicated GPU-compressed textures and a full set of replacement meshes at every distance remain possible improvements.

## 2–5 · Arrival, dialogue and the three reported scene defects

The road and subtitle clocks run independently. A slow reader can reach a red signal with rain, wipers, steering and idle movement continuing. Finishing the dialogue releases the car toward the villa. Early taps preserve the approach and exit. The car has separate door hinges, dashboard, seats, detailed wheels and glazing. Camera and driver poses change as the doors open. The street has crossings, pavements, house entrances, drainpipes, lights and marked lanes.

New Game accepts a player name, with Sina or سینا as the default. The script addresses the player by name. A tap reveals the full line. A second tap advances it. Automatic advance is optional. During exploration the house stays active. Objective transitions, moving away from a speaker and the beginning of a chase clear obsolete dialogue. Speaker-specific murmurs, breath and stress cues accompany the text. The dialogue uses subtitles and vocal effects. Full voice acting is absent.

English and Persian cover the name prompt, difficulty, settings, spoken exchanges, objectives, inventory, clue documents, simulated chat and endings. Word reveals preserve Persian joining forms. The interface switches direction and keeps the scratch groups in a stable visual order. A bilingual consistency test and rendered dialogue checks complement the rewrite. Independent native-speaker editorial review remains valuable.

| Reported location | Correction and check |
| --- | --- |
| [Hall floor](https://github.com/khatoneshan1-prog/va/blob/overhaul-8/design/8.0/hall-floor.jpg) | Wall and lintel caps previously met the visible boards at the same depth. Their tops now end 166 mm below the floor level inside the slab. Downward rays at six hall and attic coordinates each find a single surface at board height. |
| [Kitchen](https://github.com/khatoneshan1-prog/va/blob/overhaul-8/design/8.0/kitchen.jpg) | The chest faces clear floor with space to stand and pull each drawer. The pantry door parks away from the refrigerator aisle. Door sweep, drain, cabinet footprint, targeting, opening and physical passage checks passed. |
| [Attic](https://github.com/khatoneshan1-prog/va/blob/overhaul-8/design/8.0/roof-floor.jpg) | Separate floor slabs and stair openings prevent the previous cap overlap. The attic door opens along the landing. The test samples the actual animated head and veil in five behaviors and compares their maximum height with clearance across three flights, 41 samples and three lateral positions per flight. |

The broader audit covers the cellar, ground floor, upper floor and attic. It checks ceilings across walkable space, stair risers, swinging leaves, picture backing and room openings. The fuse box has an open housing, terminals, wiring and a movable breaker. The screening room uses individually spaced photographs. Finite tests cannot exclude every possible instance of skinned cloth or hair clipping at an unusual angle.

## 6–11 · Investigation and survival

* Storage includes 15 individually aimed drawers, moving cupboard and fridge panels, and usable empty compartments. An obstructed drawer stops short and indicates when the player must step back. The television, music box, gramophone, enlarger and projector provide optional interactions.
* Twelve wall frames and seven loose glass or ceramic props have impact thresholds, support heights and resting states. Falls create a single sound event that the hunter can investigate. A noise cue lasts 2.35 seconds. Curtains respond to contact and local drafts with pinned tops. The physics is limited to authored objects.
* Each run distributes the fuse, key, photographic evidence, invoice, locket and Nightmare cells without replacement. Codes, reading direction, encounter motifs and behavior vary. The fuse pool is on the ground floor. The key pool can be reached before unlocking the attic. The game records looted slots and fallen objects in eligible saves.
* The journal groups equipment, items, evidence, stills and the latest clip. The player raises a modeled phone, camera or flashlight. The phone simulates viewer counts and messages in response to investigation, sounds, pursuit and electrical failures. All activity runs locally. No real stream, camera, microphone or user account is involved.
* Recording checks the correct floor, view direction, occlusion and distance. Keep the clue within the frame for just over 1.56 seconds at up to 7.4 metres. The journal stores up to 15 seconds of 320 × 180 frames at 3 FPS, plus important stills. This intentionally compact evidence replay has its own resolution. Nightmare uses temporary memory. Browser storage pressure may shorten a clip.

| Mode | Guidance and puzzle | Pursuit and light | Progress |
| --- | --- | --- | --- |
| Normal | Short objectives such as «فیوز را پیدا کن.» and direct tallies | Baseline senses, automatic torch shutoff in hiding | Local checkpoints |
| Hard | Short clues and possible reversed reading | 1.42× hearing, 1.24× sight, earlier cuts, darker rooms, automatic shutoff | Local checkpoints |
| Nightmare | Chapter only, direction and missing marks | 1.85× hearing, 1.51× sight, frequent disturbances, manual shutoff, five randomized spare packs | One life, no run saves or checkpoint retries. Existing regular progress is preserved. |

## 12–20 · Characters, horror, light and audio

Arman uses a weighted neck and head, detailed eyes, hair and fitted clothes. Driving and walking use separate hand poses. His breathing, glances, posture and speaking movements change with stress. He looks at the player during the conversation, turns toward the exit, uses the front door and continues through the metal gate. The character animation is procedural and retains the underlying 7.0 rig.

The Witness retains the base model and has darker mourning cloth, new gauze across the damaged cheek and more restrained head and torso movement. Her eye sockets, damaged cheek, moving jaw and asymmetric veil carry through the portrait, sightings and close encounters. The early recording exposes an additional face inside the family print. Other sequences use a changing reflection, an unplugged television, a displaced music-box note, a negative, a false rush and a figure at the wardrobe gap. Timing, line of sight, recent events and active pursuit affect which encounters play. The reduced-effects setting limits flashing and shake.

The hunter patrols, watches, investigates noises, follows stair routes, pursues, loses contact and searches the last known area. She can follow through an unlocked door, respond to a witnessed hiding attempt or relocate to an unseen clear point behind the player. Aiming the torch for more than 0.44 seconds can briefly slow her within 7.5 metres. Resistance prevents repeated use, and close contact remains dangerous. The final escape disables this reprieve.

Room switches, local cuts and warning sounds precede or accompany power failures. Lingering in darkness attracts attention and increases the hunter's reach. The cellar breaker can restore power. A Nightmare charge lasts 164 seconds of continuous use. Spares replace a depleted pack. A lit hiding place may reveal the player. Beds, tables and wardrobes use broad targeting, short transitions and restricted sight lines.

Seven surface types affect footsteps. Distance, direction, obstructions and floor changes affect spatial audio. The mix combines rain, wind, creaks, machinery, whispers, short cries, breath and impact sounds. Four new sound files cover glass, ceramics and the Witness's vocal reactions. A compressor controls peaks. An earlier scripted silence reduced room lights to 8% at the same time that the soundscape dropped. That event no longer changes lamp or beam brightness. It lowers selected channels and retains room sound. The separate flicker and rush effects keep at least 24% of the current lamp multiplier and 72% of the current beam multiplier. Breaker trips and deliberate room shutoffs still affect illumination. Audio recovery listens for page return, visibility and input after suspension. Tests deliberately suspended the browser audio context and recovered it on each event. This covers browser recovery paths. The original periodic interruption on a physical phone remains unconfirmed.

## 21–24 · The house and the investigation

The house belonged to a photographer. The worn rooms still suggest how the family lived and worked. Damaged paper and plaster, dusty timber, stained fabrics, displaced furnishings and debris contrast with the kitchen tile, glass plates in the rafters, the cellar's developing tray and the rows of images in the projection room. A child's music box and a family print give the upstairs rooms a more personal history. Repeated structural materials and some reusable furniture are still visible.

The 1927 fire, a neighbour's account, Mina's private letter and the studio's business records tell a story that predates the stream. Mina hid evidence for her aunt. Her father's cover-up explains the locked rooms and the damaged film. Arman has a reason to leave when the camera shows something neither of you could see in person. The choice at the end depends on what you learned about Rana.

Five chapters span 14 stages. Getting inside and restoring power lead to the choice of a second camera site. Reviewing the portrait separates you from Arman. You then have to find Mina's key, read her glass negative, open the projection room and recover the last reel. The final trip back to the camera and the run to the car follow different routes depending on where you set up. Objectives avoid giving away loot locations. There is no arrow to the correct drawer.

<details>
<summary>Ending guide and spoilers</summary>

| Ending | What the player does | What changes |
| --- | --- | --- |
| 1 · The passenger · مسافر | Cut the feed. This choice is always available. | The car leaves the villa. Arman hears knocking. The back seat holds a third passenger. |
| 2 · On the record · شهادت | Read the inquest clipping. After Arman leaves, develop the print with the flashlight off. Broadcast the evidence. | The images reopen the case and reveal the sealed exit. Arman comes home alone. You remain in the footage. |
| 3 · In her own name · به نام خودش | After Arman leaves, play the gramophone. Find the studio invoice and the locket. Restore Rana's missing frame. | Rana returns to the family photograph. Both investigators survive to return Mina's belongings to her family. |

Each choice has a separate sequence and its own numbered card in the selected language. The first ending no longer relies on a fixed livestream time or an unexplained new viewer.

</details>

## 25–27 · Presentation and accessibility

The [title screen](https://github.com/khatoneshan1-prog/va/blob/overhaul-8/design/8.0/menu.jpg) uses new panoramic estate artwork. In play, the reticle, contextual action prompt and compact status cues leave the middle of the scene clear. Equipment controls, a journal, pause and settings panels, named subtitles and numbered ending screens share the same type and color system. The [Persian dialogue example](https://github.com/khatoneshan1-prog/va/blob/overhaul-8/design/8.0/fa-IR-sub.jpg) shows the right-to-left layout.

On supported devices the game requests landscape orientation. Portrait displays a rotate prompt and suspends the game. A browser can refuse the operating system lock. Touch controls accommodate safe areas. Desktop input includes keyboard movement, sprint, crouch, mouse drag, optional pointer lock, keyboard look and shortcuts for equipment and dialogue.

The visible credit is **2007 Studio** or **ساخته استودیو ۲۰۰۷**. Model, font and engine notices travel with the distribution separately.

## 28 · Deliverables and requirements

| Download | Use and verification |
| --- | --- |
| [Browser and iPhone/iPad web app](https://khatoneshan1-prog.github.io/va/preview-8/) | GitHub reported a [successful Pages deployment](https://github.com/khatoneshan1-prog/va/actions/runs/52610793085). Tested the exported site locally, including offline reopen. A direct check of the public URL from this environment was blocked by the network proxy. |
| Abandoned-Villa-8.0-dev.html | Single-file offline game with assets and license notices embedded. Open directly in a modern desktop browser with WebGL 2. |
| Abandoned-Villa-8.0-dev-Web.zip | Complete static site for hosting. A secure origin or localhost is required for the service worker. |
| Abandoned-Villa-8.0-Preview.apk | Android 8 or later, target API 35. Release-optimized test build with a separate package ID, `studio.s2007.abandonedvilla.preview8`. Alignment and APK v2 and v3 signatures verified. Uses a temporary preview identity. Updating over a previous 8.0 preview signed with another key may require uninstalling that preview and losing its local progress. The production key was never used or included. |
| Abandoned-Villa-8.0-Windows-x64.zip | [Windows build](https://github.com/khatoneshan1-prog/va/actions/runs/52610008651) succeeded. Extract the entire folder and start Villa.exe on Windows 10 or 11 x64 with .NET Framework 4.8 and Edge WebView2 Runtime. Unsigned. The loader and embedded game were verified. |
| Abandoned-Villa-8.0-Mac.zip | Experimental macOS 13+ AppKit and WKWebView host. Cross-compiled on Linux using Zig 0.14.1. Both Intel x86_64 and Apple Silicon arm64 slices and the offline resource were verified. No Developer ID signature or notarization. Gatekeeper may block launch. |
| Abandoned-Villa-8.0-Xcode.zip | Xcode 16+ SwiftUI project with the game embedded, iPhone and iPad target for iOS 16+ and Mac target for macOS 13+. The project structure, source and resource membership were checked. It requires a development team and provisioning to install on a phone. No installable IPA is included. |
| Abandoned-Villa-8.0-Source.zip | Source snapshot of the development branch, game assets, tests, licenses, build scripts and platform wrappers. Build dependencies are pinned in the lockfile. |
| Abandoned-Villa-8.0-Screenshots.zip | 69 rendered inspection images, including spoilers. The matching SHA256 text file lists the checksums of the downloads. |

The static hosting ZIP uses the historical storage format. Host it on a separate origin from earlier releases. The public Pages deployment is separately exported with dedicated save and cache names to protect earlier versions on that shared origin.

## 29 · Test results

The final local build reproduced game.js and sw.js without changes. **80 of 80 local automated tests passed** with no skips. The [13-job browser and package workflow](https://github.com/khatoneshan1-prog/va/actions/runs/52610008671) succeeded on the published game code. It includes a smaller test set from that commit. Later local tests extend its coverage. Test-only controls live outside the published game.

### Movement through the campaign

The following runs used continuous collision-checked movement and the game's steering, interaction, stamina, flashlight and pursuit logic. Automated input selected waypoints and aim. The simulator used fixed 30 Hz updates, skipped cutscenes and suppressed repeated draws. The times below measure simulated active movement and interactions. They do not predict a first player's completion time or rendering speed.

| Difficulty and camera site | Stages traversed | Distance | Simulated time | Stages retried |
| --- | --- | ---: | ---: | --- |
| Normal, lounge | 0–13 | 363 m | 138 s | 8, 10, 12 |
| Normal, dining room | 0–13 | 329 m | 137 s | 10, 12 |
| Hard, dining room | 0–13 | 317 m | 110 s | None |
| Nightmare, dining room | 0–13 | 317 m | 110 s | None |

Hard and Nightmare used a reproducible run and encounter sequence. Earlier attempts failed during pursuit. The successful routes used sprint timing and steered around furniture to create separation. Final escapes also passed at 24, 30 and 60 simulated updates per second with both camera sites.

### Coverage and evidence

* **Building and collision.** Walkability and reachability checks cover the four levels, room doors, storage and stairs. Each of 18 doors was checked in both travel directions with its panel parked. The head clearance test uses 240 poses and 369 staircase samples. The attached problem areas were inspected in rendered views and checked against geometry.
* **Interaction.** All 50 storage and switch tests passed, including 21 switches and 15 drawers. Each of 23 hiding approaches passed on each of three difficulties. Follow-up tests cover object falls and contact sounds, cloth, door obstructions, brightness, electrical recovery, battery replacement, hearing, sight, searching, stairs, unseen relocation and the final chase.
* **Loot.** The lookup test enumerated 92,664 legal layouts each for Normal and Hard and 23,351,328 for Nightmare, treating spare packs as interchangeable. It checked the result at all 15 slots in each layout. A separate 18,000-seed sample reached all 54 key and fuse pairs. In a browser, 75 distinct item and slot pairs were acquired by aiming and interacting using known seeds. This verifies placements and access separately. It does not simulate a complete campaign for every possible seed.
* **Puzzles and endings.** All 343 mark patterns, both reading directions and all difficulties were checked. All 32 combinations of ending prerequisites were evaluated. The browser test set up the relevant stages, acquired evidence through game interactions, selected all three outcomes and verified the results. Those targeted tests use selected player positions. They supplement the continuous runs above.
* **Dialogue and presentation.** Checked 280 text entries for both languages, consistent speakers and player-name substitutions. Browser checks included rapid taps, long holds, automatic dialogue, hidden captions, the three-line departure and four-line car sequence. The capture test now advances both the dialogue and road clocks and requires full brightness and a visible passenger before saving the reveal. This corrected a premature dark screenshot.
* **Audio.** The browser loaded all 39 MP3s and a generated noise buffer. The high-quality story pass registered 121 sound cues and the final low-preset story rerun registered 139. Counts vary with timing and encounter selection. Suspension tests resumed audio on page return, visibility change and touch. Listening checks covered the new impacts and vocal sounds. Long sessions, phone calls and audio route changes on mobile hardware still need checking.
* **Input and device sizes.** Chromium and Linux WebKit touch tests covered landscape, portrait blocking, returning from rotation, pause and reduced effects. Sample sizes included 844 × 390, 390 × 844, 667 × 375 and 932 × 430. The Persian dialogue run also exercised a short 736 × 298 viewport. Desktop Chromium passed WASD, sprint, crouch, keyboard look, mouse drag, pointer lock, relative movement, release and input reset on pause. The equipment, recording, inventory and gate shortcuts also passed.
* **Offline and storage.** The single-file build and browser cache paths passed. Three exported versions running under one local origin reopened offline with distinct cache counts of 39, 68 and 72 files. Their saves, settings and recordings remained separate. Hard progress survived a Nightmare death. The tests also cover invalid saves, low storage, recording recovery and checkpoint retries.
* **Distribution.** The Android and static web archives matched 72 and 73 game files respectively. The desktop and Xcode package checks compare their embedded HTML byte for byte with the standalone file. See the rendering measurements in section 1 for the difference between measured buffer sizes and physical-device performance.

### Audio and lighting continuity

The [foyer test](https://github.com/khatoneshan1-prog/va/blob/overhaul-8/tests/continuity.py) checked the master mix after compression and the light values used by the renderer. The first worklet run received only 39 seconds of samples over 50 wall-clock seconds and failed the 40-second coverage check. The follow-up measured the audio clock independently, waited for at least 45 audio seconds, collected queued messages and checked frame indices for gaps.

| Measurement in Chromium, software WebGL, 568 × 304, Low | Result |
| --- | --- |
| Wall time and audio clock | 56.18 seconds elapsed, audio clock advanced 45.13 seconds |
| Complete blocks of approximately 102 ms | 444 blocks, 45.10 seconds of samples, no missing samples between blocks and no completely silent block |
| Image updates observed | 13 frames, longest interval 7.43 seconds, 1.17 seconds advanced in the game due to the bounded time step |
| Unplanned global pause, suspended audio context, lost WebGL context, or light levels below the test threshold | None at sampled frames |
| Separate accelerated run without drawing | 9,000 updates over 300 simulated seconds, no global dark frames, still playing with audio running |

The mixer produced a continuous sequence of non-silent blocks in its own clock. **The software test machine failed to maintain real-time playback.** Its audio clock fell about 11 seconds behind wall time. A nonzero signal at the mixer does not rule out downstream speaker dropouts, brief dips within a block or stalls on a phone. The accelerated run tests the scripted behavior separately from rendering.

## 30 · Release decision and remaining limits

**Keep 8.0 available as a separate test build.** The principal reported visual defects have regression coverage. The gameplay and package checks support broader testing. The evidence does not justify replacing the stable game yet.

* **Hardware.** No physical iPhone, iPad, Android phone, Windows PC or Mac play session was available. Browser automation used Linux. Graphics drivers, device thermals, safe areas in real Safari, audio focus and sustained frame pacing can differ. The quality menu reports the current render size and FPS so a tester can compare presets on the same device.
* **Interruptions.** The frame loop checks visibility and orientation, resets input on blur, bounds large time steps and requests the next frame before drawing. Loading, intentional silence, breaker trips and actual audio suspension are separate paths. The controlled recovery tests passed. A recurrent phone-only freeze cannot be declared fixed without reproducing it and checking for long frames and audio interruptions on that device.
* **Native builds.** The [Apple runner request](https://github.com/khatoneshan1-prog/va/actions/runs/52610008651) was cancelled after repeated allocation failures. GitHub reported macOS capacity constraints before any Xcode step ran. The Swift targets still need Apple SDK compilation and device tests. Neither the preview APK nor the desktop packages were exercised on their target hardware. No production signing or store publishing was attempted.
* **Art and game feel.** Repeated materials, procedural character movement and short vocal effects remain visible or audible in the game. The screenshots and tests establish which scenes played. Independent Persian editorial review and blind play sessions are still needed to evaluate readability, fear, difficulty and how long a first investigation takes.

### Suggested physical acceptance pass

1. On a phone, start a new Persian game in landscape, use a custom name and let the car reach the signal before advancing the dialogue. Rotate and return. Confirm the joystick, captions, volume and state recover.
2. Walk between the hall and kitchen while looking down. Open each drawer with the door parked. Cross the attic stairs during a pursuit and look back at the landing. Compare against the included images.
3. Compare the same camera position on Medium, High and Native with the resolution display on. Repeat after an extended session, an audio interruption and a trip to the Home Screen. Record device type, OS, browser, preset, displayed size, FPS and the exact event if sound or light drops out.
4. Save on Hard, start Nightmare, test a lit hiding place and confirm death offers no checkpoint. Relaunch offline and confirm the Hard game is still available. Keep the existing browser data intact when testing another build.
