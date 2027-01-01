# 2007 Studio · 8.0 correction log

[Current R4.1 checklist and results](REPORT-8-R4.md) · The intake tables and early work log below describe earlier checkpoints.

The baseline is the playable 8.0 preview at e685d26 and the saved development branch at 6d92261. This audit compares the original 30 sections and the follow-up 20 sections with that game. The four phone screenshots supersede the earlier assessment of the stairwell, frames, door access and companion. This document is also the resume checklist. Tests of a subsystem do not establish artistic quality or physical device performance.

## Original specification at intake

| Section | Starting status | Evidence and remaining work |
| --- | --- | --- |
| 1 Graphics | Partial | resolution presets, adaptive sampling, MSAA, depth maps, Fresnel materials, room AO and mirror pass in render, mesh and quality. Large shadow redraws, static detail, limited LOD, wrong vertical culling, no phone timing. |
| 2 Arrival | Broken | drive ties the red light to line four and clamps the road. Manual reading needs an endless route. Boarding missing. |
| 3 Named dialogue | Partial | names, murmurs, word reveals, automatic cancellation and optional manual advance work. Some cues depend on the wrong physical events. |
| 4 Persian | Insufficient quality | bilingual coverage and RTL present. Stilted dialogue and chat need rewriting and in-context review. |
| 5 Architecture | Broken | cap fix addresses floor overlap. visibility.js hides intact ceilings. Frame at 7.7 overlaps upper wardrobe. Dining door swings into a chair. Vault photographs spaced but need another visual pass. |
| 6 Interactivity | Partial | functional storage, fridge, drawers, record player, TV and switches. Most furnishings baked solid. |
| 7 Physics | Partial | 12 frames and seven cup impacts. Fixed paths. Missing chairs, tables, dishes, different weights and fabric types. |
| 8 Randomness | Partial | runs.js separates key and fuse pools, cells and documents. Verify accessibility after changes. |
| 9 Difficulty | Partial | distinct AI settings, checkpoints, hiding and power. Replay all modes after geometry changes. |
| 10 Equipment | Insufficient quality | inventory and first person kit present. Thumb obscures the grip and surfaces are flat. No third person representation. |
| 11 Streaming | Broken | broadcast.js uses 39–67 viewers, three repeated users, forces phone open. Recording uses a short local replay. |
| 12 Arman | Broken | hard-coded indoor destination, pose resets and no car entry. |
| 13 Ghost | Insufficient quality | procedural veil, mouth and damaged face. Weak portrait effect and limited vocal range. |
| 14 AI | Partial | hearing, chase, sight, relocation, search and floor changes. Needs dynamic obstruction and tighter-door tests. |
| 15 Electricity | Partial | 21 switches and breaker interference. Recheck lighting and avoidance of unintended blackouts. |
| 16 Flashlight | Partial | limited repulsion, drain and hiding rules implemented. Profile shadow pass and verify after changes. |
| 17 Hiding | Partial | table, bed and wardrobe actions and visitor present. Need mobile clearance around dining table. |
| 18 Psychological horror | Insufficient quality | mirror, negative, silence, television, music box and rush exist. Need directed physical disturbances and reaction. |
| 19 Jumpscares | Insufficient quality | portrait fades up, no directed attack. Need timing and reduced-effects check. |
| 20 Sound | Partial | surface banks, filtering, compressor, context resume and decoupled hush. Need new door and vocal layers and mobile profiling. |
| 21 Mansion | Partial | worn surfaces, debris, household and studio details. Expand physical dressing and cloth. |
| 22 Exploration | Implemented | no solution markers, short clues, chapter only on Nightmare. Preserve. |
| 23 Story | Partial | 1927 fire, optional development and gramophone routes. Challenge premise not shown in action. |
| 24 Endings | Implemented | three evidence-dependent outcomes, numbered cards and elapsed time. Recheck all paths. |
| 25 UI | Insufficient quality | preserve estate.webp. Replace oversized controls, presentation and setup. |
| 26 Landscape | Partial | rotate overlay, lock and suspension present. Check touch cancellation and safe areas. |
| 27 Credits | Implemented | studio-only credit in text.js, license notices packaged separately. |
| 28 Platforms | Partial | offline, PWA, APK, Windows, Mac and Apple projects. Native target validation incomplete. |
| 29 QA | Partial | many tests use poses and skip drawing. Need rendered sightlines, continuous routes and physical input events. |
| 30 Delivery | Partial | preserve earlier versions, verify corrected preview separately and document gaps. |

