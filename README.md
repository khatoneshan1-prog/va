# Abandoned Villa 7.0 · Development build

*Some promises should never be made.*

A five-chapter first-person horror game from 2007 Studio. English and Persian are available from the title screen. Contains frightening imagery, flashing lights and sudden sounds. Settings includes an option to reduce flashing and camera shake.

**This branch contains 7.0.0-dev.1.** The [live game](https://khatoneshan1-prog.github.io/va/) and [stable downloads](https://github.com/khatoneshan1-prog/va/releases/tag/v6.0.0) remain on 6.0. Use a separate browser origin when testing this branch so its checkpoints and offline cache stay separate.

![The stair hall in the development build](design/7.0/foyer-lit.jpg)

[Changes](CHANGELOG.md) · [Verification and limitations](TEST-RESULTS.md) · [Rendered views with spoilers](design/7.0/) · [Development checks](https://github.com/khatoneshan1-prog/va/actions?query=branch%3Arebuild-7)

## Playing

Use headphones at a comfortable volume and a WebGL 2 browser with Web Audio. Landscape gives the widest view. The build identifier is **V 7.0 • DEVELOPMENT**. For offline use from an HTTPS host, open the game online and wait for the dot next to the version. On iPhone, use Safari and Share → Add to Home Screen, then open the installed copy online once. Closing all game tabs lets a new cache take over. Browser storage eviction or clearing site data removes local progress and may require another download. The Android preview bundles the game.

| Action | Touch | Keyboard and mouse |
| --- | --- | --- |
| Walk and look | Left joystick and drag in empty space | WASD and drag or arrow keys |
| Interact, inspect or hide | Hand or center prompt | E or Space |
| Reveal or advance dialogue | Tap the subtitle | Enter or Space |
| Sprint | Runner toggle | Hold Shift |
| Crouch | Crouching figure | C |
| Flashlight | Torch | F |
| Record | Video camera | R |
| Journal and footage | Bag | I |
| Pause and help | Pause | Esc |

Tap once during the reveal to show the full line, then tap to advance. Hold a line during exploration to skip the exchange. Cinematics have a separate Skip control. To read hands-free, enable **Advance dialogue automatically** in Settings. With subtitles off, dialogue advances on its own and the vocal cues still play. The game continues moving during exploration dialogue. Pause if you need to step away.

Keep the crosshair on a subject while recording. The journal stores the latest short sampled clip, up to 45 silent frames at three frames per second, taken from the game view. Tap Pause or drag the time slider to inspect a frame. The journal keeps separate stills for the portrait and glass negative when storage allows. No microphone or physical camera is used. Closed wardrobes and the edges of beds offer cover. Break sight first.

The game checkpoints after each objective and keeps the previous objective as a fallback. It also reads compatible 5.0 checkpoints. A safe pause can update the saved position. New Game replaces the checkpoint after confirmation. The settings and save live in the current browser profile. Browser, installed web app and Android saves can be separate. Use the same origin and profile when continuing.

## Building the web version

The root contains the compiled distribution for GitHub Pages. No server-side game logic, account or CDN is needed. Use Node 22.14 or newer and Python 3 for local testing.

```sh
npm ci
npm run build
npm test
python3 -m http.server 3178 --bind 127.0.0.1
```

Open http://127.0.0.1:3178/ in a browser. Use localhost or HTTPS for offline caching. Opening an HTML file directly can block texture and sound loading. Run the build again whenever source files or assets change. Commit the regenerated game.js and sw.js together.

For the single-file build, run `node standalone.mjs /path/to/Abandoned-Villa-7.0-dev.html`. This embeds the game engine, audio, artwork and fonts. Open that copy in a browser that runs JavaScript from local files. On iPhone, use the HTTPS link because Files previews can restrict JavaScript.

### Browser checks

Install Python Playwright and start the local server above. Set CHROMIUM to the browser executable if it differs from /usr/bin/chromium. The WebKit test uses Playwright’s separate WebKit browser with a display and WebGL 2.

```sh
mkdir -p ../scratch
node tests/playthrough.mjs
python3 tests/walk.py
python3 tests/escape.py
python3 tests/story.py --high --shots
python3 tests/dialogue.py
python3 tests/conversations.py
python3 tests/offline.py http://127.0.0.1:3178/ --shots
node standalone.mjs ../Abandoned-Villa-7.0-dev.html
python3 tests/standalone.py ../Abandoned-Villa-7.0-dev.html
VILLA_BROWSER=chromium python3 tests/webkit.py
LIBGL_ALWAYS_SOFTWARE=1 xvfb-run -a python3 tests/webkit.py
```

Run the checks in a second terminal. The test scripts write to a sibling scratch directory. The private playthrough bundle adds controlled camera poses, time steps and interaction assertions. It stays outside the game directory. The story check places the player at interaction points, advances the cinematics and triggers detection. Navigation tests run separately against the real collider layout. The offline check uses the production JavaScript and browser touch events. The walk test uses continuous movement and AI with rendering disabled during the simulation. The escape test varies the simulation step. Neither test establishes phone frame rates or human chase difficulty.

For a separate upgrade test, run `python3 tests/upgrade.py` with Python 3.12 or newer in a clone containing the `v6.0.0` tag. It serves both versions on a temporary loopback port and opens a fresh Chrome profile. It creates an old checkpoint and recording, verifies the new service worker waits, then resumes and replays the clip offline. No existing browser profile or live site is used.

For art review, run these additional commands separately with the server running. Images are written to `../scratch/v7/views`. Start a fresh browser for each line so a scripted encounter does not affect a later shot.

```sh
python3 tests/views.py rooms doors
python3 tests/views.py drive car face
python3 tests/views.py recheck lamp spirit fixtures
python3 tests/views.py hiding
python3 tests/views.py darkroom cues
python3 tests/views.py equipment
python3 tests/views.py signal
python3 tests/views.py parlour
python3 tests/views.py film glass
python3 tests/views.py cupboard evidence
python3 tests/views.py parting
python3 tests/views.py ending
```

## Android preview

Set ANDROID_HOME to a local SDK with platform 35 and build tools 35.0.0. With JDK 17 or newer, run `bash android/preview.sh`. This builds `Abandoned-Villa-Preview.apk` using a fresh temporary identity and package `studio.s2007.abandonedvilla.preview`. It can sit alongside 6.0. Different preview signatures may require uninstalling an earlier **preview** and losing its local progress. Keep the stable app installed.

## Android and Myket

The native shell uses an isolated WebView origin backed by bundled assets. Its package ID is `studio.s2007.abandonedvilla`. The current minimum is API 26 with a modern WebView supporting WebGL 2. Target SDK is 35. No internet, camera, microphone, location or storage permission is requested.

To rebuild, set ANDROID_JAR to the Android 35 platform android.jar file and BUILD_TOOLS to the 35.0.0 build-tools directory. Use JDK 17+ with javac, or point ECJ at an Eclipse Java compiler JAR. Set VILLA_STORE to a private PKCS12 keystore and VILLA_PASSWORD_FILE to the corresponding password file. Keep both outside source control. The key password must match the store password. Use the same key and increment android:versionCode for updates.

```sh
bash android/package.sh /absolute/path/Abandoned-Villa.apk
```

The script compiles, aligns, signs and verifies the APK. The signing identity must be retained for all future updates to this application ID. Before store submission, confirm the package ID, signing custody and current Myket requirements. Test on physical devices, prepare the Persian store listing and screenshots, confirm age classification for horror and publish the privacy disclosure. No Myket listing has been submitted.

## Changes and scope

The 7.0 branch retains the campaign and save format from 6.0. V1 and the original playtest are retained. The [5.0 standalone](https://raw.githubusercontent.com/khatoneshan1-prog/va/v5.0.0-rc.1-files/downloads/Abandoned-Villa.html) can be saved and opened separately.

1. Arrival includes the passenger-seat drive, courtyard, companion, power repair and choice of filming base.
2. Something Is Wrong introduces the viewfinder, portrait and camera traces.
3. Alone adds the departure, pursuit, sound investigation, limited stamina, hiding and retry.
4. The Villa’s Secret connects a letter, photograph, negative and hidden screening room.
5. Midnight ends with a broken promise, escape and a final car sequence.

The estate and vehicle combine custom surfaces, modeled fixtures and batched geometry. Arman has a skinned head and neck, articulated body and fitted hands. The Witness uses a separate rig, veil and moving jaw. Lighting uses a custom shader, texture-derived relief, contact shading and a shadow depth pass on Medium and High. Geometry is merged into spatial batches. Graphics quality sets the resolution ceiling, with additional adaptive scaling. The bathroom mirrors use a second camera close to the glass. Window views are textured. Dialogue uses timed word reveals and indistinct vocal performances with subtitles. Wind, impacts, footsteps, engine and music use Web Audio alongside bundled audio. This is a compact campaign. Physical iOS and Android stability, store readiness and sustained 30 FPS have not been established.

## Credits and assets

2007 Studio. Arman uses modified MakeHuman and MPFB geometry under CC0. The sofa and armchair adapt models by Eric Chadwick for Wayfair under CC BY 4.0. See [model credits and modifications](assets/Models-LICENSE.txt) and [the mesh conversion script](art/models.py). Three.js including RoundedBoxGeometry, Reflector and BufferGeometryUtils is distributed under the MIT license in assets/Three-LICENSE.txt. The fonts Cinzel, Barlow Condensed, IBM Plex Mono and Vazirmatn are distributed with their respective license files in assets/fonts. The title artwork, surface atlases, portraits, faces and sky were created for this project with OpenAI image tools. The sound library includes generated room tone, weather, footsteps, hinges, music and creature sounds. Alternate art in design/ is retained for development and omitted from runtime packages. The application uses no asset downloads from external services.
