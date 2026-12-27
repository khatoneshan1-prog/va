# Abandoned Villa

*Some promises should never be made.*

A five-chapter first-person horror game from 2007 Studio. English and Persian are available from the title screen. This build is **5.0.0-rc.1**. Device acceptance testing is still open.

[Play the current browser build](https://khatoneshan1-prog.github.io/va/) · [Earlier V1](https://khatoneshan1-prog.github.io/va/v1.html) · [Original playtest](https://khatoneshan1-prog.github.io/va/prototype.html)

## Playing

Use a landscape display, headphones and a browser with WebGL 2 and Web Audio. On iPhone, open the Pages URL in Safari. To launch from the Home Screen, use Share → Add to Home Screen, open the installed copy online once and wait for the dot beside the version number. Leave the game open until caching finishes. The service worker saves the game shell, local fonts, texture atlas and sound files. Browser storage eviction or clearing site data removes local progress and may require another download. The Android package includes the game content.

| Action | Touch | Keyboard and mouse |
| --- | --- | --- |
| Walk and look | Left joystick and drag in empty space | WASD and drag or arrow keys |
| Interact, inspect or hide | Hand or center prompt | E or Space |
| Sprint | Runner toggle | Hold Shift |
| Crouch | Crouching figure | C |
| Flashlight | Torch | F |
| Record | Video camera | R |
| Journal and footage | Bag | I |
| Pause and help | Pause | Esc |

Keep the crosshair on a subject while recording. The journal stores the latest short sampled clip, up to 45 silent frames, taken from the game view. No microphone or physical camera is used. Closed wardrobes and the edges of beds offer cover. Break sight first.

The game checkpoints after each objective. A safe pause can update the saved position. New Game replaces the checkpoint after confirmation. The settings and save live in the current browser profile. Browser, installed web app and Android saves can be separate. Use the same origin and profile when continuing.

## Building the web version

The root contains the compiled distribution for GitHub Pages. No server-side game logic, account or CDN is needed. Use Node 22.14 or newer and Python 3 for local testing.

```sh
npm ci
npm run build
npm test
python3 -m http.server 3178 --bind 127.0.0.1
```

Open http://127.0.0.1:3178/ in a browser. Use localhost or HTTPS for offline caching. Opening an HTML file directly can block texture and sound loading. Run the build again whenever source files or assets change. Commit the regenerated game.js and sw.js together.

For the single-file build, run `node standalone.mjs /path/to/Abandoned-Villa.html`. This embeds the game engine, audio, artwork and fonts. Open that copy in a browser that runs JavaScript from local files. On iPhone, use the HTTPS link because Files previews can restrict JavaScript.

### Browser checks

The scripts expect Python Playwright, Chromium at /usr/bin/chromium, a sibling directory named scratch and the local server above.

```sh
mkdir -p ../scratch
node tests/playthrough.mjs
python3 tests/story.py --shots
python3 tests/offline.py http://127.0.0.1:3178/ --shots
```

The first script builds an instrumented copy outside the game directory. The story check places the player at interaction points, advances the cinematics and triggers detection. Navigation tests run separately against the real collider layout. The offline check uses the production JavaScript and browser touch events. Neither test establishes phone frame rates or human chase difficulty.

## Android and Myket

The native shell uses an isolated WebView origin backed by bundled assets. Its package ID is `studio.s2007.abandonedvilla`. The current minimum is API 26 with a modern WebView supporting WebGL 2. Target SDK is 35. No internet, camera, microphone, location or storage permission is requested.

To rebuild, set ANDROID_JAR to the Android 35 platform android.jar file and BUILD_TOOLS to the 35.0.0 build-tools directory. Use JDK 17+ with javac, or point ECJ at an Eclipse Java compiler JAR. Set VILLA_STORE to a private PKCS12 keystore and VILLA_PASSWORD_FILE to the corresponding password file. Keep both outside source control. The key password must match the store password. Use the same key and increment android:versionCode for updates.

```sh
bash android/package.sh /absolute/path/Abandoned-Villa.apk
```

The script compiles, aligns, signs and verifies the APK. The signing identity must be retained for all future updates to this application ID. Before store submission, confirm the package ID, signing custody and current Myket requirements. Test on physical devices, prepare the Persian store listing and screenshots, confirm age classification for horror and publish the privacy disclosure. No Myket listing has been submitted.

## Changes and scope

The previous V1 file remains available unchanged. This candidate replaces the chapter-one demo with one linked campaign.

1. Arrival includes the passenger-seat drive, courtyard, companion, power repair and choice of filming base.
2. Something Is Wrong introduces the viewfinder, portrait and camera traces.
3. Alone adds the departure, pursuit, sound investigation, limited stamina, hiding and retry.
4. The Villa’s Secret connects a letter, photograph, negative and hidden screening room.
5. Midnight ends with a broken promise, escape and a final car sequence.

The environments, human and creature use procedural meshes with articulated movement and local textures. Lighting uses a custom shader, texture-derived relief, contact shading and a shadow depth pass on Medium and High. Geometry is merged into spatial batches. Graphics quality sets the resolution ceiling, with additional adaptive scaling. Window and mirror surfaces are stylized. Dialogue is subtitled. Wind, impacts, footsteps, engine and music use Web Audio alongside recorded sound assets. This is a compact campaign. Physical iOS and Android stability, store readiness and sustained 30 FPS have not been established.

## Credits and assets

2007 Studio. Three.js including RoundedBoxGeometry and BufferGeometryUtils is distributed under the MIT license in assets/Three-LICENSE.txt. The fonts Cinzel, Barlow Condensed, IBM Plex Mono and Vazirmatn are distributed with their respective license files in assets/fonts. The title artwork, surface atlas, fictional portrait and character face were created for this project with OpenAI image tools. Sound generated the house ambience, creature vocalization and breathing. The application uses no asset downloads from external services.
