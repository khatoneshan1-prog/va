# Villa 8 Preview for iPhone, iPad and Mac

Open Villa.xcodeproj in Xcode 16 or newer. Select Villa for iOS 16 or later or VillaMac for macOS 13 or later. For deployment, choose a development team and a unique bundle identifier under Signing & Capabilities. The iOS simulator app is for Xcode Simulator only. A physical phone needs provisioning and a signed build. Distribution also needs final app icons and store preparation.

For a fresh checkout, run `npm ci && node standalone.mjs platforms/Apple/Game.html` at the repository root. Install XcodeGen on macOS and run `xcodegen generate` from platforms/Apple. The downloadable project already contains the game and project file. Both apps use the same local game in WKWebView. No microphone, camera, tracking or network entitlement is required.

You can also generate the two-target project with Python 3 and PyYAML by running `python3 platforms/Apple/project.py` from the repository root. Open the resulting project and choose the target matching your device. The archive is source for a local Xcode build. It contains no provisioning profile or Apple signing credentials.
