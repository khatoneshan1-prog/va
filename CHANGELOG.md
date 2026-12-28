# Abandoned Villa 6.0 — Horror Overhaul

2007 Studio · Changes since 5.0.0-rc.1

The five chapters, the two filming locations, the glass negative puzzle and the escape to Arman’s car remain connected in one campaign. The game still uses the original package name and save namespace.

## The people in the villa

- Arman (آرمان) has a sculpted face with animated brows, eyelids and jaw. His new model has layered hair, ears, a fitted jacket, stitched pockets, a camera strap, articulated limbs, fingers, cuffs and boots. He glances around, pauses when startled, raises his arms as tension rises and leans into a run.
- The Witness has a separate face texture, recessed eyes, a moving jaw, layered hair and strips of gauze. Her longer forearms, curved fingers, torn skirt, uneven head movements and reaching attack distinguish watching, stalking and pursuit.
- Both walkers use distance travelled for stride and foot contact. A character waiting at a blocked door no longer keeps walking in place. The hunter can choose a fresh patrol destination between floors.

## Room by room

- Rain crosses a textured night sky above the gate. The drive ends with a look toward a second-floor light. The gate now has two independently colliding leaves, and the grounds have ironwork, wet patches, broken branches, ivy and tall grass.
- The entrance hall has a suspended chandelier, portraits, worn panelling and a pendulum clock. The interior handle disappears when the house seals itself. The hallway clock stops at the time associated with the stream.
- Davoud’s study holds a brass bellows camera and loose prints. The dining table has crockery and cutlery. The kitchen has glass bottles, knives, stacked dishes and worn cabinetry.
- Upstairs, coats hang by the landing and a music box sits between the twin beds. Both bathrooms use a reflected second view of the room.
- In the attic, clipped prints, torn negatives and reels surround the glass plate. In the basement, conduits lead to the fuse box. The screening room contains a threaded projector, two turning spools, a flickering print and the empty chair from the newspaper story.

## Encounters and sound

- Looking into a bathroom mirror can reveal a presence in the glass. Small framed photographs change when the player looks away. A wind-up bird plays a phrase whose final note comes from behind the listener.
- Chapter cues, hiding, standing still and using the camera influence the timing of footsteps, breath, knocks, whispers, moving doors, intermittent light, silence and brief figures. A separate apparition can rush forward without teleporting the actual hunter. Pursuit takes priority.
- Fifteen local audio files include twelve new recordings. Footsteps vary with wood, soil, grass, gravel, wet ground or stone. The player, Arman and the Witness use different pitch, pace and dynamics.
- The mix follows the listener, with positional falloff, a stereo room impulse, a longer basement tail, filtered sound in hiding, heartbeat, weather, engine, projector noise and an adaptive score. Music, effects and master volume are adjustable.

## Controls, camera and story

- English and Persian conversations connect the player’s public promise with Arman’s private one. Updated notes, speaker names, prompts and objectives explain how the recording camera reveals evidence. Persian text uses Vazirmatn with right-to-left layout.
- The wardrobe mask and under-bed shading sit below the objective, reticle, prompt and touch controls. The view moves into cover, with limited look angles. Hiding in sight of the Witness remains dangerous.
- Door prompts, sight and collision follow the moving panel. A blocked closer reopens. A blocked opener waits. Gates, locks, hinges and latches have distinct cues. Stamina drain follows actual running distance.
- The journal plays the most recent 15 seconds of sampled in-game footage. Pause, resume and scrub controls work in both languages. Shorter clips are attempted when local storage fills up. The recording is silent and uses no device camera or microphone.
- The movement stick has a dead zone and supports independent look input. The HUD and canvas follow the same measured screen size when WebKit rotates. The reduced-effects setting defaults to the system motion preference and limits flashing, handheld sway and attack shake.

## Rendering, saves and builds

- New local WebP textures cover faces, cloth, paintings, windows, doors and sky. The renderer batches geometry, packs normals and colour attributes, skips distant sections, scales resolution with frame time and uses a flashlight depth pass on Medium and High.
- Save validation covers position, stage, filming location, collected objects, notes and door states. Previous objective checkpoints provide a fallback for corrupt data. Old door booleans remain readable and 6.0 saves also retain swing directions.
- The web build caches the complete game. The standalone HTML embeds fonts, images, JavaScript and audio. The Android package bundles the same production content and retains its previous signing identity.
- Automated checks cover routes, actors, encounters, both escapes, camera playback, localization, offline recovery, screen rotation and package contents. See [test results and limitations](TEST-RESULTS.md).
