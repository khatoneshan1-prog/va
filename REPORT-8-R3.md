# Abandoned Villa 8.0 · Preview R3

**2007 Studio** · 8.0.0-dev.3 · build 80003 · Public playtest

[Play R3](https://khatoneshan1-prog.github.io/va/preview-8/) · [Game source at d8a8388](https://github.com/khatoneshan1-prog/va/tree/d8a8388c350c16265c4a7e08e788045a0bae6361) · [Browser and Android results](https://github.com/khatoneshan1-prog/va/actions/runs/53028489773) · [Apple and Windows results](https://github.com/khatoneshan1-prog/va/actions/runs/53028489729) · [Review images with spoilers](https://github.com/khatoneshan1-prog/va/tree/overhaul-8/design/8.0/r3)

**Release decision** — Keep [6.0](https://khatoneshan1-prog.github.io/va/) as the stable game and keep [7.0](https://khatoneshan1-prog.github.io/va/preview-7/) available. R3 is available for a separate playtest. [GitHub Pages](https://github.com/khatoneshan1-prog/va/actions/runs/53032940403) confirmed deployment of [2e537c7](https://github.com/khatoneshan1-prog/va/commit/2e537c74ce148648d9397fbea7ba147c177c7e0a). All 79 remote file hashes matched the locally tested export. Direct access to the public site was blocked by the workspace proxy. Browser verification used that export on localhost. Physical iPhone 13 Pro Max performance, uninterrupted play over a full session and native runtime behavior remain unverified. The mobile frame-rate target is a release blocker.

Open the preview in landscape. If the menu still shows either previous preview, let the page load online, close every old 8.0 tab and the installed preview, then reopen it. Look for **V 8.0 • PREVIEW R3**. Keep the existing site data to retain saves. Start with Medium and dynamic resolution. Settings → Show resolution and FPS displays the current internal pixel dimensions, frame rate and 95th-percentile frame interval in milliseconds. Reduce motion and flashes before starting if needed. The game contains sudden sounds and threatening imagery.

## What to try in R3

* Open a new game in Persian or English and leave a line on screen. The road continues. Arman makes a promise to his mother on the stream. The player makes a separate promise on air. The audience has 12 additional casual responses. Reactions to the glass, darkroom, music box and wardrobe follow actual events. An unread message only marks the phone button.
* **Encounter spoilers.** After restoring power, approach one of the bathroom mirrors, face it and hold still. The [reflection](design/8.0/r3/reflection.jpg) uses the actual eye position and the width and height of the mirror. Watch [one shoulder](design/8.0/r3/shoulder.jpg) as the room goes quiet. The figure [turns](design/8.0/r3/lean.jpg), a whisper moves to that side and a tap leaves [condensation](design/8.0/r3/mist.jpg). Turn away or enter pursuit to interrupt it. The apparition is absent from the physical room. The encounter occurs once per haunting reset. A chase takes priority.
* Turn on **Show resolution and FPS** before entering the villa. Play, then pause and expand **Performance during play** or **عملکرد حین بازی**. The report stays in memory. It counts only active gameplay while enabled, excludes suspended intervals and resets when a game starts or a checkpoint is loaded. It gives elapsed sample time, mean FPS, last drawing size, recent median and P95 intervals, frames of 100 ms or longer, and P95 time from a control event to the start of drawing. This last number excludes GPU execution and display scanout. Compare presets in separate runs. Up to 600 recent frame intervals and 240 input samples are held in fixed buffers.
* The [R2 report](REPORT-8-R2.md) describes the earlier fixes and their baseline. Current R3 contact sheets cover [rooms and doors](design/8.0/r3/rooms.jpg), [Arman and the mirror](design/8.0/r3/movement.jpg), [story and encounters](design/8.0/r3/narrative.jpg) and [controls and endings](design/8.0/r3/rest.jpg). The last three include spoilers.

## What changed at the four reported locations

| Player report | Cause and change | Review |
| --- | --- | --- |
| Sky above the stairs | A height cutoff discarded an intact upper deck about 7 m above the ground. The renderer now checks structural slabs against the camera frustum independently of room decorations. Standing and crouching ray tests check all three flights. The stair openings remain traversable. | [Looking up](design/8.0/r3/hall-ceiling.jpg) · [Hall](design/8.0/r3/hall-on.jpg) |
| Frame entering the wardrobe | Moved the landscape from x 7.70 to 6.97 and separated it from the wardrobe and its projecting trim. Added a frame surround clearance test. Reshaped the hand around the phone edge. | [Wall](design/8.0/r3/1-east-0.jpg) · [Phone](design/8.0/r3/phone.jpg) · [Earlier grip view](design/8.0/r2/grip.jpg) |
| Dining door blocked by furniture | Moved the table from (7.84, 5.31) to (7.26, 5.76), refitted the seats, changed the pantry swing and narrowed the interior doors. Moving a table also moves its collision footprint and hiding points. | [Passage](design/8.0/r3/dining.jpg) · [Kitchen](design/8.0/r3/kitchen.jpg) |
| Arman talking to a corner | The farewell is staged at the metal gate. His torso turns along the shortest angle toward the camera. Head movement tracks height and residual turn. The path then rounds the bumper. | [Conversation](design/8.0/r3/fear.jpg) · [Opening](design/8.0/r3/open.jpg) · [Seating](design/8.0/r3/sit.jpg) · [Latch](design/8.0/r3/shut.jpg) |

## Requirements and evidence

The [intake audit](AUDIT-8.md) records missing, broken and insufficient work at the start. The following tables describe the current build. **Verified** means the named behavior ran successfully in the stated checks. **Partial** identifies a remaining limitation or a requested quality judgment that needs further validation. In particular, drawing a scene successfully cannot establish that its performance, acting or emotional effect meets the intended standard.

Of 50 sections, 15 are verified within the checks described, one is verified in browsers, 33 remain partial and one blocks stable release. The two briefs overlap, so these counts do not measure a percentage of game completion.

### Original 8.0 brief

| # | Area | Status | Implementation, verification and limits |
| --- | --- | --- | --- |
| 1 | Rendering | Partial | Fixed or adaptive internal resolution, MSAA request, 4 quality levels, flashlight depth maps, roughness and normal maps, contact shadows, room occlusion, flashlight scattering and visible mirrors. Wet road, metal and glass use analytical highlights and reflected lights or sky. WebP reduces transfer size. There is no universal GPU texture compression or full-scene ray tracing. See the measurements below. |
| 2 | Drive and arrival | Partial | The road continues under all six held captions. A fogged repeating stretch, rotating wheels, moving wiper, headlamps, motor, braking and animated car doors carry the scene into the gate report. Tested with manual holds and automatic progression. Long holds can reveal repeated streets. Boarding and alighting use authored motion. |
| 3 | Name and conversations | Verified | Name entry, personalized lines, speaker-specific murmurs, tap or automatic progression and cancellation of outdated exchanges. The dialogue suites exercise both languages, changing objectives, farewell and endings. Speech uses vocal cues and subtitles. |
| 4 | Persian | Partial | Revised colloquial exchanges, comments, uncertainty and fear, localized objectives, evidence and endings. Removed the unexplained 03:00 ending. Checked RTL rendering, mixed-script names, both menu flows and subtitle timing. Independent native editorial review remains open. |
| 5 | Architecture | Partial | Recessed wall caps, separate floors, new door profiles and hardware, spaced screening-room photos and a wired breaker with a moving lever. Tested clearance, supports, collision and culling across four levels, plus 50 rendered views. Extreme clothing and moving-prop contacts can still clip. |
| 6 | Interactivity | Partial | Every designated drawer, cupboard, fridge and switch was exercised, including empty storage. The TV, music box, gramophone, projector and darkroom can respond independently. Some shelves, small scenery and built-ins remain fixed. |
| 7 | Physics | Partial | Furniture slides or tips, dishes leave their supports, frames fall and fragile props leave shards. Impacts alert the hunter and briefly display a noise indicator. Damped fabric reacts to drafts and contact. Simplified collision volumes and bounded travel protect routes. |
| 8 | Randomness | Verified | Six fuse and nine key locations, five Nightmare battery packs, invoice, photograph, locket, reversible tallies, event variants and variable behavior. Exhaustive item and puzzle logic checks are separate from testing physical access to every slot. |
| 9 | Difficulty | Verified | Hard and Nightmare multiply hearing by 1.42 and 1.85, sight by 1.24 and 1.51. Power faults, darkness, pursuit, investigation, puzzle direction and guidance change. Nightmare inverts tallies, drains cells and keeps run data in memory. Verified all modes, death and preservation of a previous Hard save. |
| 10 | Inventory | Partial | Item icons, names, evidence, notes, replay and stills. First-person light, phone and camera have grip geometry and sway. A separate full-body rig holds equipment in the mirror. Finger and cuff seams can be visible up close. |
| 11 | Broadcast and recording | Verified | Offline comments, fluctuating audience, red unread indicator and manual phone. Camera checks sight, aim, floor and distance up to 7.4 m. The LCD and tape share actual camera frames before the hands and interface draw. Both evidence stills survive replacement of the tape. |
| 12 | Arman | Partial | Walking, driving, eye contact, gestures, fear, departure and hand-to-door alignment. Tested navigation and sampled the exit trajectory. The gate-to-seat path is an authored curve. The procedural rig still shows stiff fingers, shoulder transitions and limited facial expression. |
| 13 | Witness | Partial | Veil, asymmetrical features, altered jaw and posture, pursuit, projected doubles, shriek, sob and laugh. Reviewed the rendered [wardrobe visitor](design/8.0/r3/visitor.jpg) and close attack. Hair strips and facial deformation can read as stylized. |
| 14 | AI | Verified | Patrol, hearing, sight, observation, tracking, interrupted pursuit, searches, hiding memory and unseen relocation. Navigation and encounter tests include stairs, walls, doors, displacement and the final run. Unusual prop arrangements remain a risk. |
| 15 | Power | Verified | 21 switches, room cuts, warning cues, darkness pressure, breaker outage and reset on each difficulty. A silent event can lower the mix independently of illumination. |
| 16 | Light | Verified | Sustained direct light can slow pursuit temporarily. Distance, resistance, attack proximity and the final chase limit protection. Tested drain, replacement and a lit Nightmare hiding place. |
| 17 | Hiding | Verified | Wardrobes, beds and tables have broad interaction areas and restricted views. All 23 positions passed on each difficulty. The lamp shuts off automatically on Normal and Hard. Nightmare requires manual control. Tested HUD access, a visitor and cancellation on pursuit. |
| 18 | Psychological horror | Partial | The music box answers from behind, the disconnected TV reacts to filming, a negative moves between exposures and a visitor can appear behind the slats. Gaze, history, location and chase state gate encounters. The effect on first-time players needs playtesting. |
| 19 | Jumpscares | Partial | Portrait attack, false rush, close pursuit, reflection, camera interference and an ending apparition. The portrait strike uses a short window inside sustained filming. Reduced effects limit motion and flashing. Pacing on slow phones remains open. |
| 20 | Sound | Partial | 44 local MP3 assets, seven footstep surfaces, occlusion and floor filtering, close vocal effects, chase layers, reverb, limiter, interruption recovery. Tested decoded buffers, recovery and continuous mixer output. Device speaker, Bluetooth and actual iOS interruptions remain untested. |
| 21 | Mansion | Partial | Worn plaster, wallpaper, damaged wood, rugs, debris, fixtures, clothing, [darkroom](design/8.0/r3/developing.jpg), projector and studio evidence. Some layouts and materials repeat. |
| 22 | Exploration | Verified | Short goals, no marker pointing at randomized items, chapter-only Nightmare guidance. Both camera sites support a complete escape. |
| 23 | Story | Partial | A challenge at the gate leads to the 1927 fire, the photographer's cover-up, Mina's letter and the missing image of Rana. Evidence unlocks further choices. Physical events drive the investigation. Some exposition remains in notes and subtitles. |
| 24 | Endings | Verified | Three different evidence-dependent sequences and numbered results. All reached in the rendered survival suite. See the spoiler section. |
| 25 | Interface | Partial | Preserved the estate artwork. Revised menus, selection, controls, prompts, inventory, subtitles, notifications, loading, pause and result screens. Layout and tap checks passed. Real-device legibility, comfort and cutouts need review. |
| 26 | Landscape | Verified | Orientation lock where supported. A rotate overlay, paused game updates and cleared input protect portrait play. Chromium and WebKit tests cover small, large and rotated windows. |
| 27 | Credits | Verified | The game credits 2007 Studio. Source and offline packages retain model, engine and font notices. |
| 28 | Platforms | Partial | Web, single-file HTML, preview APK, Windows x64, universal Mac and the two-target Xcode project were built. Native installation, signing for distribution and runtime tests on those devices remain open. |
| 29 | QA | Partial | 98 Node tests, 19 Chromium jobs, WebKit and separate platform builds. Detailed scope below. Scripted routes and emulation leave human and sustained device testing outstanding. |
| 30 | Delivery | Partial | The playable preview is isolated. The performance and qualitative acceptance gates below remain open. No stable promotion. |

### Corrective brief

| # | Area | Status | Change and acceptance evidence |
| --- | --- | --- | --- |
| 1 | Continuous movement | Verified | A 34 m section beyond the fog repeats until the sixth line advances. The street has 18 blocks. Wheel rotation, wipers, engine and driver continue independently. The car then approaches and brakes. `road_loop.py` held each of six lines for 20 simulated seconds and checked forward motion on every update. `survival.py` checked automatic arrival and the opening passenger door. |
| 2 | Audience | Verified | A run starts with 3,900–6,799 viewers. Story events change the target. Fifteen handles, 28 asides and situational comments populate the offline feed. Unread messages mark the button. Only the player raises the phone. The stream clock, audience and recent messages survive arrival and resume. Tested with `road_loop.py` and `story.py`. |
| 3 | Impact physics | Partial | Three tables slide, five chairs and three stools can tip. Fifteen place-setting and decorative pieces, twelve frames and seven loose cups respond to impacts. Weight, drag, velocity, support, breakage and sound affect the outcome. Tests cover hearing, moving collision and hiding areas, sleeping bodies and checkpoint recovery. Larger cabinets and some set dressing remain fixed. |
| 4 | Cloth | Partial | Drapes and 22 weighted panels cover the shower, coats, towels and bedding. Folded geometry bends with contact, drafts and disturbances. Dynamics checks exercise deflection and relaxation. This approximation lacks general cloth self-collision and can intersect other objects. |
| 5 | Doors | Partial | Standard interior leaves changed from 1.62 to 1.08 m wide with a 2.18 m height. The entry is 1.42 m wide and the vault 1.28 m. Revised jambs, wood, latches, hinges, thickness, swing and layered wood and metal sounds. Architecture, navigation and rendered checks cover all 18 hinged doorways. Free movement after every possible collision has not been exhaustively tested. |
| 6 | Screenshots | Verified | See the four findings above. The checks use active visibility, reticle selection and collision. Other rooms were inspected in `views.py` captures. The fixes apply to the reported cases. |
| 7 | Departure | Partial | Arman faces the player at the gate, breathes, gestures, walks around the bumper, opens the car, turns, lowers into the seat and pulls the door shut. The arm solver follows the hinge through both grips. Path samples and rendered poses cover this sequence. Some articulated transitions still look mechanical. |
| 8 | Filming | Partial | The 11.52 s gate scene cuts between [Arman](design/8.0/r3/arman.jpg) and [the player](design/8.0/r3/self.jpg). Knocking, opening, a passing shadow and a slam affect the shot. For the unchanged camera controls, see the R2 [finder](design/8.0/r2/viewfinder.jpg), [first LCD frame](design/8.0/r2/actual-lcd.png), [turned camera](design/8.0/r2/second-lcd.png) and [journal image](design/8.0/r2/journal-capture.jpg). The local replay stores up to 15 s at 320 × 180 and 3 fps, without audio. It is a game mechanic and never contacts a streaming service. |
| 9 | Portrait attack | Partial | At about 1.02–1.44 s of the 1.56 s recording, the [Witness advances](design/8.0/r3/strike.jpg), interrupts the image and disappears. Lights, sound, the camera and the protagonist respond. Direction tests cover the strike timing and recovery. Emotional impact and wall-clock pacing on phones remain open. |
| 10 | Action and story | Partial | The gate moves, a cup physically falls upstairs, the darkroom image changes and a hidden visitor can approach. The cup is simulated once across checkpoint restores. The projector and evidence require player actions. Some backstory still depends on reading. |
| 11 | Player and mirror | Partial | An original face, hair, eyes, clothing and articulated body appear in the reverse shot and [mirror](design/8.0/r3/reflection.jpg). The mirror now uses an off-axis camera clipped at the pane. Avatar posture and held equipment follow play. Tests check both floors and both shoulders as well as standing, crouching and oblique projection. The reflection pass stops when the pane is outside the camera view. Inspect the cuffs, fingers and reflections at close range during device review. |
| 12 | Horror mix | Partial | New oak, scrape, shriek, sob and laughter recordings join breath, whisper, pursuit and footstep layers. The laugh follows the wardrobe visitor leaving at 4.96 s. A chase can cancel the cue. Spatial falloff, room filtering, silence and the limiter shape the mix. Timing and decoding passed. Headphone and phone speaker reviews remain open. |
| 13 | Interface | Partial | Preserved the background. Compare the [English](design/8.0/r3/menu.jpg) and [Persian](design/8.0/r3/persian.jpg) menus. Smaller controls, opacity, size, aim sensitivity, icon and subtitle changes extend through play, pause, inventory and results. Tested several landscape sizes and portrait interruptions. Thumb reach and display cutouts need a handset. |
| 14 | Stuck movement | Verified in browsers | Track each pointer owner through moves, capture loss, cancellation, release, focus changes, overlays and rotation. Suppress a second synthetic WebKit action. Twenty three-contact interruption trials passed. A real iOS suspension or missed OS event still needs device testing. |
| 15 | Persian | Partial | Revised exchanges, chat, reactions, hints, labels and endings. R3 revisits the opening, spare fuse, farewell, phone comments and clue wording. See the [Persian](design/8.0/r3/fa-IR-sub.jpg) and [English](design/8.0/r3/en-US-sub.jpg) captions. Tested direction, text reveal, progression and mixed names. A native Iranian editor should assess colloquial authenticity line by line with the gameplay running. |
| 16 | Performance | Release blocker | Improved culling, distant meshes, rail instancing, contact shadows, reflection rendering and camera capture. Added on-device timing measurements. See measurements below. Neither the 60 fps target nor the 30 fps fallback has been demonstrated on an iPhone 13 Pro Max. |
| 17 | Inherited features | Partial | All 30 original sections appear above. Checkpoint, item, ghost, power, story, route, recording and ending regressions ran alongside the new checks. The remaining gaps stay open. |
| 18 | Quality | Partial | Inspected rendered scenes, moving shots and interface captures. Close-up anatomy, animation, repeated materials, horror pacing and phone responsiveness still need player feedback and refinement. |
| 19 | Verification | Partial | Full scripted campaigns, individual ending paths, visible captures, input, offline, storage and profiling checks ran. These leave continuous human playthroughs, long native sessions and physical device profiling outstanding. |
| 20 | Distribution | Partial | Work was checkpointed on `overhaul-8`. Only `preview-8/` changed in Pages commit `2e537c7`. The downloads include the complete project and test builds. Store signing, notarization and native run validation remain open. |

## What ran

The [web workflow](https://github.com/khatoneshan1-prog/va/actions/runs/53028489773) passed all 21 jobs at `d8a8388`, including 98 Node checks, 19 Chromium jobs and WebKit. Both [native build jobs](https://github.com/khatoneshan1-prog/va/actions/runs/53028489729) passed. Browser tests use the production bundle for offline and upgrade checks. For repeatable scene and campaign checks a separate instrumented build exposes controls unavailable in the delivered game.

### Routes and choices · spoilers

The route scripts steer the player at 30 updates per simulated second with collision, pursuit and interactions enabled. They skip GPU drawing for long stretches, use scripted decisions and can retry from permitted checkpoints. Their durations measure simulation time under that strategy. They do not predict a first playthrough.

| Difficulty | Second camera | Distance | Simulated time | Stages retried on successful run |
| --- | --- | ---: | ---: | --- |
| Normal | Salon | 352 m | 135 s | 8, 10, 12 |
| Normal | Dining room | 336 m | 147 s | 10, 12 |
| Hard | Dining room | 332 m | 123 s | 12 |
| Nightmare | Dining room | 318 m | 112 s | None |

* `walk.py` and `challenge.py` reached the car through stages 0–13. Nightmare streams 1483, 56, 1 and 23 ended in capture at stage 9. Hard stream 1483 ended in capture at stage 10. Stream 56 finished Hard with one retry. These deaths near the attic warrant a human fairness check. The winning Nightmare run used seed 1982 and stream 95. `escape.py` repeated both final approaches at 24, 30 and 60 Hz.
* `survival.py` exercised 50 storage and switch interactions and all 23 hiding places per difficulty. It checked battery drain, breaker behavior and death without overwriting a Hard checkpoint during Nightmare. Nightmare cannot resume its own run.
* The ending tests set up the required late-game conditions, perform the interactions and render the consequences. **The passenger** cuts the feed and reveals the back-seat presence. **On the record** broadcasts the developed photograph and leads to the press clipping. **In her own name** uses the receipt, locket and recording to restore the identity. These were separate from the accelerated routes.
* `pickups.py` collected all 75 tested item and location pairs and exercised audio recovery. `runs.test.js` enumerated 92,664 arrangements each for Normal and Hard and 23,351,328 for Nightmare in logic tests. This does not imply millions of playthroughs. Seed and tally tests separately cover random selection and puzzle direction.
* The R3 browser jobs yielded 132 screenshots. The review ZIP includes these and matching poses from before and after the renderer changes. The [motion review](design/8.0/r3/motion-spoilers.mp4) contains sudden horror imagery and sound. It assembles 112 individually rendered WebGL frames with a separately timed Web Audio mix using the game's own recordings and mixer. It includes the mirror encounter, portrait strike and Arman getting into the car. It omits the HTML interface and CSS filters. The 640 × 320, 10 fps, 11.2 s clip demonstrates the poses and cue order. The frames were stepped manually and the soundtrack was rendered offline.

### Timing, input and memory

The following results come from cloud Linux browsers. Chromium used software rendering with SwiftShader. WebKit used a desktop automation build. No physical phone was connected.

| Preset | Internal frame at 960 × 540 CSS pixels and DPR 3 | Shadow map | Warm median with forced pixel readback |
| --- | --- | --- | ---: |
| Low | 1173 × 660 | Off | 3,883 ms |
| Medium | 1920 × 1080 | 1024² | 11,126 ms |
| High | 2560 × 1440 | 2048² | 22,836 ms |
| Ultra | 2880 × 1620 | 4096² | 33,061 ms |

* `phone_report.py` loaded the actual Pages export in a touch-enabled 736 × 344 Chromium window with no QA hooks. It toggled the flashlight twice, checked the timing report against the canvas and rotated the screen before resuming. [Persian with adaptive sizing](design/8.0/r3/timing-fa.jpg) reached 632 × 295. [English at fixed resolution](design/8.0/r3/timing-en.jpg) used 736 × 344. Both measured only 0.2 FPS during a very slow software-rendered entrance sequence. The two input samples per run are insufficient for a latency estimate. These pictures show the expanded scrollable panel.
* `quality.py` disabled adaptive sizing, confirmed multisampling and observed no GL errors. Forced readback waits for all pixels and is especially expensive in software. The table reports test configurations. The in-game counter is the appropriate source for the actual current size on a particular device.
* In a separate 568 × 304 idle run, `continuity.py` rendered 46 frames in 45.357 s, about 1.01 fps. The longest frame took 1,310.5 ms. The simulation advanced only 4.14 s because long frame deltas are capped. Across 446 sampled audio blocks, 45.31 s of audio had no measured gaps, suspension or silent blocks. The additional 9,000 simulated updates omitted drawing. The software renderer is too slow for comfortable play.
* The longer pause summary captured 57.8 seconds including setup frames, 0.9 FPS, a median of 959.8 ms and P95 of 2,721.5 ms. The fixed-size readback runs took longer than the earlier R2 samples on all four presets. In the separate idle test the browser delivered more frames. Different hosted runners and the small sample size prevent a reliable speed comparison. No sustained mobile frame-rate claim follows from either result.
* Six instanced groups share 453 stair balusters. The lower-detail mesh uses 20 triangles beyond 6.4 m. R3 separates trim crossing a room opening from the rest of the room and confines each chandelier to its own bounding box. It also draws the sky behind opaque objects, avoids color writes in depth-only passes and transforms normals correctly under nonuniform scaling.
* `touch_stress.py` simulated 18,000 updates over ten game minutes without GPU draws in 7,857.3 ms, averaging 0.437 ms per update. JavaScript heap samples after garbage collection were 10,961,956, 11,237,268 and 11,234,308 bytes. They exclude GPU and total process memory. Touch trials covered movement, looking, secondary actions and releases during interruptions.
* `webkit.py` exercised touch, Persian, reduced motion, recording, pause and rotation with 844 × 390, 390 × 844, 667 × 375 and 932 × 430 viewports. A desktop browser cannot establish sustained thermals, input latency, browser memory limits or iOS interruption behavior.

### Matching views before and after the rendering changes

These paired local Chromium samples used the same route, camera positions, Low preset, fixed 664 × 316 buffer, MSAA and no shadow pass. Both include the reflected scene where active and exclude the held item. The baseline uses the R2 renderer. The second sample was taken at the R3 renderer checkpoint before the last dialogue and meter changes. The final workflow independently checked the straight-on reflection at 848 × 382 and measured 111 calls and 135,100 triangles, including 71 calls in the reflected scene.

| Camera | Draw calls before → after | Triangles before → after | Fewer triangles |
| --- | ---: | ---: | ---: |
| Facing the mirror · [before](design/8.0/r3/before-mirror.jpg) / [after](design/8.0/r3/final-mirror.jpg) | 384 → 110 | 598,590 → 131,771 | 78.0% |
| Facing away | 117 → 60 | 234,022 → 78,212 | 66.6% |
| Foyer · [before](design/8.0/r3/before-hall.jpg) / [after](design/8.0/r3/final-hall.jpg) | 124 → 125 | 230,616 → 203,056 | 12.0% |
| Dining table | 38 → 37 | 69,024 → 68,964 | 0.1% |
| Stair opening | 73 → 72 | 162,680 → 113,516 | 30.2% |
| Oblique upper mirror · [before](design/8.0/r3/before-oblique.jpg) / [after](design/8.0/r3/final-oblique.jpg) | 531 → 101 | 812,642 → 121,956 | 85.0% |
| Outside the gate | 151 → 151 | 173,664 → 169,860 | 2.2% |
| Salon · [before](design/8.0/r3/before-salon.jpg) / [after](design/8.0/r3/final-salon.jpg) | 155 → 91 | 272,068 → 153,822 | 43.5% |
| Porch | 165 → 166 | 318,676 → 303,220 | 4.9% |
| Darkroom | 121 → 65 | 221,090 → 94,650 | 57.2% |

The foyer and porch pay for one extra batch while submitting less geometry. The mirror texture width is 240, 352, 480 or 640 pixels by preset with height set to 1.27 times the width. The projection uses the physical extent of the glass, so this resolution covers the pane itself. The interior rooms retain their ceilings and the same lighting. Reviewing matched JPEGs outside the two mirror views showed mean absolute per-channel differences of at most 0.03 on an 8-bit scale. These ten angles cannot exclude every possible visibility defect.

### Updates and platforms

`pages.py` reopened all three paths on one local origin with networking disabled. The 6.0, 7.0 and R3 workers held 39, 68 and 78 entries respectively. Saves, tapes and preferences stayed separated. The R3 cache is `av8-preview-998c58fd9716cf`.

`preview_upgrade.py` ran twice. Chromium created a Persian save and an actual recording in the first public 8.0 preview at `42537f7` and separately in R2 at `7961a9d`. In each case it installed R3 at the same local URL, waited for all 78 cached resources, closed the old tab and reopened offline. Both resumed the stage 0 checkpoint with the same name, seed, inventory, notes, doors, language and quality. The R2 test also compared stored furniture and comment history. Earlier recordings were byte-identical and a frame decoded at 320 pixels wide. This cannot guarantee retention of browser storage on iOS.

| Build | What was verified | Use and limitations |
| --- | --- | --- |
| Pages | Separate storage prefix `av8-preview.`, scope, app identity and cache. The previous stable and development exports are outside the diff. | Use the link at the top of this report. Browser tabs and installed web apps can have independent stores. |
| Web ZIP | 79 runtime files match the built source. | Serve over HTTPS or localhost on a dedicated origin. The raw build retains the historical `villa5.` namespace. Use the Pages export when sharing an origin with older versions. |
| Offline HTML | Embedded assets and scripts checked. Chromium loaded the standalone build offline and recorded a clip with no external requests. | Open the entire HTML file in a WebGL 2 desktop browser. Persistence on file URLs depends on the browser. |
| Android | The separate `studio.s2007.abandonedvilla.preview8` package passed alignment, APK v2 and v3 verification and comparison of 78 embedded files. | Android 8 or later with recent WebView. A temporary preview certificate keeps release credentials private. Android may reject installation over an older preview. Uninstalling an older preview erases its local progress. Use the browser to keep that install intact. |
| Windows | Compiled on Windows. The x64 ZIP contains Villa.exe, the WebView2 loader and the same HTML as the standalone download. | Extract the whole ZIP. Requires Windows 10 or 11 x64, .NET Framework 4.8 and Edge WebView2. Unsigned executable. |
| Mac | CI compiled the SwiftUI app for Intel and Apple silicon, checked both architectures and verified the ad hoc signature. Compared the embedded HTML byte for byte. | macOS 13 or later. Gatekeeper may block this unnotarized test build. |
| iPhone and iPad | Both Xcode targets built on macOS. The generic iOS device target compiled with code signing disabled. Checked the project and game resource. | Use Xcode 16 or later for iOS or iPadOS 16+. Choose a signing team and unique identifier. No signed IPA or provisioning profile is included. |
| Source | The repository includes game code, assets, licensing notices, platform code, browser tests, workflow definitions and reviewed frames. | Use Node 22 or later and `npm ci`. Upgrade tests also require repository history. The ZIP excludes private keys, local SDKs and Git metadata. |

### Before stable release

1. Run the public preview on the physical iPhone 13 Pro Max in Safari and from the Home Screen. Compare Low, Medium and higher settings, including adaptive resolution. Record actual pixels, median and P95 frame times, input delays, memory, audio gaps and thermal behavior through a full session. Include mirror, wet street, pursuit, live camera, lights, power cuts and repeated pause, rotation and suspension. Aim for 16.7 ms at 60 fps or a consistent 33.3 ms at 30 fps.
2. Complete uninterrupted human runs on every difficulty. Review first-time navigation, fairness, clues, safe hiding, dread, scares and all three choices. Recheck the phone screenshot positions and mixed touches on hardware.
3. Review spoken-style Persian and subtitle timing with a native speaker. Evaluate close-up hands, expression, shoulder transitions, cloth contacts and effect timing at actual playback speed.
4. Install and exercise each native build on its target system, including audio interruption, offline startup, resume and update. Keep signing material outside source control. Preserve the stable paths until release criteria are met.