## Correction checklist at intake

| Section | Starting status | Acceptance check |
| --- | --- | --- |
| 1 | Broken | hold each subtitle, observe moving street, driver and wheels, brake only at destination |
| 2 | Broken | thousands of viewers, varied chat, notification only, manual phone control |
| 3 | Partial | bump furniture, topple chairs, break crockery, verify collisions, noise and sleep |
| 4 | Partial | wind, touch and supernatural response on curtains, towels, clothes, shower and bedding |
| 5 | Insufficient quality | realistic leaf, hardware and jamb dimensions, sounds, motion and every passage |
| 6 | Broken | reproduce all four screenshot locations with active culling and collisions |
| 7 | Missing boarding | turn to player, exit through gate, continuous approach, bend, sit, latch |
| 8 | Missing | actual reverse camera, two faces, live feed, event and investigation |
| 9 | Insufficient quality | short portrait strike, synchronized sound, distortion, disappearance and reaction |
| 10 | Partial | physically trigger and investigate sounds and changes |
| 11 | Missing | original full body, held equipment and working reflection |
| 12 | Insufficient quality | add vocal and movement range with spatial cues |
| 13 | Insufficient quality | new control and menu system, size and opacity, RTL, preserve artwork |
| 14 | Broken | repeated mixed touches and lost captures across interruptions |
| 15 | Partial | review Persian script, captions, hints and UI |
| 16 | Release blocker | profile rendering, memory, audio and input. Physical 13 Pro Max unavailable here |
| 17 | Partial | keep both lists, retest inherited mechanics |
| 18 | Open | judge rendered results and interaction quality |
| 19 | Open | campaigns, evidence routes, offline, timing and visual review |
| 20 | Open | push checkpoints, build and verify packages and isolated preview |

## Work log

* First correction pass removed the height rejection on structural batches, moved the offending landscape and dining suite, reversed the pantry swing at the dining room, rebuilt hardware and reduced interior openings to 1.08 × 2.18 m. New culling, cornice and passage checks passed in the 29-test architecture and navigation run. Input reset now catches lost capture at the window and interruption events. New door, chair, cry and scream sounds are included. Rendered review, furniture dynamics and interruption stress tests remain open.
* Second pass verified 20-second holds on all six opening lines, hundreds of metres of continuous travel and manual-only phone access in Chromium. New online-style chat stays local. Reviewed the reverse camera angles, gate disturbance, reflection, strike and departure. The first portrait shot exposed a reversed head orientation. Re-rendered after correcting it. The departure test now samples every frame including screen captures. The first test had accidentally included two frames of travel across capture boundaries.
* The third pass adds weighted fabric, furniture motion, separate dishes, physical noise, smaller controls, difficulty selection, localized dialogue and rendering changes. The architecture, navigation and overhaul subset passed 55 tests. A new impact test caught a missed sprint when pushing from a crouch. Fixed the contact threshold. Three dynamics and cloth tests passed. Full browser results pending. Hardware and native runtime validation remain open.

* Interruption recovery at 29cbc44 kept the uncommitted capture check and all 50 room and door renders. Inspected the ground and upper rooms, stairs, cellar, loft, exterior and doorways. Corrected the English sensitivity row. 85 checks passed before the culling pass. The old Nightmare steering trace ran into the narrower vault frame at x 0.52, z 5.58. Moved the test route inside the opening. Confirmed Hard exit with three earned retries. Nightmare retest pending. Three-contact input first failed on forced capture loss. Added a capture ownership check before applying movement. 20 input trials passed and 600 seconds of accelerated updates stayed in play with running audio. This local pass suppressed GPU draws. After garbage collection JS heap was 9,654,500, 9,936,560 and 9,933,092 bytes at the start, halfway and end.
* Added conservative culling for doors, storage, flexible materials and physics bodies. Static shell and mirror visibility remain separate. The first 18 structural and light checks passed. Verify complete campaign, updated rendered and audio numbers, localized menus, offline switching and native exports before updating the preview.

## R2 verification at 896cf60

Earlier pending checks above are historical. See [R2 acceptance and measurements](REPORT-8-R2.md) for all 50 sections and actual conditions.

- [x] Reviewed 50 room and doorway renders and all four reported views. Verified street motion through manual reading, reverse angles, mirror, strike, car entry, offline viewer continuity, position recovery and the live camera LCD.
- [x] 92 Node checks, 19 Chromium jobs and WebKit passed. Completed scripted campaigns on all difficulties, including a no-retry Nightmare escape. Exercised all three endings, storage, hiding, interrupted multi-touch, audio, power and legacy saves.
- [x] Packaged the web and offline builds, temporary-key APK, Windows, universal Mac and Xcode project. Both native compilation jobs passed. Confirmed isolated offline caches for 6, 7 and 8. Updated the earlier 8.0 preview with its existing saved recording and Persian settings and played the tape again offline. Pages update 7961a9d only changes preview-8.
- [ ] Physical iPhone 13 Pro Max frame time, memory, heat, long play, WebKit audio, controls and suspension. This blocks stable promotion.
- [ ] Native installation, runtime and platform distribution checks. Human campaigns, independent Iranian Persian review and qualitative assessment of animation, hand and cloth intersections, scares and late-game pacing.

## R3 verification at d8a8388

[Acceptance status for all 50 sections](REPORT-8-R3.md) · [Browser and Android checks](https://github.com/khatoneshan1-prog/va/actions/runs/53028489773) · [Native builds](https://github.com/khatoneshan1-prog/va/actions/runs/53028489729)

- [x] Replaced the mirrored camera projection, limited the reflection to the glass, revised lighting and reduced geometry in ten measured views. Checked both floors, crouching and oblique views, reflected hands and equipment. Reviewed 132 captures, including the reported architectural and companion problems.
- [x] Tested the mirror visitor, breath and sound cues, turning away and chase interruption. Revised English and Persian dialogue and added situational reactions and quieter comments. Verified the local timing meter, including pause and reset behavior.
- [x] Passed 98 Node checks, 19 Chromium jobs and WebKit. Completed scripted campaigns on all difficulties. Reached all three endings in separate scenarios. Verified interactions, controls, Nightmare save protection, audio continuity, and offline updates with recordings from both earlier 8.0 previews.
- [x] Matched the preview deployment at 2e537c7 to the tested export. Only preview-8 changed. Checked the APK, Windows, Mac, Xcode, standalone HTML and web package. Keep release credentials out of the project.
- [ ] Stable release remains blocked on physical iPhone 13 Pro Max testing. Measure sustained 30 or 60 fps, input, memory, heat, real audio and three-finger control behavior including interrupted play. Compare mirrored views, chase and recording on each preset. Software rendering here was too slow for real-time play.
- [ ] Check the public URL on hardware, install and play the native packages, review natural Iranian Persian with a native editor and play all routes uninterrupted. Check late-game pursuit fairness, hand and cloth intersections, facial animation, material repetition and the timing of scares. Continue to refine against those observations before stable release.

## R4 and R4.1 verification

[Acceptance status for all 50 sections](REPORT-8-R4.md) · [R4.1 workflow](https://github.com/khatoneshan1-prog/va/actions/runs/53142909003) · [Native builds](https://github.com/khatoneshan1-prog/va/actions/runs/53142909015)

- [x] Reduced hidden geometry at the entrance, checked twelve paired views and responded to sustained frame delays earlier.
- [x] Added a watched vessel encounter, a positional double rattle, airborne shards, a saved aftermath and a viewer response. Enlarged the bilingual phone and moved the grip clear of the last comment.
- [x] Checked a pursuit past the displaced dining table at three simulation rates and three difficulties. Used both moved hiding places and verified clear exits.
- [x] Tested all 52 fabrics. Rendered contact found a lighting failure on packed moving geometry. R4.1 keeps dynamic normals at full precision and checks their lengths during contact and at rest. Rechecked the hem at the tub.
- [x] 105 Node tests, 19 Chromium jobs, WebKit and both native builds passed at 117815f. Tested an offline upgrade with saves and recordings from each of four earlier 8.0 previews. Verified independent offline versions and all 79 Pages hashes at 12ea25c.
- [ ] Physical iPhone performance, interruptions and thermals, native runtime behavior, human runs, animation review and colloquial Persian review remain open. Keep the stable game separate.
