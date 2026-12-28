(()=>{function qh(i){if(!i||!Number.isInteger(i.stage)||i.stage<0||i.stage>13||i.stage>=5&&!["salon","dining"].includes(i.base))return!1;let t=i.position;return!t||![t.x,t.y,t.z,t.yaw,t.pitch].every(Number.isFinite)||Math.abs(t.x)>14.71||t.z>28.01||t.z<-11.01||t.y<-3.61||t.y>7.21||!Array.isArray(i.items)||!Array.isArray(i.notes)||!i.notes.every(e=>["letter","press","rule","portrait","plate","reel"].includes(e))||!i.items.every(e=>["key","fuse","reel"].includes(e))?!1:(!i.doors||Array.isArray(i.doors)&&i.doors.every(e=>typeof e=="boolean"))&&(!i.swings||Array.isArray(i.swings)&&i.swings.every(e=>e===-1||e===1))}var kd=`
padlock|Locked|\u0642\u0641\u0644 \u0627\u0633\u062A
stepBack|Step clear of the door.|\u0627\u0632 \u062C\u0644\u0648\u06CC \u062F\u0631 \u06A9\u0646\u0627\u0631 \u0628\u0631\u0648.
needCode|The lock has three numbers.|\u0642\u0641\u0644 \u0633\u0647 \u0631\u0642\u0645\u06CC \u0627\u0633\u062A.
unlock|Unlock|\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u0642\u0641\u0644
enterCode|Enter code|\u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u0646 \u0631\u0645\u0632
movingDoor|Door in motion|\u062F\u0631 \u062F\u0627\u0631\u062F \u062D\u0631\u06A9\u062A \u0645\u06CC\u200C\u06A9\u0646\u062F
title|Abandoned Villa|\u0648\u06CC\u0644\u0627\u06CC \u0645\u062A\u0631\u0648\u06A9\u0647
tag|Some promises should never be made.|\u0628\u0639\u0636\u06CC \u0642\u0648\u0644\u200C\u0647\u0627 \u0631\u0627 \u0646\u0628\u0627\u06CC\u062F \u062F\u0627\u062F.
new|New Game|\u0628\u0627\u0632\u06CC \u062C\u062F\u06CC\u062F
continue|Continue|\u0627\u062F\u0627\u0645\u0647 \u0628\u0627\u0632\u06CC
settings|Settings|\u062A\u0646\u0638\u06CC\u0645\u0627\u062A
language|Language|\u0632\u0628\u0627\u0646
credits|Credits|\u0633\u0627\u0632\u0646\u062F\u06AF\u0627\u0646
phones|Headphones recommended|\u0628\u0627 \u0647\u062F\u0641\u0648\u0646 \u0628\u0627\u0632\u06CC \u06A9\u0646\u06CC\u062F
sound|Sound|\u0635\u062F\u0627
full|Full screen|\u062A\u0645\u0627\u0645\u200C\u0635\u0641\u062D\u0647
resume|Resume|\u0627\u062F\u0627\u0645\u0647
back|Back|\u0628\u0627\u0632\u06AF\u0634\u062A
close|Close|\u0628\u0633\u062A\u0646
menu|Main menu|\u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC
restart|Start over|\u0634\u0631\u0648\u0639 \u062F\u0648\u0628\u0627\u0631\u0647
confirm|This will replace your last checkpoint.|\u0622\u062E\u0631\u06CC\u0646 \u0630\u062E\u06CC\u0631\u0647\u200C\u0627\u062A \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u0645\u06CC\u200C\u0634\u0648\u062F.
pause|Paused|\u062A\u0648\u0642\u0641 \u0628\u0627\u0632\u06CC
skip|Skip  \u203A|\u0631\u062F \u06A9\u0631\u062F\u0646
quality|Graphics|\u06A9\u06CC\u0641\u06CC\u062A \u062A\u0635\u0648\u06CC\u0631
low|Low|\u067E\u0627\u06CC\u06CC\u0646
medium|Medium|\u0645\u062A\u0648\u0633\u0637
high|High|\u0628\u0627\u0644\u0627
sensitivity|Look sensitivity|\u062D\u0633\u0627\u0633\u06CC\u062A \u0686\u0631\u062E\u0634 \u062F\u0648\u0631\u0628\u06CC\u0646
volume|Master volume|\u0635\u062F\u0627\u06CC \u06A9\u0644\u06CC
music|Music|\u0645\u0648\u0633\u06CC\u0642\u06CC
fx|Effects|\u062C\u0644\u0648\u0647\u200C\u0647\u0627\u06CC \u0635\u0648\u062A\u06CC
gentle|Reduce flashing and camera shake|\u06A9\u0627\u0647\u0634 \u0633\u0648\u0633\u0648\u06CC \u0646\u0648\u0631 \u0648 \u0644\u0631\u0632\u0634 \u062F\u0648\u0631\u0628\u06CC\u0646
nextLine|Continue  \u203A|\u0627\u062F\u0627\u0645\u0647  \u2039
reveal|Show full line|\u0646\u0645\u0627\u06CC\u0634 \u06A9\u0627\u0645\u0644
autoTalk|Advance dialogue automatically|\u0627\u062F\u0627\u0645\u0647\u0654 \u062E\u0648\u062F\u06A9\u0627\u0631 \u06AF\u0641\u062A\u200C\u0648\u06AF\u0648
subtitles|Subtitles|\u0632\u06CC\u0631\u0646\u0648\u06CC\u0633
bag|Field journal|\u062F\u0641\u062A\u0631 \u06CC\u0627\u062F\u062F\u0627\u0634\u062A
sprint|Sprint|\u062F\u0648\u06CC\u062F\u0646
crouch|Crouch|\u0646\u0634\u0633\u062A\u0646
lamp|Flashlight|\u0686\u0631\u0627\u063A\u200C\u0642\u0648\u0647
record|Recording camera|\u062F\u0648\u0631\u0628\u06CC\u0646 \u0641\u06CC\u0644\u0645\u200C\u0628\u0631\u062F\u0627\u0631\u06CC
use|Interact|\u062A\u0639\u0627\u0645\u0644
tape|Last recording|\u0622\u062E\u0631\u06CC\u0646 \u0641\u06CC\u0644\u0645 \u0636\u0628\u0637\u200C\u0634\u062F\u0647
inventory|Inventory|\u0648\u0633\u0627\u06CC\u0644
empty|Nothing collected yet.|\u0647\u0646\u0648\u0632 \u0686\u06CC\u0632\u06CC \u0628\u0631\u0646\u062F\u0627\u0634\u062A\u0647\u200C\u0627\u06CC.
retry|Retry checkpoint|\u062A\u0644\u0627\u0634 \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0632 \u0622\u062E\u0631\u06CC\u0646 \u0630\u062E\u06CC\u0631\u0647
dead|It kept you|\u06AF\u0631\u0641\u062A\u0627\u0631\u062A \u06A9\u0631\u062F
advice|Break its line of sight before hiding. Crouch and turn off your light to slip away.|\u0642\u0628\u0644 \u0627\u0632 \u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u0646 \u0627\u0632 \u062F\u06CC\u062F\u0634 \u062E\u0627\u0631\u062C \u0634\u0648. \u0628\u0646\u0634\u06CC\u0646 \u0648 \u0686\u0631\u0627\u063A \u0631\u0627 \u062E\u0627\u0645\u0648\u0634 \u06A9\u0646 \u062A\u0627 \u0645\u062A\u0648\u062C\u0647\u062A \u0646\u0634\u0648\u062F.
saved|Checkpoint saved|\u0628\u0627\u0632\u06CC \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F
offline|Ready offline|\u0622\u0645\u0627\u062F\u0647\u0654 \u0628\u0627\u0632\u06CC \u0622\u0641\u0644\u0627\u06CC\u0646
nosave|Local storage unavailable. Keep this tab open.|\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A. \u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0631\u0627 \u0628\u0627\u0632 \u0646\u06AF\u0647 \u062F\u0627\u0631.
loadfail|Could not load the game. Check WebGL 2 and the downloaded files.|\u0628\u0627\u0632\u06CC \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0646\u0634\u062F. \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0627\u0632 \u0648\u0628\u200C\u062C\u06CC\u200C\u0627\u0644 \u06F2 \u0648 \u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u062F\u0627\u0646\u0644\u0648\u062F\u0634\u062F\u0647 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646.
help|Controls|\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0628\u0627\u0632\u06CC
guide|Move with the left stick and drag to look. Aim and tap the hand to interact. Tap sprint or crouch to toggle. Film clues with the camera. Review evidence in the journal. If you\u2019re followed, break line of sight before hiding.|\u0628\u0627 \u0627\u0647\u0631\u0645 \u0633\u0645\u062A \u0686\u067E \u062D\u0631\u06A9\u062A \u06A9\u0646 \u0648 \u0628\u0627 \u06A9\u0634\u06CC\u062F\u0646 \u0627\u0646\u06AF\u0634\u062A \u0627\u0637\u0631\u0627\u0641 \u0631\u0627 \u0628\u0628\u06CC\u0646. \u0646\u0634\u0627\u0646\u0647 \u0631\u0627 \u0631\u0648\u06CC \u0648\u0633\u06CC\u0644\u0647 \u0628\u06AF\u06CC\u0631 \u0648 \u062F\u06A9\u0645\u0647\u0654 \u062F\u0633\u062A \u0631\u0627 \u0628\u0632\u0646. \u0628\u0631\u0627\u06CC \u062F\u0648\u06CC\u062F\u0646 \u06CC\u0627 \u0646\u0634\u0633\u062A\u0646 \u06CC\u06A9 \u0628\u0627\u0631 \u0628\u0632\u0646. \u0627\u0632 \u0633\u0631\u0646\u062E\u200C\u0647\u0627 \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631 \u0648 \u062F\u0631 \u062F\u0641\u062A\u0631\u062A \u0645\u0631\u0648\u0631\u0634\u0627\u0646 \u06A9\u0646. \u0627\u06AF\u0631 \u062A\u0639\u0642\u06CC\u0628\u062A \u06A9\u0631\u062F\u0646\u062F\u060C \u0642\u0628\u0644 \u0627\u0632 \u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u0646 \u0627\u0632 \u062F\u06CC\u062F\u0634\u0627\u0646 \u062E\u0627\u0631\u062C \u0634\u0648.
keys|WASD move \xB7 Drag or arrows look \xB7 E use \xB7 Shift sprint \xB7 C crouch \xB7 F light \xB7 R record \xB7 I journal \xB7 Esc pause|\u062D\u0631\u06A9\u062A WASD \xB7 \u0646\u06AF\u0627\u0647 \u0628\u0627 \u06A9\u0634\u06CC\u062F\u0646 \u06CC\u0627 \u062C\u0647\u062A\u200C\u0647\u0627 \xB7 \u062A\u0639\u0627\u0645\u0644 E \xB7 \u062F\u0648\u06CC\u062F\u0646 Shift \xB7 \u0646\u0634\u0633\u062A\u0646 C \xB7 \u0686\u0631\u0627\u063A F \xB7 \u0636\u0628\u0637 R \xB7 \u06A9\u06CC\u0641 I \xB7 \u062A\u0648\u0642\u0641 Esc
tip|Left stick to move  \xB7  Drag to look  \xB7  Hand to interact|\u0627\u0647\u0631\u0645 \u0686\u067E \u0628\u0631\u0627\u06CC \u062D\u0631\u06A9\u062A \xB7 \u06A9\u0634\u06CC\u062F\u0646 \u0628\u0631\u0627\u06CC \u0646\u06AF\u0627\u0647 \xB7 \u062F\u0633\u062A \u0628\u0631\u0627\u06CC \u062A\u0639\u0627\u0645\u0644
tipPC|WASD to move  \xB7  Drag to look  \xB7  E to interact|\u062D\u0631\u06A9\u062A WASD \xB7 \u06A9\u0634\u06CC\u062F\u0646 \u0628\u0631\u0627\u06CC \u0646\u06AF\u0627\u0647 \xB7 \u062A\u0639\u0627\u0645\u0644 E
credit|A game by 2007 Studio|\u0633\u0627\u062E\u062A\u0647\u0654 \u0627\u0633\u062A\u0648\u062F\u06CC\u0648 \u06F2\u06F0\u06F0\u06F7
with|Built with Three.js \xB7 Sound and art created with OpenAI tools|\u0633\u0627\u062E\u062A\u0647\u200C\u0634\u062F\u0647 \u0628\u0627 Three.js \xB7 \u0635\u062F\u0627 \u0648 \u062A\u0635\u0648\u06CC\u0631 \u0628\u0627 \u0627\u0628\u0632\u0627\u0631\u0647\u0627\u06CC OpenAI
end|The promise is broken|\u0642\u0648\u0644 \u0634\u06A9\u0633\u062A\u0647 \u0634\u062F
after|The stream ended at 00\u223603. A new viewer has joined.|\u067E\u062E\u0634 \u0632\u0646\u062F\u0647 \u0633\u0627\u0639\u062A \u06F0\u06F0\u2236\u06F0\u06F3 \u062A\u0645\u0627\u0645 \u0634\u062F. \u06CC\u06A9 \u0628\u06CC\u0646\u0646\u062F\u0647\u0654 \u062A\u0627\u0632\u0647 \u0648\u0627\u0631\u062F \u0634\u062F.
ch1|I    Arrival|\u06F1    \u0648\u0631\u0648\u062F
ch2|II    Something is wrong|\u06F2    \u06CC\u06A9 \u062C\u0627\u06CC \u06A9\u0627\u0631 \u0645\u06CC\u200C\u0644\u0646\u06AF\u062F
ch3|III    Alone|\u06F3    \u062A\u0646\u0647\u0627
ch4|IV    The villa\u2019s secret|\u06F4    \u0631\u0627\u0632 \u0648\u06CC\u0644\u0627
ch5|V    Midnight|\u06F5    \u0646\u06CC\u0645\u0647\u200C\u0634\u0628
obj0|Open the iron gate.|\u062F\u0631\u0650 \u0622\u0647\u0646\u06CC \u062D\u06CC\u0627\u0637 \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646.
obj1|Go up the path and open the front door.|\u0645\u0633\u06CC\u0631 \u0633\u0646\u06AF\u06CC \u0631\u0627 \u062F\u0646\u0628\u0627\u0644 \u06A9\u0646 \u0648 \u062F\u0631\u0650 \u0648\u06CC\u0644\u0627 \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646.
obj2|Back right kitchen \xB7 Check the drawer.|\u06A9\u0634\u0648\u06CC \u0622\u0634\u067E\u0632\u062E\u0627\u0646\u0647\u060C \u0622\u062E\u0631 \u0631\u0627\u0647\u0631\u0648 \u0633\u0645\u062A \u0631\u0627\u0633\u062A
obj3|Take the right stairs down. Fit the fuse on the back wall.|\u0627\u0632 \u067E\u0644\u0647\u200C\u0647\u0627\u06CC \u0633\u0645\u062A \u0631\u0627\u0633\u062A \u067E\u0627\u06CC\u06CC\u0646 \u0628\u0631\u0648. \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632 \u0631\u0648\u06CC \u062F\u06CC\u0648\u0627\u0631 \u067E\u0634\u062A\u06CC \u0627\u0633\u062A.
obj4|Set up the camera in the lounge or dining room.|\u062F\u0648\u0631\u0628\u06CC\u0646 \u0631\u0627 \u062F\u0631 \u067E\u0630\u06CC\u0631\u0627\u06CC\u06CC \u06CC\u0627 \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC \u0628\u06AF\u0630\u0627\u0631.
obj5|Film the family portrait behind the main stairs.|\u0627\u0632 \u0639\u06A9\u0633 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC \u067E\u0634\u062A \u0631\u0627\u0647\u200C\u067E\u0644\u0647\u0654 \u0627\u0635\u0644\u06CC \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631.
obj6|Meet Arman at the front door.|\u062F\u0645 \u062F\u0631\u0650 \u0648\u0631\u0648\u062F\u06CC \u067E\u06CC\u0634 \u0622\u0631\u0645\u0627\u0646 \u0628\u0631\u0648.
obj7|Upstairs, search the drawer in the front left bedroom.|\u0628\u0631\u0648 \u0637\u0628\u0642\u0647\u0654 \u0628\u0627\u0644\u0627. \u06A9\u0634\u0648\u06CC \u0627\u062A\u0627\u0642 \u062C\u0644\u0648\u06CC\u06CC \u0633\u0645\u062A \u0686\u067E \u0631\u0627 \u0628\u06AF\u0631\u062F.
obj8|Unlock the attic stairwell on the right, upstairs.|\u0637\u0628\u0642\u0647\u0654 \u0628\u0627\u0644\u0627\u060C \u0633\u0645\u062A \u0631\u0627\u0633\u062A\u060C \u0642\u0641\u0644 \u062F\u0631\u0650 \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646.
obj9|Film the black plate at the far end of the attic.|\u0627\u0632 \u0635\u0641\u062D\u0647\u0654 \u0633\u06CC\u0627\u0647 \u062A\u0647 \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631.
obj10|Enter the three counts opposite the basement fuse box.|\u0633\u0647 \u0639\u062F\u062F \u0631\u0627 \u0631\u0648\u06CC \u0642\u0641\u0644 \u0631\u0648\u0628\u0647\u200C\u0631\u0648\u06CC \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632 \u0632\u06CC\u0631\u0632\u0645\u06CC\u0646 \u0628\u0632\u0646.
obj11|Check the projector inside the screening room.|\u062F\u0633\u062A\u06AF\u0627\u0647 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062E\u0644 \u0627\u062A\u0627\u0642 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646.
obj12|Load the reel at your camera case.|\u062D\u0644\u0642\u0647\u0654 \u0641\u06CC\u0644\u0645 \u0631\u0627 \u06A9\u0646\u0627\u0631 \u06A9\u06CC\u0641 \u062F\u0648\u0631\u0628\u06CC\u0646 \u062C\u0627 \u0628\u0632\u0646.
obj13|Run out the front door. Get to the car!|\u0627\u0632 \u062F\u0631\u0650 \u0627\u0635\u0644\u06CC \u0628\u0632\u0646 \u0628\u06CC\u0631\u0648\u0646. \u062E\u0648\u062F\u062A \u0631\u0627 \u0628\u0647 \u0645\u0627\u0634\u06CC\u0646 \u0628\u0631\u0633\u0627\u0646!
salon|Lounge|\u067E\u0630\u06CC\u0631\u0627\u06CC\u06CC
dining|Dining room|\u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC
open|Open|\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646
shut|Close door|\u0628\u0633\u062A\u0646 \u062F\u0631
gate|Iron gate|\u062F\u0631 \u0622\u0647\u0646\u06CC
entry|Front door|\u062F\u0631 \u0648\u0631\u0648\u062F\u06CC
door|Door|\u062F\u0631
attic|Attic|\u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC
vault|Projection room|\u0627\u062A\u0627\u0642 \u0646\u0645\u0627\u06CC\u0634
locked|The keyhole is shaped like a camera.|\u0633\u0648\u0631\u0627\u062E \u0642\u0641\u0644 \u0634\u0628\u06CC\u0647 \u062F\u0648\u0631\u0628\u06CC\u0646 \u0627\u0633\u062A.
sealed|There is no handle on this side anymore.|\u062F\u0633\u062A\u06AF\u06CC\u0631\u0647\u0654 \u0627\u06CC\u0646 \u0637\u0631\u0641 \u062F\u0631 \u0646\u0627\u067E\u062F\u06CC\u062F \u0634\u062F\u0647.
cabinet|Open cabinet|\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u06A9\u0627\u0628\u06CC\u0646\u062A
rule|A loose page|\u0628\u0631\u06AF \u062C\u062F\u0627\u0634\u062F\u0647
ruleText|Mother kept the wardrobe doors oiled. When the Witness came looking, we put out the lamp and slipped inside. If she saw where we hid, even the strongest lock could not keep her out.|\u0645\u0627\u062F\u0631 \u0647\u0645\u06CC\u0634\u0647 \u0644\u0648\u0644\u0627\u06CC \u062F\u0631 \u06A9\u0645\u062F\u0647\u0627 \u0631\u0627 \u0631\u0648\u063A\u0646 \u0645\u06CC\u200C\u0632\u062F. \u0648\u0642\u062A\u06CC \u0634\u0627\u0647\u062F \u0628\u0647 \u062F\u0646\u0628\u0627\u0644\u0645\u0627\u0646 \u0645\u06CC\u200C\u0622\u0645\u062F \u0686\u0631\u0627\u063A \u0631\u0627 \u062E\u0627\u0645\u0648\u0634 \u0645\u06CC\u200C\u06A9\u0631\u062F\u06CC\u0645 \u0648 \u0622\u0631\u0627\u0645 \u062A\u0648\u06CC \u06A9\u0645\u062F \u0645\u06CC\u200C\u0631\u0641\u062A\u06CC\u0645. \u0627\u06AF\u0631 \u0645\u06CC\u200C\u062F\u06CC\u062F \u06A9\u062C\u0627 \u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u06CC\u0645\u060C \u0645\u062D\u06A9\u0645\u200C\u062A\u0631\u06CC\u0646 \u0642\u0641\u0644 \u0647\u0645 \u0645\u0627\u0646\u0639\u0634 \u0646\u0645\u06CC\u200C\u0634\u062F.
drawer|Open drawer|\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u06A9\u0634\u0648
push|Push drawer in|\u0628\u0633\u062A\u0646 \u06A9\u0634\u0648
wardrobe|Hide in wardrobe|\u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u0646 \u062F\u0627\u062E\u0644 \u06A9\u0645\u062F
bed|Hide under bed|\u067E\u0646\u0647\u0627\u0646 \u0634\u062F\u0646 \u0632\u06CC\u0631 \u062A\u062E\u062A
leave|Leave hiding place|\u0628\u06CC\u0631\u0648\u0646 \u0622\u0645\u062F\u0646
tv|Switch on television|\u0631\u0648\u0634\u0646 \u06A9\u0631\u062F\u0646 \u062A\u0644\u0648\u06CC\u0632\u06CC\u0648\u0646
bird|Wind the music box|\u06A9\u0648\u06A9 \u06A9\u0631\u062F\u0646 \u062C\u0639\u0628\u0647\u0654 \u0645\u0648\u0633\u06CC\u0642\u06CC
birdSong|Me \u2014 I know this tune. Mum used to hum it.|\u0645\u0646 \u2014 \u0627\u06CC\u0646 \u0622\u0647\u0646\u06AF \u0631\u0648 \u0628\u0644\u062F\u0645. \u0645\u0627\u0645\u0627\u0646\u0645 \u0647\u0645\u06CC\u0634\u0647 \u0632\u0645\u0632\u0645\u0647\u200C\u0627\u0634 \u0645\u06CC\u200C\u06A9\u0631\u062F.
birdReply|The Witness \u2014 You missed a note.|\u0634\u0627\u0647\u062F \u2014 \u06CC\u0647 \u0646\u064F\u062A \u0631\u0648 \u062C\u0627 \u0627\u0646\u062F\u0627\u062E\u062A\u06CC.
static|The cable\u2019s cut. Why is it still warm?|\u0633\u06CC\u0645 \u0642\u0637\u0639 \u0634\u062F\u0647. \u067E\u0633 \u0686\u0631\u0627 \u0647\u0646\u0648\u0632 \u06AF\u0631\u0645\u0647\u061F
breaker|Repair breaker|\u062A\u0639\u0645\u06CC\u0631 \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632
on|The circuit is live.|\u0628\u0631\u0642 \u0648\u0635\u0644 \u0627\u0633\u062A.
setup|Set up camera|\u0622\u0645\u0627\u062F\u0647 \u06A9\u0631\u062F\u0646 \u062F\u0648\u0631\u0628\u06CC\u0646
splice|Thread film and end stream|\u0648\u0635\u0644 \u06A9\u0631\u062F\u0646 \u0641\u06CC\u0644\u0645 \u0648 \u067E\u0627\u06CC\u0627\u0646 \u067E\u062E\u0634
needPower|The sockets are dead. Find the breaker.|\u067E\u0631\u06CC\u0632\u0647\u0627 \u0628\u0631\u0642 \u0646\u062F\u0627\u0631\u0646\u062F. \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632 \u0631\u0627 \u067E\u06CC\u062F\u0627 \u06A9\u0646.
needFuse|One fuse is missing. Check the kitchen.|\u06CC\u06A9 \u0641\u06CC\u0648\u0632 \u06A9\u0645 \u0627\u0633\u062A. \u0622\u0634\u067E\u0632\u062E\u0627\u0646\u0647 \u0631\u0627 \u0628\u06AF\u0631\u062F.
otherBase|Camera set up in|\u0645\u062D\u0644 \u062F\u0648\u0631\u0628\u06CC\u0646
ready|The backup camera is running.|\u062F\u0648\u0631\u0628\u06CC\u0646 \u062F\u0648\u0645 \u062F\u0631 \u062D\u0627\u0644 \u0636\u0628\u0637 \u0627\u0633\u062A.
talk|Talk to Arman|\u0635\u062D\u0628\u062A \u0628\u0627 \u0622\u0631\u0645\u0627\u0646
portrait|Family portrait|\u0639\u06A9\u0633 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC
recording|Recording|\u062F\u0631 \u062D\u0627\u0644 \u0636\u0628\u0637
recordhint|Keep the subject in frame.|\u0642\u0627\u0628 \u062F\u0648\u0631\u0628\u06CC\u0646 \u0631\u0627 \u062B\u0627\u0628\u062A \u0646\u06AF\u0647 \u062F\u0627\u0631.
press|Newspaper clipping|\u0628\u0631\u06CC\u062F\u0647\u0654 \u0631\u0648\u0632\u0646\u0627\u0645\u0647
pressText|October 1927. Photographer Davoud Nouri disappeared during a screening in his home. \u201CHe promised he\u2019d film until sunrise,\u201D said his daughter Mina. Police found the projector still running. In every frame, an empty chair.|\u0645\u0647\u0631 \u06F1\u06F3\u06F0\u06F6. \u062F\u0627\u0648\u0648\u062F \u0646\u0648\u0631\u06CC\u060C \u0639\u06A9\u0627\u0633\u060C \u0647\u0646\u06AF\u0627\u0645 \u0646\u0645\u0627\u06CC\u0634 \u0641\u06CC\u0644\u0645 \u062F\u0631 \u062E\u0627\u0646\u0647\u200C\u0627\u0634 \u0646\u0627\u067E\u062F\u06CC\u062F \u0634\u062F. \u0645\u06CC\u0646\u0627\u060C \u062F\u062E\u062A\u0631\u0634\u060C \u06AF\u0641\u062A \xAB\u0642\u0648\u0644 \u062F\u0627\u062F\u0647 \u0628\u0648\u062F \u062A\u0627 \u0635\u0628\u062D \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631\u062F.\xBB \u0648\u0642\u062A\u06CC \u067E\u0644\u06CC\u0633 \u0631\u0633\u06CC\u062F\u060C \u062F\u0633\u062A\u06AF\u0627\u0647 \u0646\u0645\u0627\u06CC\u0634 \u0647\u0646\u0648\u0632 \u0631\u0648\u0634\u0646 \u0628\u0648\u062F. \u062F\u0631 \u062A\u0645\u0627\u0645 \u0642\u0627\u0628\u200C\u0647\u0627 \u0641\u0642\u0637 \u06CC\u06A9 \u0635\u0646\u062F\u0644\u06CC \u062E\u0627\u0644\u06CC \u062F\u06CC\u062F\u0647 \u0645\u06CC\u200C\u0634\u062F.
portraitText|Davoud and Mina, 1927. Mina wrote on the back, \u201CThere were only two of us.\u201D In the recording a third face turns towards Arman.|\u062F\u0627\u0648\u0648\u062F \u0648 \u0645\u06CC\u0646\u0627\u060C \u06F1\u06F3\u06F0\u06F6. \u0645\u06CC\u0646\u0627 \u067E\u0634\u062A \u0639\u06A9\u0633 \u0646\u0648\u0634\u062A\u0647 \xAB\u0641\u0642\u0637 \u0645\u0627 \u062F\u0648 \u0646\u0641\u0631 \u0628\u0648\u062F\u06CC\u0645.\xBB \u062A\u0648\u06CC \u0641\u06CC\u0644\u0645\u060C \u0635\u0648\u0631\u062A \u0633\u0648\u0645\u06CC \u0628\u0647 \u0637\u0631\u0641 \u0622\u0631\u0645\u0627\u0646 \u0645\u06CC\u200C\u0686\u0631\u062E\u062F.
still|Davoud and Mina, 1927. Is that a shadow between them?|\u062F\u0627\u0648\u0648\u062F \u0648 \u0645\u06CC\u0646\u0627\u060C \u06F1\u06F3\u06F0\u06F6. \u0622\u0646 \u0644\u06A9\u0647\u0654 \u0628\u06CC\u0646\u0634\u0627\u0646 \u0633\u0627\u06CC\u0647 \u0627\u0633\u062A\u061F
fuse|Ceramic fuse|\u0641\u06CC\u0648\u0632 \u0633\u0631\u0627\u0645\u06CC\u06A9\u06CC
key|Attic key|\u06A9\u0644\u06CC\u062F \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC
letter|Mina\u2019s letter|\u0646\u0627\u0645\u0647\u0654 \u0645\u06CC\u0646\u0627
letterText|Father called her the Witness. Make a promise on camera and she\u2019ll hold you to it. I hid his last reel in the basement. This key opens the attic. Film the black glass there. Count each group of scratches from the left to get the screening room code. \u2014 Mina|\u067E\u062F\u0631 \u0627\u0633\u0645\u0634 \u0631\u0627 \u06AF\u0630\u0627\u0634\u062A\u0647 \u0628\u0648\u062F \xAB\u0634\u0627\u0647\u062F\xBB. \u0627\u06AF\u0631 \u062C\u0644\u0648\u06CC \u062F\u0648\u0631\u0628\u06CC\u0646 \u0642\u0648\u0644\u06CC \u0628\u062F\u0647\u06CC\u060C \u0646\u0645\u06CC\u200C\u06AF\u0630\u0627\u0631\u062F \u0632\u06CC\u0631\u0634 \u0628\u0632\u0646\u06CC. \u0622\u062E\u0631\u06CC\u0646 \u0641\u06CC\u0644\u0645 \u067E\u062F\u0631 \u0631\u0627 \u062F\u0631 \u0632\u06CC\u0631\u0632\u0645\u06CC\u0646 \u067E\u0646\u0647\u0627\u0646 \u06A9\u0631\u062F\u0645. \u0627\u06CC\u0646 \u06A9\u0644\u06CC\u062F\u0650 \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC \u0627\u0633\u062A. \u0627\u0632 \u0634\u06CC\u0634\u0647\u0654 \u0633\u06CC\u0627\u0647 \u0622\u0646\u062C\u0627 \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631. \u062E\u0637\u200C\u0647\u0627\u06CC \u0647\u0631 \u062F\u0633\u062A\u0647 \u0631\u0627 \u0627\u0632 \u0686\u067E \u0628\u0647 \u0631\u0627\u0633\u062A \u0628\u0634\u0645\u0627\u0631 \u062A\u0627 \u0631\u0645\u0632 \u0627\u062A\u0627\u0642 \u0646\u0645\u0627\u06CC\u0634 \u0631\u0627 \u067E\u06CC\u062F\u0627 \u06A9\u0646\u06CC. \u2014 \u0645\u06CC\u0646\u0627
plate|Glass negative|\u0646\u06AF\u0627\u062A\u06CC\u0648 \u0634\u06CC\u0634\u0647\u200C\u0627\u06CC
plateText|Still frame from the attic. Count the scratches in each group, from left to right.|\u06CC\u06A9 \u0642\u0627\u0628 \u0627\u0632 \u0641\u06CC\u0644\u0645 \u0632\u06CC\u0631\u0634\u06CC\u0631\u0648\u0627\u0646\u06CC. \u062E\u0637\u200C\u0647\u0627\u06CC \u0647\u0631 \u062F\u0633\u062A\u0647 \u0631\u0627 \u0627\u0632 \u0686\u067E \u0628\u0647 \u0631\u0627\u0633\u062A \u0628\u0634\u0645\u0627\u0631.
reel|The last reel|\u0622\u062E\u0631\u06CC\u0646 \u062D\u0644\u0642\u0647\u0654 \u0641\u06CC\u0644\u0645
reelText|Mina, in the last frame. \u201CFather kept his word. So she kept him. Run this film through the camera you made your promise to. Look into the lens and take it back. The moment the door opens, run.\u201D|\u0645\u06CC\u0646\u0627\u060C \u062F\u0631 \u0622\u062E\u0631\u06CC\u0646 \u0642\u0627\u0628. \xAB\u067E\u062F\u0631 \u0633\u0631 \u0642\u0648\u0644\u0634 \u0645\u0627\u0646\u062F. \u0634\u0627\u0647\u062F \u0647\u0645 \u0627\u0648 \u0631\u0627 \u067E\u06CC\u0634 \u062E\u0648\u062F\u0634 \u0646\u06AF\u0647 \u062F\u0627\u0634\u062A. \u0627\u06CC\u0646 \u0641\u06CC\u0644\u0645 \u0631\u0627 \u0628\u0627 \u0647\u0645\u0627\u0646 \u062F\u0648\u0631\u0628\u06CC\u0646\u06CC \u067E\u062E\u0634 \u06A9\u0646 \u06A9\u0647 \u062C\u0644\u0648\u06CC\u0634 \u0642\u0648\u0644 \u062F\u0627\u062F\u06CC. \u062A\u0648\u06CC \u0644\u0646\u0632 \u0646\u06AF\u0627\u0647 \u06A9\u0646 \u0648 \u0642\u0648\u0644\u062A \u0631\u0627 \u067E\u0633 \u0628\u06AF\u06CC\u0631. \u062A\u0627 \u062F\u0631 \u0628\u0627\u0632 \u0634\u062F\u060C \u0641\u0631\u0627\u0631 \u06A9\u0646.\xBB
wrong|The latch did not move.|\u0632\u0628\u0627\u0646\u0647 \u062A\u06A9\u0627\u0646 \u0646\u062E\u0648\u0631\u062F.
dial|Enter three digits|\u0633\u0647 \u0631\u0642\u0645 \u0648\u0627\u0631\u062F \u06A9\u0646
ghost|The Witness|\u0634\u0627\u0647\u062F
intro0|Me \u2014 We\u2019re live. One more turn and you\u2019ll see the villa.|\u0645\u0646 \u2014 \u0628\u0686\u0647\u200C\u0647\u0627\u060C \u0644\u0627\u06CC\u0648 \u0634\u0631\u0648\u0639 \u0634\u062F. \u0627\u06CC\u0646 \u067E\u06CC\u0686 \u0631\u0648 \u0631\u062F \u06A9\u0646\u06CC\u0645 \u0648\u06CC\u0644\u0627 \u0631\u0648 \u0645\u06CC\u200C\u0628\u06CC\u0646\u06CC\u0646.
intro1|Arman \u2014 Tell me that bit about twenty-four hours was a joke.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u06AF\u0648 \u0627\u0648\u0646 \u0628\u06CC\u0633\u062A\u200C\u0648\u0686\u0647\u0627\u0631 \u0633\u0627\u0639\u062A \u0631\u0648 \u0634\u0648\u062E\u06CC \u06A9\u0631\u062F\u06CC.
intro2|Me \u2014 Remember our first stream? Just you, me and your mum watching.|\u0645\u0646 \u2014 \u0627\u0648\u0644\u06CC\u0646 \u0644\u0627\u06CC\u0648\u0645\u0648\u0646 \u06CC\u0627\u062F\u062A\u0647\u061F \u0641\u0642\u0637 \u0645\u0646 \u0648 \u062A\u0648 \u0628\u0648\u062F\u06CC\u0645 \u0648 \u0645\u0627\u0645\u0627\u0646\u062A \u06A9\u0647 \u0646\u06AF\u0627\u0645\u0648\u0646 \u0645\u06CC\u200C\u06A9\u0631\u062F.
intro3|Arman \u2014 She still watches. She made me promise to bring you home.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0647\u0646\u0648\u0632\u0645 \u0645\u06CC\u200C\u0628\u06CC\u0646\u0647. \u0627\u0632\u0645 \u0642\u0648\u0644 \u06AF\u0631\u0641\u062A\u0647 \u0633\u0627\u0644\u0645 \u0628\u0631\u062A \u06AF\u0631\u062F\u0648\u0646\u0645.
intro4|Me \u2014 A full day inside. No stepping out till tomorrow night. I promise.|\u0645\u0646 \u2014 \u06CC\u0647 \u0634\u0628\u0627\u0646\u0647\u200C\u0631\u0648\u0632 \u0627\u0648\u0646 \u062A\u0648 \u0645\u06CC\u200C\u0645\u0648\u0646\u0645. \u062A\u0627 \u0641\u0631\u062F\u0627 \u0634\u0628 \u0628\u06CC\u0631\u0648\u0646 \u0646\u0645\u06CC\u0627\u0645. \u0642\u0648\u0644 \u0645\u06CC\u200C\u062F\u0645.
intro5|Arman \u2014 There. Top window. Did you see that light go out?|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0627\u0648\u0646\u062C\u0627 \u0631\u0648. \u067E\u0646\u062C\u0631\u0647\u0654 \u0628\u0627\u0644\u0627\u06CC\u06CC. \u062F\u06CC\u062F\u06CC \u0686\u0631\u0627\u063A\u0634 \u062E\u0627\u0645\u0648\u0634 \u0634\u062F\u061F
chat0|Arman \u2014 Leave the gate open, will you?|\u0622\u0631\u0645\u0627\u0646 \u2014 \u062F\u0631 \u0631\u0648 \u0628\u0627\u0632 \u0628\u0630\u0627\u0631\u060C \u0628\u0627\u0634\u0647\u061F
gateReply|Me \u2014 You can still wait in the car.|\u0645\u0646 \u2014 \u0647\u0646\u0648\u0632\u0645 \u0645\u06CC\u200C\u062A\u0648\u0646\u06CC \u062A\u0648 \u0645\u0627\u0634\u06CC\u0646 \u0628\u0645\u0648\u0646\u06CC.
gateEnd|Arman \u2014 And let you film in portrait again? Give it here.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u06A9\u0647 \u0628\u0627\u0632 \u0639\u0645\u0648\u062F\u06CC \u0641\u06CC\u0644\u0645 \u0628\u06AF\u06CC\u0631\u06CC\u061F \u0628\u062F\u0647 \u0645\u0646.
chat1|Arman \u2014 No power. Check the kitchen for a spare fuse.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u0631\u0642 \u0646\u062F\u0627\u0631\u06CC\u0645. \u0628\u0628\u06CC\u0646 \u062A\u0648 \u0622\u0634\u067E\u0632\u062E\u0648\u0646\u0647 \u0641\u06CC\u0648\u0632 \u06CC\u062F\u06A9\u06CC \u0647\u0633\u062A\u061F
fuseFound|Me \u2014 Got one. Where\u2019s the box?|\u0645\u0646 \u2014 \u067E\u06CC\u062F\u0627 \u06A9\u0631\u062F\u0645. \u062C\u0639\u0628\u0647\u200C\u0641\u06CC\u0648\u0632 \u06A9\u062C\u0627\u0633\u062A\u061F
fuseReply|Arman \u2014 The basement. I\u2019ll come down with you.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0632\u06CC\u0631\u0632\u0645\u06CC\u0646\u0647. \u0645\u0646\u0645 \u0628\u0627\u0647\u0627\u062A \u0645\u06CC\u0627\u0645.
chat2|Arman \u2014 Hold still. Listen to the floor above us.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0648\u0627\u06CC\u0633\u0627. \u06AF\u0648\u0634 \u06A9\u0646 \u0628\u0628\u06CC\u0646 \u0627\u0632 \u0628\u0627\u0644\u0627 \u0686\u06CC \u0645\u06CC\u0627\u062F.
stepsReply|Me \u2014 We stopped walking. It didn\u2019t.|\u0645\u0646 \u2014 \u0645\u0627 \u06A9\u0647 \u0648\u0627\u06CC\u0633\u0627\u062F\u06CC\u0645. \u0627\u0648\u0646 \u0647\u0646\u0648\u0632 \u062F\u0627\u0631\u0647 \u0631\u0627\u0647 \u0645\u06CC\u200C\u0631\u0647.
stepsEnd|Arman \u2014 Let\u2019s get the second camera up.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u06CC\u0627 \u062F\u0648\u0631\u0628\u06CC\u0646 \u062F\u0648\u0645 \u0631\u0648 \u0631\u0627\u0647 \u0628\u0646\u062F\u0627\u0632\u06CC\u0645.
chat3|Arman \u2014 Face detection just picked up three people.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u062F\u0648\u0631\u0628\u06CC\u0646 \u0633\u0647 \u062A\u0627 \u0635\u0648\u0631\u062A \u062A\u0634\u062E\u06CC\u0635 \u062F\u0627\u062F\u0647.
portraitReply|Me \u2014 Where?|\u0645\u0646 \u2014 \u06A9\u062C\u0627\u061F
portraitEnd|Arman \u2014 In that photo behind the stairs. Zoom in.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u062A\u0648\u06CC \u0627\u0648\u0646 \u0639\u06A9\u0633 \u067E\u0634\u062A \u067E\u0644\u0647\u200C\u0647\u0627. \u0627\u0632 \u0646\u0632\u062F\u06CC\u06A9 \u0628\u06AF\u06CC\u0631.
panic|Arman \u2014 She turned to look at me. Meet me at the door. Now.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u0631\u06AF\u0634\u062A \u0646\u06AF\u0627\u0645 \u06A9\u0631\u062F. \u0628\u06CC\u0627 \u062F\u0645 \u062F\u0631. \u0647\u0645\u06CC\u0646 \u0627\u0644\u0627\u0646.
go0|Arman \u2014 She used my mum\u2019s voice. She said to leave you here.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0628\u0627 \u0635\u062F\u0627\u06CC \u0645\u0627\u0645\u0627\u0646\u0645 \u06AF\u0641\u062A \u0628\u0630\u0627\u0631\u0645 \u0627\u06CC\u0646\u062C\u0627 \u0628\u0645\u0648\u0646\u06CC.
go1|Me \u2014 Arman, I promised everyone. Just give me a minute.|\u0645\u0646 \u2014 \u0622\u0631\u0645\u0627\u0646\u060C \u0628\u0647 \u0647\u0645\u0647 \u0642\u0648\u0644 \u062F\u0627\u062F\u0645. \u0641\u0642\u0637 \u06CC\u0647 \u062F\u0642\u06CC\u0642\u0647 \u0628\u0647\u0645 \u0648\u0642\u062A \u0628\u062F\u0647.
go2|Arman \u2014 I made a promise too. I\u2019ll keep the engine running.|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0645\u0646\u0645 \u0642\u0648\u0644 \u062F\u0627\u062F\u0645. \u0645\u0627\u0634\u06CC\u0646 \u0631\u0648 \u0631\u0648\u0634\u0646 \u0646\u06AF\u0647 \u0645\u06CC\u200C\u062F\u0627\u0631\u0645.
alone|Me \u2014 Arman? The handle\u2019s gone.|\u0645\u0646 \u2014 \u0622\u0631\u0645\u0627\u0646\u061F \u062F\u0633\u062A\u06AF\u06CC\u0631\u0647 \u0646\u06CC\u0633\u062A.
aloneReply|Me \u2014 That noise again. The bedroom just above me.|\u0645\u0646 \u2014 \u0628\u0627\u0632 \u0647\u0645\u0648\u0646 \u0635\u062F\u0627. \u0627\u0632 \u0627\u062A\u0627\u0642 \u062E\u0648\u0627\u0628 \u0628\u0627\u0644\u0627\u06CC \u0633\u0631\u0645\u0647.
letterReply|Me \u2014 Mina hid the key here. She knew someone would come.|\u0645\u0646 \u2014 \u0645\u06CC\u0646\u0627 \u06A9\u0644\u06CC\u062F \u0631\u0648 \u0627\u06CC\u0646\u062C\u0627 \u0642\u0627\u06CC\u0645 \u06A9\u0631\u062F\u0647. \u0645\u06CC\u200C\u062F\u0648\u0646\u0633\u062A\u0647 \u06CC\u06A9\u06CC \u0645\u06CC\u0627\u062F.
atticWhisper|The Witness \u2014 How long did you promise?|\u0634\u0627\u0647\u062F \u2014 \u0642\u0648\u0644 \u062F\u0627\u062F\u06CC \u0686\u0642\u062F\u0631 \u0628\u0645\u0648\u0646\u06CC\u061F
counts|Me \u2014 Three groups. Left to right. That\u2019s the lock downstairs.|\u0645\u0646 \u2014 \u0633\u0647 \u062F\u0633\u062A\u0647 \u062E\u0637\u060C \u0627\u0632 \u0686\u067E \u0628\u0647 \u0631\u0627\u0633\u062A. \u0631\u0645\u0632 \u0642\u0641\u0644 \u067E\u0627\u06CC\u06CC\u0646\u0647.
lastFilm|Me \u2014 She left me a way out. I need our camera.|\u0645\u0646 \u2014 \u0645\u06CC\u0646\u0627 \u06CC\u0647 \u0631\u0627\u0647 \u0641\u0631\u0627\u0631 \u0628\u0631\u0627\u0645 \u06AF\u0630\u0627\u0634\u062A\u0647. \u0628\u0627\u06CC\u062F \u0628\u0631\u06AF\u0631\u062F\u0645 \u067E\u06CC\u0634 \u062F\u0648\u0631\u0628\u06CC\u0646\u0645\u0648\u0646.
vow|Me \u2014 I take it back. I\u2019m going home.|\u0645\u0646 \u2014 \u0642\u0648\u0644\u0645 \u0631\u0648 \u067E\u0633 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u0645. \u062F\u0627\u0631\u0645 \u0645\u06CC\u200C\u0631\u0645 \u062E\u0648\u0646\u0647.
out0|Me \u2014 Drive, Arman. Don\u2019t look back.|\u0645\u0646 \u2014 \u0628\u0631\u0648 \u0622\u0631\u0645\u0627\u0646. \u067E\u0634\u062A \u0633\u0631\u062A \u0631\u0648 \u0646\u06AF\u0627\u0647 \u0646\u06A9\u0646.
out1|Arman \u2014 You ended the stream, right?|\u0622\u0631\u0645\u0627\u0646 \u2014 \u0644\u0627\u06CC\u0648 \u0631\u0648 \u0642\u0637\u0639 \u06A9\u0631\u062F\u06CC\u060C \u062F\u06CC\u06AF\u0647\u061F
out2|Me \u2014 Yeah. Why are people still joining?|\u0645\u0646 \u2014 \u0622\u0631\u0647. \u067E\u0633 \u0686\u0631\u0627 \u0647\u0646\u0648\u0632 \u062F\u0627\u0631\u0646 \u0645\u06CC\u0627\u0646 \u062A\u0648\u06CC \u0644\u0627\u06CC\u0648\u061F
out3|The Witness \u2014 You promised.|\u0634\u0627\u0647\u062F \u2014 \u0642\u0648\u0644 \u062F\u0627\u062F\u06CC.
`,Yh=Object.fromEntries(kd.trim().split(`
`).map(i=>{let[t,...e]=i.split("|");return[t,e]})),Ul=i=>i<5?1:i<7?2:i<8?3:i<12?4:5;var lt=i=>document.getElementById(i),Vd={play:"M6 3.5 20 12 6 20.5Z",continue:"M3 11a9 9 0 1 1 2.4 7M3 4v7h7M12 7v5l3 2",settings:"M9 3l.7-1h4.6l.8 2.8 2 .9 2.7-.8 2.3 4-2 2v2.2l2 2-2.3 4-2.7-.8-2 .9-.8 2.8H9.7L9 19.2l-2-.9-2.7.8-2.3-4 2-2v-2.2l-2-2 2.3-4 2.7.8 2-.9ZM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 1 1 7.2 0",language:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 4-6 16 0 20 6-4 6-16 0-20",credits:"M3 5h18v14H3ZM3 9h18M3 15h18M8 5v4m0 6v4M16 5v4m0 6v4",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",full:"M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6",phones:"M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5q-2 0-2-2ZM21 13h-4v8h2q2 0 2-2Z",bag:"M9 5V2h6v3M5 10q0-5 5-5h4q5 0 5 5v11H5ZM5 13h14M9 13v3",pause:"M7 5h2v14H7ZM15 5h2v14h-2Z",sprint:"M18 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 11l3-4h5l3 5h5M13 7l-4 7-5 6H2M10 14l6 2-1 6",crouch:"M17 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 9l-5 5 8 1 2 6M12 10l5 2 4-2M8 14l-3 5h6",lamp:"M6 4h12v5l-3 4v8H9v-8L6 9ZM6 8h12M12 14v2",record:"M2 6h13v12H2ZM15 10l7-4v12l-7-4Z",use:"M7 12V6a1.5 1.5 0 0 1 3 0v5-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v7q0 7-6 7H9L2 12q0-3 3-1l2 2Z"},Hd=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(i==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+Vd[i]+'"/></svg>';function Jn(i){let t=i==="game"?["game","backup","previous"]:[i];for(let e of t)try{let n=JSON.parse(localStorage.getItem("villa5."+e));if(["game","backup","previous"].includes(e)&&!qh(n))continue;return n}catch{}return null}function Hn(i,t){try{return localStorage.setItem("villa5."+i,JSON.stringify(t)),!0}catch{return!1}}var Zh={lang:navigator.language.startsWith("fa")?1:0,volume:75,music:56,fx:85,quality:1,sensitivity:50,subtitles:!0,autoTalk:!1,gentle:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,mute:!1},Xt={...Zh},Gd=Jn("prefs");for(let[i,t]of Object.entries(Zh)){let e=Gd?.[i];typeof t=="boolean"&&typeof e=="boolean"&&(Xt[i]=e);let n=i==="lang"?1:i==="quality"?2:100;typeof t=="number"&&Number.isInteger(e)&&e>=0&&e<=n&&(Xt[i]=e)}var Bt=i=>Yh[i]?.[Xt.lang]??i;function _o(){document.documentElement.lang=Xt.lang?"fa":"en";for(let i of document.querySelectorAll("[data-icon],[data-t]")){let{icon:t,t:e}=i.dataset;i.innerHTML=(t?Hd(t==="sound"&&Xt.mute?"mute":t):"")+(e?Bt(e):""),t&&i.setAttribute("aria-label",Bt(e||t))}lt("logo").innerHTML=Xt.lang?"\u0648\u06CC\u0644\u0627\u06CC<br>\u0645\u062A\u0631\u0648\u06A9\u0647":"Abandoned<span>Villa</span>";for(let i of["panel","task","sub","notice","prompt","chapter","phones","rec"])lt(i).dir=Xt.lang?"rtl":"ltr"}function Nl(){lt("menu").hidden=!1,lt("continue").disabled=!Jn("game");let i=e=>{for(let n of lt("options").children)n.classList.toggle("selected",e===n)},t=lt("continue").disabled?lt("new"):lt("continue");i(t);for(let e of lt("options").children)e.onmouseenter=e.onfocus=()=>{e.disabled||i(e)};lt("options").onmouseleave=()=>i(t)}function cn(i,t,e){lt("overlay").hidden=!1;let n=lt("panel");n.innerHTML="<h2>"+Bt(i)+"</h2>"+t;for(let[r,s]of e){let o=document.createElement("button");o.textContent=Bt(r),o.onclick=s,r===e[0][0]&&(o.className="main"),n.append(o)}n.scrollTop=0}function Fl(i,t,e){function n(){Hn("prefs",Xt),_o(),e()}if(t){cn("language","",[["English",()=>{Xt.lang=0,n(),i()}],["\u0641\u0627\u0631\u0633\u06CC",()=>{Xt.lang=1,n(),i()}],["back",i]]);return}let r="";for(let s of["quality","sensitivity","volume","music","fx","language","subtitles","autoTalk","gentle"]){let o=s==="language"?["English","\u0641\u0627\u0631\u0633\u06CC"]:s==="quality"?["low","medium","high"]:null,a=s==="language"?Xt.lang:Xt[s];r+="<label>"+Bt(s)+(o?"<select>"+o.map((c,l)=>'<option value="'+l+'" '+(l===a?"selected":"")+">"+Bt(c)+"</option>").join("")+"</select>":typeof a=="boolean"?'<input type="checkbox" '+(a?"checked":"")+">":'<input type="range" min="0" max="100" value="'+a+'">')+"</label>"}cn("settings",r,[["back",i]]),Array.from(lt("panel").querySelectorAll("input,select")).forEach((s,o)=>{let a=["quality","sensitivity","volume","music","fx","lang","subtitles","autoTalk","gentle"][o];s.oninput=()=>{Xt[a]=s.type==="checkbox"?s.checked:Number(s.value),n(),a==="lang"&&Fl(i,!1,e)}})}var Pn=i=>"<p>"+Bt(i)+"</p>",Jh=i=>(i==="portrait"?'<img src="assets/photo.webp" alt="">':i==="plate"?'<h2 dir="ltr">\u2044\u2044\u2044\u2044\u3000 \u2044\u3000 \u2044\u2044\u2044\u2044\u2044\u2044\u2044</h2>':"")+Pn(i+"Text");function $h(){let i=lt("rain"),t=i.getContext("2d"),e=Math.random,n=Array.from({length:226},()=>[e(),e(),.12+e()*.88]),r=0;function s(o){if(requestAnimationFrame(s),lt("menu").hidden||o-r<32)return;let a=Math.min(.1,(o-r)*.001);r=o;let c=innerWidth,l=innerHeight;(i.width!==c||i.height!==l)&&(i.width=c,i.height=l),t.clearRect(0,0,c,l),t.strokeStyle="#c8e3f56a",t.lineWidth=.85,t.beginPath();for(let u of n){let m=u[0]*c,h=u[1]*l;t.moveTo(m,h),t.lineTo(m-u[2]*3,h+u[2]*17),u[0]=(u[0]+1-a*u[2]*.115)%1,u[1]=(u[1]+a*u[2]*1.3)%1}t.stroke()}requestAnimationFrame(s)}function Kh({x:i,y:t,z:e}){return t<-.1?"stone":e>=21?e>23.1&&e<24.1?"wet":"gravel":e>9?Math.abs(i)>2.12?Math.abs(i)<3.3?"soil":"grass":e>13.4&&e<14.9||e>18.6&&e<19.7?"wet":"stone":Math.abs(i)>3.4&&e>-3&&e<2&&t<6.9?e<-.6&&i<0?"wet":"tiles":i>3.4&&e<=-3&&Math.abs(t)<.1?"tiles":"wood"}function Wd(i){return i>3.1?1.27:i<1.6?.66:.875}function Ir(i,t,e){let n=i.phase||0;return i.phase=n+t/Wd(e),Math.floor(i.phase+.5)>Math.floor(n+.5)}var Qh={tiles:[.61,1.67,2.77,3.8,4.87,5.84],wood:[.986,2.695,4.963],stone:[.154,2.127,3.151,4.32],soil:[.21,.927,1.7,2.59,3.52,4.39,5.37],grass:[.16,.77,1.52,2.28,3.11,4.46,5.28],wet:[.65,1.49,2.34,3.31,4.17,5.07],gravel:[.245,1.21,2.15,3.095,4.13,5.115]},Xd=[...Object.keys(Qh),"hinge","iron","house","breath","ghost","night","pulse","membrane","rattle","fear","rift","motor7","lockjaw","current","knuckles","latch","whisper","timber"],jt,yo,ps,tr,$n,Pr,Vl,Hl,Gl,Wl,Xl,ql,Yl,Zl,Jl,Ol,Bl=0,zl=0,vo={},kl={},qd=0,vn=(i,t)=>i+Math.random()*(t-i);function qe(i,t=0){let e=jt.createGain();return e.gain.value=t,e.connect(i),e}function hn(i,t,e=.16){i.gain.setTargetAtTime(t,jt.currentTime,e)}function Mo(){jt&&(hn(yo,Xt.mute?0:Xt.volume/100,.025),hn(ps,Xt.music/100,.035),hn(tr,Xt.fx/100,.035))}function jh(i,t){let e=jt.createBufferSource();e.buffer=vo[i],e.loop=!0,e.connect(t),e.start()}function Kl(){try{if(jt)return jt.resume(),Ol;jt=new(window.AudioContext||window.webkitAudioContext),jt.resume();let i=jt.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=7,i.connect(jt.destination),yo=qe(i),ps=qe(yo),tr=qe(yo),Mo(),Pr=jt.createBiquadFilter(),Pr.frequency.value=18e3,Pr.connect(tr),$n=qe(Pr,1);let t=jt.createConvolver(),e=jt.createBuffer(2,Math.floor(jt.sampleRate*1.72),jt.sampleRate);for(let o=0;o<2;o++){let a=e.getChannelData(o);for(let c=0;c<a.length;c++){let l=c/jt.sampleRate;a[c]=l<.025?0:vn(-1,1)*.12*Math.exp(-4.4*l)}for(let c of[.027,.046,.073,.102])a[Math.floor((c+o*.003)*jt.sampleRate)]=.8}t.buffer=e,$n.connect(t),Vl=qe(Pr,.19),t.connect(Vl),Wl=qe($n),Xl=qe($n),ql=qe(tr),Yl=qe(ps),Zl=qe(ps),Jl=qe(ps,1),Hl=qe($n),Gl=qe($n);let n=jt.createBuffer(1,jt.sampleRate*2,jt.sampleRate),r=n.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=vn(-1,1);vo.noise=n;let s=jt.createBiquadFilter();return s.frequency.value=860,s.connect(Hl),jh("noise",s),Ol=Promise.all(Xd.map(async o=>{try{let a=await fetch("assets/sound/"+o+".mp3");if(!a.ok)throw Error("Missing audio");let c=vo[o]=await jt.decodeAudioData(await a.arrayBuffer());if(["house","breath","night","pulse","lockjaw","motor7"].includes(o)){for(let l=0;l<c.numberOfChannels;l++){let u=c.getChannelData(l),m=Math.floor(.11*c.sampleRate);for(let h=0;h<m;h++)u[h]*=h/m,u[u.length-1-h]*=h/m}jh(o,{house:Wl,night:Xl,breath:ql,pulse:Yl,lockjaw:Zl,motor7:Gl}[o])}}catch(a){console.warn("Audio unavailable",o,a)}})),Ol}catch(i){console.warn("Web Audio unavailable",i)}}var Ri,$l;function tu(i){$l=i}function eu(i,t){if(!jt)return;let e=/^go|^out|panic|alone|vow|steps|Whisper|portrait|bird|counts|Film/.test(i),n=t==="The Witness"||t==="\u0634\u0627\u0647\u062F",r=t==="Arman"||t==="\u0622\u0631\u0645\u0627\u0646",s=qe(tr,1),o=jt.createBiquadFilter();o.type="lowpass",o.frequency.value=n?2800:e?1700:870,o.connect(s);let a=(r?.79:1.04)*vn(.91,1.08);return n?we("whisper",o,.57,6.8,2.27,.83):e?we("fear",o,.36,r?1.87:.93,1.29,a):we("breath",o,.14,vn(.3,4),1.24,a),()=>hn(s,0,.03)}function jl(i){if(!i||!jt.createPanner)return $n;let t=jt.createPanner();t.panningModel="equalpower",t.refDistance=1.65,t.rolloffFactor=.88,t.setPosition(i.x,i.y+(i.ear||0),i.z);let e=Ri&&Math.abs(Ri.y-i.y)<2.9;if(Ri&&$l&&Math.hypot(Ri.x-i.x,Ri.z-i.z)>2.05&&(!e||!$l.see(Ri,{x:i.x,y:Ri.y,z:i.z},i.block))){let n=jt.createBiquadFilter();n.frequency.value=e?970:540,t.connect(n),n.connect(qe($n,e?.56:.35))}else t.connect($n);return t}function we(i,t,e,n=0,r=99,s=1,o=0){let a=vo[i];if(!a||a.duration<=n)return;let c=jt.createBufferSource(),l=qe(t),u=jt.currentTime+o,m=Math.min(r,a.duration-n)/s;c.buffer=a,c.playbackRate.value=s,l.gain.setValueAtTime(0,u),l.gain.linearRampToValueAtTime(e,u+.008),l.gain.setValueAtTime(e,u+m*.72),l.gain.linearRampToValueAtTime(0,u+m),c.connect(l),c.onended=()=>{c.disconnect(),l.disconnect()},c.start(u,n,Math.min(r,a.duration-n)),qd++}function Lr(i,t,e,n,r=0){let s=jt.createOscillator(),o=jt.currentTime+r,a=qe(i);s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(t*.31,o+n),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(e,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(a),s.start(o),s.stop(o+n)}function Dr(i,t="player",e=2.7){if(!jt)return;let n=Kh(i),r=Qh[n],s=n+t,o=kl[s]===void 0?Math.floor(Math.random()*r.length):(kl[s]+1+Math.floor(Math.random()*(r.length-1)))%r.length;kl[s]=o;let a=jl(i),c=vn(.89,1.09)*(t==="foe"?.69:t==="friend"?.92:1),l=(e>3?1.13:e<1.6?.38:.82)*vn(.84,1.12);we(n,a,l*{tiles:.78,wood:.48,grass:2.1,stone:2.6,gravel:.73,wet:1,soil:6.3}[n],r[o],n==="wood"?.96:.56,c),Lr(a,t==="foe"?78:vn(106,141),l*(t==="foe"?.44:.077),.146),n==="wood"&&Math.random()<.54&&we("timber",a,.48,Math.random()<.55?.74:6.62,1.08,vn(.61,1.03),.048)}function Ql(i,t){if(!jt)return;let e=jl(i),n=[659.25,783.99,987.77,880,783.99,622.25][t];for(let[r,s,o]of[[1,.093,1.52],[2.012,.037,.82],[4.13,.016,.42]]){let a=jt.createOscillator(),c=jt.currentTime,l=qe(e);a.frequency.value=n*r,l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(s,c+.004),l.gain.exponentialRampToValueAtTime(1e-4,c+o),a.connect(l),a.onended=()=>{a.disconnect(),l.disconnect()},a.start(c),a.stop(c+o)}}function qt(i,t){if(!jt)return;let e=jl(t),n=vn(.82,1.13);switch(i){case"projector":for(let r=0;r<4;r++)Lr(e,188,.053,.051,r*.108),we("hinge",e,.074,.42,.089,1.6,r*.108);break;case"hiss":we("whisper",e,.76,Math.random()<.5?.24:6.79,2.8,n);break;case"ghost":we("ghost",e,.79,3.2,4.2,n);break;case"snarl":we("rattle",e,1.07,.11,3.83,n);break;case"scream":we("rift",e,.89,4.83,3.9,n);break;case"inhale":we("breath",e,.82,vn(.12,3),2.1,.71);break;case"knock":we("knuckles",e,1.13,.185,1.61,n),we("knuckles",e,.76,4.64,1.31,n*.91,vn(1.94,3.3));break;case"door":case"hinge":case"creep":i!=="creep"&&we("latch",e,.48,.26,.49,n),we("hinge",e,.54,.24,1.04,n,.17),we("wood",e,1.2,5.22,1.46,i==="creep"?.45:n,.135),we("iron",e,.39,.2,1.03,i==="creep"?.43:.77,.08);break;case"iron":we("iron",e,.78,1.45,.95,n),we("iron",e,.61,.19,1.1,.69,.19);break;case"locked":we("latch",e,.9,.8,.59,n),Lr(e,166,.18,.11);break;case"latch":case"slam":{we("latch",e,i==="slam"?1:.48,i==="slam"?4.43:3.43,i==="slam"?1.54:.45,n);let r=["vault","gate"].includes(t?.id);we(r?"iron":"hinge",e,i==="slam"?1:.45,r?4.38:5.42,1.85,n),Lr(e,117,i==="slam"?.44:.18,.42,.1);break}case"breaker":we("current",e,.94,.13,2.9,1);break;case"static":we("noise",e,.078,0,.32);break;default:we("hinge",e,.31,.427,.25,1.4)}}function Ur(i,t,e,n,r,s,{hidden:o=!1,hush:a=!1,stress:c=0}={}){if(!jt)return;let l=["intro","ending","play","parting","attack"].includes(t),u=t==="intro"||t==="ending";e&&(Ri=e,jt.listener.setPosition(e.x,e.y+1.5,e.z),jt.listener.setOrientation(Math.sin(e.yaw),0,-Math.cos(e.yaw),0,1,0));let m=l&&!a,h=u||e?.z>9;if(hn($n,m?1:0,.085),hn(Vl,h?.034:e?.y<0?.58:.26),Pr.frequency.setTargetAtTime(o?620:u?2800:17400,jt.currentTime,.12),hn(Hl,u?.14:h?.054:.014),hn(Xl,u?.68:h?1.62:.125),hn(Gl,u?.74:0),hn(Wl,!u&&!r?1.3:0),hn(ql,m?o?.31:n>3.7?.54:r?.52:c*.15:0),hn(Yl,m&&r?.23:0,.38),hn(Zl,m&&r?.48:0,.51),hn(Jl,m&&!r?.39:0,.24),!!m&&(Bl-=i,zl-=i,(r||o||c>.63)&&zl<=0&&(zl=r?.49:o?.92:.73,Lr(tr,99,.29,.198),Lr(tr,71,.18,.166,.175)),!r&&Bl<=0)){let d=u?1:vn(.79,1.13);Bl=19/d+vn(7,s?14:28),we("membrane",Jl,u?.54:1,0,19,d)}}function nu(i){let t=lt("sub"),e=lt("speaker"),n=lt("speech"),r=lt("nextLine"),s="",o=0,a=0,c,l=!1;function u(h){l=h>=1;let d=(1-h)*100+"%";n.style.clipPath=l?"none":Xt.lang?"inset(0 0 0 "+d+")":"inset(0 "+d+" 0 0)",r.textContent=Xt.autoTalk?"":Bt(l?"nextLine":"reveal")}function m(){if(!(t.hidden||!s)){if(!l){u(1);return}c?.(),i()}}return t.onclick=m,window.addEventListener("keydown",h=>{t.hidden||!["Enter","Space"].includes(h.code)||h.target?.closest?.("input,select")||(h.stopImmediatePropagation(),h.preventDefault(),h.repeat||m())},!0),{clear(){c?.(),c=null,s="",t.hidden=!0},show(h,d){if(!h||!Xt.subtitles){s&&this.clear();return}let g=h+":"+Xt.lang;if(g!==s){c?.(),s=g,o=d;let[x,f]=Bt(h).split(" \u2014 ");e.textContent=f?x:"",n.textContent=f||x,t.setAttribute("aria-label",Bt(h)+" \xB7 "+Bt("nextLine")),a=Xt.gentle?0:Math.min(1.6,n.textContent.length*.023),c=eu(h,x),l=!1}t.hidden=!1,l?r.textContent=Xt.autoTalk?"":Bt("nextLine"):u(a?Math.min(1,(d-o)/a):1)}}}var ms={intro:[6,4.5],ending:[4,3.5],parting:[3,3.4]};function iu(i,t,e,n,r){if(!r||!ms[i])return t+e;let[s,o]=ms[i],a=(n+1)*o;return n>=s?Math.min(t+e*6,o*s+.01):t<n*o?Math.min(n*o,t+e*6):Math.min(t+e,a-(n===s-1?.89:.02))}var tc=Math.PI*.506,er=(i,t,e)=>(t-i.x)*Math.sin(i.a)+(e-i.z)*Math.cos(i.a),gs=(i,t,e)=>(t-i.x)*Math.cos(i.a)-(e-i.z)*Math.sin(i.a);function li(i,t,e,n,r=i.angle){let s=gs(i,t,e)+i.w*.5,o=er(i,t,e);i.id==="gate"&&(s=Math.min(s,i.w-s));let a=Math.cos(r),c=Math.sin(r),l=i.id==="gate"?i.w*.5:i.w,u=s*a-o*c,m=s*c+o*a,h=Math.max(-u,0,u-l);return h*h+m*m<(n+.078)**2}function bo(i,t){let e=Math.abs(gs(i,t.x,t.z)),n=Math.abs(er(i,t.x,t.z));return Math.abs(t.y-i.block.l*3.6)<.7&&(Math.hypot(Math.max(0,e-i.w*.5),n)<1.9||li(i,t.x,t.z,1.53))}function ec(i,t){i.angle=t,i.leaf.rotation.y=t,i.twin&&(i.twin.rotation.y=-t)}function Nr(i,t,e=0){i.sign=i.fixedSign||e||i.defaultSign,i.open=t,i.motion=null,ec(i,t?i.sign*tc:0)}function Mn(i,t,e,n="hand",r=()=>{}){if(t&&i.locked)return r("locked",i),!1;if(t===i.open)return!1;if(t&&Math.abs(i.angle)<.05){let c=e&&er(i,e.x,e.z);i.sign=c?Math.sign(c):i.defaultSign,i.fixedSign&&(i.sign=i.fixedSign)}i.open=t;let s=i.id==="gate"||i.id==="vault"?"iron":"hinge",o=n==="slow"?3.55:n==="slam"?.36:s==="iron"?1.36:.94,a=t?i.sign*tc:0;return i.motion={from:i.angle,to:a,t:0,duration:Math.max(.26,o*Math.abs(a-i.angle)/tc),style:n,emit:r},r(n==="slow"?"creep":s,i),!0}function ru(i,t,e){let n=i.motion;if(!n)return;n.blocked=!1;let{from:r,to:s,style:o,duration:a,emit:c}=n,l=Math.min(1,n.t+t/a),u=o==="slam"?l*l:l*l*(3-2*l),m=r+(s-r)*u,h=Math.max(1,Math.ceil(Math.abs(m-i.angle)*i.w/.045)),d=(m-i.angle)/h;for(let g=0;g<h;g++){let x=i.angle+d;for(let f of e)if(!(!f||Math.abs(f.y-i.block.l*3.6)>.82)&&li(i,f.x,f.z,.235,x)){i.open?n.blocked=!0:Mn(i,!0,null,"hand",c);return}ec(i,x)}n.t=l,l===1&&(i.motion=null,ec(i,s),i.open||c(o==="slam"?"slam":"latch",i))}function su(i,t,e){let n=1/0;for(let r of i.twin?[i.leaf,i.twin]:[i.leaf]){let s=r===i.twin,o=s||i.twin?i.w/2:i.w,a=i.a+(s?-i.angle:i.angle),c=Math.sin(a),l=Math.cos(a),u=(s?1:-1)*i.w/2,m=t.x-i.x-u*Math.cos(i.a),h=t.z-i.z+u*Math.sin(i.a),d=m*l-h*c-(s?-1:1)*o/2,g=m*c+h*l,x=0,f=i.range;for(let[p,M,b]of[[d,e.x*l-e.z*c,o/2+.015],[g,e.x*c+e.z*l,.078],[t.y-i.y,e.y,i.twin?1.35:1.218]]){if(Math.abs(M)<1e-7){Math.abs(p)>b&&(f=-1);continue}let _=(-b-p)/M,A=(b-p)/M;x=Math.max(x,Math.min(_,A)),f=Math.min(f,Math.max(_,A))}f>=x&&(n=Math.min(n,x))}return n}var ee=3.6,Oe=.81,on=2.8,nr=[{x:1.35,l:-1},{x:-1.35,l:0},{x:1.35,l:1}],Pe=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z,(i.y??0)-(t.y??0)),bn=i=>Math.round(i.y/ee);function So(i,t,e){for(let n of nr)if(!(Math.abs(i-n.x)>Oe||Math.abs(e-(n.l+.5)*ee)>1.9)&&Math.abs(t)<=2.8)return(n.l+(2.8-t)/5.6)*ee;return Math.round(e/ee)*ee}var wo=class{buckets=new Map;walls=[];doors=[];add(t,e,n,r,s,o="wall"){let a={minX:e-r/2,maxX:e+r/2,minZ:n-s/2,maxZ:n+s/2,kind:o,l:t};this.walls.push(a);for(let c=Math.floor(a.minX-.6);c<=Math.floor(a.maxX+.6);c++)for(let l=Math.floor(a.minZ-.6);l<=Math.floor(a.maxZ+.6);l++){let u=t*1e4+(c+40)*100+l;this.buckets.has(u)||this.buckets.set(u,[]),this.buckets.get(u).push(a)}return a}hit(t,e,n,r=.235,s=!1,o=!1){if(Math.abs(t)>14.7||e>28||e<-11)return!0;for(let c of this.doors)if(!(Math.round(n/ee)!==c.block.l||Math.abs(t-c.x)>c.w+.6||Math.abs(e-c.z)>c.w+.6)){if(s&&!c.locked){if(!c.motion&&Math.abs(c.angle)>1.44&&li(c,t,e,r))return c.block;continue}if(li(c,t,e,r))return c.block}let a=this.buckets.get(Math.round(n/ee)*1e4+(Math.floor(t)+40)*100+Math.floor(e));if(!a)return!1;for(let c of a)if(!(c.door||o&&c.kind==="low")&&t>c.minX-r&&t<c.maxX+r&&e>c.minZ-r&&e<c.maxZ+r)return c;return!1}see(t,e,n){let r=Pe(t,e);if(Math.abs(t.y-e.y)>2.2)return!1;for(let s=.08;s<r-.09;s+=.09){let o=s/r,a=this.hit(t.x+(e.x-t.x)*o,t.z+(e.z-t.z)*o,t.y+(e.y-t.y)*o,.02,!1,!0);if(a&&a!==n)return!1}return!0}move(t,e,n){let r=Math.ceil(Math.hypot(e,n)/.055);for(let s=0;s<r;s++)for(let o of["x","z"]){let a=t[o]+(o==="x"?e:n)/r,c=o==="x"?a:t.x,l=o==="z"?a:t.z,u=So(c,l,t.y);Math.abs(u-t.y)<.22&&!this.hit(c,l,u)&&(t[o]=a,t.y=u)}}path(t,e){let n=bn(t),r=bn(e),s=t,o=[];for(let a of nr)if(Math.abs(t.x-a.x)<Oe&&Math.abs(t.z)<2.8&&t.y>a.l*ee&&t.y<(a.l+1)*ee){let c=e.y>t.y;n=a.l+(c?1:0),s={x:a.x,z:c?-3.6:3.6,y:n*ee},o.push(s)}for(;n!==r;){let a=r>n,c=nr.find(h=>h.l===(a?n:n-1));if(!c)return o;let l={x:c.x,z:a?3.6:-3.6,y:n*ee},u=Math.abs(s.x-c.x)<.54&&Math.abs(s.z-l.z)<.83,m=u?[]:this.flat(s,l,n);if(!u&&!m.length&&Pe(s,l)>.53)return o;u||o.push(...m,l),n+=a?1:-1,s={x:c.x,z:-l.z,y:n*ee},o.push(s)}return o.concat(this.flat(s,e,n))}flat(t,e,n){let r=.4,s=n*ee,o=(d,g,x,f)=>({i:d,j:g,x:d*r,z:g*r,y:s,g:x,prev:f,f:x+Math.hypot(d-e.x/r,g-e.z/r)}),a=o(Math.round(t.x/r),Math.round(t.z/r),0,null),c=[a],l=a,u=new Map,m=(d,g)=>!this.hit(d*r,g*r,s,.25,!0)&&Math.abs(So(d*r,g*r,s)-s)<.12;for(let d=0;c.length&&d<3400;d++){let g=0;for(let p=1;p<c.length;p++)c[p].f<c[g].f&&(g=p);let x=c[g];c[g]=c.at(-1),c.pop();let f=x.i*200+x.j;if(!u.has(f)){if(u.set(f,x.g),x.f-x.g<l.f-l.g&&(l=x),l.f-l.g<.85)break;for(let p=-1;p<=1;p++)for(let M=-1;M<=1;M++){let b=x.i+p,_=x.j+M;!u.has(b*200+_)&&m(b,_)&&(!p||!M||m(b,x.j)&&m(x.i,_))&&c.push(o(b,_,x.g+Math.hypot(p,M),x))}}}let h=[];for(;l&&l.prev;)h.unshift({x:l.x,z:l.z,y:s}),l=l.prev;return h}};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ru=0,Dc=1,Iu=2;var Uc=1,Pu=2,ti=3,mi=0,Ke=1,mn=2,vi=0,cr=1,Nc=2,Fc=3,Oc=4,Lu=5,Bi=100,Du=101,Uu=102,Nu=103,Fu=104,Ou=200,Bu=201,zu=202,ku=203,Zo=204,Jo=205,Vu=206,Hu=207,Gu=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,Ju=214,va=0,Ma=1,ba=2,hr=3,Sa=4,wa=5,Ta=6,Aa=7,Bc=0,$u=1,Ku=2,Mi=0,ju=1,Qu=2,tf=3,ef=4,nf=5,rf=6,sf=7;var zc=300,gr=301,xr=302,Ea=303,Ca=304,Ws=306,$o=1e3,Oi=1001,Ko=1002,Un=1003,of=1004;var Xs=1005;var qn=1006,Ra=1007;var Gi=1008;var ei=1009,kc=1010,Vc=1011,Wi=1012,Ia=1013,Xi=1014,ni=1015,qi=1016,Pa=1017,La=1018,_r=1020,Hc=35902,Gc=1021,Wc=1022,Fn=1023,Xc=1024,qc=1025,lr=1026,ur=1027,Yc=1028,Da=1029,Zc=1030,Ua=1031;var Na=1033,qs=33776,Ys=33777,Zs=33778,Js=33779,Fa=35840,Oa=35841,Ba=35842,za=35843,ka=36196,Va=37492,Ha=37496,Ga=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,Ja=37814,$a=37815,Ka=37816,ja=37817,Qa=37818,tl=37819,el=37820,nl=37821,$s=36492,il=36494,rl=36495,Jc=36283,sl=36284,ol=36285,al=36286;var Ss=2300,jo=2301,Yo=2302,Tc=2400,Ac=2401,Ec=2402;var af=3200,lf=3201;var cf=0,hf=1,bi="",Tn="srgb",fr="srgb-linear",ws="linear",ye="srgb";var ar=7680;var Cc=519,uf=512,ff=513,df=514,$c=515,pf=516,mf=517,gf=518,xf=519,Rc=35044;var Kc="300 es",Kn=2e3,Ts=2001,gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,Qo=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Yd(i,t){return(i%t+t)%t}function ic(i,t,e){return(1-e)*i+e*t}function xs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var me=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],m=n[7],h=n[2],d=n[5],g=n[8],x=r[0],f=r[3],p=r[6],M=r[1],b=r[4],_=r[7],A=r[2],C=r[5],R=r[8];return s[0]=o*x+a*M+c*A,s[3]=o*f+a*b+c*C,s[6]=o*p+a*_+c*R,s[1]=l*x+u*M+m*A,s[4]=l*f+u*b+m*C,s[7]=l*p+u*_+m*R,s[2]=h*x+d*M+g*A,s[5]=h*f+d*b+g*C,s[8]=h*p+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],m=u*o-a*l,h=a*c-u*s,d=l*s-o*c,g=e*m+n*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=m*x,t[1]=(r*l-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=h*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rc.makeScale(t,e)),this}rotate(t){return this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Jt;function jc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){let i=Jr("canvas");return i.style.display="block",i}var ou={};function yr(i){i in ou||(ou[i]=!0,console.warn(i))}function yf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function vf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var au=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(r.r=Zr(r.r),r.g=Zr(r.g),r.b=Zr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?ws:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:t,whitePoint:n,transfer:ws,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var ue=Zd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,ta=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fr===void 0&&(Fr=Jr("canvas")),Fr.width=t.width,Fr.height=t.height;let n=Fr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,As=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ks(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sc(r[o].image)):s.push(sc(r[o]))}else s=sc(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $d=0,fn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,r=Oi,s=qn,o=Gi,a=Fn,c=ei,l=i.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ks(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $o:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $o:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=zc;fn.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],u=c[4],m=c[8],h=c[1],d=c[5],g=c[9],x=c[2],f=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(m-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(m+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(d+1)/2,A=(p+1)/2,C=(u+h)/4,R=(m+x)/4,w=(g+f)/4;return b>_&&b>A?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=C/n,s=R/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=C/r,s=w/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=R/s,r=w/s),this.set(n,r,s,e),this}let M=Math.sqrt((f-g)*(f-g)+(m-x)*(m-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(m-x)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new fn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let e=Object.assign({},t.texture.image);return this.texture.source=new As(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Es=class extends fn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends fn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],m=n[r+3],h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=m;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(m!==x||c!==h||l!==d||u!==g){let f=1-a,p=c*h+l*d+u*g+m*x,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),C=Math.atan2(A,p*M);f=Math.sin(f*C)/A,a=Math.sin(a*C)/A}let _=a*M;if(c=c*f+h*_,l=l*f+d*_,u=u*f+g*_,m=m*f+x*_,f===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+m*m);c*=A,l*=A,u*=A,m*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],m=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*m+c*d-l*h,t[e+1]=c*g+u*h+l*m-a*d,t[e+2]=l*g+u*d+a*h-c*m,t[e+3]=u*g-a*m-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),m=a(s/2),h=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*m+l*d*g,this._y=l*d*m-h*u*g,this._z=l*u*g+h*d*m,this._w=l*u*m-h*d*g;break;case"YXZ":this._x=h*u*m+l*d*g,this._y=l*d*m-h*u*g,this._z=l*u*g-h*d*m,this._w=l*u*m+h*d*g;break;case"ZXY":this._x=h*u*m-l*d*g,this._y=l*d*m+h*u*g,this._z=l*u*g+h*d*m,this._w=l*u*m-h*d*g;break;case"ZYX":this._x=h*u*m-l*d*g,this._y=l*d*m+h*u*g,this._z=l*u*g-h*d*m,this._w=l*u*m+h*d*g;break;case"YZX":this._x=h*u*m+l*d*g,this._y=l*d*m+h*u*g,this._z=l*u*g-h*d*m,this._w=l*u*m-h*d*g;break;case"XZY":this._x=h*u*m-l*d*g,this._y=l*d*m-h*u*g,this._z=l*u*g+h*d*m,this._w=l*u*m+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],m=e[10],h=n+a+m;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>m){let d=2*Math.sqrt(1+n-a-m);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>m){let d=2*Math.sqrt(1+a-n-m);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+m-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),m=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*m+this._w*h,this._x=n*m+this._x*h,this._y=r*m+this._y*h,this._z=s*m+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),m=2*(s*n-o*e);return this.x=e+c*l+o*m-a*u,this.y=n+c*u+a*l-s*m,this.z=r+c*m+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new k,cu=new xi,zi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Ao.subVectors(this.max,_s),Or.subVectors(t.a,_s),Br.subVectors(t.b,_s),zr.subVectors(t.c,_s),Ii.subVectors(Br,Or),Pi.subVectors(zr,Br),ir.subVectors(Or,zr);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-ir.z,ir.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,ir.z,0,-ir.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-ir.y,ir.x,0];return!ac(e,Or,Br,zr,Ao)||(e=[1,0,0,0,1,0,0,0,1],!ac(e,Or,Br,zr,Ao))?!1:(Eo.crossVectors(Ii,Pi),e=[Eo.x,Eo.y,Eo.z],ac(e,Or,Br,zr,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new k,new k,new k,new k,new k,new k,new k,new k],Gn=new k,To=new zi,Or=new k,Br=new k,zr=new k,Ii=new k,Pi=new k,ir=new k,_s=new k,Ao=new k,Eo=new k,rr=new k;function ac(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){rr.fromArray(i,s);let a=r.x*Math.abs(rr.x)+r.y*Math.abs(rr.y)+r.z*Math.abs(rr.z),c=t.dot(rr),l=e.dot(rr),u=n.dot(rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Kd=new zi,ys=new k,lc=new k,ki=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ys,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(lc)),this.expandByPoint(ys.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new k,cc=new k,Co=new k,Li=new k,hc=new k,Ro=new k,uc=new k,$r=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){cc.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(cc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Li.dot(this.direction),c=-Li.dot(Co),l=Li.lengthSq(),u=Math.abs(1-o*o),m,h,d,g;if(u>0)if(m=o*c-a,h=o*a-c,g=s*u,m>=0)if(h>=-g)if(h<=g){let x=1/u;m*=x,h*=x,d=m*(m+o*h+2*a)+h*(o*m+h+2*c)+l}else h=s,m=Math.max(0,-(o*h+a)),d=-m*m+h*(h+2*c)+l;else h=-s,m=Math.max(0,-(o*h+a)),d=-m*m+h*(h+2*c)+l;else h<=-g?(m=Math.max(0,-(-o*s+a)),h=m>0?-s:Math.min(Math.max(-s,-c),s),d=-m*m+h*(h+2*c)+l):h<=g?(m=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(m=Math.max(0,-(o*s+a)),h=m>0?s:Math.min(Math.max(-s,-c),s),d=-m*m+h*(h+2*c)+l);else h=o>0?-s:s,m=Math.max(0,-(o*h+a)),d=-m*m+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(cc).addScaledVector(Co,h),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),r=hi.dot(hi)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(a=(t.min.z-h.z)*m,c=(t.max.z-h.z)*m):(a=(t.max.z-h.z)*m,c=(t.min.z-h.z)*m),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,r,s){hc.subVectors(e,t),Ro.subVectors(n,t),uc.crossVectors(hc,Ro);let o=this.direction.dot(uc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let c=a*this.direction.dot(Ro.crossVectors(Li,Ro));if(c<0)return null;let l=a*this.direction.dot(hc.cross(Li));if(l<0||c+l>o)return null;let u=-a*Li.dot(uc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,r,s,o,a,c,l,u,m,h,d,g,x,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,m,h,d,g,x,f)}set(t,e,n,r,s,o,a,c,l,u,m,h,d,g,x,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=m,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/kr.setFromMatrixColumn(t,0).length(),s=1/kr.setFromMatrixColumn(t,1).length(),o=1/kr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let h=o*u,d=o*m,g=a*u,x=a*m;e[0]=c*u,e[4]=-c*m,e[8]=l,e[1]=d+g*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,d=c*m,g=l*u,x=l*m;e[0]=h+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*m,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,d=c*m,g=l*u,x=l*m;e[0]=h-x*a,e[4]=-o*m,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,d=o*m,g=a*u,x=a*m;e[0]=c*u,e[4]=g*l-d,e[8]=h*l+x,e[1]=c*m,e[5]=x*l+h,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-h*m,e[8]=g*m+d,e[1]=m,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*m+g,e[10]=h-x*m}else if(t.order==="XZY"){let h=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-m,e[8]=l*u,e[1]=h*m+x,e[5]=o*u,e[9]=d*m-g,e[2]=g*m-d,e[6]=a*u,e[10]=x*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,Qd)}lookAt(t,e,n){let r=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Di.crossVectors(n,Sn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Di.crossVectors(n,Sn)),Di.normalize(),Io.crossVectors(Sn,Di),r[0]=Di.x,r[4]=Io.x,r[8]=Sn.x,r[1]=Di.y,r[5]=Io.y,r[9]=Sn.y,r[2]=Di.z,r[6]=Io.z,r[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],m=n[5],h=n[9],d=n[13],g=n[2],x=n[6],f=n[10],p=n[14],M=n[3],b=n[7],_=n[11],A=n[15],C=r[0],R=r[4],w=r[8],v=r[12],y=r[1],E=r[5],L=r[9],U=r[13],D=r[2],V=r[6],F=r[10],W=r[14],H=r[3],et=r[7],at=r[11],yt=r[15];return s[0]=o*C+a*y+c*D+l*H,s[4]=o*R+a*E+c*V+l*et,s[8]=o*w+a*L+c*F+l*at,s[12]=o*v+a*U+c*W+l*yt,s[1]=u*C+m*y+h*D+d*H,s[5]=u*R+m*E+h*V+d*et,s[9]=u*w+m*L+h*F+d*at,s[13]=u*v+m*U+h*W+d*yt,s[2]=g*C+x*y+f*D+p*H,s[6]=g*R+x*E+f*V+p*et,s[10]=g*w+x*L+f*F+p*at,s[14]=g*v+x*U+f*W+p*yt,s[3]=M*C+b*y+_*D+A*H,s[7]=M*R+b*E+_*V+A*et,s[11]=M*w+b*L+_*F+A*at,s[15]=M*v+b*U+_*W+A*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],m=t[6],h=t[10],d=t[14],g=t[3],x=t[7],f=t[11],p=t[15];return g*(+s*c*m-r*l*m-s*a*h+n*l*h+r*a*d-n*c*d)+x*(+e*c*d-e*l*h+s*o*h-r*o*d+r*l*u-s*c*u)+f*(+e*l*m-e*a*d-s*o*m+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-e*c*m+e*a*h+r*o*m-n*o*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],m=t[9],h=t[10],d=t[11],g=t[12],x=t[13],f=t[14],p=t[15],M=m*f*l-x*h*l+x*c*d-a*f*d-m*c*p+a*h*p,b=g*h*l-u*f*l-g*c*d+o*f*d+u*c*p-o*h*p,_=u*x*l-g*m*l+g*a*d-o*x*d-u*a*p+o*m*p,A=g*m*c-u*x*c-g*a*h+o*x*h+u*a*f-o*m*f,C=e*M+n*b+r*_+s*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return t[0]=M*R,t[1]=(x*h*s-m*f*s-x*r*d+n*f*d+m*r*p-n*h*p)*R,t[2]=(a*f*s-x*c*s+x*r*l-n*f*l-a*r*p+n*c*p)*R,t[3]=(m*c*s-a*h*s-m*r*l+n*h*l+a*r*d-n*c*d)*R,t[4]=b*R,t[5]=(u*f*s-g*h*s+g*r*d-e*f*d-u*r*p+e*h*p)*R,t[6]=(g*c*s-o*f*s-g*r*l+e*f*l+o*r*p-e*c*p)*R,t[7]=(o*h*s-u*c*s+u*r*l-e*h*l-o*r*d+e*c*d)*R,t[8]=_*R,t[9]=(g*m*s-u*x*s-g*n*d+e*x*d+u*n*p-e*m*p)*R,t[10]=(o*x*s-g*a*s+g*n*l-e*x*l-o*n*p+e*a*p)*R,t[11]=(u*a*s-o*m*s-u*n*l+e*m*l+o*n*d-e*a*d)*R,t[12]=A*R,t[13]=(u*x*r-g*m*r+g*n*h-e*x*h-u*n*f+e*m*f)*R,t[14]=(g*a*r-o*x*r-g*n*c+e*x*c+o*n*f-e*a*f)*R,t[15]=(o*m*r-u*a*r+u*n*c-e*m*c-o*n*h+e*a*h)*R,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,m=a+a,h=s*l,d=s*u,g=s*m,x=o*u,f=o*m,p=a*m,M=c*l,b=c*u,_=c*m,A=n.x,C=n.y,R=n.z;return r[0]=(1-(x+p))*A,r[1]=(d+_)*A,r[2]=(g-b)*A,r[3]=0,r[4]=(d-_)*C,r[5]=(1-(h+p))*C,r[6]=(f+M)*C,r[7]=0,r[8]=(g+b)*R,r[9]=(f-M)*R,r[10]=(1-(h+x))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=kr.set(r[0],r[1],r[2]).length(),o=kr.set(r[4],r[5],r[6]).length(),a=kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Wn.copy(this);let l=1/s,u=1/o,m=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=m,Wn.elements[9]*=m,Wn.elements[10]*=m,e.setFromRotationMatrix(Wn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Kn){let c=this.elements,l=2*s/(e-t),u=2*s/(n-r),m=(e+t)/(e-t),h=(n+r)/(n-r),d,g;if(a===Kn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ts)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Kn){let c=this.elements,l=1/(e-t),u=1/(n-r),m=1/(o-s),h=(e+t)*l,d=(n+r)*u,g,x;if(a===Kn)g=(o+s)*m,x=-2*m;else if(a===Ts)g=s*m,x=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},kr=new k,Wn=new Me,jd=new k(0,0,0),Qd=new k(1,1,1),Di=new k,Io=new k,Sn=new k,hu=new Me,uu=new xi,jn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],m=r[2],h=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ie(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tp=0,fu=new k,Vr=new xi,ui=new Me,Po=new k,vs=new k,ep=new k,np=new xi,du=new k(1,0,0),pu=new k(0,1,0),mu=new k(0,0,1),gu={type:"added"},ip={type:"removed"},Hr={type:"childadded",child:null},fc={type:"childremoved",child:null},pn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new jn,n=new xi,r=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Me},normalMatrix:{value:new Jt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.premultiply(Vr),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(vs,Po,this.up):ui.lookAt(Po,vs,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),Vr.setFromRotationMatrix(ui),this.quaternion.premultiply(Vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let m=c[l];s(t.shapes,m)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),m=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};pn.DEFAULT_UP=new k(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new k,fi=new k,dc=new k,di=new k,Gr=new k,Wr=new k,xu=new k,pc=new k,mc=new k,gc=new k,xc=new Ee,_c=new Ee,yc=new Ee,Fi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Xn.subVectors(t,e),r.cross(Xn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Xn.subVectors(r,e),fi.subVectors(n,e),dc.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(fi),c=Xn.dot(dc),l=fi.dot(fi),u=fi.dot(dc),m=o*l-a*a;if(m===0)return s.set(0,0,0),null;let h=1/m,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return xc.setScalar(0),_c.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(xc,s.x),o.addScaledVector(_c,s.y),o.addScaledVector(yc,s.z),o}static isFrontFacing(t,e,n,r){return Xn.subVectors(n,e),fi.subVectors(t,e),Xn.cross(fi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Xn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Gr.subVectors(r,n),Wr.subVectors(s,n),pc.subVectors(t,n);let c=Gr.dot(pc),l=Wr.dot(pc);if(c<=0&&l<=0)return e.copy(n);mc.subVectors(t,r);let u=Gr.dot(mc),m=Wr.dot(mc);if(u>=0&&m<=u)return e.copy(r);let h=c*m-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Gr,o);gc.subVectors(t,s);let d=Gr.dot(gc),g=Wr.dot(gc);if(g>=0&&d<=g)return e.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Wr,a);let f=u*g-d*m;if(f<=0&&m-u>=0&&d-g>=0)return xu.subVectors(s,r),a=(m-u)/(m-u+(d-g)),e.copy(r).addScaledVector(xu,a);let p=1/(f+x+h);return o=x*p,a=h*p,e.copy(n).addScaledVector(Gr,o).addScaledVector(Wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=ue.workingColorSpace){if(t=Yd(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=vc(o,s,t+1/3),this.g=vc(o,s,t),this.b=vc(o,s,t-1/3)}return ue.toWorkingColorSpace(this,r),this}setStyle(t,e=Tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ue.fromWorkingColorSpace(en.copy(this),t),Math.round(ie(en.r*255,0,255))*65536+Math.round(ie(en.g*255,0,255))*256+Math.round(ie(en.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(en.copy(this),e);let n=en.r,r=en.g,s=en.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let m=o-a;switch(l=u<=.5?m/(o+a):m/(2-o-a),o){case n:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-n)/m+2;break;case s:c=(n-r)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Tn){ue.fromWorkingColorSpace(en.copy(this),t);let e=en.r,n=en.g,r=en.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Lo);let n=ic(Ui.h,Lo.h,e),r=ic(Ui.s,Lo.s,e),s=ic(Ui.l,Lo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new te;te.NAMES=bf;var rp=0,_i=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=cr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=Jo,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Jo&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rs=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new k,Do=new me,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),r=un(r,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rc&&(t.usage=this.usage),t}};var Is=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ps=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},sp=0,Ln=new Me,Mc=new pn,Xr=new k,wn=new zi,Ms=new zi,Ye=new k,ze=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jc(t)?Ps:Is)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(wn.min,Ms.min),wn.expandByPoint(Ye),Ye.addVectors(wn.max,Ms.max),wn.expandByPoint(Ye)):(wn.expandByPoint(Ms.min),wn.expandByPoint(Ms.max))}wn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ye.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ye));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ye.fromBufferAttribute(a,l),c&&(Xr.fromBufferAttribute(t,l),Ye.add(Xr)),r=Math.max(r,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new k,c[w]=new k;let l=new k,u=new k,m=new k,h=new me,d=new me,g=new me,x=new k,f=new k;function p(w,v,y){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,v),m.fromBufferAttribute(n,y),h.fromBufferAttribute(s,w),d.fromBufferAttribute(s,v),g.fromBufferAttribute(s,y),u.sub(l),m.sub(l),d.sub(h),g.sub(h);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(m,-d.y).multiplyScalar(E),f.copy(m).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(E),a[w].add(x),a[v].add(x),a[y].add(x),c[w].add(f),c[v].add(f),c[y].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,v=M.length;w<v;++w){let y=M[w],E=y.start,L=y.count;for(let U=E,D=E+L;U<D;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new k,_=new k,A=new k,C=new k;function R(w){A.fromBufferAttribute(r,w),C.copy(A);let v=a[w];b.copy(v),b.sub(A.multiplyScalar(A.dot(v))).normalize(),_.crossVectors(C,v);let E=_.dot(c[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,E)}for(let w=0,v=M.length;w<v;++w){let y=M[w],E=y.start,L=y.count;for(let U=E,D=E+L;U<D;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new k,s=new k,o=new k,a=new k,c=new k,l=new k,u=new k,m=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),x=t.getX(h+1),f=t.getX(h+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),u.subVectors(o,s),m.subVectors(r,s),u.cross(m),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),m.subVectors(r,s),u.cross(m),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,m=a.normalized,h=new l.constructor(c.length*u),d=0,g=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new Be(h,u,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,m=l.length;u<m;u++){let h=l[u],d=t(h,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let m=0,h=l.length;m<h;m++){let d=l[m];u.push(d.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],m=s[l];for(let h=0,d=m.length;h<d;h++)u.push(m[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_u=new Me,sr=new $r,Uo=new ki,yu=new k,No=new k,Fo=new k,Oo=new k,bc=new k,Bo=new k,vu=new k,zo=new k,Ze=class extends pn{constructor(t=new ze,e=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],m=s[c];u!==0&&(bc.fromBufferAttribute(m,t),o?Bo.addScaledVector(bc,u):Bo.addScaledVector(bc.sub(e),u))}e.add(Bo)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),sr.copy(t.ray).recast(t.near),!(Uo.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Uo,yu)===null||sr.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(_u.copy(s).invert(),sr.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,sr)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,m=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let f=h[g],p=o[f.materialIndex],M=Math.max(f.start,d.start),b=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,A=b;_<A;_+=3){let C=a.getX(_),R=a.getX(_+1),w=a.getX(_+2);r=ko(this,p,t,n,l,u,m,C,R,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let f=g,p=x;f<p;f+=3){let M=a.getX(f),b=a.getX(f+1),_=a.getX(f+2);r=ko(this,o,t,n,l,u,m,M,b,_),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let f=h[g],p=o[f.materialIndex],M=Math.max(f.start,d.start),b=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,A=b;_<A;_+=3){let C=_,R=_+1,w=_+2;r=ko(this,p,t,n,l,u,m,C,R,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let f=g,p=x;f<p;f+=3){let M=f,b=f+1,_=f+2;r=ko(this,o,t,n,l,u,m,M,b,_),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function op(i,t,e,n,r,s,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===mi,a),c===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(zo);return l<e.near||l>e.far?null:{distance:l,point:zo.clone(),object:i}}function ko(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,No),i.getVertexPosition(c,Fo),i.getVertexPosition(l,Oo);let u=op(i,t,e,n,No,Fo,Oo,vu);if(u){let m=new k;Fi.getBarycoord(vu,No,Fo,Oo,m),r&&(u.uv=Fi.getInterpolatedAttribute(r,a,c,l,m,new me)),s&&(u.uv1=Fi.getInterpolatedAttribute(s,a,c,l,m,new me)),o&&(u.normal=Fi.getInterpolatedAttribute(o,a,c,l,m,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new k,materialIndex:0};Fi.getNormal(No,Fo,Oo,h.normal),u.face=h,u.barycoord=m}return u}var Qn=class i extends ze{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],m=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(m,2));function g(x,f,p,M,b,_,A,C,R,w,v){let y=_/R,E=A/w,L=_/2,U=A/2,D=C/2,V=R+1,F=w+1,W=0,H=0,et=new k;for(let at=0;at<F;at++){let yt=at*E-U;for(let kt=0;kt<V;kt++){let se=kt*y-L;et[x]=se*M,et[f]=yt*b,et[p]=D,l.push(et.x,et.y,et.z),et[x]=0,et[f]=0,et[p]=C>0?1:-1,u.push(et.x,et.y,et.z),m.push(kt/R),m.push(1-at/w),W+=1}}for(let at=0;at<w;at++)for(let yt=0;yt<R;yt++){let kt=h+yt+V*at,se=h+yt+V*(at+1),Y=h+(yt+1)+V*(at+1),nt=h+(yt+1)+V*at;c.push(kt,se,nt),c.push(se,Y,nt),H+=6}a.addGroup(d,H,v),d+=H,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let r in n)t[r]=n[r]}return t}function ap(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var ll={clone:vr,merge:nn},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ls=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new k,Mu=new me,bu=new me,He=class extends Ls{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,bu),e.subVectors(bu,Mu)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nc*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qr=-90,Yr=1,ia=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new He(qr,Yr,t,e);r.layers=this.layers,this.add(r);let s=new He(qr,Yr,t,e);s.layers=this.layers,this.add(s);let o=new He(qr,Yr,t,e);o.layers=this.layers,this.add(o);let a=new He(qr,Yr,t,e);a.layers=this.layers,this.add(a);let c=new He(qr,Yr,t,e);c.layers=this.layers,this.add(c);let l=new He(qr,Yr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(m,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ds=class extends fn{constructor(t,e,n,r,s,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:gr,super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ra=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ds(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Qn(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:vi});s.uniforms.tEquirect.value=e;let o=new Ze(r,s),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=qn),new ia(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}};var Us=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Sc=new k,hp=new k,up=new Jt,Dn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Sc.subVectors(n,e).cross(hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||up.getNormalMatrix(t),r=this.coplanarPoint(Sc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new ki,Vo=new k,Ns=class{constructor(t=new Dn,e=new Dn,n=new Dn,r=new Dn,s=new Dn,o=new Dn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){let n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],m=r[6],h=r[7],d=r[8],g=r[9],x=r[10],f=r[11],p=r[12],M=r[13],b=r[14],_=r[15];if(n[0].setComponents(c-s,h-l,f-d,_-p).normalize(),n[1].setComponents(c+s,h+l,f+d,_+p).normalize(),n[2].setComponents(c+o,h+u,f+g,_+M).normalize(),n[3].setComponents(c-o,h-u,f-g,_-M).normalize(),n[4].setComponents(c-a,h-m,f-x,_-b).normalize(),e===Kn)n[5].setComponents(c+a,h+m,f+x,_+b).normalize();else if(e===Ts)n[5].setComponents(a,m,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Vo.x=r.normal.x>0?t.max.x:t.min.x,Vo.y=r.normal.y>0?t.max.y:t.min.y,Vo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kr=class extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sa=new k,oa=new k,Su=new Me,bs=new $r,Ho=new ki,wc=new k,wu=new k,aa=class extends pn{constructor(t=new ze,e=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)sa.fromBufferAttribute(e,r-1),oa.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=sa.distanceTo(oa);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Ho.radius+=s,t.ray.intersectsSphere(Ho)===!1)return;Su.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Su);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,f=g-1;x<f;x+=l){let p=u.getX(x),M=u.getX(x+1),b=Go(this,t,bs,c,p,M);b&&e.push(b)}if(this.isLineLoop){let x=u.getX(g-1),f=u.getX(d),p=Go(this,t,bs,c,x,f);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,f=g-1;x<f;x+=l){let p=Go(this,t,bs,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Go(this,t,bs,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Go(i,t,e,n,r,s){let o=i.geometry.attributes.position;if(sa.fromBufferAttribute(o,r),oa.fromBufferAttribute(o,s),e.distanceSqToSegment(sa,oa,wc,wu)>n)return;wc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wc);if(!(c<t.near||c>t.far))return{distance:c,point:wu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Tu=new k,Au=new k,Fs=class extends aa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Tu.fromBufferAttribute(e,r),Au.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Tu.distanceTo(Au);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jr=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Eu=new Me,Ic=new $r,Wo=new ki,Xo=new k,Os=class extends pn{constructor(t=new ze,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Wo.radius+=s,t.ray.intersectsSphere(Wo)===!1)return;Eu.copy(r).invert(),Ic.copy(t.ray).applyMatrix4(Eu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,m=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=h,x=d;g<x;g++){let f=l.getX(g);Xo.fromBufferAttribute(m,f),Cu(Xo,f,c,r,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let g=h,x=d;g<x;g++)Xo.fromBufferAttribute(m,g),Cu(Xo,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Cu(i,t,e,n,r,s,o){let a=Ic.distanceSqToPoint(i);if(a<e){let c=new k;Ic.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yi=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var dr=class extends fn{constructor(t,e,n,r,s,o,a,c,l,u=lr){if(u!==lr&&u!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===lr&&(n=Xi),n===void 0&&u===ur&&(n=_r),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Un,this.minFilter=c!==void 0?c:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var Bs=class i extends ze{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new k,u=new me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let m=0,h=3;m<=e;m++,h+=3){let d=n+m/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,c.push(u.x,u.y)}for(let m=1;m<=e;m++)s.push(m,m+1,0);this.setIndex(s),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zs=class i extends ze{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],m=[],h=[],d=[],g=0,x=[],f=n/2,p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(d,2));function M(){let _=new k,A=new k,C=0,R=(e-t)/n;for(let w=0;w<=s;w++){let v=[],y=w/s,E=y*(e-t)+t;for(let L=0;L<=r;L++){let U=L/r,D=U*c+a,V=Math.sin(D),F=Math.cos(D);A.x=E*V,A.y=-y*n+f,A.z=E*F,m.push(A.x,A.y,A.z),_.set(V,R,F).normalize(),h.push(_.x,_.y,_.z),d.push(U,1-y),v.push(g++)}x.push(v)}for(let w=0;w<r;w++)for(let v=0;v<s;v++){let y=x[v][w],E=x[v+1][w],L=x[v+1][w+1],U=x[v][w+1];(t>0||v!==0)&&(u.push(y,E,U),C+=3),(e>0||v!==s-1)&&(u.push(E,L,U),C+=3)}l.addGroup(p,C,0),p+=C}function b(_){let A=g,C=new me,R=new k,w=0,v=_===!0?t:e,y=_===!0?1:-1;for(let L=1;L<=r;L++)m.push(0,f*y,0),h.push(0,y,0),d.push(.5,.5),g++;let E=g;for(let L=0;L<=r;L++){let D=L/r*c+a,V=Math.cos(D),F=Math.sin(D);R.x=v*F,R.y=f*y,R.z=v*V,m.push(R.x,R.y,R.z),h.push(0,y,0),C.x=V*.5+.5,C.y=F*.5*y+.5,d.push(C.x,C.y),g++}for(let L=0;L<r;L++){let U=A+L,D=E+L;_===!0?u.push(D,D+1,U):u.push(D+1,D,U),w+=3}l.addGroup(p,w,_===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ks=class i extends ze{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,m=t/a,h=e/c,d=[],g=[],x=[],f=[];for(let p=0;p<u;p++){let M=p*h-o;for(let b=0;b<l;b++){let _=b*m-s;g.push(_,-M,0),x.push(0,0,1),f.push(b/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let b=M+l*p,_=M+l*(p+1),A=M+1+l*(p+1),C=M+1+l*p;d.push(b,_,C),d.push(_,A,C)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pr=class i extends ze{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],m=new k,h=new k,d=[],g=[],x=[],f=[];for(let p=0;p<=n;p++){let M=[],b=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let C=A/e;m.x=-t*Math.cos(r+C*s)*Math.sin(o+b*a),m.y=t*Math.cos(o+b*a),m.z=t*Math.sin(r+C*s)*Math.sin(o+b*a),g.push(m.x,m.y,m.z),h.copy(m).normalize(),x.push(h.x,h.y,h.z),f.push(C+_,1-b),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let b=u[p][M+1],_=u[p][M],A=u[p+1][M],C=u[p+1][M+1];(p!==0||o>0)&&d.push(b,_,C),(p!==n-1||c<Math.PI)&&d.push(_,A,C)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vs=class i extends ze{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new k,m=new k,h=new k;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,f=d/n*Math.PI*2;m.x=(t+e*Math.cos(f))*Math.cos(x),m.y=(t+e*Math.cos(f))*Math.sin(x),m.z=e*Math.sin(f),a.push(m.x,m.y,m.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),h.subVectors(m,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,f=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,M=(r+1)*d+g;o.push(x,f,M),o.push(f,p,M)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Qr=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},la=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break e}o=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ca=class extends mr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ac:s=t,a=2*e-n;break;case Ec:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ac:o=t,c=2*n-e;break;case Ec:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(r-e),x=g*g,f=x*g,p=-h*f+2*h*x-h*g,M=(1+h)*f+(-1.5-2*h)*x+(-.5+h)*g+1,b=(-1-d)*f+(1.5+d)*x+.5*g,_=d*f-d*x;for(let A=0;A!==a;++A)s[A]=p*o[u+A]+M*o[l+A]+b*o[c+A]+_*o[m+A];return s}},ha=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(r-e),m=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*m+o[c+h]*u;return s}},ua=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(e,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ca(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ss:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&fp(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Yo,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(r)c=!0;else{let m=a*n,h=m-n,d=m+n;for(let g=0;g!==n;++g){let x=e[m+g];if(x!==e[h+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let m=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[m+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=jo;var Vi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ss;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Nn{};fa.prototype.ValueTypeName="color";var da=class extends Nn{};da.prototype.ValueTypeName="number";var pa=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let u=l+a;l!==u;l+=4)xi.slerpFlat(s,0,o,l-a,o,l,c);return s}},Hs=class extends Nn{InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ss;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends Nn{};ma.prototype.ValueTypeName="vector";var Pc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ga=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,m){return l.push(u,m),this},this.removeHandler=function(u){let m=l.indexOf(u);return m!==-1&&l.splice(m,2),this},this.getHandler=function(u){for(let m=0,h=l.length;m<h;m+=2){let d=l[m],g=l[m+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},Sf=new ga,ts=class{constructor(t){this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=class extends ts{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Pc.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;let a=Jr("img");function c(){u(),Pc.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(m){u(),r&&r(m),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}};var Gs=class extends ts{constructor(t){super(t)}load(t,e,n,r){let s=new fn,o=new xa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}};var _a=class extends Ls{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ya=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}};var th="\\[\\]\\.:\\/",dp=new RegExp("["+th+"]","g"),eh="[^"+th+"]",pp="[^"+th.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",eh),gp=/(WCOD+)?/.source.replace("WCOD",pp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),yp=new RegExp("^"+mp+gp+xp+_p+"$"),vp=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let r=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(t){let e=yp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);vp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Lc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P1=new Float32Array(1);function nh(i,t,e,n){let r=Mp(n);switch(e){case Gc:return i*t;case Xc:return i*t;case qc:return i*t*2;case Yc:return i*t/r.components*r.byteLength;case Da:return i*t/r.components*r.byteLength;case Zc:return i*t*2/r.components*r.byteLength;case Ua:return i*t*2/r.components*r.byteLength;case Wc:return i*t*3/r.components*r.byteLength;case Fn:return i*t*4/r.components*r.byteLength;case Na:return i*t*4/r.components*r.byteLength;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:case za:return Math.max(i,16)*Math.max(t,8)/4;case Fa:case Ba:return Math.max(i,8)*Math.max(t,8)/2;case ka:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $s:case il:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jc:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mp(i){switch(i){case ei:case kc:return{byteLength:1,components:1};case Wi:case Vc:case qi:return{byteLength:2,components:1};case Pa:case La:return{byteLength:2,components:4};case Xi:case Ia:case ni:return{byteLength:4,components:1};case Hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Rp(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,m=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,c,l){let u=c.array,m=c.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,u);else{m.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<m.length;d++){let g=m[h],x=m[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,m[h]=x)}m.length=h+1;for(let d=0,g=m.length;d<g;d++){let x=m[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,e0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,b0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,C0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,R0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,z0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Om=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$m=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Km=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,tg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ng=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ig=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ag=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:Ip,alphahash_pars_fragment:Pp,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Up,alphatest_pars_fragment:Np,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:kp,beginnormal_vertex:Vp,bsdfs:Hp,iridescence_fragment:Gp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:Zp,color_fragment:Jp,color_pars_fragment:$p,color_pars_vertex:Kp,color_vertex:jp,common:Qp,cube_uv_reflection_fragment:t0,defaultnormal_vertex:e0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:r0,emissivemap_pars_fragment:s0,colorspace_fragment:o0,colorspace_pars_fragment:a0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:b0,envmap_vertex:f0,fog_vertex:d0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:_0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:v0,lights_pars_begin:M0,lights_toon_fragment:S0,lights_toon_pars_fragment:w0,lights_phong_fragment:T0,lights_phong_pars_fragment:A0,lights_physical_fragment:E0,lights_physical_pars_fragment:C0,lights_fragment_begin:R0,lights_fragment_maps:I0,lights_fragment_end:P0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:N0,map_fragment:F0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:V0,morphinstance_vertex:H0,morphcolor_vertex:G0,morphnormal_vertex:W0,morphtarget_pars_vertex:X0,morphtarget_vertex:q0,normal_fragment_begin:Y0,normal_fragment_maps:Z0,normal_pars_fragment:J0,normal_pars_vertex:$0,normal_vertex:K0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:em,iridescence_pars_fragment:nm,opaque_fragment:im,packing:rm,premultiplied_alpha_fragment:sm,project_vertex:om,dithering_fragment:am,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:fm,shadowmap_vertex:dm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:xm,skinnormal_vertex:_m,specularmap_fragment:ym,specularmap_pars_fragment:vm,tonemapping_fragment:Mm,tonemapping_pars_fragment:bm,transmission_fragment:Sm,transmission_pars_fragment:wm,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:Em,worldpos_vertex:Cm,background_vert:Rm,background_frag:Im,backgroundCube_vert:Pm,backgroundCube_frag:Lm,cube_vert:Dm,cube_frag:Um,depth_vert:Nm,depth_frag:Fm,distanceRGBA_vert:Om,distanceRGBA_frag:Bm,equirect_vert:zm,equirect_frag:km,linedashed_vert:Vm,linedashed_frag:Hm,meshbasic_vert:Gm,meshbasic_frag:Wm,meshlambert_vert:Xm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:Zm,meshnormal_vert:Jm,meshnormal_frag:$m,meshphong_vert:Km,meshphong_frag:jm,meshphysical_vert:Qm,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:rg,shadow_vert:sg,shadow_frag:og,sprite_vert:ag,sprite_frag:lg},ut={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ii={basic:{uniforms:nn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:nn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new te(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:nn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:nn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:nn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new te(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:nn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:nn([ut.points,ut.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:nn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:nn([ut.common,ut.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:nn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:nn([ut.sprite,ut.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:nn([ut.common,ut.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:nn([ut.lights,ut.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ii.physical={uniforms:nn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var cl={r:0,b:0,g:0},Mr=new jn,cg=new Me;function hg(i,t,e,n,r,s,o){let a=new te(0),c=s===!0?0:1,l,u,m=null,h=0,d=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,A=g(b);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(b,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===Ws)?(u===void 0&&(u=new Ze(new Qn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:vr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Mr.copy(_.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(Mr)),u.material.toneMapped=ue.getTransfer(A.colorSpace)!==ye,(m!==A||h!==A.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,m=A,h=A.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ze(new ks(2,2),new $e({name:"BackgroundMaterial",uniforms:vr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ue.getTransfer(A.colorSpace)!==ye,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(m!==A||h!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,m=A,h=A.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(cl,Qc(i)),n.buffers.color.setClear(cl.r,cl.g,cl.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:x,addToRenderList:f,dispose:M}}function ug(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(y,E,L,U,D){let V=!1,F=m(U,L,E);s!==F&&(s=F,l(s.object)),V=d(y,U,L,D),V&&g(y,U,L,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(y,E,L,U),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function m(y,E,L){let U=L.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let V=D[E.id];V===void 0&&(V={},D[E.id]=V);let F=V[U];return F===void 0&&(F=h(c()),V[U]=F),F}function h(y){let E=[],L=[],U=[];for(let D=0;D<e;D++)E[D]=0,L[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:U,object:y,attributes:{},index:null}}function d(y,E,L,U){let D=s.attributes,V=E.attributes,F=0,W=L.getAttributes();for(let H in W)if(W[H].location>=0){let at=D[H],yt=V[H];if(yt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),at===void 0||at.attribute!==yt||yt&&at.data!==yt.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function g(y,E,L,U){let D={},V=E.attributes,F=0,W=L.getAttributes();for(let H in W)if(W[H].location>=0){let at=V[H];at===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(at=y.instanceColor));let yt={};yt.attribute=at,at&&at.data&&(yt.data=at.data),D[H]=yt,F++}s.attributes=D,s.attributesNum=F,s.index=U}function x(){let y=s.newAttributes;for(let E=0,L=y.length;E<L;E++)y[E]=0}function f(y){p(y,0)}function p(y,E){let L=s.newAttributes,U=s.enabledAttributes,D=s.attributeDivisors;L[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),D[y]!==E&&(i.vertexAttribDivisor(y,E),D[y]=E)}function M(){let y=s.newAttributes,E=s.enabledAttributes;for(let L=0,U=E.length;L<U;L++)E[L]!==y[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function b(y,E,L,U,D,V,F){F===!0?i.vertexAttribIPointer(y,E,L,D,V):i.vertexAttribPointer(y,E,L,U,D,V)}function _(y,E,L,U){x();let D=U.attributes,V=L.getAttributes(),F=E.defaultAttributeValues;for(let W in V){let H=V[W];if(H.location>=0){let et=D[W];if(et===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){let at=et.normalized,yt=et.itemSize,kt=t.get(et);if(kt===void 0)continue;let se=kt.buffer,Y=kt.type,nt=kt.bytesPerElement,vt=Y===i.INT||Y===i.UNSIGNED_INT||et.gpuType===Ia;if(et.isInterleavedBufferAttribute){let ht=et.data,it=ht.stride,St=et.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<H.locationSize;Vt++)p(H.location+Vt,ht.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<H.locationSize;Vt++)f(H.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Vt=0;Vt<H.locationSize;Vt++)b(H.location+Vt,yt/H.locationSize,Y,at,it*nt,(St+yt/H.locationSize*Vt)*nt,vt)}else{if(et.isInstancedBufferAttribute){for(let ht=0;ht<H.locationSize;ht++)p(H.location+ht,et.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ht=0;ht<H.locationSize;ht++)f(H.location+ht);i.bindBuffer(i.ARRAY_BUFFER,se);for(let ht=0;ht<H.locationSize;ht++)b(H.location+ht,yt/H.locationSize,Y,at,yt*nt,yt/H.locationSize*ht*nt,vt)}}else if(F!==void 0){let at=F[W];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(H.location,at);break;case 3:i.vertexAttrib3fv(H.location,at);break;case 4:i.vertexAttrib4fv(H.location,at);break;default:i.vertexAttrib1fv(H.location,at)}}}}M()}function A(){w();for(let y in n){let E=n[y];for(let L in E){let U=E[L];for(let D in U)u(U[D].object),delete U[D];delete E[L]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let L in E){let U=E[L];for(let D in U)u(U[D].object),delete U[D];delete E[L]}delete n[y.id]}function R(y){for(let E in n){let L=n[E];if(L[y.id]===void 0)continue;let U=L[y.id];for(let D in U)u(U[D].object),delete U[D];delete L[y.id]}}function w(){v(),o=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:f,disableUnusedAttributes:M}}function fg(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,m){m!==0&&(i.drawArraysInstanced(n,l,u,m),e.update(u,n,m))}function a(l,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,m);let d=0;for(let g=0;g<m;g++)d+=u[g];e.update(d,n,1)}function c(l,u,m,h){if(m===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,m);let g=0;for(let x=0;x<m;x++)g+=u[x]*h[x];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let w=R===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ei&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ni&&!w)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let m=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:m,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:A,maxSamples:C}}function pg(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Dn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let d=m.length!==0||h||n!==0||r;return r=h,n=m.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,h){e=u(m,h,0)},this.setState=function(m,h,d){let g=m.clippingPlanes,x=m.clipIntersection,f=m.clipShadows,p=i.get(m);if(!r||g===null||g.length===0||s&&!f)s?u(null):l();else{let M=s?0:n,b=M*4,_=p.clippingState||null;c.value=_,_=u(g,h,b,d);for(let A=0;A!==b;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,h,d,g){let x=m!==null?m.length:0,f=null;if(x!==0){if(f=c.value,g!==!0||f===null){let p=d+x*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(f===null||f.length<p)&&(f=new Float32Array(p));for(let b=0,_=d;b!==x;++b,_+=4)o.copy(m[b]).applyMatrix4(M,a),o.normal.toArray(f,_),f[_+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function mg(i){let t=new WeakMap;function e(o,a){return a===Ea?o.mapping=gr:a===Ca&&(o.mapping=xr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ea||a===Ca)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ra(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ns=4,wf=[.125,.215,.35,.446,.526,.582],wr=20,ih=new _a,Tf=new te,rh=null,sh=0,oh=0,ah=!1,Sr=(1+Math.sqrt(5))/2,es=1/Sr,Af=[new k(-Sr,es,0),new k(Sr,es,0),new k(-es,0,Sr),new k(es,0,Sr),new k(0,Sr,-es),new k(0,Sr,es),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],fl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rh,sh,oh),this._renderer.xr.enabled=ah,t.scissorTest=!1,hl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:qi,format:Fn,colorSpace:fr,depthBuffer:!1},r=Ef(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ef(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gg(s)),this._blurMaterial=xg(s,t,e)}return r}_compileMaterial(t){let e=new Ze(this._lodPlanes[0],t);this._renderer.compile(e,ih)}_sceneToCubeUV(t,e,n,r){let a=new He(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,h=u.toneMapping;u.getClearColor(Tf),u.toneMapping=Mi,u.autoClear=!1;let d=new Rs({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new Ze(new Qn,d),x=!1,f=t.background;f?f.isColor&&(d.color.copy(f),t.background=null,x=!0):(d.color.copy(Tf),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let b=this._cubeSize;hl(r,M*b,p>2?b:0,b,b),u.setRenderTarget(r),x&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=m,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===gr||t.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;hl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ih)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Af[(r-s-1)%Af.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,m=new Ze(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*wr-1),x=s/g,f=isFinite(s)?1+Math.floor(u*x):wr;f>wr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${wr}`);let p=[],M=0;for(let R=0;R<wr;++R){let w=R/x,v=Math.exp(-w*w/2);p.push(v),R===0?M+=v:R<f&&(M+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;h.envMap.value=t.texture,h.samples.value=f,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;let _=this._sizeLods[r],A=3*_*(r>b-ns?r-b+ns:0),C=4*(this._cubeSize-_);hl(e,A,C,3*_,2*_),c.setRenderTarget(e),c.render(m,ih)}};function gg(i){let t=[],e=[],n=[],r=i,s=i-ns+1+wf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>i-ns?c=wf[o-i+ns-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,m=1+l,h=[u,u,m,u,m,m,u,u,m,m,u,m],d=6,g=6,x=3,f=2,p=1,M=new Float32Array(x*g*d),b=new Float32Array(f*g*d),_=new Float32Array(p*g*d);for(let C=0;C<d;C++){let R=C%3*2/3-1,w=C>2?0:-1,v=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];M.set(v,x*g*C),b.set(h,f*g*C);let y=[C,C,C,C,C,C];_.set(y,p*g*C)}let A=new ze;A.setAttribute("position",new Be(M,x)),A.setAttribute("uv",new Be(b,f)),A.setAttribute("faceIndex",new Be(_,p)),t.push(A),r>ns&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ef(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hl(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function xg(i,t,e){let n=new Float32Array(wr),r=new k(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:wr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Cf(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Rf(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function xh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ea||c===Ca,u=c===gr||c===xr;if(l||u){let m=t.get(a),h=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new fl(i)),m=l?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new fl(i)),m=l?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",s),m.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function vg(i,t,e,n){let r={},s=new WeakMap;function o(m){let h=m.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let d=s.get(h);d&&(t.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(m,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function c(m){let h=m.attributes;for(let d in h)t.update(h[d],i.ARRAY_BUFFER)}function l(m){let h=[],d=m.index,g=m.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let b=0,_=M.length;b<_;b+=3){let A=M[b+0],C=M[b+1],R=M[b+2];h.push(A,C,C,R,R,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let A=b+0,C=b+1,R=b+2;h.push(A,C,C,R,R,A)}}else return;let f=new(jc(h)?Ps:Is)(h,1);f.version=x;let p=s.get(m);p&&t.remove(p),s.set(m,f)}function u(m){let h=s.get(m);if(h){let d=m.index;d!==null&&h.version<d.version&&l(m)}else l(m);return s.get(m)}return{get:a,update:c,getWireframeAttribute:u}}function Mg(i,t,e){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*o),e.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,h*o,g),e.update(d,n,g))}function u(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,g);let f=0;for(let p=0;p<g;p++)f+=d[p];e.update(f,n,1)}function m(h,d,g,x){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=m}function bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Sg(i,t,e){let n=new WeakMap,r=new Ee;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==m){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*A*4*m),R=new Es(C,_,A,m);R.type=ni,R.needsUpdate=!0;let w=b*4;for(let y=0;y<m;y++){let E=f[y],L=p[y],U=M[y],D=_*A*4*y;for(let V=0;V<E.count;V++){let F=V*w;d===!0&&(r.fromBufferAttribute(E,V),C[D+F+0]=r.x,C[D+F+1]=r.y,C[D+F+2]=r.z,C[D+F+3]=0),g===!0&&(r.fromBufferAttribute(L,V),C[D+F+4]=r.x,C[D+F+5]=r.y,C[D+F+6]=r.z,C[D+F+7]=0),x===!0&&(r.fromBufferAttribute(U,V),C[D+F+8]=r.x,C[D+F+9]=r.y,C[D+F+10]=r.z,C[D+F+11]=U.itemSize===4?r.w:1)}}h={count:m,texture:R,size:new me(_,A)},n.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function wg(i,t,e,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,m=t.get(c,u);if(r.get(m)!==l&&(t.update(m),r.set(m,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return m}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Zf=new fn,If=new dr(1,1),Jf=new Es,$f=new na,Kf=new Ds,Pf=[],Lf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Nf=new Float32Array(4);function rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Pf[r];if(s===void 0&&(s=new Float32Array(r),Pf[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),We(e,n)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),We(e,n)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),We(e,n)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function kg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(If.compareFunction=$c,s=If):s=Zf,e.setTexture2D(t||s,r)}function Vg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||$f,r)}function Hg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Kf,r)}function Gg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Jf,r)}function Wg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Eg;case 35666:return Cg;case 35674:return Rg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ug;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Xg(i,t){i.uniform1fv(this.addr,t)}function qg(i,t){let e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Yg(i,t){let e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Zg(i,t){let e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Jg(i,t){let e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $g(i,t){let e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Kg(i,t){let e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jg(i,t){i.uniform1iv(this.addr,t)}function Qg(i,t){i.uniform2iv(this.addr,t)}function tx(i,t){i.uniform3iv(this.addr,t)}function ex(i,t){i.uniform4iv(this.addr,t)}function nx(i,t){i.uniform1uiv(this.addr,t)}function ix(i,t){i.uniform2uiv(this.addr,t)}function rx(i,t){i.uniform3uiv(this.addr,t)}function sx(i,t){i.uniform4uiv(this.addr,t)}function ox(i,t,e){let n=this.cache,r=t.length,s=pl(e,r);Ge(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Zf,s[o])}function ax(i,t,e){let n=this.cache,r=t.length,s=pl(e,r);Ge(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||$f,s[o])}function lx(i,t,e){let n=this.cache,r=t.length,s=pl(e,r);Ge(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Kf,s[o])}function cx(i,t,e){let n=this.cache,r=t.length,s=pl(e,r);Ge(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Jf,s[o])}function hx(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Zg;case 35674:return Jg;case 35675:return $g;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return rx;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}var ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hx(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Ff(i,t){i.seq.push(t),i.map[t.id]=t}function ux(i,t,e){let n=i.name,r=n.length;for(lh.lastIndex=0;;){let s=lh.exec(n),o=lh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Ff(e,l===void 0?new ch(a,i,t):new hh(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new uh(a),Ff(e,m)),e=m}}}var is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);ux(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function Of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fx=37297,dx=0;function px(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bf=new Jt;function mx(i){ue._getMatrix(Bf,ue.workingColorSpace,i);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case ws:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+px(i.getShaderSource(t),o)}else return r}function gx(i,t){let e=mx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xx(i,t){let e;switch(t){case ju:e="Linear";break;case Qu:e="Reinhard";break;case tf:e="Cineon";break;case ef:e="ACESFilmic";break;case rf:e="AgX";break;case sf:e="Neutral";break;case nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new k;function _x(){ue.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function vx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function js(i){return i!==""}function kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(bx,wx)}var Sx=new Map;function wx(i,t){let e=Qt[t];if(e===void 0){let n=Sx.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fh(e)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(Tx,Ax)}function Ax(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ex(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Cx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gr:case xr:t="ENVMAP_TYPE_CUBE";break;case Ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xr&&(t="ENVMAP_MODE_REFRACTION"),t}function Ix(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bc:t="ENVMAP_BLENDING_MULTIPLY";break;case $u:t="ENVMAP_BLENDING_MIX";break;case Ku:t="ENVMAP_BLENDING_ADD";break}return t}function Px(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lx(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ex(e),l=Cx(e),u=Rx(e),m=Ix(e),h=Px(e),d=yx(e),g=vx(s),x=r.createProgram(),f,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),p.length>0&&(p+=`
`)):(f=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,gx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=fh(o),o=kf(o,e),o=Vf(o,e),a=fh(a),a=kf(a,e),a=Vf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+f+o,_=M+p+a,A=Of(r,r.VERTEX_SHADER,b),C=Of(r,r.FRAGMENT_SHADER,_);r.attachShader(x,A),r.attachShader(x,C),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(E){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x).trim(),U=r.getShaderInfoLog(A).trim(),D=r.getShaderInfoLog(C).trim(),V=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,A,C);else{let W=zf(r,A,"vertex"),H=zf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+W+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||D==="")&&(F=!1);F&&(E.diagnostics={runnable:V,programLog:L,vertexShader:{log:U,prefix:f},fragmentShader:{log:D,prefix:p}})}r.deleteShader(A),r.deleteShader(C),w=new is(r,x),v=Mx(r,x)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,fx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=C,this}var Dx=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ph(t),e.set(t,n)),n}},ph=class{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}};function Ux(i,t,e,n,r,s,o){let a=new Cs,c=new dh,l=new Set,u=[],m=r.logarithmicDepthBuffer,h=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,y,E,L,U){let D=L.fog,V=U.geometry,F=v.isMeshStandardMaterial?L.environment:null,W=(v.isMeshStandardMaterial?e:t).get(v.envMap||F),H=W&&W.mapping===Ws?W.image.height:null,et=g[v.type];v.precision!==null&&(d=r.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let at=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,yt=at!==void 0?at.length:0,kt=0;V.morphAttributes.position!==void 0&&(kt=1),V.morphAttributes.normal!==void 0&&(kt=2),V.morphAttributes.color!==void 0&&(kt=3);let se,Y,nt,vt;if(et){let _e=ii[et];se=_e.vertexShader,Y=_e.fragmentShader}else se=v.vertexShader,Y=v.fragmentShader,c.update(v),nt=c.getVertexShaderID(v),vt=c.getFragmentShaderID(v);let ht=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),St=U.isInstancedMesh===!0,Vt=U.isBatchedMesh===!0,ve=!!v.map,ne=!!v.matcap,Fe=!!W,N=!!v.aoMap,Cn=!!v.lightMap,oe=!!v.bumpMap,ae=!!v.normalMap,Dt=!!v.displacementMap,Te=!!v.emissiveMap,Pt=!!v.metalnessMap,I=!!v.roughnessMap,S=v.anisotropy>0,G=v.clearcoat>0,K=v.dispersion>0,tt=v.iridescence>0,$=v.sheen>0,It=v.transmission>0,mt=S&&!!v.anisotropyMap,bt=G&&!!v.clearcoatMap,ce=G&&!!v.clearcoatNormalMap,ot=G&&!!v.clearcoatRoughnessMap,wt=tt&&!!v.iridescenceMap,zt=tt&&!!v.iridescenceThicknessMap,Gt=$&&!!v.sheenColorMap,Tt=$&&!!v.sheenRoughnessMap,le=!!v.specularMap,Kt=!!v.specularColorMap,Se=!!v.specularIntensityMap,O=It&&!!v.transmissionMap,ft=It&&!!v.thicknessMap,Z=!!v.gradientMap,j=!!v.alphaMap,_t=v.alphaTest>0,gt=!!v.alphaHash,$t=!!v.extensions,De=Mi;v.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(De=i.toneMapping);let Qe={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:Y,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Vt,batchingColor:Vt&&U._colorsTexture!==null,instancing:St,instancingColor:St&&U.instanceColor!==null,instancingMorph:St&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:fr,alphaToCoverage:!!v.alphaToCoverage,map:ve,matcap:ne,envMap:Fe,envMapMode:Fe&&W.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:Cn,bumpMap:oe,normalMap:ae,displacementMap:h&&Dt,emissiveMap:Te,normalMapObjectSpace:ae&&v.normalMapType===hf,normalMapTangentSpace:ae&&v.normalMapType===cf,metalnessMap:Pt,roughnessMap:I,anisotropy:S,anisotropyMap:mt,clearcoat:G,clearcoatMap:bt,clearcoatNormalMap:ce,clearcoatRoughnessMap:ot,dispersion:K,iridescence:tt,iridescenceMap:wt,iridescenceThicknessMap:zt,sheen:$,sheenColorMap:Gt,sheenRoughnessMap:Tt,specularMap:le,specularColorMap:Kt,specularIntensityMap:Se,transmission:It,transmissionMap:O,thicknessMap:ft,gradientMap:Z,opaque:v.transparent===!1&&v.blending===cr&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:_t,alphaHash:gt,combine:v.combine,mapUv:ve&&x(v.map.channel),aoMapUv:N&&x(v.aoMap.channel),lightMapUv:Cn&&x(v.lightMap.channel),bumpMapUv:oe&&x(v.bumpMap.channel),normalMapUv:ae&&x(v.normalMap.channel),displacementMapUv:Dt&&x(v.displacementMap.channel),emissiveMapUv:Te&&x(v.emissiveMap.channel),metalnessMapUv:Pt&&x(v.metalnessMap.channel),roughnessMapUv:I&&x(v.roughnessMap.channel),anisotropyMapUv:mt&&x(v.anisotropyMap.channel),clearcoatMapUv:bt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(v.sheenRoughnessMap.channel),specularMapUv:le&&x(v.specularMap.channel),specularColorMapUv:Kt&&x(v.specularColorMap.channel),specularIntensityMapUv:Se&&x(v.specularIntensityMap.channel),transmissionMapUv:O&&x(v.transmissionMap.channel),thicknessMapUv:ft&&x(v.thicknessMap.channel),alphaMapUv:j&&x(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ae||S),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(ve||j),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:it,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:kt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:Te&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mn,flipSided:v.side===Ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)y.push(E),y.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(M(y,v),b(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function M(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function b(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let y=g[v.type],E;if(y){let L=ii[y];E=ll.clone(L.uniforms)}else E=v.uniforms;return E}function A(v,y){let E;for(let L=0,U=u.length;L<U;L++){let D=u[L];if(D.cacheKey===y){E=D,++E.usedTimes;break}}return E===void 0&&(E=new Lx(i,y,v,s),u.push(E)),E}function C(v){if(--v.usedTimes===0){let y=u.indexOf(v);u[y]=u[u.length-1],u.pop(),v.destroy()}}function R(v){c.remove(v)}function w(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:C,releaseShaderCache:R,programs:u,dispose:w}}function Nx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Fx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(m,h,d,g,x,f){let p=i[t];return p===void 0?(p={id:m.id,object:m,geometry:h,material:d,groupOrder:g,renderOrder:m.renderOrder,z:x,group:f},i[t]=p):(p.id=m.id,p.object=m,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=m.renderOrder,p.z=x,p.group=f),t++,p}function a(m,h,d,g,x,f){let p=o(m,h,d,g,x,f);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(m,h,d,g,x,f){let p=o(m,h,d,g,x,f);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(m,h){e.length>1&&e.sort(m||Fx),n.length>1&&n.sort(h||Wf),r.length>1&&r.sort(h||Wf)}function u(){for(let m=t,h=i.length;m<h;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function Ox(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Xf,i.set(n,[o])):r>=s.length?(o=new Xf,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new te};break;case"SpotLight":e={position:new k,direction:new k,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kx=0;function Vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hx(i){let t=new Bx,e=zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let r=new k,s=new Me,o=new Me;function a(l){let u=0,m=0,h=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,x=0,f=0,p=0,M=0,b=0,_=0,A=0,C=0,R=0;l.sort(Vx);for(let v=0,y=l.length;v<y;v++){let E=l[v],L=E.color,U=E.intensity,D=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=L.r*U,m+=L.g*U,h+=L.b*U;else if(E.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(E.sh.coefficients[F],U);R++}else if(E.isDirectionalLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let W=E.shadow,H=e.get(E);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=E.shadow.matrix,M++}n.directional[d]=F,d++}else if(E.isSpotLight){let F=t.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(L).multiplyScalar(U),F.distance=D,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,n.spot[x]=F;let W=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,W.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[x]=W.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=V,_++}x++}else if(E.isRectAreaLight){let F=t.get(E);F.color.copy(L).multiplyScalar(U),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),n.rectArea[f]=F,f++}else if(E.isPointLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){let W=E.shadow,H=e.get(E);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=F,g++}else if(E.isHemisphereLight){let F=t.get(E);F.skyColor.copy(E.color).multiplyScalar(U),F.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=h;let w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==f||w.hemiLength!==p||w.numDirectionalShadows!==M||w.numPointShadows!==b||w.numSpotShadows!==_||w.numSpotMaps!==A||w.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,w.directionalLength=d,w.pointLength=g,w.spotLength=x,w.rectAreaLength=f,w.hemiLength=p,w.numDirectionalShadows=M,w.numPointShadows=b,w.numSpotShadows=_,w.numSpotMaps=A,w.numLightProbes=R,n.version=kx++)}function c(l,u){let m=0,h=0,d=0,g=0,x=0,f=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let b=l[p];if(b.isDirectionalLight){let _=n.directional[m];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),m++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),d++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(f),o.identity(),s.copy(b.matrixWorld),s.premultiply(f),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(f),h++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(f),x++}}}return{setup:a,setupView:c,state:n}}function qf(i){let t=new Hx(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Gx(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new qf(i),t.set(r,[a])):s>=o.length?(a=new qf(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qx(i,t,e){let n=new Ns,r=new me,s=new me,o=new Ee,a=new Qr({depthPacking:lf}),c=new la,l={},u=e.maxTextureSize,m={[mi]:Ke,[Ke]:mi,[mn]:mn},h=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(C,R,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(vi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==ti&&this.type===ti,D=p===ti&&this.type!==ti;for(let V=0,F=C.length;V<F;V++){let W=C[V],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let et=H.getFrameExtents();if(r.multiply(et),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/et.x),r.x=s.x*et.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/et.y),r.y=s.y*et.y,H.mapSize.y=s.y)),H.map===null||U===!0||D===!0){let yt=this.type!==ti?{minFilter:Un,magFilter:Un}:{};H.map!==null&&H.map.dispose(),H.map=new dn(r.x,r.y,yt),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let at=H.getViewportCount();for(let yt=0;yt<at;yt++){let kt=H.getViewport(yt);o.set(s.x*kt.x,s.y*kt.y,s.x*kt.z,s.y*kt.w),L.viewport(o),H.updateMatrices(W,yt),n=H.getFrustum(),_(R,w,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===ti&&M(H,w),H.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(v,y,E)};function M(C,R){let w=t.update(x);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new dn(r.x,r.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,w,h,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,w,d,x,null)}function b(C,R,w,v){let y=null,E=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)y=E;else if(y=w.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let L=y.uuid,U=R.uuid,D=l[L];D===void 0&&(D={},l[L]=D);let V=D[U];V===void 0&&(V=y.clone(),D[U]=V,R.addEventListener("dispose",A)),y=V}if(y.visible=R.visible,y.wireframe=R.wireframe,v===ti?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:m[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=w}return y}function _(C,R,w,v,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===ti)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);let U=t.update(C),D=C.material;if(Array.isArray(D)){let V=U.groups;for(let F=0,W=V.length;F<W;F++){let H=V[F],et=D[H.materialIndex];if(et&&et.visible){let at=b(C,et,v,y);C.onBeforeShadow(i,C,R,w,U,at,H),i.renderBufferDirect(w,null,U,at,C,H),C.onAfterShadow(i,C,R,w,U,at,H)}}}else if(D.visible){let V=b(C,D,v,y);C.onBeforeShadow(i,C,R,w,U,V,null),i.renderBufferDirect(w,null,U,V,C,null),C.onAfterShadow(i,C,R,w,U,V,null)}}let L=C.children;for(let U=0,D=L.length;U<D;U++)_(L[U],R,w,v,y)}function A(C){C.target.removeEventListener("dispose",A);for(let w in l){let v=l[w],y=C.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var Yx={[va]:Ma,[ba]:Ta,[Sa]:Aa,[hr]:wa,[Ma]:va,[Ta]:ba,[Aa]:Sa,[wa]:hr};function Zx(i,t){function e(){let O=!1,ft=new Ee,Z=null,j=new Ee(0,0,0,0);return{setMask:function(_t){Z!==_t&&!O&&(i.colorMask(_t,_t,_t,_t),Z=_t)},setLocked:function(_t){O=_t},setClear:function(_t,gt,$t,De,Qe){Qe===!0&&(_t*=De,gt*=De,$t*=De),ft.set(_t,gt,$t,De),j.equals(ft)===!1&&(i.clearColor(_t,gt,$t,De),j.copy(ft))},reset:function(){O=!1,Z=null,j.set(-1,0,0,0)}}}function n(){let O=!1,ft=!1,Z=null,j=null,_t=null;return{setReversed:function(gt){if(ft!==gt){let $t=t.get("EXT_clip_control");ft?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let De=_t;_t=null,this.setClear(De)}ft=gt},getReversed:function(){return ft},setTest:function(gt){gt?ht(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(gt){Z!==gt&&!O&&(i.depthMask(gt),Z=gt)},setFunc:function(gt){if(ft&&(gt=Yx[gt]),j!==gt){switch(gt){case va:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=gt}},setLocked:function(gt){O=gt},setClear:function(gt){_t!==gt&&(ft&&(gt=1-gt),i.clearDepth(gt),_t=gt)},reset:function(){O=!1,Z=null,j=null,_t=null,ft=!1}}}function r(){let O=!1,ft=null,Z=null,j=null,_t=null,gt=null,$t=null,De=null,Qe=null;return{setTest:function(_e){O||(_e?ht(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(_e){ft!==_e&&!O&&(i.stencilMask(_e),ft=_e)},setFunc:function(_e,kn,ai){(Z!==_e||j!==kn||_t!==ai)&&(i.stencilFunc(_e,kn,ai),Z=_e,j=kn,_t=ai)},setOp:function(_e,kn,ai){(gt!==_e||$t!==kn||De!==ai)&&(i.stencilOp(_e,kn,ai),gt=_e,$t=kn,De=ai)},setLocked:function(_e){O=_e},setClear:function(_e){Qe!==_e&&(i.clearStencil(_e),Qe=_e)},reset:function(){O=!1,ft=null,Z=null,j=null,_t=null,gt=null,$t=null,De=null,Qe=null}}}let s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},m={},h=new WeakMap,d=[],g=null,x=!1,f=null,p=null,M=null,b=null,_=null,A=null,C=null,R=new te(0,0,0),w=0,v=!1,y=null,E=null,L=null,U=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=W>=2);let et=null,at={},yt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),se=new Ee().fromArray(yt),Y=new Ee().fromArray(kt);function nt(O,ft,Z,j){let _t=new Uint8Array(4),gt=i.createTexture();i.bindTexture(O,gt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<Z;$t++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ft+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return gt}let vt={};vt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(hr),oe(!1),ae(Dc),ht(i.CULL_FACE),N(vi);function ht(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function it(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function St(O,ft){return m[O]!==ft?(i.bindFramebuffer(O,ft),m[O]=ft,O===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ft),O===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Vt(O,ft){let Z=d,j=!1;if(O){Z=h.get(ft),Z===void 0&&(Z=[],h.set(ft,Z));let _t=O.textures;if(Z.length!==_t.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,$t=_t.length;gt<$t;gt++)Z[gt]=i.COLOR_ATTACHMENT0+gt;Z.length=_t.length,j=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,j=!0);j&&i.drawBuffers(Z)}function ve(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let ne={[Bi]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};ne[Nu]=i.MIN,ne[Fu]=i.MAX;let Fe={[Ou]:i.ZERO,[Bu]:i.ONE,[zu]:i.SRC_COLOR,[Zo]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[Jo]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function N(O,ft,Z,j,_t,gt,$t,De,Qe,_e){if(O===vi){x===!0&&(it(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),O!==Lu){if(O!==f||_e!==v){if((p!==Bi||_!==Bi)&&(i.blendEquation(i.FUNC_ADD),p=Bi,_=Bi),_e)switch(O){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,b=null,A=null,C=null,R.set(0,0,0),w=0,f=O,v=_e}return}_t=_t||ft,gt=gt||Z,$t=$t||j,(ft!==p||_t!==_)&&(i.blendEquationSeparate(ne[ft],ne[_t]),p=ft,_=_t),(Z!==M||j!==b||gt!==A||$t!==C)&&(i.blendFuncSeparate(Fe[Z],Fe[j],Fe[gt],Fe[$t]),M=Z,b=j,A=gt,C=$t),(De.equals(R)===!1||Qe!==w)&&(i.blendColor(De.r,De.g,De.b,Qe),R.copy(De),w=Qe),f=O,v=!1}function Cn(O,ft){O.side===mn?it(i.CULL_FACE):ht(i.CULL_FACE);let Z=O.side===Ke;ft&&(Z=!Z),oe(Z),O.blending===cr&&O.transparent===!1?N(vi):N(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let j=O.stencilWrite;a.setTest(j),j&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Te(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(O){y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),y=O)}function ae(O){O!==Ru?(ht(i.CULL_FACE),O!==E&&(O===Dc?i.cullFace(i.BACK):O===Iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),E=O}function Dt(O){O!==L&&(F&&i.lineWidth(O),L=O)}function Te(O,ft,Z){O?(ht(i.POLYGON_OFFSET_FILL),(U!==ft||D!==Z)&&(i.polygonOffset(ft,Z),U=ft,D=Z)):it(i.POLYGON_OFFSET_FILL)}function Pt(O){O?ht(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function I(O){O===void 0&&(O=i.TEXTURE0+V-1),et!==O&&(i.activeTexture(O),et=O)}function S(O,ft,Z){Z===void 0&&(et===null?Z=i.TEXTURE0+V-1:Z=et);let j=at[Z];j===void 0&&(j={type:void 0,texture:void 0},at[Z]=j),(j.type!==O||j.texture!==ft)&&(et!==Z&&(i.activeTexture(Z),et=Z),i.bindTexture(O,ft||vt[O]),j.type=O,j.texture=ft)}function G(){let O=at[et];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(O){se.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),se.copy(O))}function Tt(O){Y.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function le(O,ft){let Z=l.get(ft);Z===void 0&&(Z=new WeakMap,l.set(ft,Z));let j=Z.get(O);j===void 0&&(j=i.getUniformBlockIndex(ft,O.name),Z.set(O,j))}function Kt(O,ft){let j=l.get(ft).get(O);c.get(ft)!==j&&(i.uniformBlockBinding(ft,j,O.__bindingPointIndex),c.set(ft,j))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,at={},m={},h=new WeakMap,d=[],g=null,x=!1,f=null,p=null,M=null,b=null,_=null,A=null,C=null,R=new te(0,0,0),w=0,v=!1,y=null,E=null,L=null,U=null,D=null,se.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ht,disable:it,bindFramebuffer:St,drawBuffers:Vt,useProgram:ve,setBlending:N,setMaterial:Cn,setFlipSided:oe,setCullFace:ae,setLineWidth:Dt,setPolygonOffset:Te,setScissorTest:Pt,activeTexture:I,bindTexture:S,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:wt,texImage3D:zt,updateUBOMapping:le,uniformBlockBinding:Kt,texStorage2D:ce,texStorage3D:ot,texSubImage2D:$,texSubImage3D:It,compressedTexSubImage2D:mt,compressedTexSubImage3D:bt,scissor:Gt,viewport:Tt,reset:Se}}function Jx(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,u=new WeakMap,m,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):Jr("canvas")}function x(I,S,G){let K=1,tt=Pt(I);if((tt.width>G||tt.height>G)&&(K=G/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(K*tt.width),It=Math.floor(K*tt.height);m===void 0&&(m=g($,It));let mt=S?g($,It):m;return mt.width=$,mt.height=It,mt.getContext("2d").drawImage(I,0,0,$,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+It+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function f(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,S,G,K,tt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=S;if(S===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),S===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),S===i.RGBA){let It=tt?ws:ue.getTransfer(K);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=It===ye?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(I,S){let G;return I?S===null||S===Xi||S===_r?G=i.DEPTH24_STENCIL8:S===ni?G=i.DEPTH32F_STENCIL8:S===Wi&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xi||S===_r?G=i.DEPTH_COMPONENT24:S===ni?G=i.DEPTH_COMPONENT32F:S===Wi&&(G=i.DEPTH_COMPONENT16),G}function A(I,S){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==Un&&I.minFilter!==qn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function C(I){let S=I.target;S.removeEventListener("dispose",C),w(S),S.isVideoTexture&&u.delete(S)}function R(I){let S=I.target;S.removeEventListener("dispose",R),y(S)}function w(I){let S=n.get(I);if(S.__webglInit===void 0)return;let G=I.source,K=h.get(G);if(K){let tt=K[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&v(I),Object.keys(K).length===0&&h.delete(G)}n.remove(I)}function v(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let G=I.source,K=h.get(G);delete K[S.__cacheKey],o.memory.textures--}function y(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let tt=0;tt<S.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=I.textures;for(let K=0,tt=G.length;K<tt;K++){let $=n.get(G[K]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(I)}let E=0;function L(){E=0}function U(){let I=E;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),E+=1,I}function D(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function V(I,S){let G=n.get(I);if(I.isVideoTexture&&Dt(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,I,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function F(I,S){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function W(I,S){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function H(I,S){let G=n.get(I);if(I.version>0&&G.__version!==I.version){nt(G,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let et={[$o]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},at={[Un]:i.NEAREST,[of]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},yt={[uf]:i.NEVER,[xf]:i.ALWAYS,[ff]:i.LESS,[$c]:i.LEQUAL,[df]:i.EQUAL,[gf]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function kt(I,S){if(S.type===ni&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===qn||S.magFilter===Ra||S.magFilter===Xs||S.magFilter===Gi||S.minFilter===qn||S.minFilter===Ra||S.minFilter===Xs||S.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,et[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,at[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Un||S.minFilter!==Xs&&S.minFilter!==Gi||S.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function se(I,S){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",C));let K=S.source,tt=h.get(K);tt===void 0&&(tt={},h.set(K,tt));let $=D(S);if($!==I.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[$].usedTimes++;let It=tt[I.__cacheKey];It!==void 0&&(tt[I.__cacheKey].usedTimes--,It.usedTimes===0&&v(S)),I.__cacheKey=$,I.__webglTexture=tt[$].texture}return G}function Y(I,S,G){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);let tt=se(I,S),$=S.source;e.bindTexture(K,I.__webglTexture,i.TEXTURE0+G);let It=n.get($);if($.version!==It.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let mt=ue.getPrimaries(ue.workingColorSpace),bt=S.colorSpace===bi?null:ue.getPrimaries(S.colorSpace),ce=S.colorSpace===bi||mt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ot=x(S.image,!1,r.maxTextureSize);ot=Te(S,ot);let wt=s.convert(S.format,S.colorSpace),zt=s.convert(S.type),Gt=b(S.internalFormat,wt,zt,S.colorSpace,S.isVideoTexture);kt(K,S);let Tt,le=S.mipmaps,Kt=S.isVideoTexture!==!0,Se=It.__version===void 0||tt===!0,O=$.dataReady,ft=A(S,ot);if(S.isDepthTexture)Gt=_(S.format===ur,S.type),Se&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Gt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ot.width,ot.height,0,wt,zt,null));else if(S.isDataTexture)if(le.length>0){Kt&&Se&&e.texStorage2D(i.TEXTURE_2D,ft,Gt,le[0].width,le[0].height);for(let Z=0,j=le.length;Z<j;Z++)Tt=le[Z],Kt?O&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,wt,zt,Tt.data):e.texImage2D(i.TEXTURE_2D,Z,Gt,Tt.width,Tt.height,0,wt,zt,Tt.data);S.generateMipmaps=!1}else Kt?(Se&&e.texStorage2D(i.TEXTURE_2D,ft,Gt,ot.width,ot.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,wt,zt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ot.width,ot.height,0,wt,zt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Kt&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Gt,le[0].width,le[0].height,ot.depth);for(let Z=0,j=le.length;Z<j;Z++)if(Tt=le[Z],S.format!==Fn)if(wt!==null)if(Kt){if(O)if(S.layerUpdates.size>0){let _t=nh(Tt.width,Tt.height,S.format,S.type);for(let gt of S.layerUpdates){let $t=Tt.data.subarray(gt*_t/Tt.data.BYTES_PER_ELEMENT,(gt+1)*_t/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,gt,Tt.width,Tt.height,1,wt,$t)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,ot.depth,wt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Gt,Tt.width,Tt.height,ot.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,ot.depth,wt,zt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Gt,Tt.width,Tt.height,ot.depth,0,wt,zt,Tt.data)}else{Kt&&Se&&e.texStorage2D(i.TEXTURE_2D,ft,Gt,le[0].width,le[0].height);for(let Z=0,j=le.length;Z<j;Z++)Tt=le[Z],S.format!==Fn?wt!==null?Kt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,wt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Gt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?O&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,wt,zt,Tt.data):e.texImage2D(i.TEXTURE_2D,Z,Gt,Tt.width,Tt.height,0,wt,zt,Tt.data)}else if(S.isDataArrayTexture)if(Kt){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Gt,ot.width,ot.height,ot.depth),O)if(S.layerUpdates.size>0){let Z=nh(ot.width,ot.height,S.format,S.type);for(let j of S.layerUpdates){let _t=ot.data.subarray(j*Z/ot.data.BYTES_PER_ELEMENT,(j+1)*Z/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ot.width,ot.height,1,wt,zt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,wt,zt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ot.width,ot.height,ot.depth,0,wt,zt,ot.data);else if(S.isData3DTexture)Kt?(Se&&e.texStorage3D(i.TEXTURE_3D,ft,Gt,ot.width,ot.height,ot.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,wt,zt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ot.width,ot.height,ot.depth,0,wt,zt,ot.data);else if(S.isFramebufferTexture){if(Se)if(Kt)e.texStorage2D(i.TEXTURE_2D,ft,Gt,ot.width,ot.height);else{let Z=ot.width,j=ot.height;for(let _t=0;_t<ft;_t++)e.texImage2D(i.TEXTURE_2D,_t,Gt,Z,j,0,wt,zt,null),Z>>=1,j>>=1}}else if(le.length>0){if(Kt&&Se){let Z=Pt(le[0]);e.texStorage2D(i.TEXTURE_2D,ft,Gt,Z.width,Z.height)}for(let Z=0,j=le.length;Z<j;Z++)Tt=le[Z],Kt?O&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,wt,zt,Tt):e.texImage2D(i.TEXTURE_2D,Z,Gt,wt,zt,Tt);S.generateMipmaps=!1}else if(Kt){if(Se){let Z=Pt(ot);e.texStorage2D(i.TEXTURE_2D,ft,Gt,Z.width,Z.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,zt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Gt,wt,zt,ot);f(S)&&p(K),It.__version=$.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function nt(I,S,G){if(S.image.length!==6)return;let K=se(I,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let $=n.get(tt);if(tt.version!==$.__version||K===!0){e.activeTexture(i.TEXTURE0+G);let It=ue.getPrimaries(ue.workingColorSpace),mt=S.colorSpace===bi?null:ue.getPrimaries(S.colorSpace),bt=S.colorSpace===bi||It===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ce=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,wt=[];for(let j=0;j<6;j++)!ce&&!ot?wt[j]=x(S.image[j],!0,r.maxCubemapSize):wt[j]=ot?S.image[j].image:S.image[j],wt[j]=Te(S,wt[j]);let zt=wt[0],Gt=s.convert(S.format,S.colorSpace),Tt=s.convert(S.type),le=b(S.internalFormat,Gt,Tt,S.colorSpace),Kt=S.isVideoTexture!==!0,Se=$.__version===void 0||K===!0,O=tt.dataReady,ft=A(S,zt);kt(i.TEXTURE_CUBE_MAP,S);let Z;if(ce){Kt&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,le,zt.width,zt.height);for(let j=0;j<6;j++){Z=wt[j].mipmaps;for(let _t=0;_t<Z.length;_t++){let gt=Z[_t];S.format!==Fn?Gt!==null?Kt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,gt.width,gt.height,Gt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,le,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,gt.width,gt.height,Gt,Tt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,le,gt.width,gt.height,0,Gt,Tt,gt.data)}}}else{if(Z=S.mipmaps,Kt&&Se){Z.length>0&&ft++;let j=Pt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,le,j.width,j.height)}for(let j=0;j<6;j++)if(ot){Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,wt[j].width,wt[j].height,Gt,Tt,wt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,le,wt[j].width,wt[j].height,0,Gt,Tt,wt[j].data);for(let _t=0;_t<Z.length;_t++){let $t=Z[_t].image[j].image;Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,$t.width,$t.height,Gt,Tt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,le,$t.width,$t.height,0,Gt,Tt,$t.data)}}else{Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Gt,Tt,wt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,le,Gt,Tt,wt[j]);for(let _t=0;_t<Z.length;_t++){let gt=Z[_t];Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,Gt,Tt,gt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,le,Gt,Tt,gt.image[j])}}}f(S)&&p(i.TEXTURE_CUBE_MAP),$.__version=tt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function vt(I,S,G,K,tt,$){let It=s.convert(G.format,G.colorSpace),mt=s.convert(G.type),bt=b(G.internalFormat,It,mt,G.colorSpace),ce=n.get(S),ot=n.get(G);if(ot.__renderTarget=S,!ce.__hasExternalTextures){let wt=Math.max(1,S.width>>$),zt=Math.max(1,S.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,bt,wt,zt,S.depth,0,It,mt,null):e.texImage2D(tt,$,bt,wt,zt,0,It,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ae(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,ot.__webglTexture,0,oe(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,ot.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let K=S.depthTexture,tt=K&&K.isDepthTexture?K.type:null,$=_(S.stencilBuffer,tt),It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=oe(S);ae(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,$,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,I)}else{let K=S.textures;for(let tt=0;tt<K.length;tt++){let $=K[tt],It=s.convert($.format,$.colorSpace),mt=s.convert($.type),bt=b($.internalFormat,It,mt,$.colorSpace),ce=oe(S);G&&ae(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,bt,S.width,S.height):ae(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let tt=K.__webglTexture,$=oe(S);if(S.depthTexture.format===lr)ae(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===ur)ae(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function St(I){let S=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=K}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");it(S.__webglFramebuffer,I)}else if(G){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),ht(S.__webglDepthbuffer[K],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ht(S.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(I,S,G){let K=n.get(I);S!==void 0&&vt(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&St(I)}function ve(I){let S=I.texture,G=n.get(I),K=n.get(S);I.addEventListener("dispose",R);let tt=I.textures,$=I.isWebGLCubeRenderTarget===!0,It=tt.length>1;if(It||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let bt=0;bt<S.mipmaps.length;bt++)G.__webglFramebuffer[mt][bt]=i.createFramebuffer()}else G.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)G.__webglFramebuffer[mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(It)for(let mt=0,bt=tt.length;mt<bt;mt++){let ce=n.get(tt[mt]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ae(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){let bt=tt[mt];G.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);let ce=s.convert(bt.format,bt.colorSpace),ot=s.convert(bt.type),wt=b(bt.internalFormat,ce,ot,bt.colorSpace,I.isXRRenderTarget===!0),zt=oe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,wt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),kt(i.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)vt(G.__webglFramebuffer[mt][bt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,bt);else vt(G.__webglFramebuffer[mt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);f(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let mt=0,bt=tt.length;mt<bt;mt++){let ce=tt[mt],ot=n.get(ce);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),kt(i.TEXTURE_2D,ce),vt(G.__webglFramebuffer,I,ce,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),f(ce)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),kt(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)vt(G.__webglFramebuffer[bt],I,S,i.COLOR_ATTACHMENT0,mt,bt);else vt(G.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,mt,0);f(S)&&p(mt),e.unbindTexture()}I.depthBuffer&&St(I)}function ne(I){let S=I.textures;for(let G=0,K=S.length;G<K;G++){let tt=S[G];if(f(tt)){let $=M(I),It=n.get(tt).__webglTexture;e.bindTexture($,It),p($),e.unbindTexture()}}}let Fe=[],N=[];function Cn(I){if(I.samples>0){if(ae(I)===!1){let S=I.textures,G=I.width,K=I.height,tt=i.COLOR_BUFFER_BIT,$=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(I),mt=S.length>1;if(mt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let ce=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,tt,i.NEAREST),c===!0&&(Fe.length=0,N.length=0,Fe.push(i.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Fe.push($),N.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let ce=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,ce,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function oe(I){return Math.min(r.maxSamples,I.samples)}function ae(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Dt(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function Te(I,S){let G=I.colorSpace,K=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==fr&&G!==bi&&(ue.getTransfer(G)===ye?(K!==Fn||tt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Pt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Vt,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Cn,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ae}function $x(i,t){function e(n,r=bi){let s,o=ue.getTransfer(r);if(n===ei)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===Wi)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===Fn)return i.RGBA;if(n===Xc)return i.LUMINANCE;if(n===qc)return i.LUMINANCE_ALPHA;if(n===lr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===Zc)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===qs||n===Ys||n===Zs||n===Js)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Oa||n===Ba||n===za)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Va||n===Ha)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ka||n===Va)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ga)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$s||n===il||n===rl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===$s)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===sl||n===ol||n===al)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===$s)return s.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Kx={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),p=this._getHandJoint(l,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],h=u.position.distanceTo(m.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let r=new fn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends gi{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,m=null,h=null,d=null,g=null,x=new mh,f=e.getContextAttributes(),p=null,M=null,b=[],_=[],A=new me,C=null,R=new He;R.viewport=new Ee;let w=new He;w.viewport=new Ee;let v=[R,w],y=new ya,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=b[Y];return nt===void 0&&(nt=new Qs,b[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=b[Y];return nt===void 0&&(nt=new Qs,b[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=b[Y];return nt===void 0&&(nt=new Qs,b[Y]=nt),nt.getHandSpace()};function U(Y){let nt=_.indexOf(Y.inputSource);if(nt===-1)return;let vt=b[nt];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,l||o),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",V);for(let Y=0;Y<b.length;Y++){let nt=_[Y];nt!==null&&(_[Y]=null,b[Y].disconnect(nt))}E=null,L=null,x.reset(),t.setRenderTarget(p),d=null,h=null,m=null,r=null,M=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return m},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",D),r.addEventListener("inputsourceschange",V),f.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let vt=null,ht=null,it=null;f.depth&&(it=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=f.stencil?ur:lr,ht=f.stencil?_r:Xi);let St={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};m=new XRWebGLBinding(r,e),h=m.createProjectionLayer(St),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new dn(h.textureWidth,h.textureHeight,{format:Fn,type:ei,depthTexture:new dr(h.textureWidth,h.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{let vt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,vt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new dn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(Y){for(let nt=0;nt<Y.removed.length;nt++){let vt=Y.removed[nt],ht=_.indexOf(vt);ht>=0&&(_[ht]=null,b[ht].disconnect(vt))}for(let nt=0;nt<Y.added.length;nt++){let vt=Y.added[nt],ht=_.indexOf(vt);if(ht===-1){for(let St=0;St<b.length;St++)if(St>=_.length){_.push(vt),ht=St;break}else if(_[St]===null){_[St]=vt,ht=St;break}if(ht===-1)break}let it=b[ht];it&&it.connect(vt)}}let F=new k,W=new k;function H(Y,nt,vt){F.setFromMatrixPosition(nt.matrixWorld),W.setFromMatrixPosition(vt.matrixWorld);let ht=F.distanceTo(W),it=nt.projectionMatrix.elements,St=vt.projectionMatrix.elements,Vt=it[14]/(it[10]-1),ve=it[14]/(it[10]+1),ne=(it[9]+1)/it[5],Fe=(it[9]-1)/it[5],N=(it[8]-1)/it[0],Cn=(St[8]+1)/St[0],oe=Vt*N,ae=Vt*Cn,Dt=ht/(-N+Cn),Te=Dt*-N;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Te),Y.translateZ(Dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),it[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Pt=Vt+Dt,I=ve+Dt,S=oe-Te,G=ae+(ht-Te),K=ne*ve/I*Pt,tt=Fe*ve/I*Pt;Y.projectionMatrix.makePerspective(S,G,K,tt,Pt,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function et(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let nt=Y.near,vt=Y.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),y.near=w.near=R.near=nt,y.far=w.far=R.far=vt,(E!==y.near||L!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,L=y.far),R.layers.mask=Y.layers.mask|2,w.layers.mask=Y.layers.mask|4,y.layers.mask=R.layers.mask|w.layers.mask;let ht=Y.parent,it=y.cameras;et(y,ht);for(let St=0;St<it.length;St++)et(it[St],ht);it.length===2?H(y,R,w):y.projectionMatrix.copy(R.projectionMatrix),at(Y,y,ht)};function at(Y,nt,vt){vt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let yt=null;function kt(Y,nt){if(u=nt.getViewerPose(l||o),g=nt,u!==null){let vt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ht=!1;vt.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let St=0;St<vt.length;St++){let Vt=vt[St],ve=null;if(d!==null)ve=d.getViewport(Vt);else{let Fe=m.getViewSubImage(h,Vt);ve=Fe.viewport,St===0&&(t.setRenderTargetTextures(M,Fe.colorTexture,h.ignoreDepthValues?void 0:Fe.depthStencilTexture),t.setRenderTarget(M))}let ne=v[St];ne===void 0&&(ne=new He,ne.layers.enable(St),ne.viewport=new Ee,v[St]=ne),ne.matrix.fromArray(Vt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Vt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ve.x,ve.y,ve.width,ve.height),St===0&&(y.matrix.copy(ne.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(ne)}let it=r.enabledFeatures;if(it&&it.includes("depth-sensing")){let St=m.getDepthInformation(vt[0]);St&&St.isValid&&St.texture&&x.init(t,St,r.renderState)}}for(let vt=0;vt<b.length;vt++){let ht=_[vt],it=b[vt];ht!==null&&it!==void 0&&it.update(ht,nt,l||o)}yt&&yt(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let se=new Yf;se.setAnimationLoop(kt),this.setAnimationLoop=function(Y){yt=Y},this.dispose=function(){}}},br=new jn,t1=new Me;function e1(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Qc(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function r(f,p,M,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(f,p):p.isMeshToonMaterial?(s(f,p),m(f,p)):p.isMeshPhongMaterial?(s(f,p),u(f,p)):p.isMeshStandardMaterial?(s(f,p),h(f,p),p.isMeshPhysicalMaterial&&d(f,p,_)):p.isMeshMatcapMaterial?(s(f,p),g(f,p)):p.isMeshDepthMaterial?s(f,p):p.isMeshDistanceMaterial?(s(f,p),x(f,p)):p.isMeshNormalMaterial?s(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,M,b):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Ke&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Ke&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,_=M.envMapRotation;b&&(f.envMap.value=b,br.copy(_),br.x*=-1,br.y*=-1,br.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),f.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(br)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,M,b){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*M,f.scale.value=b*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function m(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function h(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function d(f,p,M){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let M=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function n1(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function l(M,b){let _=r[M.id];_===void 0&&(g(M),_=u(M),r[M.id]=_,M.addEventListener("dispose",f));let A=b.program;n.updateUBOMapping(M,A);let C=t.render.frame;s[M.id]!==C&&(h(M),s[M.id]=C)}function u(M){let b=m();M.__bindingPointIndex=b;let _=i.createBuffer(),A=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function m(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let b=r[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,R=_.length;C<R;C++){let w=Array.isArray(_[C])?_[C]:[_[C]];for(let v=0,y=w.length;v<y;v++){let E=w[v];if(d(E,C,v,A)===!0){let L=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],D=0;for(let V=0;V<U.length;V++){let F=U[V],W=x(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,L+D,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,D),D+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,b,_,A){let C=M.value,R=b+"_"+_;if(A[R]===void 0)return typeof C=="number"||typeof C=="boolean"?A[R]=C:A[R]=C.clone(),!0;{let w=A[R];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return A[R]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function g(M){let b=M.uniforms,_=0,A=16;for(let R=0,w=b.length;R<w;R++){let v=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,E=v.length;y<E;y++){let L=v[y],U=Array.isArray(L.value)?L.value:[L.value];for(let D=0,V=U.length;D<V;D++){let F=U[D],W=x(F),H=_%A,et=H%W.boundary,at=H+et;_+=et,at!==0&&A-at<W.storage&&(_+=A-at),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=W.storage}}}let C=_%A;return C>0&&(_+=A-C),M.__size=_,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function f(M){let b=M.target;b.removeEventListener("dispose",f);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var dl=class{constructor(t={}){let{canvas:e=_f(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),f=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=Mi,this.toneMappingExposure=1;let _=this,A=!1,C=0,R=0,w=null,v=-1,y=null,E=new Ee,L=new Ee,U=null,D=new te(0),V=0,F=e.width,W=e.height,H=1,et=null,at=null,yt=new Ee(0,0,F,W),kt=new Ee(0,0,F,W),se=!1,Y=new Ns,nt=!1,vt=!1;this.transmissionResolutionScale=1;let ht=new Me,it=new Me,St=new k,Vt=new Ee,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Fe(){return w===null?H:1}let N=n;function Cn(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"172"}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){let B="webgl2";if(N=Cn(B,T),N===null)throw Cn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let oe,ae,Dt,Te,Pt,I,S,G,K,tt,$,It,mt,bt,ce,ot,wt,zt,Gt,Tt,le,Kt,Se,O;function ft(){oe=new yg(N),oe.init(),Kt=new $x(N,oe),ae=new dg(N,oe,t,Kt),Dt=new Zx(N,oe),ae.reverseDepthBuffer&&h&&Dt.buffers.depth.setReversed(!0),Te=new bg(N),Pt=new Nx,I=new Jx(N,oe,Dt,Pt,ae,Kt,Te),S=new mg(_),G=new _g(_),K=new Rp(N),Se=new ug(N,K),tt=new vg(N,K,Te,Se),$=new wg(N,tt,K,Te),Gt=new Sg(N,ae,I),ot=new pg(Pt),It=new Ux(_,S,G,oe,ae,Se,ot),mt=new e1(_,Pt),bt=new Ox,ce=new Gx(oe),zt=new hg(_,S,G,Dt,$,d,c),wt=new qx(_,$,ae),O=new n1(N,Te,ae,Dt),Tt=new fg(N,oe,Te),le=new Mg(N,oe,Te),Te.programs=It.programs,_.capabilities=ae,_.extensions=oe,_.properties=Pt,_.renderLists=bt,_.shadowMap=wt,_.state=Dt,_.info=Te}ft();let Z=new gh(_,N);this.xr=Z,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(F,W,!1))},this.getSize=function(T){return T.set(F,W)},this.setSize=function(T,B,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,W=B,e.width=Math.floor(T*H),e.height=Math.floor(B*H),X===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(F*H,W*H).floor()},this.setDrawingBufferSize=function(T,B,X){F=T,W=B,H=X,e.width=Math.floor(T*X),e.height=Math.floor(B*X),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(yt)},this.setViewport=function(T,B,X,q){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,B,X,q),Dt.viewport(E.copy(yt).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(kt)},this.setScissor=function(T,B,X,q){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,B,X,q),Dt.scissor(L.copy(kt).multiplyScalar(H).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){Dt.setScissorTest(se=T)},this.setOpaqueSort=function(T){et=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(T=!0,B=!0,X=!0){let q=0;if(T){let z=!1;if(w!==null){let rt=w.texture.format;z=rt===Na||rt===Ua||rt===Da}if(z){let rt=w.texture.type,dt=rt===ei||rt===Xi||rt===Wi||rt===_r||rt===Pa||rt===La,Mt=zt.getClearColor(),At=zt.getClearAlpha(),Wt=Mt.r,Yt=Mt.g,Nt=Mt.b;dt?(g[0]=Wt,g[1]=Yt,g[2]=Nt,g[3]=At,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Wt,x[1]=Yt,x[2]=Nt,x[3]=At,N.clearBufferiv(N.COLOR,0,x))}else q|=N.COLOR_BUFFER_BIT}B&&(q|=N.DEPTH_BUFFER_BIT),X&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),zt.dispose(),bt.dispose(),ce.dispose(),Pt.dispose(),S.dispose(),G.dispose(),$.dispose(),Se.dispose(),O.dispose(),It.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",zh),Z.removeEventListener("sessionend",kh),ji.stop()};function j(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=Te.autoReset,B=wt.enabled,X=wt.autoUpdate,q=wt.needsUpdate,z=wt.type;ft(),Te.autoReset=T,wt.enabled=B,wt.autoUpdate=X,wt.needsUpdate=q,wt.type=z}function gt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $t(T){let B=T.target;B.removeEventListener("dispose",$t),De(B)}function De(T){Qe(T),Pt.remove(T)}function Qe(T){let B=Pt.get(T).programs;B!==void 0&&(B.forEach(function(X){It.releaseProgram(X)}),T.isShaderMaterial&&It.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,X,q,z,rt){B===null&&(B=ve);let dt=z.isMesh&&z.matrixWorld.determinant()<0,Mt=Ud(T,B,X,q,z);Dt.setMaterial(q,dt);let At=X.index,Wt=1;if(q.wireframe===!0){if(At=tt.getWireframeAttribute(X),At===void 0)return;Wt=2}let Yt=X.drawRange,Nt=X.attributes.position,he=Yt.start*Wt,de=(Yt.start+Yt.count)*Wt;rt!==null&&(he=Math.max(he,rt.start*Wt),de=Math.min(de,(rt.start+rt.count)*Wt)),At!==null?(he=Math.max(he,0),de=Math.min(de,At.count)):Nt!=null&&(he=Math.max(he,0),de=Math.min(de,Nt.count));let ke=de-he;if(ke<0||ke===1/0)return;Se.setup(z,q,Mt,X,At);let Ue,fe=Tt;if(At!==null&&(Ue=K.get(At),fe=le,fe.setIndex(Ue)),z.isMesh)q.wireframe===!0?(Dt.setLineWidth(q.wireframeLinewidth*Fe()),fe.setMode(N.LINES)):fe.setMode(N.TRIANGLES);else if(z.isLine){let Ft=q.linewidth;Ft===void 0&&(Ft=1),Dt.setLineWidth(Ft*Fe()),z.isLineSegments?fe.setMode(N.LINES):z.isLineLoop?fe.setMode(N.LINE_LOOP):fe.setMode(N.LINE_STRIP)}else z.isPoints?fe.setMode(N.POINTS):z.isSprite&&fe.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)fe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))fe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ft=z._multiDrawStarts,Je=z._multiDrawCounts,pe=z._multiDrawCount,Vn=At?K.get(At).bytesPerElement:1,Rr=Pt.get(q).currentProgram.getUniforms();for(let yn=0;yn<pe;yn++)Rr.setValue(N,"_gl_DrawID",yn),fe.render(Ft[yn]/Vn,Je[yn])}else if(z.isInstancedMesh)fe.renderInstances(he,ke,z.count);else if(X.isInstancedBufferGeometry){let Ft=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Je=Math.min(X.instanceCount,Ft);fe.renderInstances(he,ke,Je)}else fe.render(he,ke)};function _e(T,B,X){T.transparent===!0&&T.side===mn&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,xo(T,B,X),T.side=mi,T.needsUpdate=!0,xo(T,B,X),T.side=mn):xo(T,B,X)}this.compile=function(T,B,X=null){X===null&&(X=T),p=ce.get(X),p.init(B),b.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let q=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let rt=z.material;if(rt)if(Array.isArray(rt))for(let dt=0;dt<rt.length;dt++){let Mt=rt[dt];_e(Mt,X,z),q.add(Mt)}else _e(rt,X,z),q.add(rt)}),b.pop(),p=null,q},this.compileAsync=function(T,B,X=null){let q=this.compile(T,B,X);return new Promise(z=>{function rt(){if(q.forEach(function(dt){Pt.get(dt).currentProgram.isReady()&&q.delete(dt)}),q.size===0){z(T);return}setTimeout(rt,10)}oe.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let kn=null;function ai(T){kn&&kn(T)}function zh(){ji.stop()}function kh(){ji.start()}let ji=new Yf;ji.setAnimationLoop(ai),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){kn=T,Z.setAnimationLoop(T),T===null?ji.stop():ji.start()},Z.addEventListener("sessionstart",zh),Z.addEventListener("sessionend",kh),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,B,w),p=ce.get(T,b.length),p.init(B),b.push(p),it.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(it),vt=this.localClippingEnabled,nt=ot.init(this.clippingPlanes,vt),f=bt.get(T,M.length),f.init(),M.push(f),Z.enabled===!0&&Z.isPresenting===!0){let rt=_.xr.getDepthSensingMesh();rt!==null&&Ll(rt,B,-1/0,_.sortObjects)}Ll(T,B,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(et,at),ne=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ne&&zt.addToRenderList(f,T),this.info.render.frame++,nt===!0&&ot.beginShadows();let X=p.state.shadowsArray;wt.render(X,T,B),nt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=f.opaque,z=f.transmissive;if(p.setupLights(),B.isArrayCamera){let rt=B.cameras;if(z.length>0)for(let dt=0,Mt=rt.length;dt<Mt;dt++){let At=rt[dt];Hh(q,z,T,At)}ne&&zt.render(T);for(let dt=0,Mt=rt.length;dt<Mt;dt++){let At=rt[dt];Vh(f,T,At,At.viewport)}}else z.length>0&&Hh(q,z,T,B),ne&&zt.render(T),Vh(f,T,B);w!==null&&R===0&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(_,T,B),Se.resetDefaultState(),v=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],nt===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?f=M[M.length-1]:f=null};function Ll(T,B,X,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){q&&Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(it);let dt=$.update(T),Mt=T.material;Mt.visible&&f.push(T,dt,Mt,X,Vt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let dt=$.update(T),Mt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Vt.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Vt.copy(dt.boundingSphere.center)),Vt.applyMatrix4(T.matrixWorld).applyMatrix4(it)),Array.isArray(Mt)){let At=dt.groups;for(let Wt=0,Yt=At.length;Wt<Yt;Wt++){let Nt=At[Wt],he=Mt[Nt.materialIndex];he&&he.visible&&f.push(T,dt,he,X,Vt.z,Nt)}}else Mt.visible&&f.push(T,dt,Mt,X,Vt.z,null)}}let rt=T.children;for(let dt=0,Mt=rt.length;dt<Mt;dt++)Ll(rt[dt],B,X,q)}function Vh(T,B,X,q){let z=T.opaque,rt=T.transmissive,dt=T.transparent;p.setupLightsView(X),nt===!0&&ot.setGlobalState(_.clippingPlanes,X),q&&Dt.viewport(E.copy(q)),z.length>0&&go(z,B,X),rt.length>0&&go(rt,B,X),dt.length>0&&go(dt,B,X),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Hh(T,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new dn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?qi:ei,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let rt=p.state.transmissionRenderTarget[q.id],dt=q.viewport||E;rt.setSize(dt.z*_.transmissionResolutionScale,dt.w*_.transmissionResolutionScale);let Mt=_.getRenderTarget();_.setRenderTarget(rt),_.getClearColor(D),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),ne&&zt.render(X);let At=_.toneMapping;_.toneMapping=Mi;let Wt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),nt===!0&&ot.setGlobalState(_.clippingPlanes,q),go(T,X,q),I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Nt=0,he=B.length;Nt<he;Nt++){let de=B[Nt],ke=de.object,Ue=de.geometry,fe=de.material,Ft=de.group;if(fe.side===mn&&ke.layers.test(q.layers)){let Je=fe.side;fe.side=Ke,fe.needsUpdate=!0,Gh(ke,X,q,Ue,fe,Ft),fe.side=Je,fe.needsUpdate=!0,Yt=!0}}Yt===!0&&(I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt))}_.setRenderTarget(Mt),_.setClearColor(D,V),Wt!==void 0&&(q.viewport=Wt),_.toneMapping=At}function go(T,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,rt=T.length;z<rt;z++){let dt=T[z],Mt=dt.object,At=dt.geometry,Wt=q===null?dt.material:q,Yt=dt.group;Mt.layers.test(X.layers)&&Gh(Mt,B,X,At,Wt,Yt)}}function Gh(T,B,X,q,z,rt){T.onBeforeRender(_,B,X,q,z,rt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(_,B,X,q,T,rt),z.transparent===!0&&z.side===mn&&z.forceSinglePass===!1?(z.side=Ke,z.needsUpdate=!0,_.renderBufferDirect(X,B,q,z,T,rt),z.side=mi,z.needsUpdate=!0,_.renderBufferDirect(X,B,q,z,T,rt),z.side=mn):_.renderBufferDirect(X,B,q,z,T,rt),T.onAfterRender(_,B,X,q,z,rt)}function xo(T,B,X){B.isScene!==!0&&(B=ve);let q=Pt.get(T),z=p.state.lights,rt=p.state.shadowsArray,dt=z.state.version,Mt=It.getParameters(T,z.state,rt,B,X),At=It.getProgramCacheKey(Mt),Wt=q.programs;q.environment=T.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(T.isMeshStandardMaterial?G:S).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",$t),Wt=new Map,q.programs=Wt);let Yt=Wt.get(At);if(Yt!==void 0){if(q.currentProgram===Yt&&q.lightsStateVersion===dt)return Xh(T,Mt),Yt}else Mt.uniforms=It.getUniforms(T),T.onBeforeCompile(Mt,_),Yt=It.acquireProgram(Mt,At),Wt.set(At,Yt),q.uniforms=Mt.uniforms;let Nt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=ot.uniform),Xh(T,Mt),q.needsLights=Fd(T),q.lightsStateVersion=dt,q.needsLights&&(Nt.ambientLightColor.value=z.state.ambient,Nt.lightProbe.value=z.state.probe,Nt.directionalLights.value=z.state.directional,Nt.directionalLightShadows.value=z.state.directionalShadow,Nt.spotLights.value=z.state.spot,Nt.spotLightShadows.value=z.state.spotShadow,Nt.rectAreaLights.value=z.state.rectArea,Nt.ltc_1.value=z.state.rectAreaLTC1,Nt.ltc_2.value=z.state.rectAreaLTC2,Nt.pointLights.value=z.state.point,Nt.pointLightShadows.value=z.state.pointShadow,Nt.hemisphereLights.value=z.state.hemi,Nt.directionalShadowMap.value=z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Nt.spotShadowMap.value=z.state.spotShadowMap,Nt.spotLightMatrix.value=z.state.spotLightMatrix,Nt.spotLightMap.value=z.state.spotLightMap,Nt.pointShadowMap.value=z.state.pointShadowMap,Nt.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Yt,q.uniformsList=null,Yt}function Wh(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=is.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Xh(T,B){let X=Pt.get(T);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Ud(T,B,X,q,z){B.isScene!==!0&&(B=ve),I.resetTextureUnits();let rt=B.fog,dt=q.isMeshStandardMaterial?B.environment:null,Mt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:fr,At=(q.isMeshStandardMaterial?G:S).get(q.envMap||dt),Wt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!X.morphAttributes.position,he=!!X.morphAttributes.normal,de=!!X.morphAttributes.color,ke=Mi;q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ke=_.toneMapping);let Ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=Ue!==void 0?Ue.length:0,Ft=Pt.get(q),Je=p.state.lights;if(nt===!0&&(vt===!0||T!==y)){let sn=T===y&&q.id===v;ot.setState(q,T,sn)}let pe=!1;q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Je.state.version||Ft.outputColorSpace!==Mt||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isBatchedMesh&&Ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==At||q.fog===!0&&Ft.fog!==rt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ot.numPlanes||Ft.numIntersection!==ot.numIntersection)||Ft.vertexAlphas!==Wt||Ft.vertexTangents!==Yt||Ft.morphTargets!==Nt||Ft.morphNormals!==he||Ft.morphColors!==de||Ft.toneMapping!==ke||Ft.morphTargetsCount!==fe)&&(pe=!0):(pe=!0,Ft.__version=q.version);let Vn=Ft.currentProgram;pe===!0&&(Vn=xo(q,B,z));let Rr=!1,yn=!1,ds=!1,Ie=Vn.getUniforms(),Rn=Ft.uniforms;if(Dt.useProgram(Vn.program)&&(Rr=!0,yn=!0,ds=!0),q.id!==v&&(v=q.id,yn=!0),Rr||y!==T){Dt.buffers.depth.getReversed()?(ht.copy(T.projectionMatrix),vf(ht),Mf(ht),Ie.setValue(N,"projectionMatrix",ht)):Ie.setValue(N,"projectionMatrix",T.projectionMatrix),Ie.setValue(N,"viewMatrix",T.matrixWorldInverse);let ln=Ie.map.cameraPosition;ln!==void 0&&ln.setValue(N,St.setFromMatrixPosition(T.matrixWorld)),ae.logarithmicDepthBuffer&&Ie.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ie.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,yn=!0,ds=!0)}if(z.isSkinnedMesh){Ie.setOptional(N,z,"bindMatrix"),Ie.setOptional(N,z,"bindMatrixInverse");let sn=z.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ie.setValue(N,"boneTexture",sn.boneTexture,I))}z.isBatchedMesh&&(Ie.setOptional(N,z,"batchingTexture"),Ie.setValue(N,"batchingTexture",z._matricesTexture,I),Ie.setOptional(N,z,"batchingIdTexture"),Ie.setValue(N,"batchingIdTexture",z._indirectTexture,I),Ie.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Ie.setValue(N,"batchingColorTexture",z._colorsTexture,I));let In=X.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Gt.update(z,X,Vn),(yn||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,Ie.setValue(N,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Rn.envMap.value=At,Rn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Rn.envMapIntensity.value=B.environmentIntensity),yn&&(Ie.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&Nd(Rn,ds),rt&&q.fog===!0&&mt.refreshFogUniforms(Rn,rt),mt.refreshMaterialUniforms(Rn,q,H,W,p.state.transmissionRenderTarget[T.id]),is.upload(N,Wh(Ft),Rn,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(is.upload(N,Wh(Ft),Rn,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ie.setValue(N,"center",z.center),Ie.setValue(N,"modelViewMatrix",z.modelViewMatrix),Ie.setValue(N,"normalMatrix",z.normalMatrix),Ie.setValue(N,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let sn=q.uniformsGroups;for(let ln=0,Dl=sn.length;ln<Dl;ln++){let Qi=sn[ln];O.update(Qi,Vn),O.bind(Qi,Vn)}}return Vn}function Nd(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Fd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,B,X){Pt.get(T.texture).__webglTexture=B,Pt.get(T.depthTexture).__webglTexture=X;let q=Pt.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let X=Pt.get(T);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};let Od=N.createFramebuffer();this.setRenderTarget=function(T,B=0,X=0){w=T,C=B,R=X;let q=!0,z=null,rt=!1,dt=!1;if(T){let At=Pt.get(T);if(At.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(At.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(At.__hasExternalTextures)I.rebindTextures(T,Pt.get(T.texture).__webglTexture,Pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Nt=T.depthTexture;if(At.__boundDepthTexture!==Nt){if(Nt!==null&&Pt.has(Nt)&&(T.width!==Nt.image.width||T.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(dt=!0);let Yt=Pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?z=Yt[B][X]:z=Yt[B],rt=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?z=Pt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[X]:z=Yt,E.copy(T.viewport),L.copy(T.scissor),U=T.scissorTest}else E.copy(yt).multiplyScalar(H).floor(),L.copy(kt).multiplyScalar(H).floor(),U=se;if(X!==0&&(z=Od),Dt.bindFramebuffer(N.FRAMEBUFFER,z)&&q&&Dt.drawBuffers(T,z),Dt.viewport(E),Dt.scissor(L),Dt.setScissorTest(U),rt){let At=Pt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,At.__webglTexture,X)}else if(dt){let At=Pt.get(T.texture),Wt=B;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,X,Wt)}else if(T!==null&&X!==0){let At=Pt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,At.__webglTexture,X)}v=-1},this.readRenderTargetPixels=function(T,B,X,q,z,rt,dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){Dt.bindFramebuffer(N.FRAMEBUFFER,Mt);try{let At=T.texture,Wt=At.format,Yt=At.type;if(!ae.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&X>=0&&X<=T.height-z&&N.readPixels(B,X,q,z,Kt.convert(Wt),Kt.convert(Yt),rt)}finally{let At=w!==null?Pt.get(w).__webglFramebuffer:null;Dt.bindFramebuffer(N.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(T,B,X,q,z,rt,dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){let At=T.texture,Wt=At.format,Yt=At.type;if(!ae.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-q&&X>=0&&X<=T.height-z){Dt.bindFramebuffer(N.FRAMEBUFFER,Mt);let Nt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Nt),N.bufferData(N.PIXEL_PACK_BUFFER,rt.byteLength,N.STREAM_READ),N.readPixels(B,X,q,z,Kt.convert(Wt),Kt.convert(Yt),0);let he=w!==null?Pt.get(w).__webglFramebuffer:null;Dt.bindFramebuffer(N.FRAMEBUFFER,he);let de=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yf(N,de,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Nt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,rt),N.deleteBuffer(Nt),N.deleteSync(de),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,X=0){T.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let q=Math.pow(2,-X),z=Math.floor(T.image.width*q),rt=Math.floor(T.image.height*q),dt=B!==null?B.x:0,Mt=B!==null?B.y:0;I.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,dt,Mt,z,rt),Dt.unbindTexture()};let Bd=N.createFramebuffer(),zd=N.createFramebuffer();this.copyTextureToTexture=function(T,B,X=null,q=null,z=0,rt=null){T.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],B=arguments[2],rt=arguments[3]||0,X=null),rt===null&&(z!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=z,z=0):rt=0);let dt,Mt,At,Wt,Yt,Nt,he,de,ke,Ue=T.isCompressedTexture?T.mipmaps[rt]:T.image;if(X!==null)dt=X.max.x-X.min.x,Mt=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,Wt=X.min.x,Yt=X.min.y,Nt=X.isBox3?X.min.z:0;else{let In=Math.pow(2,-z);dt=Math.floor(Ue.width*In),Mt=Math.floor(Ue.height*In),T.isDataArrayTexture?At=Ue.depth:T.isData3DTexture?At=Math.floor(Ue.depth*In):At=1,Wt=0,Yt=0,Nt=0}q!==null?(he=q.x,de=q.y,ke=q.z):(he=0,de=0,ke=0);let fe=Kt.convert(B.format),Ft=Kt.convert(B.type),Je;B.isData3DTexture?(I.setTexture3D(B,0),Je=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),Je=N.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),Je=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let pe=N.getParameter(N.UNPACK_ROW_LENGTH),Vn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Rr=N.getParameter(N.UNPACK_SKIP_PIXELS),yn=N.getParameter(N.UNPACK_SKIP_ROWS),ds=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ue.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ue.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt);let Ie=T.isDataArrayTexture||T.isData3DTexture,Rn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let In=Pt.get(T),sn=Pt.get(B),ln=Pt.get(In.__renderTarget),Dl=Pt.get(sn.__renderTarget);Dt.bindFramebuffer(N.READ_FRAMEBUFFER,ln.__webglFramebuffer),Dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Dl.__webglFramebuffer);for(let Qi=0;Qi<At;Qi++)Ie&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(T).__webglTexture,z,Nt+Qi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,rt,ke+Qi)),N.blitFramebuffer(Wt,Yt,dt,Mt,he,de,dt,Mt,N.DEPTH_BUFFER_BIT,N.NEAREST);Dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Pt.has(T)){let In=Pt.get(T),sn=Pt.get(B);Dt.bindFramebuffer(N.READ_FRAMEBUFFER,Bd),Dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,zd);for(let ln=0;ln<At;ln++)Ie?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,In.__webglTexture,z,Nt+ln):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,In.__webglTexture,z),Rn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,rt,ke+ln):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,rt),z!==0?N.blitFramebuffer(Wt,Yt,dt,Mt,he,de,dt,Mt,N.COLOR_BUFFER_BIT,N.NEAREST):Rn?N.copyTexSubImage3D(Je,rt,he,de,ke+ln,Wt,Yt,dt,Mt):N.copyTexSubImage2D(Je,rt,he,de,Wt,Yt,dt,Mt);Dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Rn?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Je,rt,he,de,ke,dt,Mt,At,fe,Ft,Ue.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Je,rt,he,de,ke,dt,Mt,At,fe,Ue.data):N.texSubImage3D(Je,rt,he,de,ke,dt,Mt,At,fe,Ft,Ue):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,rt,he,de,dt,Mt,fe,Ft,Ue.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,rt,he,de,Ue.width,Ue.height,fe,Ue.data):N.texSubImage2D(N.TEXTURE_2D,rt,he,de,dt,Mt,fe,Ft,Ue);N.pixelStorei(N.UNPACK_ROW_LENGTH,pe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Vn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Rr),N.pixelStorei(N.UNPACK_SKIP_ROWS,yn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ds),rt===0&&B.generateMipmaps&&N.generateMipmap(Je),Dt.unbindTexture()},this.copyTextureToTexture3D=function(T,B,X=null,q=null,z=0){return T.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,T=arguments[2],B=arguments[3],z=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,X,q,z)},this.initRenderTarget=function(T){Pt.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),Dt.unbindTexture()},this.resetState=function(){C=0,R=0,w=null,Dt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var to=new k;function On(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;to.copy(t),to[n]=0,to.normalize();let l=.5*o/(o+a),u=1-to.angleTo(i)/c;return Math.sign(to[e])===1?u*l:a/(o+a)+l+l*(1-u)}var ml=class extends Qn{constructor(t=1,e=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,c=new k,l=new k(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,m=this.attributes.normal.array,h=this.attributes.uv.array,d=u.length/6,g=new k,x=.5/r;for(let f=0,p=0;f<u.length;f+=3,p+=2)switch(a.fromArray(u,f),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[f+0]=l.x*Math.sign(a.x)+c.x*s,u[f+1]=l.y*Math.sign(a.y)+c.y*s,u[f+2]=l.z*Math.sign(a.z)+c.z*s,m[f+0]=c.x,m[f+1]=c.y,m[f+2]=c.z,Math.floor(f/d)){case 0:g.set(1,0,0),h[p+0]=On(g,c,"z","y",s,n),h[p+1]=1-On(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),h[p+0]=1-On(g,c,"z","y",s,n),h[p+1]=1-On(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),h[p+0]=1-On(g,c,"x","z",s,t),h[p+1]=On(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),h[p+0]=1-On(g,c,"x","z",s,t),h[p+1]=1-On(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),h[p+0]=1-On(g,c,"x","y",s,t),h[p+1]=1-On(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),h[p+0]=On(g,c,"x","y",s,t),h[p+1]=1-On(g,c,"y","x",s,e);break}}};function Qf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ze,l=0;for(let u=0;u<i.length;++u){let m=i[u],h=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in m.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(m.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in m.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(m.morphAttributes[d])}if(t){let d;if(e)d=m.index.count;else if(m.attributes.position!==void 0)d=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,m=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let g=0;g<d.count;++g)m.push(d.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(m)}for(let u in s){let m=jf(s[u]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,m)}for(let u in o){let m=o[u][0].length;if(m===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<m;++h){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);let g=jf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function jf(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new Be(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let m=c/e;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<e;g++){let x=u.getComponent(h,g);a.setComponent(h+m,g,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}var Bn=(...i)=>new k(...i),J=Math.PI,xt=(i,t=0,e=0,n=0)=>{let r=new yi;return i?.add(r),r.position.set(t,e,n),r},td=78,ct=()=>(td=td*16807%2147483647)/2147483647,Lt=[14068874,2],Rt=[9659470,2],Zt=1579034,pt=[10593444,8,0,.7],Ht=[11635284,-1,0,.6],xe=[16773335,0],rn=15129024,An=[16766608,-1,1.6],Yi=[16720909,-1,1.8],no=[7626068,5],Xe=[5795451,5,.25,.9],Le={witness:{value:null},fabric:{value:null},props:{value:null},sky:{value:null},nerve:{value:0},jaw:{value:0},alarm:{value:0},blink:{value:0},lightning:{value:0},atlas:{value:null},face:{value:null},photo:{value:null},contactA:{value:Bn(0,-50,0)},contactB:{value:Bn(0,-50,0)},time:{value:0},beam:{value:1},power:{value:0},shadow:{value:null},lightMatrix:{value:new Me},shade:{value:0},drive:{value:0}},ed=new $e({uniforms:Le,side:mn,vertexShader:`
 attribute vec3 pigment;attribute vec3 surface;
 varying vec3 P,N,C,S;varying vec2 U;varying vec4 L;
 uniform mat4 lightMatrix;
 uniform float nerve,jaw,alarm,blink;
 void main(){
 vec3 local=position;
 if(surface.x>9.5&&surface.x<11.5){
   float center=uv.x-.5;
   if(surface.x<10.5){
    float brow=exp(-pow(abs(uv.y-.688)*18.,2.))*exp(-pow(abs(abs(center)-.155)*9.,2.));
    local.y+=brow*(.009*nerve+.002);
    local.y+=exp(-pow(abs(uv.y-.614)*27.,2.))*exp(-pow(abs(abs(center)-.159)*10.,2.))*nerve*.0038;
    local.y-=jaw*.009*(1.-smoothstep(.15,.26,uv.y))*exp(-center*center*38.);
   }else{
    local.y-=alarm*.065*(1.-smoothstep(.175,.29,uv.y))*exp(-center*center*19.);
    local.z+=alarm*.011*exp(-center*center*36.);
   }
 }
 vec4 w=modelMatrix*vec4(local,1.);
 P=w.xyz;N=mat3(modelMatrix)*normal;C=pigment;S=surface;U=uv;L=lightMatrix*w;
 gl_Position=projectionMatrix*viewMatrix*w;
 }`,fragmentShader:`
 uniform sampler2D atlas,face,photo,shadow,witness,fabric,props;
 uniform float lightning,blink,alarm;
 uniform vec3 contactA,contactB;
 float contact(vec3 v){
   return (1.-smoothstep(.0,.13,abs(v.y)))*(1.-smoothstep(.03,.6,length(v.xz*vec2(.93,1.15))));
 }
 vec2 quarter(vec2 uv,float i){
  return .5*(vec2(mod(i,2.),1.-floor(i*.5))+.014+.972*clamp(uv,0.,1.));
 }
 uniform float beam,power,shade,time,drive;
 varying vec3 P,N,C,S;varying vec2 U;varying vec4 L;
 float occ(vec2 p,float d){return step(d,texture2D(shadow,p).x);}
 void main(){
 vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
 vec3 base=C;
 float rough=.85;
 if(S.x>-.5){
 if(S.x>15.5){base*=texture2D(props,quarter(U,floor(S.x+.5)-16.)).rgb;}
 else if(S.x>11.5){base*=texture2D(fabric,quarter(U,floor(S.x+.5)-12.)).rgb;}
 else if(S.x>10.5){
  vec3 skin=texture2D(witness,U).rgb;
  float eyes=1.-smoothstep(.016,.052,length(vec2(abs(U.x-.5)-.225,(U.y-.704)*1.86)));
  base*=skin*(1.+eyes*.42);
 }
 else if(S.x>9.5){
 vec2 uv=U;
 float lid=(1.-smoothstep(.018,.056,abs(uv.y-.604)))*(1.-smoothstep(.01,.107,abs(abs(uv.x-.5)-.168)));
 uv.y+=lid*blink*.07;
 base*=texture2D(face,uv).rgb;
 }else if(S.x>8.5)base*=texture2D(photo,U).rgb;
 else{
 vec2 offset=vec2(mod(floor(S.x+.5),3.),2.-floor((S.x+.5)/3.));
 vec2 uv=(offset+.013+.974*fract(U))/3.;
 vec3 tex=texture2DGradEXT(atlas,uv,dFdx(U)*.325,dFdy(U)*.325).rgb;
 base*=tex;
 rough=tex.g;
 vec3 bump=dFdx(tex.g)*normalize(dFdx(P)+vec3(.000001))+dFdy(tex.g)*normalize(dFdy(P)+vec3(.000001));
 n=normalize(n-bump*.58);
 }}
 vec3 v=cameraPosition-P;
 float dist=length(v);v/=max(.001,dist);
 bool outside=P.z>9.15||abs(P.x)>11.5||P.y>10.9;
 float floorY=3.6*floor((P.y+.12)/3.6);
 float level=P.y-floorY;
 vec3 moon=normalize(vec3(-.43,.68,.56));
 float ao=.60+.40*smoothstep(.0,.52,abs(level))+.18*abs(n.y);
 vec3 light=vec3(.34,.405,.48)*(.91+.25*n.y)*ao;
 if(outside)light+=vec3(.33,.46,.59)*max(0.,dot(n,moon));
 float nearWindow=min(abs(8.9-abs(P.z)),abs(11.25-abs(P.x)));
 if(!outside&&P.y>=0.)light+=vec3(.13,.22,.33)*max(0.,1.-nearWindow*.35);
 vec3 bulb=vec3(abs(P.x)<3.4?0.:sign(P.x)*7.4,floorY+2.7,P.z>2.?5.5:(P.z< -3.?-6.:-.5));
 float watts=power;
 if(outside){
 bulb=vec3(sign(P.x)*2.4,2.4,9.65);
 watts=1.;
 if(P.z>18.)bulb=vec3(sign(P.x)*3.9,4.7,25.+floor((P.z-15.)/20.)*20.);
 }
 if(drive>.5&&dist<2.8){watts=.55+.47*sin(P.z*.315);bulb=cameraPosition+vec3(-1.,1.,-.6);}
 vec3 delta=bulb-P;
 light+=vec3(1.,.72,.44)*(.09+watts)*(.28+max(0.,dot(n,normalize(delta))))*3.1/(1.+dot(delta,delta)*.34);
 vec3 q=L.xyz/max(.0001,L.w)*.5+.5;
 float r=length(q.xy-.5);
 float cone=(1.-smoothstep(.15,.49,r))*(.7+.3*(1.-smoothstep(.05,.18,r)))*step(.0,L.w);
 float visibility=1.;
 if(shade>.5&&cone>.001&&q.z<1.){
 float z=q.z-.0008-.00035*(1.-abs(dot(v,n)));
 vec2 a=vec2(.0009,.0009);
 visibility=.18+.205*(occ(q.xy-a,z)+occ(q.xy+a,z)+occ(q.xy+vec2(a.x,-a.y),z)+occ(q.xy+vec2(-a.x,a.y),z));}
 float flash=beam*visibility*cone*2.35/(1.+dist*dist*.086);
 flash*=.62+.38*smoothstep(.22,1.45,dist);
 if(S.x>9.5&&S.x<11.5)flash*=.66;
 if(S.x>8.5&&S.x<9.5)flash*=.43;
 light+=vec3(.48,.66,.92)*lightning*(outside?1.:.63*max(0.,1.-nearWindow*.28));
 light+=vec3(1.,.93,.78)*flash*(.38+.66*abs(dot(n,v)));
 float spec=pow(max(0.,dot(reflect(-v,n),v)),14.)*flash*.09+pow(max(0.,dot(reflect(-v,n),moon)),12.)*.19;
 vec3 rgb=base*(light+vec3(S.y))+spec*(.19+S.z)*(.5+rough);
 if(n.y>.72 && drive<.5)rgb*=1.-.53*max(contact(P-contactA),contact(P-contactB));
 rgb=rgb/(1.+max(vec3(0.),rgb-.70)*.71);
 rgb*=vec3(.97,1.,1.03);
 rgb=mix(rgb,rgb*rgb*(3.-2.*rgb),.14);
 if(S.x>10.5&&S.x<11.5)rgb+=vec3(.51,.56,.58)*(1.-smoothstep(.019,.046,length(vec2(abs(U.x-.5)-.225,(U.y-.704)*1.91))))*base;
 float fog=1.-exp(-dist*(outside?.025:.009));
 fog+=outside?.14*exp(-abs(P.y-.64)*1.3)*smoothstep(1.,10.,dist):0.;
 gl_FragColor=vec4(mix(rgb,vec3(.123,.193,.236),fog),1.);
 }`.replace("texture2DGradEXT","textureGrad")});async function nd(i){let t=new Gs,e=0;await Promise.all(["atlas","photo","face","witness","fabric","props","sky"].map(async n=>{let r=await t.loadAsync("assets/"+n+".webp");r.anisotropy=2,Le[n].value=r,i(++e/7)}))}var eo=new Map;function io(i,t,e,n){let[r,s=-1,o=0,a=0]=Array.isArray(e)?e:[e],c=i+"|"+[r,s,o,a,n];if(eo.has(c))return eo.get(c);let l=t();l.index&&(l=l.toNonIndexed());let u=l.attributes.position.count,m=new Float32Array(u*3),h=new Float32Array(u*3),d=l.attributes.uv,g=[r>>16,r>>8&255,r&255].map(x=>x/255);for(let x=0;x<u;x++)if(m.set(g,x*3),h.set([s,o,a],x*3),n){let f=l.attributes.normal,p=n[Math.abs(f.getX(x))>.7?2:0],M=n[Math.abs(f.getY(x))>.7?2:1];d.setXY(x,d.getX(x)*p,d.getY(x)*M)}return l.setAttribute("pigment",new Be(m,3)),l.setAttribute("surface",new Be(h,3)),eo.size<1600&&eo.set(c,l),l}function ss(i,t,e,n,r){let s=new Ze(r,ed);return s.position.set(t,e,n),i.add(s),s}function P(i,t,e,n,r,s,o,a,c=0,l=0){let u=l?[r/l,s/l,o/l]:null;return ss(i,t,e,n,io("b"+[r,s,o,c],()=>c?new ml(r,s,o,1,c):new Qn(r,s,o),a,u))}function Ot(i,t,e,n,r,s,o,a,c=10){return ss(i,t,e,n,io("o"+[r,s,o,c],()=>new pr(1,c,Math.ceil(c*.7)).scale(r,s,o),a))}function st(i,t,e,n,r,s,o,a=r,c=10){return ss(i,t,e,n,io("t"+[r,s,a,c],()=>new zs(r,a,s,c),o))}function Ct(i,t,e,n,r,s=n,o=7){let a=Bn(...t),c=Bn(...e),l=st(i,...a.clone().lerp(c,.5).toArray(),s,c.distanceTo(a),r,n,o);return l.quaternion.setFromUnitVectors(Bn(0,1,0),c.sub(a).normalize()),l}function Ce(i,t,e,n,r,s,o){return ss(i,t,e,n,io("r"+[r,s],()=>new Vs(r,s,6,24),o))}function re(i,t=0){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),n=new Map,r=[];i.traverse(s=>{if(s.material!==ed||s.userData.baked)return;let o=new Me().multiplyMatrices(e,s.matrixWorld),a=Bn().setFromMatrixPosition(o),c=t?[Math.floor(a.x/t),Math.floor((a.y+.15)/3.6),Math.floor(a.z/t)].join():"all";n.has(c)||n.set(c,[]),n.get(c).push(s.geometry.clone().applyMatrix4(o)),r.push(s)}),r.forEach(s=>s.removeFromParent()),t&&i.clear();for(let s of n.values()){let o=ss(i,0,0,0,Qf(s));for(let a of["normal","pigment"]){let c=o.geometry.attributes[a],l=a==="normal",u=l?new Int8Array(c.array.length):new Uint8Array(c.array.length);for(let m=0;m<u.length;m++)u[m]=Math.round(c.array[m]*(l?127:255));o.geometry.setAttribute(a,new Be(u,3,!0))}o.geometry.computeBoundingSphere(),o.userData.baked=!0}return i}function id(){eo.clear()}var i1=0;function gn(i,t,e,n,r){let s=[],o=[],a=[];for(let l=0;l<=n;l++)for(let u=0;u<=e;u++){let m=u/e,h=l/n,[d,g,x,f=m,p=h]=r(m,h,u,l);if(s.push(d,g,x),o.push(f,p),u&&l){let M=l*(e+1)+u;a.push(M-e-2,M-e-1,M,M-e-2,M,M-1)}}let c=new ze;return c.setIndex(a),c.setAttribute("position",new ge(s,3)),c.setAttribute("uv",new ge(o,2)),c.computeVertexNormals(),ss(i,0,0,0,io("patch"+i1++,()=>c,t))}function rd(i){let{layout:t,friend:e,echo:n,ornaments:r}=i,s,o,a,c,l,u,m,h,d,g,x,f,p,M,b,_,A,C;function R(){return _>0?!1:(_=6.9,A=0,o=0,i.inGlass=!1,n.root.visible=!1,qt("click",i.bird.position),!0)}function w(D,V,F=0){let W=Math.sin(D.yaw),H=Math.cos(D.yaw);return{x:D.x-V*W+F*H,y:D.y+1.5,z:D.z+V*H+F*W}}function v(){s=-1,o=c=m=u=g=x=p=0,l=d="",a=9,f=!1,M=!1,n.root.visible=!1,i.inGlass=!1;for(let D of r)D.seen=!1,D.mesh.rotation.y=D.initial;b=null,_=C=A=0,i.bird.rotation.y=J}v();function y(D,V){let F=V.x-D.x,W=V.z-D.z;return(Math.sin(D.yaw)*F-Math.cos(D.yaw)*W)/Math.max(.01,Math.hypot(F,W))}function E(D,V=!1){for(let F of[5.4,4.2,3.2,2.4,1.66])for(let W of[-.24,.19,0]){let H=D.yaw+W+(V?J:0),et={x:D.x+F*Math.sin(H),z:D.z-F*Math.cos(H),y:D.y};if(!t.hit(et.x,et.z,et.y,.44)&&t.see(D,et)&&Math.abs(et.z)<8.6&&Math.abs(et.x)<11&&(Math.abs(et.z)>3||Math.abs(et.x)>3.4))return et}}function L(D,V){n.root.visible=!1,i.inGlass=!1;let F=E(V,D==="steps"||D==="breath"||D==="silence");if(D==="door"){let W=t.doors.filter(H=>H.id==="door"&&H.block.l===bn(V)&&!H.motion&&Pe(V,H)>2.7&&Pe(V,H)<8);if(W.length){let H=W[Math.floor(Math.random()*W.length)];Mn(H,!H.open,null,H.open?"slam":"slow",qt)}else D="whisper"}(D==="shape"||D==="rush")&&(F?(n.root.position.set(F.x,F.y,F.z),n.root.rotation.y=Math.atan2(V.x-F.x,V.z-F.z),n.root.visible=!0,qt(D==="shape"?"inhale":"snarl",F)):D="silence"),D==="mirror"&&(i.inGlass=!0,f=!0,qt("hiss",V)),D==="knock"&&qt("knock",{x:-2,y:V.y+2.9,z:V.z-1}),D==="whisper"&&qt("hiss",w(V,1,Math.random()<.5?2.45:-2.45)),D==="breath"&&qt("inhale",w(V,.31,-.23)),l=D,u=0,m=0,h=F||{x:V.x-2*Math.sin(V.yaw),y:V.y,z:V.z+2*Math.cos(V.yaw)},o={shape:1.55,silence:3.64,rush:1.82,steps:3.21,mirror:2.6,knock:1.6}[D]||2.45,a=o+9+Math.random()*17,e.root.visible&&(e.startle=D==="knock"?.4:.85)}function U(D,V,F,W,H,et,at,yt){let kt=yt==="chasing"||yt==="attacking";W!==s&&(b={4:"steps",5:"door",7:"silence",9:"shape",12:"rush"}[W],b&&(a=3.1),s>=0&&(W===6||W===7)&&(o=0),s=W),c=at<.15?c+D:0,g=et?g+D:0,et||(M=!1);let se=F.z<8.9;if((kt||W===13)&&(_=0),_>0){_=Math.max(0,_-D);let it=6.9-_;i.bird.rotation.y=J+Math.min(1,it/3.2)*J*2,A<5&&it>A*.52&&Ql(i.bird.position,A++),A===5&&it>4.42&&(Ql(w(F,.88),A++),qt("inhale",w(F,.38))),a=Math.max(a,4)}W===11&&!kt&&Pe(F,i.print.position)<6&&!et&&!(o>0&&l==="silence")&&(C-=D,C<=0&&(qt("projector",i.spools[0].position),C+=.432));let Y=H&&W===5&&i.foe.root.visible;if((Y||et&&n.root.visible)&&(o=0),(kt||!se||W===13)&&(o=0,a=Math.max(a,4)),se&&!kt&&!Y&&W>=2&&W<13&&!_&&(a-=D,et&&!M&&g>3.7&&(M=!0,a=0),!et&&!f&&W>3&&bn(F)>=0&&bn(F)<2&&Math.abs(F.x+7.72)<1.17&&F.z>=-1.96&&F.z<1.38&&Math.abs(F.pitch||0)<.6&&y(F,{x:-7.72,z:-2.71})>.91?p+=D:p=0,o<=0&&(a<=0||p>.93))){let it=W<4?["knock","steps"]:["steps","door","whisper","silence","flicker","breath"];W>=5&&it.push("shape"),W>=7&&(c>2.7||H)&&it.push("rush"),c>5&&it.push("breath","steps"),it=it.filter(Vt=>Vt!==d);let St=p>.93?"mirror":et?"steps":b||it[Math.floor(Math.random()*it.length)];St===b&&(b=null),L(St,F),d=l}let nt=!1,vt=1,ht=1;if(o>0){if(o-=D,u+=D,l==="silence"&&(nt=u<2.76,!nt&&!m++&&(qt("knock",h),qt("inhale",F))),l==="steps"&&m<4&&u>m*.614){let it=m*.186;Dr({x:h.x*(1-it)+F.x*it,z:h.z*(1-it)+F.z*it,y:F.y},"foe",2.4),m++}if(l==="flicker"||l==="silence"||l==="rush"){let it=Math.pow(Math.max(0,Math.sin(u*14.8+Math.cos(u*4))),4);ht=l==="silence"?.08:1-it,vt=l==="silence"?.65:1-.63*it}if(l==="shape"||l==="rush"){let it=n.root.position,St=0;if(n.root.rotation.y=Math.atan2(F.x-it.x,F.z-it.z),l==="rush"&&u>.77){let Vt=Pe(it,F);if(Vt>.83){let ve=Math.min(Vt-.69,D*5.15),ne=it.clone();t.move(it,(F.x-it.x)/Vt*ve,(F.z-it.z)/Vt*ve),St=Pe(it,ne),Ir(n,St,5.15)}m++||(qt("scream",it),ht=.07)}n.animate(V,D,St/Math.max(.001,D),!1,.72,l==="shape"?"observing":St?"chasing":"stalking"),(y(F,it)<.33||!t.see(F,it)||Pe(it,F)<.75)&&(o=0)}}if(o<=0&&(i.inGlass=!1,n.root.visible=!1),i.inGlass&&(n.root.position.set(-7.72+.22*Math.sin(u*1.1),F.y+.02,Math.min(1.34,F.z+.82)-Math.min(.95,u*.44)),n.root.rotation.y=J,n.animate(V,D,0,!1,.66,"observing"),n.root.visible=!1),W>=4&&!et&&!kt)for(let it of r){let St=it.mesh.position;Pe(F,St)>7||Math.abs(St.y-F.y)>3.2||(y(F,St)>.75&&Math.abs(St.y-F.y-1.6)<1.9&&t.see(F,{x:St.x,z:St.z,y:F.y})&&(it.seen=!0),it.seen&&y(F,St)<-.27&&it.mesh.rotation.y===it.initial&&(it.mesh.rotation.y+=J,it.seen=!1,qt("click",St)))}return x+=(Math.min(1,(kt?.92:0)+(o>0?.66:.03)+W*.016+(et?.16:0))-x)*Math.min(1,D*2.7),Le.lightning.value=se?0:Math.pow(Math.max(0,Math.sin(V*.357)),145)*(.48+.26*Math.cos(V*22)),{lamps:ht,beam:vt,hush:nt,stress:x}}return{reset:v,tick:U,trigger:L,wind:R,get musicNote(){return A},get active(){return o>0?l:null}}}function sd(){let i=[],t=null;return{reset(){i=[],t=null},sample(e,n){if(t=t===null?0:t-e,t>1e-8)return;t=t<=-1/3?1/3:t+1/3;let r=n();r&&(i.length===45&&i.shift(),i.push(r))},flush(e){if(!i.length)return 0;let n=i.length;for(;n>0;){if(e(i.slice(-n)))return i=[],n;n=Math.floor(n/2)}return 0}}}function yh(i){return Array.isArray(i)?i.slice(-45).filter(t=>typeof t=="string"&&t.startsWith("data:image/jpeg;base64,")&&t.length>23&&t.length<512*1024):[]}var gl=document.createElement("canvas");gl.width=320;gl.height=180;var od=gl.getContext("2d",{alpha:!1}),Mh=sd(),Zi;function os(){Mh.reset()}function ad(){return yh(Jn("tape")).length>0}function r1(){let i=lt("view");if(!od||!i.width||!i.height)return;let t=Math.min(i.height,i.width*9/16),e=t*16/9;return od.drawImage(i,(i.width-e)/2,(i.height-t)/2,e,t,0,0,320,180),gl.toDataURL("image/jpeg",.63)}function ld(i){Mh.sample(i,r1)}function as(){return Mh.flush(i=>Hn("tape",i))}function cd(i){clearInterval(Zi);let t=yh(Jn("tape"));if(!t.length)return i();let e=0,n=document.documentElement.lang==="fa",r=n?"\u0645\u06A9\u062B":"Pause",s=n?"\u067E\u062E\u0634":"Play";function o(){clearInterval(Zi),i()}cn("tape",'<figure id="replay"><img alt=""><time dir="ltr"></time></figure><input type="range" min="0" max="'+(t.length-1)+'" value="0" dir="ltr" style="display:block;width:min(99%,calc(var(--vh) * 80));margin:0 auto 8px;accent-color:var(--ember);touch-action:none">',[["back",o],["pause",d]]);let a=lt("replay").firstChild,c=lt("replay").lastChild,l=lt("panel").querySelector("input"),u=lt("panel").querySelector("button:last-of-type");a.alt=Bt("tape"),l.setAttribute("aria-label",Bt("tape"));function m(){a.src=t[e],l.value=String(e),c.textContent=(Zi?"\u25B6  ":"\u2161  ")+(e/3).toFixed(1)+" / "+(t.length/3).toFixed(1)+(n?" \u062B\u0627\u0646\u06CC\u0647":" s")}function h(){clearInterval(Zi),Zi=null,u.textContent=s}function d(){Zi?h():(Zi=setInterval(()=>{if(!a.isConnected)return h();document.hidden||(e=(e+1)%t.length,m())},1e3/3),u.textContent=r),m()}l.onpointerdown=()=>{h(),m()},l.oninput=()=>{h(),e=Number(l.value),m()},Zi=null,d()}var ro=(i,t,e)=>({x:i,y:t,z:e}),xl=i=>ro(i.x,i.y,i.z);function ri(i,t,e,n,r=0){i.root.position.set(t,e,n),i.root.rotation.set(0,r,0),i.root.visible=!0,i.path=[],i.replan=0,i.phase=0}function hd(i,t,e,n,r,s,o=.36,a=0){let c=t.root,l=c.position;t.replan-=s;let u=xl(l);if(e&&Pe(l,e)>o){for(t.replan<=0&&(t.path=i.layout.path(l,e),t.replan=.56);t.path.length&&Pe(l,t.path[0])<.17;)t.path.shift();let h=t.path[0];if(h){let d=Math.atan2(h.x-l.x,h.z-l.z),g=d-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(g),Math.cos(g))*Math.min(1,s*9);let x=Math.min(Math.hypot(h.x-l.x,h.z-l.z),n*s);for(let f of i.layout.doors)f.locked||Math.abs(f.block.l*3.6-l.y)>.48||Math.abs(gs(f,l.x,l.z))>f.w/2+.24||Math.abs(er(f,l.x,l.z))>1.17||!t.path.slice(0,5).some(M=>er(f,l.x,l.z)*er(f,M.x,M.z)<=0&&Math.abs(gs(f,M.x,M.z))<f.w*.53)||(f.open||Mn(f,!0,l,"hand",qt),f.motion&&Math.abs(f.angle)<1.17&&(x=0));i.layout.move(l,x*Math.sin(d),x*Math.cos(d))}else n=0}else if(n=0,e){let h=Math.atan2(e.x-l.x,e.z-l.z)-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(h),Math.cos(h))*Math.min(1,s*5)}let m=Pe(u,l);Ir(t,m,n)&&Dr(l,t===i.foe?"foe":"friend",n),t.animate(r,s,m/Math.max(s,.001),!1,a,t.behavior)}var s1=[[0,0,6],[-6,0,-5],[6,0,6],[1.5,0,-6],[-5,3.6,5],[0,3.6,-6],[5,3.6,-6],[0,-3.6,-6],[0,-3.6,3],[0,7.2,-4]];function ud(i){let{layout:t,foe:e,friend:n}=i,r=e.root.position,s="dormant",o,a=0,c=0,l=!1,u=0,m,h=0;function d(f,p,M=0){f==="chasing"&&s!==f&&qt("ghost",r),e.behavior=f,s=f,o=p&&xl(p),a=M,e.replan=0}function g(){let f=bn(r),p=s1.filter(M=>Math.round(M[1]/3.6)===f||Math.random()<.14);return ro(...p[Math.floor(Math.random()*p.length)])}function x(f,p,M){let b=Pe(r,f),_=Math.atan2(f.x-r.x,f.z-r.z)-e.root.rotation.y;return b<(p?3.9:M?11.8:7.4)&&(b<1.6||Math.cos(_)>(s==="chasing"?-.45:.14))&&t.see(r,f)}return{get state(){return s},reset(f){m=null,c=0,n.startle=0,l=!1,u=0,h=4,ri(e,-.05,3.6,-6),d(f>=7?"observing":"dormant",null,4),e.root.visible=f>=7,f===13&&this.final()},final(){ri(e,0,0,-4),d("chasing",ro(0,0,6)),c=0,h=1.7},hide(f,p,M){l=s!=="dormant"&&x(f,p,M),l&&d("chasing",f)},hear(f,p){s!=="dormant"&&Pe(r,f)<p&&(m=xl(f))},friend(f,p,M,b,_){let A=_?ro(0,0,25):b===6?ro(1.48,0,7.7):M,C=Pe(n.root.position,A);if(n.behavior=_||b===6?"panic":b===5?"afraid":"following",n.startle>0&&b<6){n.startle-=f,n.animate(p,f,0,!1,.95,"afraid");return}hd(i,n,A,_||b===6||C>6?4.3:2.33,p,f,_||b===6?.44:2.13,b>=5?.88:.06)},tick(f,p,M,b,_,A,C,R){if(C<7)return;s==="dormant"&&this.reset(C),h-=f,u-=f,a-=f;let w=Pe(r,M),v=(!A||l)&&x(M,b,_)&&h<=0;if(A||(l=!1),(v||l)&&w<1.06&&h<=0&&t.see(r,M)){d("attacking",M),R();return}v||l||C===13&&!A?(s!=="chasing"&&s!=="stalking"&&w>5&&C!==13?d("stalking",M,1.9):(s!=="stalking"||a<=0||w<4)&&s!=="chasing"&&d("chasing",M),o=xl(M),c=0):s==="chasing"||s==="stalking"?(c+=f,(c>2||Pe(r,o)<.54)&&d("lost",o,1.21)):m&&u<=0?(d("investigating",m,9),u=1.1):s==="lost"&&a<=0||s==="investigating"&&(a<=0||Pe(r,o)<.68)?(d("searching",null,3.4),qt("hiss",r)):s==="searching"&&a<=0?d("returning",g(),8):(s==="patrolling"||s==="returning"||s==="observing")&&(a<=0||o&&Pe(r,o)<.55)&&d("patrolling",g(),14),m=null,(s==="searching"||s==="observing")&&(e.root.rotation.y+=f*1.35),hd(i,e,o,s==="chasing"?C===13?3.89:3.37:s==="stalking"?1.87:s==="investigating"?2.29:1.26,p,f,.24,s==="chasing"?.96:.32)}}}function fd(i,t){let{geo:e,layout:n,add:r}=i;for(let{x:s,l:o}of nr){let f=function(M,b,_){P(e,M,b+.44,_,.137,.88,.137,Rt,.016);for(let A of[.08,.8,.93])P(e,M,b+A,_,.184,.073,.184,Lt,.014);st(e,M,b+1.009,_,.035,.126,Ht,.066),Ot(e,M,b+1.084,_,.074,.092,.074,Rt)},p=function(M,b,_,A){gn(e,l?pt:Lt,7,9,(C,R,w,v)=>{let y=[.033,.033,.019,.032,.036,.021,.015,.022,.031,.031][v];return[M+y*Math.cos(2*J*C),b+R*A,_+y*Math.sin(2*J*C)]})},a=o*ee,c=a+ee,l=o!==0,u=o===-1?[11248792,5]:Lt,m=o===-1?[6578006,5]:Rt,h=Math.atan(ee/(2*on)),d=Math.hypot(ee,2*on),g=M=>on-2*on*M,x=ee/20;for(let M=0;M<20;M++){let b=g(M/20),_=a+x*(M+1);if(P(e,s,_-.029,b-.13,Oe*2,.058,.307,u,.009),P(e,s,_-.115,b-.016,Oe*2,.152,.04,m),!l){let A=[9453362,14];P(e,s,_+.003,b-.13,.94,.009,.306,A),P(e,s,_-.084,b+.022,.94,.174,.011,A);for(let C of[-1,1])P(e,s+C*.428,_+.01,b-.13,.03,.004,.306,[13870711,14]);Ct(e,[s-.51,_-x+.02,b+.03],[s+.51,_-x+.02,b+.03],.013,Ht)}}P(e,s,a+ee/2-.078,0,2*Oe,.146,d,m,0,1.9).rotation.x=h;for(let M of[-1,1]){let b=s+M*Oe;for(let _ of[o,o+1])n.add(_,b,0,.123,2*on+.108);gn(e,m,1,1,(_,A)=>[b,a+(ee*_+.07)*A,g(_),_*2,A*_]),P(e,b,a+ee/2+.065,0,.134,.238,d+.099,Rt,0,1.8).rotation.x=h,P(e,b,a+ee/2+1.023,0,.117,.091,d+.064,Lt,.025).rotation.x=h,P(e,b,a+ee/2+.958,0,.067,.042,d,Rt).rotation.x=h;for(let _=1;_<36;_++)p(b,a+ee*_/36+.12,g(_/36),.84);f(b,a,g(0)),f(b,c,g(1)),f(b,c,g(0)),P(e,b,c+.976,0,.114,.091,on*2,Lt,.022),P(e,b,c+.059,0,.143,.122,on*2,Rt);for(let _=1;_<36;_++)p(b,c+.1,g(_/36),.86);P(e,b,c-.125,0,.155,.25,on*2,Rt)}n.add(o,s,-on-.05,Oe*2,.1),n.add(o+1,s,on+.05,Oe*2,.1),P(e,s,a+1.74,-on-.017,Oe*2,3.5,.105,m),P(e,s,c+.98,on,.117+2*Oe,.096,.117,Lt,.019);for(let M=-5;M<=5;M++)p(s+M*.135,c,on,.96);if(o===0&&(P(e,s,1.693,-2.899,1.48,1.87,.124,Ht),P(e,s,1.693,-2.969,1.34,1.731,.04,[15851475,9]),r("portrait",s,1.693,-3.01)),o===1){let _=t(o,s,4.18,1.3,0,"attic");_.fixedSign=_.defaultSign=-1;for(let A of[-1,1]){let C=s+A*Oe;P(e,C,a+1.72,.69,.122,3.44,6.98,[9732725,0],0,2.4),P(e,C,a+.523,.69,.144,1.046,6.98,Rt,0,1.8),P(e,C,a+1.05,.69,.19,.075,6.98,Lt),n.add(o,C,3.49,.14,1.38),P(e,s+A*(Oe+1.3/2)*.5,a+1.75,4.18,Oe-1.3/2+.09,3.5,.146,Rt)}P(e,s,a+3.031,4.18,1.3+.18,.931,.145,Rt),P(e,s,c-.397,-on-.151,1.28,.074,.204,Lt)}}}function dd(i){let{scene:t,geo:e,layout:n}=i,r=[13279077,8,.08,.54],s=[15128247,0,0,.8];n.add(0,2.38,8.74,.81,.39,"tall"),n.add(1,-3.12,-3.65,.43,1.38,"tall");let o=xt(e,2.38,1.97,8.74);o.rotation.y=J,P(o,0,-.214,0,.66,1.57,.156,Rt,.037),P(o,0,-.566,.08,.483,.744,.042,Zt,.018);for(let f of[-1,1]){st(o,.315*f,-.308,.094,.035,1.26,Lt);for(let p of[-.93,.281])st(o,.315*f,p,.094,.051,.056,r);Ct(o,[f*.13,-.31,.121],[f*.13,-.8,.121],.008,r)}for(let[f,p]of[[-1.024,.81],[.43,.72],[.53,.81]])P(o,0,f,.048,p,.09,.19,Lt,.019);st(o,0,.095,.105,.319,.07,s,.319,32).rotation.x=J/2,Ce(o,0,.095,.15,.317,.023,r);for(let f=0;f<12;f++){let p=J*f/6;P(o,.253*Math.sin(p),.095+.253*Math.cos(p),.146,.014,.052,.009,Zt).rotation.z=-p}Ct(o,[0,.095,.159],[.008,.245,.159],.016,Zt,.008),Ot(o,0,.095,.183,.027,.027,.018,r);let a=xt(t,2.38,2.065,8.574);P(a,0,.111,0,.017,.24,.013,Zt);let c=xt(t,2.38,1.712,8.59);Ct(c,[0,0,0],[0,-.451,0],.014,Ht),st(c,0,-.473,0,.116,.061,r,.116,18).rotation.x=J/2,Ce(c,0,-.473,-.031,.076,.008,Rt),i.clock={hand:re(a),weight:re(c)};for(let f of[-1,1])for(let p of[-1,1]){let M=xt(e,7.84+f*.48,.875,5.31+p*.69);M.rotation.y=-f*J/2,Ce(M,0,0,0,.171,.006,Ht).rotation.x=J/2;for(let _ of[-1,1])if(P(M,_*.245,-.019,0,.021,.014,.241,pt,.006),_===1)P(M,.24,-.016,-.126,.034,.014,.135,pt,.005);else for(let A=-1;A<=1;A++)P(M,-.245+A*.012,-.015,-.134,.006,.008,.088,pt);let b=xt(M,.206,-.024,-.251);st(b,0,.058,0,.071,.112,s,.05,12),st(b,0,.114,0,.063,.002,p===1?2956824:Rt),Ce(b,0,.116,0,.069,.004,r).rotation.x=J/2,Ce(b,.074,.061,0,.035,.01,s);for(let _=0;_<4;_++)Ot(M,.111*Math.cos(1.7*_),.003,.094*Math.sin(_*2),.012,.006,.009,Rt,5)}let l=xt(e,-7.97,.855,-6.84);l.rotation.y=.29,P(l,0,.157,0,.39,.311,.078,Lt,.013);for(let f=0;f<8;f++){let p=.301-.012*f;P(l,0,.155,.037+f*.028,p,p*.79,.04,f%2?Zt:[6764850,14],.01)}for(let f of[-1,1])Ct(l,[.179*f,.027,0],[.179*f,.027,.319],.012,r);st(l,0,.158,.285,.087,.139,r,.093,18).rotation.x=J/2,st(l,0,.158,.359,.067,.017,Zt).rotation.x=J/2,Ot(l,0,.158,.369,.05,.05,.013,Xe);for(let f=0;f<3;f++){let p=xt(e,-7.25+f*.084,.852+f*.005,-6.95);p.rotation.y=-.3+f*.24,P(p,0,0,0,.197,.003,.258,rn),P(p,0,.002,0,.173,.002,.212,[14405051,f===2?9:18])}let u=xt(e,7.79,3.6,7.64),m=n.add(1,7.79,7.64,.98,.69,"low");u.rotation.y=J;for(let f of[-1,1])for(let p of[-1,1])st(u,.389*f,.36,.25*p,.036,.72,Lt,.058);P(u,0,.715,0,.98,.093,.69,Rt,.014),P(u,0,.84,0,.614,.171,.43,Lt,.022),P(u,0,.929,0,.58,.02,.398,r),P(u,0,.943,0,.494,.018,.319,[6498344,14]),P(u,0,1.133,-.242,.608,.406,.051,Lt,.009).rotation.x=-.19,P(u,0,1.133,-.212,.507,.334,.021,[16772825,9]).rotation.x=-.19,P(u,0,.839,.225,.073,.069,.025,r,.008);let h=xt(t,7.79,4.567,7.64);st(h,0,.025,0,.079,.047,r);for(let f of[-1,1])Ct(h,[.033*f,.038,0],[.038*f,.123,0],.008,r),Ot(h,f*.056,.158,-.013,.028,.053,.099,Ht).rotation.x=.29,Ot(h,f*.041,.244,.092,.008,.01,.012,Zt);Ot(h,0,.145,0,.067,.076,.101,s),Ot(h,0,.236,.077,.053,.054,.056,s),Ct(h,[0,.227,.11],[0,.211,.185],.027,r,.002);for(let f=-1;f<2;f++)Ct(h,[0,.14,-.066],[f*.05,.217,-.159],.023,r,.01);i.bird=re(h),i.add("bird",7.79,4.72,7.64,{block:m});let d=xt(e,-3.18,3.6,-3.65);d.rotation.y=J/2,P(d,0,2.21,0,1.36,.138,.117,Rt,.02);for(let f of[-1,0,1])Ct(d,[f*.51,2.18,0],[f*.51,2.26,.153],.02,r);for(let f of[-1,0]){let p=f*.51,M=f?[6444107,13]:[11376761,12];gn(d,M,24,11,(b,_)=>{let A=b*J*2,C=.9+.1*Math.cos(A*7),R=.246-.052*_-.142*Math.pow(_,12);return[p+Math.sin(A)*R*C,.71+_*1.52+.046*(1-_)*Math.sin(5*A),.158+R*.42*Math.cos(A)*C]});for(let b of[-1,1])Ct(d,[p+b*.127,2.046,.147],[p+b*.215,1.321,.205],.072,M,.058);Ot(d,p,.08,.26,.095,.07,.186,[5588292,12]).rotation.y=f*.33}let g=xt(e,2.13,-3.6,6.99);g.rotation.y=-1.05,n.add(-1,2.13,6.99,.86,.86,"low"),P(g,0,.528,0,.658,.109,.613,[9194568,14],.042);for(let f of[-1,1]){for(let p of[-1,1])Ct(g,[.29*f,0,p*.252],[.259*f,.493,p*.22],.033,Lt,.048);Ct(g,[.272*f,.506,-.244],[.291*f,1.362,-.398],.043,Lt),Ot(g,.291*f,1.389,-.398,.064,.071,.064,r)}for(let f=-2;f<=2;f++)Ct(g,[f*.09,.53,-.253],[f*.09,1.241,-.38],.019,Rt);P(g,0,1.244,-.38,.6,.158,.061,Lt,.023);for(let f=0;f<46;f++){let p=f*.196,M=1.98+Math.cos(p)*(.26+.066*p),b=6.9+Math.sin(p)*(.26+.066*p);P(e,M,-3.579+.001*Math.sin(p*2),b,.154,.007,.039,Zt).rotation.y=-p-J/2}let x=xt(t,-2.36,-1.92,5.37);P(e,-2.36,-1.92,5.355,2.13,1.82,.044,[9866100,0]),P(x,0,0,.013,2.01,1.71,.017,[15652021,9,.73]),i.print=re(x),i.print.visible=!1}var so=class i extends Ze{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new He;let n=this,r=e.color!==void 0?new te(e.color):new te(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new Dn,m=new k,h=new k,d=new k,g=new Me,x=new k(0,0,-1),f=new Ee,p=new k,M=new k,b=new Ee,_=new Me,A=this.camera,C=new dn(s,o,{samples:l,type:qi}),R=new $e({name:c.name!==void 0?c.name:"unspecified",uniforms:ll.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=C.texture,R.uniforms.color.value=r,R.uniforms.textureMatrix.value=_,this.material=R,this.onBeforeRender=function(w,v,y){if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),m.set(0,0,1),m.applyMatrix4(g),p.subVectors(h,d),p.dot(m)>0)return;p.reflect(m).negate(),p.add(h),g.extractRotation(y.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),M.subVectors(h,x),M.reflect(m).negate(),M.add(h),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(m),A.lookAt(M),A.far=y.far,A.updateMatrixWorld(),A.projectionMatrix.copy(y.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(A.projectionMatrix),_.multiply(A.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(m,h),u.applyMatrix4(A.matrixWorldInverse),f.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let E=A.projectionMatrix;b.x=(Math.sign(f.x)+E.elements[8])/E.elements[0],b.y=(Math.sign(f.y)+E.elements[9])/E.elements[5],b.z=-1,b.w=(1+E.elements[10])/E.elements[14],f.multiplyScalar(2/f.dot(b)),E.elements[2]=f.x,E.elements[6]=f.y,E.elements[10]=f.z+1-a,E.elements[14]=f.w,n.visible=!1;let L=w.getRenderTarget(),U=w.xr.enabled,D=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(C),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(v,A),w.xr.enabled=U,w.shadowMap.autoUpdate=D,w.setRenderTarget(L);let V=y.viewport;V!==void 0&&w.state.viewport(V),n.visible=!0},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),n.material.dispose()}}};so.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function pd(i){let{scene:t,geo:e,layout:n}=i;i.ornaments=[],i.mirrors=[];function r(l,u,m,h,d,g,x,f=0){let p=Math.abs(Math.sin(h))>.8,M=d*Math.cos(f)+g*Math.abs(Math.sin(f)),b=n.add(Math.floor(u/3.6),l+.04*Math.sin(h),m+.04*Math.cos(h),p?.16:M,p?M:.16,"frame");(i.frames??=[]).push({x:l,y:u,z:m,a:h,width:d,height:g,block:b});let _=xt(e,l,u,m);_.rotation.set(0,h,f,"YXZ"),P(_,0,0,0,d,g,.088,Rt),P(_,0,0,.05,d-.12,g-.12,.04,Ht),P(_,0,0,.078,d-.158,g-.158,.03,Zt),P(_,0,0,.107,d-.196,g-.196,.018,[16777215,x]);for(let A of[-1,1])for(let C of[-1,1])Ot(_,A*(d/2-.078),C*(g/2-.078),.08,.04,.055,.022,Ht,6)}function s(l,u,m,h){for(let d=0;d<h;d++){let g=.073+ct()*.271,x=l+(d-h/2)*.103,f=m+ct()*.12;st(e,x,u+g/2,f,.034,g,xe,.041),st(e,x,u+g,f,.005,.041,Zt),st(e,x,u+.013,f,.05,.024,rn,.056)}}function o(l,u,m,h=0){P(e,l,u,m,.231,.003,.302,[16773324,h]).rotation.y=ct()*3}function a(l,u,m,h){let d=xt(t,l,u,m);d.rotation.y=h,P(d,0,0,0,.42,.48,.052,Ht,.013),P(d,0,0,.031,.371,.431,.016,[16773594,19]),P(d,0,0,-.031,.371,.431,.016,[15855069,11]),re(d),i.ornaments.push({mesh:d,initial:h})}for(let l of[0,1]){let u=l*3.6,m=new so(new Bs(.476,36),{color:10266277,textureWidth:432,textureHeight:488,clipBias:.004,multisample:0});m.scale.y=1.27,m.position.set(-7.72,u+1.88,-2.712);let h=m.onBeforeRender;m.onBeforeRender=function(g,x,f,...p){if(f.userData.insideMirror||x.overrideMaterial||f.position.distanceTo(m.position)>5.8)return;let M=i.echo?.root,b=M?.visible;M&&(M.visible=i.inGlass===!0),m.camera.userData.insideMirror=!0;try{h.call(this,g,x,f,...p)}finally{M&&(M.visible=b)}},i.mirrors.push(m),t.add(m),r(-3.209,u+1.93,2.38,J/2,1.53,1.62,l?18:19,-.048),r(3.21,u+1.93,2.61,-J/2,1.58,1.35,l?19:18,.04),r(0,u+1.93,-8.81,0,2.76,1.65,l?19:18,-.045);for(let g of[-1,1])for(let x=0;x<8;x++){let f=g*(.64+ct()*2.57),p=ct()*14.1-7;if(Math.abs(p)<3.29)continue;let M=ct()>.42?Rt:[8485226,5];P(e,f,u+.042,p,.025+ct()*.09,.027,ct()*.29+.065,M).rotation.y=ct()*3}for(let g of[-1,1]){for(let x of[2.14,8.802])for(let f=0;f<6;f++)g===1&&l===0&&x<3&&f>=3||P(e,g*(4.14+1.26*f),u+.572,x,1.04,.56,.05,Rt,.016);for(let x of[-8.28,-3.84,1.51,8.22]){let f=g*10.91;for(let p=0;p<4;p++)Ct(e,[f,u+3.33,x],[f+g*.25,u+2.65+ct()*.54,x-.5+ct()],.002,rn,.001,3)}}for(let g=0;g<74;g++){let x=(ct()>.5?1:-1)*(3.92+ct()*7),f=ct()*16-8;g%7===0?o(x,u+.033,f,g%2?0:9):P(e,x,u+.038,f,.049+ct()*.18,.014,.049+ct()*.14,ct()>.5?Rt:xe).rotation.y=ct()*J}s(-7.45,u+.82,-2.28,3);let d=xt(e,0,u+2.47,5.5);st(d,0,.342,0,.031,.75,pt);for(let g=0;g<8;g++){let x=c(g,8),f=.601*Math.cos(x),p=.601*Math.sin(x);Ct(d,[0,-.27,0],[f,-.15,p],.024,Ht),Ct(d,[0,.38,0],[f,-.15,p],.014,pt),st(d,f,-.045,p,.046,.183,xe),st(d,f,-.148,p,.093,.072,Ht,.034),Ot(d,f,.092,p,.027,.059,.027,[16757846,-1,.49]),Ot(d,f,-.242,p,.019,.089,.019,Xe)}Ce(d,0,-.14,0,.6,.025,pt).rotation.x=J/2}function c(l,u){return l*2*J/u}r(-11.209,2,5.42,J/2,2.71,1.63,18,.04),r(6.96,1.97,2.14,0,1.43,1.61,19,-.037),r(-11.2,5.59,5.39,J/2,2.56,1.73,19,-.025),r(7.7,5.61,2.19,0,1.49,1.57,18),r(-5.42,5.48,-8.78,0,1.03,1.29,19,.07),r(10.39,5.26,-3.16,J,1.27,1.19,18,.19),s(-7.66,.86,-6.8,3),s(6.88,1.07,-4.51,2),a(-5.51,4.91,2.69,.06),a(-7.88,1.08,-7.07,.21),a(7.82,1.29,-4.69,.08),a(8.15,4.91,-3.64,J);for(let l=0;l<6;l++){let u=5.5+l*.214;st(e,u,1.16,-8.52,.063,.24,Xe,.076),st(e,u,1.31,-8.52,.033,.081,Xe),st(e,u,1.36,-8.52,.034,.024,Ht)}for(let l=0;l<6;l++)st(e,6.11,1.066+.023*l,-8,.182,.026,xe,.154);P(e,7.77,2.51,-8.71,1.85,.13,.076,Rt);for(let l=0;l<5;l++){let u=7.06+l*.34;P(e,u,2.38,-8.61,.045,.243,.047,Rt),P(e,u+.055,2.11,-8.61,.121,.34,.018,pt)}for(let l of[-9,-7.83,-5.75])for(let u=0;u<4;u++)o(l+ct()*.44,.027+u*.004,-6+ct()*.53);for(let l=0;l<3;l++){let u=xt(e,-4+l*.16,7.2,-4+l*.63);Ct(u,[-5,2.7,0],[2.5,2.41,0],.011,pt);for(let m=0;m<12;m++){let h=-4.5+m*.562,d=2.69-(h+5)*.039;P(u,h,d-.204,0,.33,.417,.016,xe).rotation.z=.055,P(u,h,d-.204,.014,.292,.36,.011,[12627354,m%3===0?19:9]).rotation.z=.055,P(u,h,d,0,.033,.097,.05,Lt)}}for(let l of[-1,1]){for(let u=0;u<10;u++){let m=xt(e,l*(1.17+u*.61),-1.78+Math.sin(u)*.2,8.78);m.rotation.y=J,m.rotation.z=ct()*.34-.17,P(m,0,0,0,.508,.594,.021,xe),P(m,0,0,.017,.444,.496,.012,[14206647,u%4?9:11])}for(let u=0;u<3;u++){Ct(e,[l*(3+u*.26),-.39,-8.85],[l*(3+u*.26),-.39,5.05],.091,pt);for(let m=-8;m<5;m+=2)st(e,l*(3+u*.26),-.39,m,.109,.06,Ht).rotation.x=J/2}}for(let l of[-1,1]){let u=l*2.99;for(let h=0;h<2;h++){let d=-8.69+.18*h,g=9.64-.68*h;Ct(e,[u-1.6,g,d],[u+1.6,g-.115,d],.007,pt);for(let x=0;x<8;x++){let f=xt(e,u-1.41+.404*x,g-.054-.016*x,d);f.rotation.z=.137*Math.sin(x+h*7+l),P(f,0,-.196,0,.312,.411,.011,[11639936,0]),P(f,0,-.18,.009,.279,.343,.012,[10063484,h===1&&x===5?11:x%3===0?18:9]),P(f,.04,.019,.021,.027,.113,.024,Lt)}}for(let h=0;h<18;h++)o(l*(.81+ct()*3.32),7.235+.003*(h%4),-5.3-ct()*3.42,h%2?9:0);let m=l*1.35;for(let h=0;h<4;h++){let d=-7.65+ct()*.45;st(e,m+l*h*.177,7.26,d,.11,.08,pt,.109,16),st(e,m+l*h*.177,7.307,d,.056,.017,Ht)}}for(let l=0;l<5;l++){let u=1.96+l*.267;Ct(e,[u,-1.31,-8.522],[u,-.346,-8.6],.021,Zt),Ct(e,[u,-.346,-8.6],[3.6,-.346-.052*l,-8.6],.022,Zt),st(e,u,-1.186,-8.54,.034,.113,pt)}for(let l=0;l<12;l++)o(-.77+ct()*1.64,-3.57,6.4+ct()*1.25,9);for(let l of[13.88,14.4,19.1,23.5])for(let u=0;u<4;u++)Ot(e,ct()*1.74-.87,.006,l+ct()*.31,.47+ct()*.54,.004,.23+ct()*.26,[5597301,5,.18,1],14);for(let l of[-1,1]){for(let u=0;u<33;u++){let m=l*(2.99+u*.338);st(e,m,2.57,21,.023,.82,pt),st(e,m,3.03,21,.001,.169,pt,.06)}P(e,l*8.46,2.76,21,11.06,.051,.056,pt);for(let u=0;u<66;u++){let m=l*(2.09+ct()*7),h=10+ct()*10;for(let d=0;d<4;d++)Ct(e,[m,0,h],[m+ct()*.43-.22,.13+ct()*.45,h+ct()*.5-.25],.032,[7761485,5],.001,3)}for(let u=0;u<31;u++){let m=l*(3.25+ct()*7.65),h=3.49+ct()*.08,d=9.57;for(let g=0;g<2+ct()*7;g++)Ct(e,[m,h,d],[m+.09*l,h-.165,d],.018,Rt),Ot(e,m+.07*l,h-.11,d,.067,.105,.044,[5660987,5],5).rotation.z=ct()*1.3,h-=.163,m+=l*.064}}}function ls(i,t,e,n,r=!1){r?(st(i,t,e+.31,n,.025,.59,Ht),st(i,t,e+.035,n,.15,.07,pt)):(st(i,t,e+.48,n,.012,.7,pt),st(i,t,e+.81,n,.14,.05,Rt)),st(i,t,e+(r?.62:0),n,.145,.27,[15383426,0,.62],.26,16),Ot(i,t,e+(r?.55:-.09),n,.102,.127,.102,An)}function oo(i,t,e,n){for(let r of[-1,1])for(let s of[-1,1]){let o=r*(t/2-.095),a=s*(n/2-.095);st(i,o,e/2,a,.046,e,Rt,.025),st(i,o,e*.77,a,.064,.125,Lt),st(i,o,.05,a,.037,.08,Ht)}}function Tr(i,t,e,n=.8){oo(i,t,n,e),P(i,0,n-.11,0,t-.12,.17,e-.12,Rt),P(i,0,n,0,t,.088,e,Lt,.025)}function md(i,t,e,n){let r=xt(i,t,0,e);r.rotation.y=n,oo(r,.54,.48,.54),P(r,0,.48,0,.53,.098,.56,no,.04);for(let s of[-1,1])st(r,s*.22,.8,-.23,.03,.69,Lt);for(let s=0;s<3;s++)P(r,0,.77+s*.14,-.23,.43,.089,.04,Lt)}function _l(i,t,e,n,r=!1){let s=r?pt:Lt;P(i,0,e/2,0,t,e,n,r?pt:Rt);for(let o of[.09,e-.05,e])P(i,0,o,0,t+.08,.075,n+.08,s);for(let o of[-1,1])P(i,o*t*.248,e/2,n*.5,t*.475,e-.23,.07,s,.018),P(i,o*t*.248,e/2,n*.5+.039,t*.36,e-.41,.023,r?Zt:Rt),P(i,o*t*.248,e/2,n*.5+.053,t*.317,e-.49,.024,s),st(i,o*.08,e*.49,n*.5+.1,.017,.19,Ht)}function bh(i,t,e,n,r=0){let s=xt(i,t,e,n);s.rotation.y=r,P(s,0,.03,0,.2,.042,.28,rn);for(let o of[0,.055])P(s,0,o,0,.21,.012,.29,Rt)}function Sh(i,t,e,n){st(i,t,e+.14,n,.09,.28,xe,.055),st(i,t,e+.31,n,.04,.09,rn,.09),st(i,t,e+.38,n,.048,.075,Ht);for(let r=0;r<6;r++)Ct(i,[t,e+.39,n],[t+ct()*.32-.16,e+.5+ct()*.35,n+ct()*.25-.12],.007,Rt)}function wh(i,t,e,n){Ct(i,[t,e,n],[t,e+.21,n],.022,pt),Ct(i,[t,e+.21,n],[t,e+.21,n+.18],.021,pt);for(let r of[-1,1])st(i,t+r*.14,e+.05,n,.043,.1,Ht)}function Th(i,t,e,n){let r=xt(i,t,e,n);return P(r,0,0,0,.22,.14,.095,Zt,.022),P(r,.012,.07,0,.082,.054,.07,pt,.008),st(r,0,0,.087,.06,.12,pt).rotation.x=J/2,st(r,0,0,.151,.049,.008,Xe).rotation.x=J/2,Ot(r,.085,.043,.05,.009,.009,.008,Yi),r}function gd(i){let{geo:t,scene:e,layout:n,add:r}=i,s=0;function o(w,v,y,E,L=0,U=!0){let D=xt(t,w,s*3.6,v);D.rotation.y=L;let V=Math.abs(Math.sin(L))>.5;return D.userData.collider=n.add(s,w,v,V?E:y,V?y:E,U?"low":"tall"),D}function a(w,v,y,E,L,U={}){let D=w.rotation.y,V=Math.sin(D),F=Math.cos(D);return r(v,w.position.x+y*F+L*V,w.position.y+E,w.position.z+L*F-y*V,{block:w.userData.collider,...U})}function c(w,v,y,E){P(t,w,s*3.6+.012,v,y,.017,E,[13812653,6])}function l(w,v,y){let E=o(w,v,1.9,.85,y,!1);_l(E,1.9,2.38,.83);for(let L of[-1,1])Ot(E,.7*L,2.43,0,.075,.105,.075,Ht);a(E,"wardrobe",0,1.34,.53,{hide:"wardrobe",yaw:J-y})}function u(w,v,y,E=2.6,L=[8816250,1]){let U=o(w,v,E,1.03,y);oo(U,E,.28,1),P(U,0,.325,0,E,.29,.94,L,.12),P(U,0,.79,-.355,E,1.04,.36,L,.15).rotation.x=-.14;for(let D of[-1,1])P(U,D*(E*.5-.135),.57,0,.3,.64,1,L,.135),P(U,D*(E-.47)*.246,.53,.113,(E-.49)*.489,.23,.77,L,.085);for(let D=0;D<9;D++)Ot(U,(D-4)*(E-.51)/9,.95,-.158,.02,.02,.02,Rt);P(U,.22*E,.88,-.025,.5,.5,.22,no,.1).rotation.set(-.27,0,.32)}function m(w,v,y,E=!0){let L=o(w,v,2.1,.55,y,!1);P(L,0,1.2,-.25,2.1,2.4,.05,Rt);for(let U of[-1,1])P(L,U*1.015,1.2,0,.08,2.4,.55,Lt);for(let U=0;U<6;U++){let D=.1+U*.46;if(P(L,0,D,0,2.08,.054,.54,Lt),U!==5)if(E)for(let V=0;V<16;V++){let F=.063+ct()*.052,W=.22+ct()*.18,H=-.91+V*.12;ct()<.18||(P(L,H,D+.03+W/2,0,F,W,.33,[[10582619,9855067,7570289,5263722][V%4],5]),P(L,H,D+.09,.169,F,.02,.01,Ht))}else for(let V of[-.67,.02,.67])ct()>.24&&(P(L,V,D+.19,0,.55,.31,.43,[14465930,5]),P(L,V,D+.27,.22,.18,.07,.01,xe))}}function h(w,v,y,E){let L=o(w,v,E,2.55,y);oo(L,E,.5,2.5),P(L,0,.48,0,E,.16,2.52,Rt,.045),P(L,0,.686,0,E-.04,.28,2.45,xe,.105),P(L,0,.95,-1.23,E,.97,.12,Lt,.06);for(let U of[-1,1])st(L,U*(E*.5-.05),.78,-1.22,.052,1.55,Rt),Ot(L,U*(E*.5-.05),1.58,-1.22,.08,.08,.08,Ht),P(L,U*E*.22,.87,-.84,E*.43,.21,.53,xe,.1).rotation.z=U*.07;P(L,0,.819,.35,E+.03,.17,1.68,[8408395,1],.08),P(L,0,.897,-.39,E,.103,.25,no,.05),a(L,"bed",0,.58,1.29,{hide:"bed",yaw:J-y,range:2.9});for(let U of[-1,1])a(L,"bed",U*E*.51,.6,0,{hide:"bed",yaw:U*J/2-y,range:2.5})}function d(w,v,y,E){let L=o(w,v,1.68,.78,y);Tr(L,1.68,.78,1.02),P(L,0,.61,0,1.58,.69,.69,Rt);let U=xt(e,w,s*3.6,v);U.rotation.y=y;let D=xt(U);for(let V=0;V<3;V++){let F=V===2?D:L;P(F,0,.4+.23*V,.367,1.49,.213,.07,Lt,.014);for(let W of[-1,1])Ot(F,W*.43,.4+.23*V,.43,.047,.034,.044,Ht)}P(D,0,.755,0,1.48,.04,.65,Rt);for(let V of[-1,1])P(D,V*.72,.835,0,.046,.16,.66,Lt);return E==="fuse"&&(st(D,0,.818,.18,.038,.24,An).rotation.z=J/2),E==="key"&&(Ce(D,.05,.79,.19,.06,.015,Ht).rotation.x=J/2,P(D,-.068,.79,.19,.16,.026,.034,Ht)),re(D),a(L,"drawer",0,.86,.46,{item:E,slide:D}),ls(L,-.57,1.066,0,!0),bh(L,.23,1.072,.05,.3),L}function g(){c(-7.3,-.55,1.24,2.3);let w=o(-10.2,-.54,2.62,1.25,J/2);oo(w,2.45,.29,1.02),P(w,0,.43,0,2.51,.59,1.13,xe,.24),P(w,0,.729,0,2.24,.037,.91,pt,.018);for(let v of[-1,1])P(w,0,.77,.505*v,2.41,.1,.132,rn,.047),P(w,1.142*v,.77,0,.14,.1,1,rn,.047);wh(w,.76,.76,-.49),w=o(-5.28,-2.36,.62,.94,0),P(w,0,.83,-.31,.59,.56,.27,xe,.06),st(w,0,.238,0,.21,.45,rn,.18),Ot(w,0,.43,.086,.33,.2,.415,xe),Ot(w,0,.58,.1,.232,.053,.29,Zt),Ce(w,0,.59,.1,.28,.045,rn).rotation.x=J/2,w=o(-7.72,-2.51,1.16,.71),st(w,0,.48,0,.15,.94,rn,.21),Ot(w,0,.93,0,.61,.163,.363,xe),wh(w,0,1.01,-.29),Ot(w,0,1.88,-.31,.54,.68,.046,Ht),Ot(w,0,1.88,-.26,.48,.61,.032,Xe)}function x(w,v,y){let E=o(w,v,1.7,.89,0);Tr(E,1.7,.89);let L=xt(e,w,.85,v);Th(L,0,.38,0);for(let U of[-1,1])Ct(L,[0,.36,0],[.17*U,0,.14],.019,pt);Ct(L,[0,.36,0],[0,0,-.17],.019,pt),re(L),P(E,0,.887,0,1.1,.066,.58,[2372151,8],.032);for(let U of[-1,1])P(E,.38*U,.874,.29,.113,.096,.033,Ht);a(E,y,0,1,.28,{rig:L})}c(0,5.83,3.8,4.7),c(0,-6,3.65,4.2),c(-7.5,5.39,4.88,4.5),u(-10.43,5.48,J/2),u(-8,8.05,J,1.34,no),x(-7.83,5.5,"salon");let f=o(-4.65,3.03,1.74,.81);Tr(f,1.74,.81,.62),P(f,0,1.18,0,1.35,1.05,.72,Lt,.088),P(f,-.097,1.19,.364,1.03,.82,.16,Zt,.078),P(f,-.097,1.19,.403,.944,.733,.119,Xe,.059);for(let w of[-1,1])st(f,.536,1.2+w*.24,.398,.077,.085,pt).rotation.x=J/2,Ct(f,[0,1.71,0],[w*.49,2.34,0],.011,pt);let p=xt(e,-4.747,1.19,3.558);P(p,0,0,0,.92,.72,.01,[7376017,5,1.45]);for(let w=0;w<16;w++)P(p,0,.04*w-.31,.01,.895,.014,.01,w%3?Xe:An);i.screen=re(p),p.visible=!1,a(f,"tv",0,1.3,.51),m(-8.15,2.49,0),l(-4.06,7.53,-J/2),g(),m(-10.83,-5,J/2),m(-10.83,-7.41,J/2),f=o(-7.61,-6.8,2.36,1.04),Tr(f,2.36,1.04),ls(f,-.9,.85,0,!0),bh(f,.76,.86,.25),P(f,.03,.86,.21,.32,.009,.41,rn).rotation.y=-.09,a(f,"press",0,.93,.22),md(f,0,-1.03,0),n.add(0,-7.61,-7.83,.56,.56,"low"),u(-6,-3.86,J,1.4),c(7.46,5.56,4.54,4.02),f=o(7.84,5.31,2.36,2.6),Tr(f,1.46,2.58),Sh(f,0,.84,0);for(let w of[-1,1])for(let v of[-1,1])md(f,w*1.04,v*.69,-w*J/2),st(f,.47*w,.854,v*.69,.21,.032,xe,.16,16),st(f,w*.42,.927,v*.41,.05,.154,Xe);x(5.05,3.12,"dining"),_l(o(10.73,5.3,2.94,.76,-J/2,!1),2.94,1.89,.76),f=o(7.51,1.52,1.32,.68,J,!1),P(f,0,1.13,-.32,1.32,2.26,.072,Rt);for(let w of[-1,1])P(f,.634*w,1.13,0,.061,2.26,.68,Lt);for(let w of[.08,.66,1.1,1.63,2.21])P(f,0,w,0,1.32,.064,.68,Lt);for(let w of[-.42,-.19,.34])st(f,w,.835,.03,.067,.31,Xe,.098);bh(f,.21,1.16,.098,.25),P(f,-.24,1.155,.096,.264,.018,.35,xe),Sh(f,.117,1.664,0);let M=xt(e,8.13,0,1.16),b=xt(M);P(b,-.631,1.13,0,1.26,2.19,.064,Lt,.022),P(b,-.631,1.13,-.043,1.03,1.91,.039,Rt),P(b,-.631,1.13,-.07,.95,1.83,.019,Lt),st(b,-1.107,1.18,-.116,.022,.253,Ht),re(b),a(f,"cabinet",0,1.33,.43,{cupboard:b}),m(10.89,-.75,-J/2,!1),m(6.08,-2.51,0,!1),l(5.66,1.48,J),f=o(8,-8.32,5.75,1.01);for(let w of[-1,0,1]){let v=xt(f,w*1.9);if(_l(v,1.9,.96,1),w!==0){let y=xt(v,0,1.66,-.16);_l(y,1.82,.94,.52)}}P(f,0,.99,0,5.85,.1,1.11,[12303291,5]),P(f,0,1.04,.01,1.47,.05,.71,pt,.025),wh(f,0,1.065,-.39);for(let w of[-1,1])for(let v of[-1,1])Ce(f,1.85+w*.34,1.059,.24*v,.145,.024,Zt).rotation.x=J/2;f=o(10.54,-4.58,1.24,1.08,-J/2,!1),P(f,0,1.17,0,1.24,2.34,1.03,[13356736,5],.09);for(let w of[.84,1.981])P(f,0,w,.53,1.23,w<1?1.52:.69,.14,xe,.05),st(f,-.48,w,.65,.028,.44,pt);d(7.45,-4.56,0,"fuse"),s=1,c(0,-6,4,3.75),c(0,6,3.9,4),h(-9.45,5.44,J/2,2.44),c(-7.34,5.41,3,4.1),l(-5.46,8.22,J),d(-6.07,2.64,0,"key"),g(),h(-7.86,-7.42,0,1.55),m(-10.78,-5.7,J/2),d(-5.1,-3.67,J),h(6.26,7.37,J,1.42),h(9.32,7.37,J,1.42),l(9.3,2.62,0),m(10.9,.19,-J/2,!1),l(6.2,-2.38,0),u(10.5,-5.31,-J/2),c(7,-6,3,4),m(6.78,-8.5,0),f=d(7.93,-3.68,J),Sh(f,.58,1.069,-.08),s=2;for(let w=0;w<4;w++)m(-10.77,-7+w*4,J/2,!1),m(10.82,-7+w*4,-J/2,!1);u(-6,4,0),l(7,-6,J),c(0,-6.2,3.35,3.24),f=o(0,-7.79,2,.81),Tr(f,2,.81),P(f,0,1.57,-.19,1.81,1.41,.115,Lt),P(f,0,1.57,-.123,1.63,1.26,.045,Zt),a(f,"plate",0,1.58,0);for(let w of[-1,1])ls(f,.85*w,.853,.25,!0);let _=xt(e,0,8.76,-7.86);for(let[w,v]of[[-1,4],[0,1],[1,7]])for(let y=0;y<v;y++)P(_,.54*w+(y-(v-1)/2)*.052,0,0,.023,.32,.021,An).rotation.z=-.117;i.marks=re(_);for(let w of[-1,1])for(let v of[-1,1])for(let y=0;y<5;y++){let E=o(w*(4.9+y*.87),v*7,.82,.82);P(E,0,.4,0,.8,.8,.8,[15255961,5]),P(E,0,.41,0,.112,.835,.83,Rt)}s=-1;for(let w of[-6,-2,2,6])m(-10.81,w,J/2,!1);for(let w of[-6,-2,2])m(10.81,w,-J/2,!1);for(let w of[-1,1])for(let v of[-1,1]){f=o(w*6.28,v*3.41,1.66,1.66,0,!1),st(f,0,1.33,0,.78,2.66,pt,.78,16);for(let y of[.15,1.49,2.56])st(f,0,y,0,.82,.081,Rt,.82,16);Ce(f,0,1.31,.85,.25,.033,[10173223,8])}f=o(2.5,-8.58,1.7,.51,0,!1),i.switch=xt(e,2.5,-2.36,-8.25),P(i.switch,0,0,.064,.18,.114,.29,Yi),re(i.switch),P(f,0,1.55,0,1.64,1.63,.37,pt),P(f,0,1.55,.19,1.51,1.48,.05,Zt);for(let w=-2;w<=2;w++)st(f,w*.262,1.84,.22,.051,.411,w===0?Yi:xe),P(f,w*.262,1.26,.25,.17,.22,.22,pt);a(f,"breaker",0,1.54,.35),f=o(0,8.3,2.6,.95,J),Tr(f,2.6,.95);let A=[5661026,8,0,.4],C=[10190938,8,0,.58];P(f,0,.903,0,1.26,.084,.712,A,.02),P(f,0,1.172,0,1.08,.544,.605,A,.043),P(f,0,1.181,.312,1.014,.482,.022,pt,.019),P(f,.291,1.176,.341,.364,.396,.052,A,.018);for(let w=0;w<8;w++)P(f,.294,1.051+w*.035,.369,.27,.016,.018,Zt,.004);for(let w of[-1,1])for(let v of[-1,1])Ot(f,w*.482,1.18+v*.21,.336,.013,.013,.008,C);for(let w of[-.44,-.346,-.252])st(f,w,1.039,.365,.036,.065,Zt).rotation.x=J/2,P(f,w,1.054,.4,.007,.024,.004,Ht);P(f,-.35,1.273,.34,.188,.113,.013,C),P(f,-.35,1.275,.352,.163,.08,.008,xe),Ct(f,[-.35,1.246,.36],[-.316,1.306,.36],.005,Zt);let R=xt(f,-.048,1.214,.356);for(let w=0;w<5;w++)st(R,0,0,w*.037,.158-w*.008,.038,w%2?C:Zt,void 0,24).rotation.x=J/2;Ce(R,0,0,.181,.113,.009,Ht),Ot(R,0,0,.172,.102,.102,.026,[9941432,8,.6,.92],18),Ot(R,.031,.028,.193,.026,.026,.007,An),i.spools=[];for(let w of[-1,1]){let v=w*.376,y=w===1?1.82:1.75,E=w===1?.325:.267;Ct(f,[.088*w,1.345,.195],[v,y,.195],.042,pt),st(f,v,y,.282,E-.028,.089,Zt,void 0,32).rotation.x=J/2;for(let U=0;U<6;U++)Ce(f,v,y,.328,E-.035-.022*U,.004,4339500);Ct(f,[v-w*(E-.04),y,.335],[.127*w,1.39,.335],.012,3154720);let L=xt(e,-v,-3.6+y,8.3-.35);L.rotation.y=J,Ce(L,0,0,0,E,.017,C),Ce(L,0,0,0,E-.021,.011,pt);for(let U=0;U<6;U++){let D=xt(L);D.rotation.z=J*U/3,P(D,0,.49*E,0,.053,E-.03,.021,C,.01),Ot(D,0,.223*E,.012,.008,.008,.006,Zt)}st(L,0,0,.007,.067,.042,pt,void 0,16).rotation.x=J/2,st(L,0,0,.039,.025,.039,Ht).rotation.x=J/2,i.spools.push(re(L));for(let U=0;U<(w===1?2:3);U++)st(f,.91*w,.875+U*.063,-.08,.232,.057,pt,.23,24),st(f,.91*w,.899+U*.063,-.08,.238,.013,C,.238,24)}a(f,"reel",0,1.4,.48)}function _d(i){let t=xt(i),e=new wo,n=[],r=xt(i);function s(h,d,g,x,f={}){let p={id:h,x:d,y:g,z:x,range:2.55,...f};return n.push(p),p}let o=xt(i),a={scene:i,geo:t,layout:e,add:s,items:n,lights:r,shell:o};function c(h,d,g,x,f=0,p="door",M=!1){let b=h*ee,_=!!f,A=p==="gate"?2.84:2.57,C=xt(t,d,b,g);C.rotation.y=f;let R=xt(i,d,b,g);R.rotation.y=f;let w=xt(R,-x/2),v=xt(w,x/2),y=e.add(h,d,g,_?.15:x,_?x:.15),E=s(p,d,b+1.35,g,{leaf:w,block:y,open:M,angle:0,w:x,locked:p==="vault"||p==="attic",a:f,range:2.72});if(y.door=E,e.doors.push(E),E.defaultSign=f?-Math.sign(d):p==="vault"?-1:1,f&&Math.abs(g)<2&&(E.fixedSign=E.defaultSign),!f&&p==="door"&&(E.fixedSign=E.defaultSign=g>0?-1:1),p==="gate"){v.position.x=x*.25,x*=.5;for(let L=0;L<=16;L++){let U=(L/16-.5)*x,D=2.3+Math.sin(L/16*J)*.61;st(v,U,D/2,0,.022,D,pt),st(v,U,D+.083,0,.001,.21,pt,.062)}for(let L of[.26,.63,2.1])P(v,0,L,0,x,.063,.071,pt);Ce(v,0,1.39,.06,.52,.034,pt);for(let L of[-1,1])Ce(v,L*.43,1.87,.01,.179,.019,pt),Ce(v,L*.43,1.02,.01,.179,.019,pt),Ct(v,[L*.97,.32,0],[L*.97,2.38,0],.05,pt),Ct(v,[L*.83,1.11,.095],[L*.83,1.48,.095],.035,Ht);for(let L=0;L<7;L++)Ct(v,[0,1.39,0],[.5*Math.sin(L*.897),1.39+.5*Math.cos(L*.897),0],.016,pt)}else{for(let L of[-1,1])P(C,L*(x/2+.065),A/2,0,.16,A,.34,Rt),P(C,L*(x/2+.063),A/2,0,.062,A,.38,Lt);P(C,0,A+.075,0,x+.44,.18,.39,Lt),P(C,0,A+.19,0,x+.54,.077,.45,Rt),P(v,0,A/2,0,x,A,.103,p==="vault"?pt:Lt),p!=="vault"&&P(v,0,A/2,0,x-.048,A-.035,.129,[15651770,16]);for(let L of[.26,1.3,2.32])st(v,-x/2,L,0,.036,.235,pt),st(v,-x/2,L+.119,0,.042,.035,Ht);if(p==="vault")for(let L of[.625,1.89])for(let U of[-1,1])P(v,U*x*.228,L,0,x*.392,1.06,.124,Rt),P(v,U*x*.228,L,0,x*.339,.972,.139,Lt);for(let L of[-1,1]){let U=x/2-.157,D=p==="entry"&&L===-1?xt(v):v;P(D,U,1.14,L*.082,.116,.34,.029,Ht,.013),Ot(D,U,1.19,L*.138,.065,.065,.063,Ht),Ot(D,U,1.041,L*.108,.015,.029,.012,Zt),D!==v&&(a.handle=re(D))}if(E.locked){let L=p==="vault"?-.11:.11;P(v,0,1.4,L,.3,.39,.095,pt,.019);for(let U of[-1,0,1])st(v,U*.084,1.4,L*1.52,.038,.058,Ht).rotation.x=J/2}}return re(w),p==="gate"&&(E.twin=w.clone(),E.twin.scale.x=-1,E.twin.position.x=x,R.add(E.twin)),Nr(E,M),E}function l(h,d,g,x,f,p,M=!0,b=0,_=ee){let A=h*ee+b;if(P(o,d,A+_/2,g,x,_,f,p,0,3.55),b===0&&e.add(h,d,g,x,f),M)for(let[C,R]of[[.135,.24],[1.04,.057],[3.43,.16],[3.54,.085]])P(t,d,h*ee+C,g,x+.077,R,f+.073,C===3.43?Lt:Rt,0,2.44);M&&P(t,d,h*ee+.596,g,x+.035,.813,f+.036,Lt,0,1.4)}function u(h,d,g,x,f,p){P(o,(d+g)/2,h*ee-.089,(x+f)/2,g-d,.178,f-x,p,0,3.7)}for(let h=-1;h<=2;h++){let d=h===-1?[14540255,5]:h===2?Lt:[12826018,h===0?1:0],g=h===-1?[11184810,5]:[12891295,3],x=nr.find(f=>f.l===h-1);if(!x)u(h,-11.4,11.4,-9,9,g);else{let f=x.x;u(h,-11.4,f-Oe,-9,9,g),u(h,f+Oe,11.4,-9,9,g),u(h,f-Oe,f+Oe,-9,-2.8,g),u(h,f-Oe,f+Oe,2.8,9,g)}for(let f of[-1,1])l(h,f*11.4,0,.25,18.3,d,h===0||h===1);if(l(h,0,-9,22.8,.22,d,h>=0&&h<2),h===0){for(let f of[-1,1])l(h,f*6.2,9,10.4,.28,[12305862,0]);l(h,0,9,2,.28,xe,!1,2.57,1.03),c(h,0,9,2,0,"entry")}else l(h,0,9,22.8,.25,d,!1);if(h===0||h===1){h===0&&P(t,7.4,.011,-6,7.78,.022,5.85,[11381667,4],0,3.2);for(let f of[-1,1]){let p=-9;for(let M of[-6,-.5,5.5]){let b=M-.81;l(h,f*3.4,(p+b)/2,.19,b-p,d),l(h,f*3.4,M,.19,1.62,d,!1,2.57,1.03),c(h,f*3.4,M,1.62,J/2,"door",M===5.5&&h===0),p=M+.81}l(h,f*3.4,(p+9)/2,.19,9-p,d);for(let M of[-3,2])f===1&&h===0?(l(h,5.92,M,5.04,.19,d),l(h,10.75,M,1.3,.19,d),l(h,9.27,M,1.66,.19,d,!1,2.57,1.03),c(h,9.27,M,1.66,0,"door",!0)):l(h,7.4*f,M,8,.19,d);P(t,f*7.42,h*ee+.012,-.5,7.73,.02,4.76,[14404281,4],0,3.2)}}for(let f of h===-1?[0]:[-7.4,0,7.4])for(let p of[-6,-.5,5.5])h===-1&&p>0||f===0&&p===-.5||(h===0||h===1)&&f===0&&p===5.5||(ls(t,f,h*ee+2.61,p),Ot(r,f,h*ee+2.52,p,.115,.141,.115,An))}u(3,-11.65,11.65,-9.25,9.25,Rt),fd(a,c);for(let h of[-1,1])l(-1,h*6.22,5.18,10.36,.3,[11184810,5],!1);c(-1,0,5.18,2.08,0,"vault");for(let h=-1;h<=1;h++)Ct(t,[-10+h*.4,-.54,-8.84],[-10+h*.4,-.54,8.85],.13,pt);for(let h=-4;h<=4;h++){P(t,0,10.39,2*h,22.68,.37,.31,Rt,0,2);for(let d of[-1,1])Ct(t,[d*11,8.02,h*2],[d*8.46,10.36,h*2],.131,Rt)}for(let h of[0,1]){let d=(h+1)*ee-.188;for(let g of[-1,1])for(let[x,f]of[[-6,5.78],[-.5,4.78],[5.5,6.76]]){let p=g*7.4;P(o,p,d,x,7.88,.035,f,[11509899,0],0,3.48);for(let M of[-1,1])P(t,p+M*3.68,d-.043,x,.115,.084,f-.42,Lt),P(t,p,d-.043,x+M*(f/2-.24),7.37,.084,.115,Lt);for(let M of[-1,1])P(t,p+M*1.24,d-.025,x,.072,.054,f-.48,Rt)}for(let g of[-8.66,-3.21,4.55,8.62])h===1&&g===4.55||(P(t,0,d-.085,g,6.66,.16,.148,Lt),P(t,0,d-.162,g,6.66,.064,.186,Rt))}function m(h,d,g,x,f,p){let M=xt(t,h,d,g);if(M.rotation.y=x,P(M,0,0,0,1.63,2.03,.095,Rt),P(M,0,0,.053,1.48,1.88,.041,f?[8756140,17,.14]:[10272218,17,.75]),p){let b=xt(i,h,d,g+.08);P(b,0,0,0,1.46,1.85,.008,[16758901,17,2.4]),a.litWindow=re(b)}for(let b of[-.71,0,.71])P(M,b,0,.1,.047,1.95,.072,Lt);for(let b of[-.87,-.25,.43,.92])P(M,0,b,.1,1.54,.045,.07,Lt);if(P(M,0,-1.035,.13,1.92,.1,.31,xe),f)for(let b of[-1,1]){let _=xt(M,b*1.14,0,.059);_.rotation.z=(ct()-.5)*.18,P(_,0,0,0,.61,2,.064,Rt);for(let A=-5;A<=5;A++)ct()>.15&&(P(_,0,A*.157,.064,.56,.11,.053,Lt).rotation.x=.29)}else{P(M,0,1.27,.14,2.81,.036,.055,Ht);for(let b of[-1,1])for(let _=0;_<5;_++)st(M,b*(.73+_*.115),-.15,.201+_%2*.063,.093,2.77,[12883584,14],.137,6)}}for(let h of[-1,1])for(let d=0;d<=1;d++){let g=d*ee+1.86;for(let x of[5.4,9.34])m(x*h,g,9.21,0,!0,d&&h===1&&x<7),m(x*h,g,8.78,J,!1);m(h*7.3,g,-8.78,0,!1),m(h*11.17,g,-.55,-h*J/2,!1)}m(0,5.38,9.21,0,!0),m(0,5.38,8.78,J,!1);for(let h of[-1,1]){for(let d of[3.58,7.18,10.69])P(t,0,d,9.128,23.33,.18,.57,[12237490,5],0,2);for(let d of[2.78,11.29])st(t,h*d,3.6,9.25,.189,7.2,xe,.273),st(t,h*d,7.1,9.25,.419,.23,xe);P(t,h*6.12,12.19,0,13.43,.37,19.5,pt,0,3.3).rotation.z=-h*.261;for(let d=0;d<2;d++){let g=h*(2.5+d*.47);st(t,g,1.78,11.31,.153,3.56,[10593188,0],.219),e.add(0,g,11.31,.41,.41);for(let x of[.24,3.43])st(t,g,x,11.31,.269,.35,xe)}P(t,h*1.55,4.31,10.42,3.87,.18,3.49,pt).rotation.z=-h*.396,ls(t,h*1.59,2.71,9.55)}P(t,0,3.64,10.54,6.65,.24,3.12,xe);for(let h=0;h<29;h++)P(t,0,10.86+h*.114,9,23.78-h*.802,.121,.46,Rt,0,2);for(let h of[-7,6,0]){let d=xt(t,h,0,9.77),g=h?7.19:3.71;for(let x=0;x<19;x++)P(d,0,g+x*.168,0,6.58-x*.34,.17,1.38,[11187388,0],0,2);for(let x of[-1,1])P(d,x*1.72,g+1.68,0,5.12,.23,2.02,pt).rotation.z=-x*.786;Ce(d,0,g+1.3,.73,.604,.095,Lt),st(d,0,g+1.3,.715,.56,.08,Xe,.56,22).rotation.x=J/2}for(let h of[-1,1]){P(t,h*9,-.08,14,15,.14,20,[4805690,7],0,2),l(0,h*14,15,.51,12,[9213068,5],!1,0,2.8),l(0,h*8,21,12,.54,[9868426,5],!1,0,2.33),P(t,h*2.35,1.69,21,.78,3.38,.86,[12961207,5],0,2),P(t,h*2.35,3.45,21,1,.19,1,xe),Ot(t,h*2.35,3.73,21,.231,.269,.23,pt);for(let d=0;d<10;d++){let g=h*(4+ct()*9),x=10+ct()*10;xd(t,g,x,1+ct()*.45),e.add(0,g,x,.59,.59);for(let f=0;f<8;f++){let p=g+ct()*2-1,M=x+ct()*2-1;Ct(t,[p,0,M],[p+ct()-.5,.3+ct()*.65,M+ct()-.5],.097,[5464382,5],0,4)}}}P(t,0,-.071,15.77,4.27,.14,13.67,[11646388,7],0,2.5),c(0,0,21,4,0,"gate"),P(t,0,-.08,76,45,.13,109,[5856351,5],0,3.1);for(let h=0;h<21;h++)P(t,0,.001,31+h*4,.09,.014,2.1,xe);for(let h of[-4,4])P(t,h,0,79,.14,.012,97,rn);for(let h of[-1,1])for(let d=0;d<12;d++){let g=28+d*8.5;if(d===4||d===8){P(t,h*15,-.019,g,22,.03,7,[6908259,5]);continue}let x=h*(10+ct()*2),f=5+ct()*6;P(t,x,f*.5,g,7,f,8,[10130830,0],0,4),P(t,x,f,g,7.5,.27,8.35,pt);for(let p=1.6;p<f-1;p+=2.9)for(let M of[-2,1.8])P(t,x-h*3.51,p,g+M,.076,1.37,1.63,ct()>.69?An:Xe);d%2?(st(t,4.9*h,2.7,g,.067,5.4,pt),Ct(t,[4.9*h,5.36,g],[h*3.65,5.6,g],.05,pt),P(t,h*3.64,5.57,g,.65,.103,.38,An)):xd(t,h*5.2,g,.86)}return gd(a),pd(a),dd(a),re(o,10),re(t,6),re(r),a}function xd(i,t,e,n){let r=xt(i,t,0,e),s=[5587777,2];Ct(r,[0,0,0],[.17,4*n,0],.32*n,s,.114);for(let o=0;o<6;o++){let a=Math.sin(o*2.4)*n,c=Math.cos(o*2.4)*n,l=n*(2+ct()*2);Ct(r,[.1,l,0],[a,l+1,c],.091,s,.063,5);for(let u of[-1,1])Ct(r,[a,l+1,c],[a*1.85+u*.53,l+1.43+ct()*1.6,c*1.9],.056,s,.007,4)}}var Eh=11828314,yl=2169883,ao=[16773335,12],vl=[15722980,13],lo=[16774890,14],Ml=[15260612,15],bl=[15261391,0],Ah=[5721928,5],co=2*J;function Si(i,t,e,n=0,r=16){return gn(i,t,r,e.length-1,(s,o,a,c)=>{let[l,u,m,h=0,d=0]=e[c],g=co*(s-.5),x=1+n*(Math.sin(g*5+o*1.7)+.46*Math.cos(g*3-o*6));return[d+u*Math.sin(g)*x,l,h+m*Math.cos(g)*x]})}function o1(i,t){let e=[[0,.025,.096,.014],[.044,.05,.058,.056],[.12,.071,.04,.074],[.23,.081,.017,.101],[.31,.087,.009,.106],[.39,.092,.002,.111],[.49,.098,0,.115],[.55,.098,0,.11],[.61,.098,0,.112],[.677,.099,0,.12],[.78,.099,0,.118],[.89,.093,0,.111],[1,.082,0,.092]],n=(s,o)=>Math.exp(-s*s-o*o);gn(i,[16775669,t?11:10],44,36,(s,o)=>{let a=0;for(;e[a+1][0]<o;)a++;let c=(o-e[a][0])/(e[a+1][0]-e[a][0]),[,l,u,m]=e[a].map((b,_)=>b+(e[a+1][_]-b)*c),h=(s-.5)*J,d=Math.sin(h),g=Math.abs(d),x=t?.25:.263,f=(t?.022:.025)*n(d*7.7,(o-.397)*7.5)+.011*n(d*13,(o-.55)*5),p=.012*n((g-.55)*4,(o-.48)*6),M=.009*n((g-.434)*6,(o-(t?.7:.605))*16);return[l*d,o*x-.084,u+m*Math.cos(h)+f+p-M+(t?.002:.005)*n(d*4,(o-.245)*21),.5+l*d*(t?4.92:4.03),o]});for(let s of[0,1])gn(i,t||s?yl:9198662,22,s?e.length-6:5,(o,a,c,l)=>{s&&(l+=5);let[u,m,h,d]=e[l],g=(o+.5)*J;return[Math.sin(g)*m,u*(t?.25:.263)-.084,h+Math.cos(g)*d]});for(let s of[-1,1]){let o=xt(i,s*.096,.034,-.003);Ot(o,0,0,0,.016,.034,.023,t?bl:Eh),Ot(o,s*.01,.002,0,.007,.022,.013,t?yl:8409665)}let r=xt(i);Ot(r,0,.123,-.004,.103,.096,.117,yl,18),t&&Ot(r,0,.135,.002,.107,.079,.119,1643796,19),gn(r,yl,32,12,(s,o)=>{let a=co*s,c=Math.cos(a),l=1.95-c*.81,u=o*l;return[.106*Math.sin(u)*Math.sin(a),.068+.151*Math.cos(u),-.011+.131*Math.sin(u)*Math.cos(a)]});for(let s=0;s<(t?121:144);s++){let o=s*2.399963,a=Math.cos(o),c=Math.sin(o),l=Math.sign(c),u=t?.34+ct()*.41:.11+ct()*.076,m=t?.12+ct()*.08:.115,h=ct()*.03,d=[1643797,2169883,3221797,1512469][s%4],g=t?.0018+ct()*.009:.005+ct()*.012;gn(r,d,3,t?11:6,(x,f)=>{let p=(x-.5)*g*(1-f*.85),M=f*(t?1.52:1.58-a*.55),b=.006*Math.cos(17*f+o);if(t){let A=Math.sin(Math.min(1,f*3)*1.57),C=a>.42;return[c*(.092+f*.031)*A+l*(C?.062:.012)*A+b+p,.216-h-f*u,.124*a*A-.025+f*(C?.14:-.079)+p*.62+.013*Math.sin(f*17-o)]}let _=.069+(.155+h*.44)*Math.cos(M);return[(m+b)*Math.sin(M)*c+.028*(1-f)+p,_-.014*f+b,.132*Math.sin(M)*a+.037*(1-f)+p*.5]})}if(t)for(let s=0;s<4;s++)gn(i,Ml,24,2,(o,a)=>{let c=(o-.5)*co,l=1-.075*s;return[.109*Math.sin(c)*l,.122+.014*s+.027*a+.011*Math.sin(c+s*.73),.135*Math.cos(c)*(1-.03*s)-.003]});return re(r)}function a1(i,t,e,n){let r=e?bl:Eh,s=xt(i,0,-n,0);Si(s,r,[[-.093,.017,.037,.006],[-.074,.023,.048],[-.034,.024,.044],[.015,.026,.032]]);for(let o=0;o<4;o++){let a=(1.5-o)*.021,c=(e?1.93:1)*[.075,.088,.08,.063][o],l=[0,-.077,a],u=[-t*.009,-.077-c*.53,a*1.17],m=[-t*.028,-.076-c*.93,a*1.25];Ct(s,l,u,.011,r,.009),Ot(s,...u,.0097,.011,.01,r,6),Ct(s,u,m,.009,r,.006),e&&Ct(s,m,[-t*.052,-.083-c,a],.007,2957851,.001)}return Ct(s,[0,-.018,.031],[-t*.018,-.054,.064],.015,r,.012),Ct(s,[-t*.018,-.054,.064],[-t*.035,-.086,.059],.012,r,.008),re(s)}function Sl(i,t=!1){let e=xt(i),n=xt(e,0,.91),r=xt(n,0,.685,.018),s=t?lo:ao,o=[],a=[];Si(n,s,t?[[0,.145,.116],[.09,.139,.101],[.21,.112,.086],[.34,.147,.108],[.42,.161,.118],[.493,.19,.087],[.534,.134,.078],[.553,.069,.061]]:[[-.028,.185,.126],[.013,.191,.14],[.06,.185,.131],[.116,.177,.132],[.204,.17,.117],[.31,.19,.138],[.403,.213,.141],[.467,.218,.125],[.493,.195,.112],[.538,.112,.085],[.55,.07,.07]],.034,26),Si(n,t?bl:Eh,[[.491,.081,.076],[.562,.063,.065],[.647,.06,.062,.015],[.68,.071,.065,.016]]);let l=o1(r,t),u;if(t){u=xt(n),gn(u,lo,72,15,(_,A,C)=>{let R=co*_,w=1+.088*Math.sin(R*13+2*A)+.06*Math.sin(7*R-3*A),v=.122-(1.024-.097*Math.sin(R*8)-.066*Math.cos(R*17))*A;return[Math.sin(R)*(.137+.172*A)*w,v,Math.cos(R)*(.102+.194*A)*w-.095*A*A]});for(let _=0;_<19;_++){let A=co*_/19;gn(u,_%5?lo:Ml,2,7,(C,R)=>{let w=A+.16*(C-.5)*(1-R*.77),v=.22+.144*R+.033*Math.sin(A+R*6);return[Math.sin(w)*v,-.258-R*(.522+.16*Math.cos(A*7)),Math.cos(w)*v-.107*R]})}re(u);for(let _=0;_<5;_++)st(n,0,.532+_*.015,0,.069,.023,Ml,.085,18);for(let _ of[-1,1])Ct(n,[0,.396,.124],[_*.076,.54,.04],.007,Ht);Ot(n,0,.392,.126,.024,.038,.009,Ht),Ot(n,0,.392,.137,.018,.028,.007,2233112)}else{Si(n,vl,[[.492,.133,.095],[.522,.116,.111],[.567,.104,.091],[.591,.092,.081]]);for(let _ of[-1,1]){let A=xt(n,.079*_,.422,.126);A.rotation.z=-_*.414,P(A,0,0,0,.059,.236,.023,ao,.009),P(n,_*.106,.322,.127,.133,.101,.027,ao,.013),P(n,_*.106,.366,.15,.138,.049,.015,ao,.006),Ot(n,_*.106,.359,.161,.007,.007,.003,Ht),Ct(n,[_*.094,.551,.042],[_*.103,.225,.204],.009,Zt),Ct(n,[_*.151,.144,.085],[_*.076,.071,.139],.009,Ah)}for(let _=0;_<6;_++)Ot(n,.003,.075+_*.059,.137,.009,.009,.006,pt);P(n,0,.21,.128,.018,.41,.018,Ah)}let m=t?null:Th(n,0,.211,.187);m&&re(m);for(let _ of[-1,1]){let A=xt(n,_*(t?.172:.202),.465,0),C=t?.386:.305,R=xt(A,0,-C,0);Si(A,s,[[-C-.03,.041,.045],[-C,.065,.071],[-C+.048,.057,.061],[-C*.6,.066,.072],[-.05,.081,.086],[.002,.073,.079],[.044,.053,.061],[.055,.019,.027]],.04);let w=a1(R,_,t,C);Si(R,t?Ml:ao,[[-C,.034,.039],[-C+.022,.045,.045],[-C+.078,.049,.057],[-C*.49,.062,.065],[-.04,.063,.069],[.018,.059,.06],[.044,.034,.037]],.043),st(R,0,-C+.025,0,.048,.045,t?lo:vl,.042),a.push([A,R,w,_]);let v=xt(e,_*.093,.925,0),y=xt(v,0,-.432,0);Si(v,t?lo:vl,[[-.477,.051,.056],[-.423,.066,.078],[-.36,.063,.07],[-.18,.084,.093],[-.044,.098,.119],[.049,.083,.101]],.028),Si(y,t?bl:vl,[[-.425,.045,.046],[-.381,.057,.058],[-.343,.05,.052],[-.24,.058,.061,-.012],[-.116,.068,.071,-.014],[.023,.061,.071]],.033);let E=xt(y,0,-.408,.015);Si(E,Zt,[[-.065,.063,.142,.037],[-.036,.068,.139,.04],[.003,.061,.11,.027],[.045,.055,.067],[.083,.062,.061]]),P(E,0,-.069,.043,.125,.032,.277,Ah,.014);for(let L=0;L<3;L++)P(E,0,.018+L*.014,.1-L*.015,.081,.007,.009,pt);o.push([v,y,E,_])}for(let[_,A,C]of[...a,...o])re(C),re(A),re(_);re(r),re(n),t&&e.scale.set(1.02,1.215,1.04);let h=0,d=0,g=0,x=0,f=0,p=0,M={root:e,head:r,animate:b,phase:0,behavior:"idle",speaking:!1};function b(_,A,C,R=!1,w=0,v=M.behavior){let y=1-Math.exp(-A*9),E=v==="panic",L=v==="attacking",U=C>3||E;h+=(Math.min(1,C*.62)-h)*y,d+=((E?1:w)-d)*y,g+=((L?1:v==="chasing"?.74:v==="stalking"?.41:0)-g)*y,_>f&&(x=(ct()-.5)*(t?.73:.45+d*.75),f=_+.44+ct()*2.13),p=M.phase*J;let D=Math.sin(p)*h,V=Math.sin(_*(t?1.7:2.28)+d*Math.sin(6*_)),F=t?Math.pow(Math.max(0,Math.sin(_*2.53)),22):0;n.position.y=.91+V*(.005+d*.004)-.015*h*Math.abs(Math.sin(p)),n.rotation.y=D*.119+x*.15+(R?Math.sin(_*.917)*.016:0),n.rotation.x=R?-.036:.08*h+d*.103+(t?.157+.182*g:0),r.rotation.y+=((R?-.76*Math.max(0,Math.sin((_-2)*.572)):x+.092*Math.cos(_*1.28))-r.rotation.y)*y,r.rotation.z=t?.264*Math.sin(_*.795)+.31*F:.033*V+d*.044*Math.sin(_*5),r.rotation.x=(t?-.095-.18*g+.24*F:.044+.08*d)+.034*Math.sin(_*2.7),l.rotation.z=t?-.056*D-.025*V:-.012*D,u&&(u.rotation.x=-n.rotation.x+.092*h,u.rotation.y=-n.rotation.y*.87,u.rotation.z=D*.074),t?Le.alarm.value=L?Math.min(1,g*1.87):g*.5+F*.28:(Le.nerve.value=d,Le.jaw.value=M.speaking?.52+.43*Math.sin(_*18):d*.44,Le.blink.value=Math.pow(Math.max(0,Math.cos(1.79*_+.34*Math.cos(2.4*_))),200));for(let[W,H,et,at]of a){let yt=d*(at===1?.71:.37);W.rotation.z=at*(R?.044:.137+.026*V+.078*d+g*.106),W.rotation.x=R?-.98+.048*at*Math.sin(_*.917):D*at*(U?.75:.51)-(t?.14+g*(1.09+at*.28):.094+yt*.51),H.rotation.x=R?-.97-.023*at*Math.sin(_*.917):t?-.22-.21*Math.sin(_*2+at)-g*.39:-.31-(U?.82:.13)*h-yt,et.rotation.x=R?-.58:t?.21+.264*Math.sin(_*3+at):-.12-.13*d}for(let[W,H,et,at]of o){let yt=Math.max(0,at*Math.cos(p))*h;W.rotation.x=R?-1.36:-D*at*(U?.78:.54)-yt*.33,H.rotation.x=R?1.44:.057+yt*(U?1.36:.81),et.rotation.x=R?0:-(W.rotation.x+H.rotation.x)*(.96-.45*yt)}m&&(m.visible=!R,m.rotation.z=.093*D,m.position.y=.211+.013*h*Math.sin(p*2))}return M}function yd(i){let t=xt(i),e=xt(t),n=xt(t),r=[4212048,8],s=[4079942,5],o=[5399404,8,0,.8];P(e,0,.38,0,2.14,.18,4.31,r,.077),P(e,0,1.88,.18,2.128,.121,2.81,r,.056),P(e,0,.828,-1.053,2.089,.593,.57,r,.102),P(e,0,1.129,-1.061,2.072,.083,.54,Zt,.039),P(e,0,.682,0,.351,.433,1.83,r,.064),st(e,0,.998,-.429,.019,.29,pt),Ot(e,0,1.141,-.429,.047,.066,.056,Zt);for(let c of[-1,1]){let l=c*.519;P(e,l,.698,.224,.71,.24,.87,s,.11),P(e,l,1.112,.551,.72,.932,.193,s,.083).rotation.x=.132,P(e,l,1.589,.617,.459,.299,.174,r,.068),P(e,c*1.033,.789,.032,.126,.673,2.99,r,.051),P(e,c*.95,.909,.063,.151,.093,.88,Zt,.041),P(e,c*1.012,1.433,.67,.092,.848,.163,Zt),Ct(e,[c*1.01,1.109,-1.344],[c*.962,1.86,-.946],.064,r),Ct(e,[c*1.01,1.109,1.57],[c*.96,1.86,1.388],.087,r),P(e,c*1.148,1.165,-.77,.25,.135,.11,Xe,.042),P(n,c*1.064,.854,-.15,.019,.046,.26,pt);for(let u of[-1,1]){let m=st(n,c*.947,.44,u*1.421,.441,.272,Zt,.441,20);m.rotation.z=J/2,st(n,c*1.095,.44,u*1.421,.272,.044,pt,.272,16).rotation.z=J/2}P(n,c*.723,.824,-2.262,.505,.188,.052,An,.025),P(n,c*.723,.814,2.201,.51,.187,.041,Yi)}P(n,0,.711,-1.804,2.12,.642,.94,o,.134),P(n,0,.71,1.803,2.12,.642,.834,o,.134),P(n,0,.91,1.375,2.02,.315,.38,s,.057),P(e,0,1.674,-.895,.424,.158,.046,Zt,.022),P(e,0,1.673,-.868,.396,.127,.019,Xe,.009),st(e,0,1.805,-.91,.013,.129,pt);for(let c of[-1,1]){let l=-.521+.13*c;st(e,l,1.076,-.734,.119,.052,Zt,.119,20).rotation.x=J/2,Ce(e,l,1.076,-.699,.101,.005,[10016998,-1,.87]),Ct(e,[l,1.076,-.688],[l+.053,1.144,-.687],.005,Yi);for(let u=0;u<12;u++)P(e,l+.084*Math.sin(u*J/6),1.076+.084*Math.cos(u*J/6),-.692,.006,.012,.007,An)}P(e,0,.925,-.733,.348,.331,.089,Zt,.014),P(e,0,.969,-.68,.301,.157,.021,[4416624,8,.95]);for(let c=-3;c<=3;c++)st(e,c*.044,.841,-.668,.017,.041,c===0?Yi:pt).rotation.x=J/2;for(let c=0;c<5;c++)P(e,.555,1.039+c*.019,-.739,.614,.012,.115,Zt);let a=xt(t,-.515,1.133,-.473);a.rotation.x=-.37,Ce(a,0,0,0,.269,.029,Zt),Ot(a,0,0,0,.103,.071,.061,r);for(let c=0;c<3;c++)Ct(a,[0,0,0],[.263*Math.sin(c*2.094),-.263*Math.cos(c*2.094),0],.024,pt);return re(e),re(n),re(a),{root:t,wheel:a}}async function vd(i){let t=new dl({canvas:lt("view"),antialias:!1,powerPreference:"high-performance",alpha:!1}),e=new Us,n=new He(67,1,.04,92);e.background=new te(2373957);let r=new He(66,1,.13,16),s=new Qr({side:mn}),o=new dn(512,512,{depthTexture:new dr(512,512,Wi)});Le.shadow.value=o.depthTexture,await nd(y=>i(.1+y*.34));let a=()=>new Promise(requestAnimationFrame);await a();let c=_d(e);i(.63),await a();let l=yd(e),u=Sl(e,!0),m=Sl(e),h=Sl(e,!0);h.root.visible=!1,Object.assign(c,{scene:e,camera:n,vehicle:l,foe:u,friend:m,echo:h});let d=new Ze(new pr(76,38,19),new $e({uniforms:{cloud:Le.sky,lightning:Le.lightning},side:Ke,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D cloud; uniform float lightning; varying vec2 v;void main(){gl_FragColor=vec4(texture2D(cloud,v).rgb*(.84+lightning),1.);}"}));d.rotation.y=Math.PI/2+.52,d.renderOrder=-2,e.add(d);let g=new ze,x=[];for(let y=0;y<1150;y++){let E=ct()*32-16,L=ct()*13,U=ct()*17+9.4;x.push(E,L,U,E+.04,L-.3,U+.012)}g.setAttribute("position",new ge(x,3));let f=new Fs(g,new Kr({transparent:!0,opacity:.175,color:11193583,depthWrite:!1}));e.add(f),id();let p=c.geo.children.filter(y=>y.isMesh);for(let y of p)y.geometry.computeBoundingBox();let M=new ze,b=new Float32Array(1260);for(let y=0;y<b.length;y++)b[y]=ct()*12-6;M.setAttribute("position",new Be(b,3));let _=new Os(M,new jr({size:.019,color:14669252,opacity:.39,transparent:!0,depthWrite:!1}));e.add(_);let A=0,C=0,R=1,w=0,v=0;return c.draw=(y,E,L,U,D,V)=>{if(E>0&&++w>45&&(v>1.92?R=Math.max(.65,R-.08):v<1.17&&(R=Math.min(1,R+.04)),w=0,v=0),v+=Math.min(.1,E),!innerWidth||!innerHeight)return;let F=innerWidth/innerHeight,W=n.position;Xt.gentle&&(Le.lightning.value=0);let H=W.z>8.3;d.position.copy(W),d.visible=H||W.z>2&&Math.abs(W.x)<3.47,f.visible=H&&!V&&Xt.quality>0,f.position.y=-(y*8%5);let et=W.z>22,at=W.z<8.5&&Math.abs(W.x)<11.35;c.shell.visible=W.z<64;for(let Y of p){let nt=Y.geometry.boundingBox,vt=at&&nt.min.y>W.y+5.25,ht=nt.max.y<(at?W.y-5.3:Math.min(-.2,W.y-5.3)),it=at&&nt.min.z>11.94&&Math.abs(W.x)>3.4,St=H&&nt.max.y<-.23,Vt=nt.min.z>28&&(!et||nt.min.z>W.z+63),ve=W.z>41&&nt.max.z<8.5;Y.visible=!(vt||ht||Vt||ve||St||it)}for(let Y of[m.root,u.root,h.root]){if(!Y.visible&&Y!==h.root)continue;let nt=Y.position;for(let vt of Y.children)vt.visible=V||Math.abs(nt.y+1.5-W.y)<4.5}for(let[Y,nt]of[[m,Le.contactA],[u,Le.contactB]])Y.root.visible?nt.value.copy(Y.root.position):nt.value.y=-50;let yt=Math.min(devicePixelRatio,[768,1152,1584][Xt.quality]/Math.max(innerWidth,innerHeight))*R,kt=Math.max(1,Math.floor(innerWidth*yt)),se=Math.max(1,Math.floor(innerHeight*yt));(A!==kt||C!==se)&&(A=kt,C=se,t.setSize(A,C,!1)),n.aspect=F,n.fov=V?72:U?54:69,n.updateProjectionMatrix(),_.visible=!V,_.position.copy(n.position),_.rotation.y=y*.032,_.position.y+=Math.sin(y*.51)*.37,Le.drive.value=V?1:0,Le.time.value=y,Le.power.value=D,Le.beam.value=L,c.lights.visible=D>.4,r.position.copy(n.position),r.quaternion.copy(n.quaternion),r.updateMatrixWorld(),Le.lightMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Le.shade.value=L>.12&&Xt.quality>0?1:0;for(let Y of c.mirrors)Y.visible=Y.position.distanceTo(W)<5.4&&Math.abs(Y.position.y-W.y)<2.06;if(Le.shade.value){d.visible=f.visible=!1;for(let Y of c.mirrors)Y.visible=!1;_.visible=!1,e.overrideMaterial=s,t.setRenderTarget(o),t.render(e,r),t.setRenderTarget(null),e.overrideMaterial=null,d.visible=H||W.z>2&&Math.abs(W.x)<3.47,f.visible=H&&!V&&Xt.quality>0;for(let Y of c.mirrors)Y.visible=Y.position.distanceTo(W)<5.4&&Math.abs(Y.position.y-W.y)<2.06;_.visible=!V}t.render(e,n)},i(.93),await a(),c}function Md(i,t,e){let n={},r=[0,0],s=null,o=null,a={KeyE:"use",KeyR:"record",KeyF:"lamp",KeyC:"crouch",KeyI:"bag",Escape:"pause",Space:"use"};for(let h of Object.keys(i))lt(h).onclick=()=>i[h]();lt("prompt").onclick=i.use,window.onkeydown=h=>{!t()||h.repeat||h.altKey||h.ctrlKey||h.metaKey||(n[h.code]=1,a[h.code]&&(h.preventDefault(),i[a[h.code]]()))},window.onkeyup=h=>delete n[h.code];let c=lt("view"),l=lt("joystick");c.onpointerdown=h=>{!t()||s||h.button>0||(s=[h.pointerId,h.clientX,h.clientY],c.setPointerCapture(h.pointerId))},c.onpointermove=h=>{if(!t()||s?.[0]!==h.pointerId)return;let d=(.65+Xt.sensitivity*.029)/Math.max(300,innerHeight);e((h.clientX-s[1])*d,(s[2]-h.clientY)*d),s[1]=h.clientX,s[2]=h.clientY},c.onlostpointercapture=c.onpointerup=c.onpointercancel=h=>{h.pointerId===s?.[0]&&(s=null)};function u(h){if(!t()||h.pointerId!==o)return;let d=l.getBoundingClientRect();if(!d.width)return m();let g=d.width/2,x=h.clientX-d.x-g,f=h.clientY-d.y-g,p=Math.hypot(x,f),b=Math.min(1,Math.max(0,(p/g-.13)/.55))/(p||1);r=[x*b,f*b],lt("thumb").style.transform="translate("+r[0]*80+"%,"+r[1]*80+"%)"}l.onpointerdown=h=>{!t()||o!==null||h.button>0||(o=h.pointerId,l.setPointerCapture(o),u(h))},l.onpointermove=u;function m(){o=null,r=[0,0],lt("thumb").style.transform=""}l.onlostpointercapture=l.onpointerup=l.onpointercancel=h=>{h.pointerId===o&&m()},document.addEventListener("contextmenu",h=>h.preventDefault());for(let h of["gesturestart","gesturechange","gestureend"])document.addEventListener(h,d=>d.preventDefault(),{passive:!1});return{reset(){n={},m(),s=null},read(h){let d=(g,x)=>(n[g]||0)-(n[x]||0);return e(d("ArrowRight","ArrowLeft")*h*1.94,d("ArrowUp","ArrowDown")*h*1.68),[d("KeyD","KeyA")+r[0],d("KeyW","KeyS")-r[1],n.ShiftLeft||n.ShiftRight]}}}var uo,Ti=0,Zn,ho=0,wl=1,fo=[],Rh={phase:0},Et,an,Q,Ut,Ne="menu",be=0,xn=0,Ih=0,Tl=1.6,Ei=!1,zn=!1,Ar=!0,Re=!1,wi=1,Al=!1,je=null,hs=null,Ai=0,Ad=0,us="",$i=0,Lh="",Dh=0,Ph=0,Er=0,cs=0,El=()=>Xt.subtitles&&!Xt.autoTalk,Uh=nu(()=>{if(ms[Ne]){let[i,t]=ms[Ne];Math.floor(xn/t)>=cs&&cs<i&&cs++}else Ci()&&($i=0,us="",Uh.clear())}),Ch=!1,Ed=!1,Ci=()=>Ne==="play",oi=(i,t)=>lt(i).hidden=!t;function _n(i){Uh.clear(),cs=0,Ne=i,Il.reset(),["menu","panel","loading"].includes(i)&&Ur(0,i,Q,0,!1,!1),i!=="panel"&&(xn=0);for(let t of["hud","menu","loading","finder","skip","sub","blind","overlay"])oi(t,!1);oi("hud",Ci()),oi("loading",Ne==="loading"),oi("skip",["intro","ending","parting"].includes(Ne)),Ne==="menu"&&(Nl(),lt("view").style.filter="",lt("vignette").style.background=""),Ci()&&(lt("view").style.filter="",oi("blind",!!je),mo())}function Ki(){_n("play"),Kl()}function si(i,t=2.7){Lh=i,Dh=be+t}function fs(i,t=4.2){us=i,Ad=be,$i=El()?1/0:be+t}function Yn(...i){fo=i.slice(1).map(t=>[t,t==="portraitReply"?1.65:3.75]),fs(i[0],3.9)}function Nh(i){Uh.show(i,be)}function Cr(){_n("menu")}function Fh(i,t=!1){Fl(i,t,()=>{Mo(),Q&&mo(),us&&$i>be&&($i=El()?1/0:be+4.2)})}function Cd(i=!1){cn(i?"end":"credits",(i?Pn("after"):"")+Pn("credit")+Pn("with"),[["menu",Cr]])}function Rd(){if(!Ci())return;!Zn&&Ut.stage!==13&&an.state!=="chasing"&&Rl(),Re&&(as(),os()),_n("panel");let i=()=>cn("pause",Pn("obj"+Ut.stage),[["resume",Ki],["bag",Cl],["help",()=>cn("help",Pn("guide")+Pn("keys"),[["back",i]])],["settings",()=>Fh(i)],["retry",()=>po(!0)],["menu",Cr]]);i()}function Cl(){Re&&(as(),os()),_n("panel");let i=Ut.items.map(Bt).join(" \xB7 ");cn("bag",Pn("obj"+Ut.stage)+"<p>"+Bt("inventory")+" \u2022 "+(i||Bt("empty"))+"</p>",[...Ut.notes.map(t=>[t,()=>Ji(t,Cl)]),...ad()?[["tape",()=>cd(Cl)]]:[],["resume",Ki]])}function Ji(i,t=Ki){_n("panel"),cn(i,Jh(i),[["close",t]])}function Rl(){Ut.position={...Q},Ut.chapter=Ul(Ut.stage),Ut.swings=Et.layout.doors.map(t=>t.sign),Ut.doors=Et.layout.doors.map(t=>!!t.open);let i=Jn("game");i&&i.stage!==Ut.stage&&Hn("backup",i),Hn("game",Ut)||si("nosave")}function En(i){fo=[],$i=Dh=0,Ut.stage=i,Et.handle.visible=i<7||i===13,i===3&&Yn("fuseFound","fuseReply"),i===8&&Yn("letterReply"),i===9&&(Yn("atticWhisper"),qt("hiss",Q)),i===10&&Yn("counts"),i===12&&Yn("lastFilm"),Er=0,Ai=0,i===5&&(qt("knock",{x:0,y:3.6,z:5}),Yn("chat3","portraitReply","portraitEnd")),i===6&&(Et.foe.root.visible=!1,fs("panic"),qt("hiss",Et.friend.root.position)),i===7&&(an.reset(7),Yn("alone","aloneReply")),i===13&&(Mn(Et.layout.doors.find(t=>t.id==="gate"),!0,null,"slam",qt),fs("vow"),an.final(),qt("ghost",Et.foe.root.position));for(let t of Et.layout.doors)t.id==="entry"&&(t.locked=i>=7&&i<13,(i===7||i===13)&&Mn(t,i===13,null,"slam",qt)),t.id==="attic"&&(t.locked=i<9),t.id==="vault"&&(t.locked=i<11);Rl(),mo()}function Oh(i){i||(Hn("tape",null),Hn("backup",null),Hn("previous",null),Hn("game",null)),os(),wl=1,Et.litWindow.visible=!1,Ut=i||{stage:0,items:[],notes:[],base:null,position:{x:0,y:0,z:24.27,yaw:0,pitch:.16}},Q={...Ut.position},Tl=1.62,Ei=zn=Re=Al=!1,Ar=!0,wi=1,Ai=Ph=Er=0,Lh=us="",je=hs=Zn=null,Ti=0,fo=[],Rh.phase=0,uo.reset();for(let[t,e]of Et.layout.doors.entries())Nr(e,Ut.doors?.[t]??e.defaultOpen,Ut.swings?.[t]),e.locked=!1;for(let t of Et.items)(t.slide||t.cupboard)&&(t.slide&&(t.slide.position.z=0),t.out=!1);ri(Et.friend,1.71,0,23,J),i&&i.stage>1&&i.stage<=6&&ri(Et.friend,1.45,0,7.26,J),ri(Et.vehicle,-1.88,0,25.61),Et.vehicle.root.rotation.y=0,an.reset(Ut.stage),En(Ut.stage),Et.friend.root.visible=Ut.stage<7;for(let t of Et.layout.doors)li(t,Q.x,Q.z,.235)&&Math.abs(t.y-1.35-Q.y)<.65&&(t.open&&Nr(t,!0,-t.sign),li(t,Q.x,Q.z,.235)&&Nr(t,!1));if(Et.layout.hit(Q.x,Q.z,Q.y))t:for(let t=.12;t<2;t+=.12)for(let e=0;e<24;e++){let n=Q.x+t*Math.sin(e*J/12),r=Q.z+t*Math.cos(e*J/12);if(!Et.layout.hit(n,r,Q.y)&&Math.abs(So(n,r,Q.y)-Q.y)<.17){Q.x=n,Q.z=r;break t}}Bh(.5),i||si(matchMedia("(pointer:coarse)").matches?"tip":"tipPC",6),Ki()}async function po(i=!1){if(!Ch){Ch=!0,_n("loading"),lt("progress").value=0,lt("issue").textContent="";try{let t=Kl();if(!Et){Et=await vd(n=>lt("progress").value=n);let{layout:e}=Et;for(let n of e.doors)n.defaultOpen=n.open;e.add(0,-1.88,25.61,2.18,4.52,"tall"),tu(e),an=ud(Et),uo=rd(Et)}await t,lt("progress").value=1,i&&Jn("game")?Oh(Jn("game")):(Q={x:0,y:0,z:120,yaw:0,pitch:0},Et.marks.visible=!1,uo.reset(),Et.friend.startle=0,Et.foe.root.visible=!1,Et.friend.root.visible=!0,_n("intro")),Ed=!0,Ih=performance.now()}catch(t){console.error(t),lt("issue").textContent=Bt("loadfail");let e=document.createElement("button");e.textContent=Bt("back"),e.onclick=Cr,lt("issue").append(e)}finally{Ch=!1}}}function Id(){_n("panel"),Cd(!0)}function Pd(){Et.friend.root.visible=!1,Et.vehicle.root.position.set(-1.88,0,25.61),Q.x=0,Q.z=6.49,Q.y=0,Q.yaw=0,Q.pitch=0,Re=!1,Ei=!1,En(7),Ki()}function bd(){Re=!1,zn=!1;let i=Et.friend;ri(i,1.21,0,7.47,J),i.root.rotation.y=Math.atan2(.77-i.root.position.x,6.42-i.root.position.z),i.behavior="afraid",Et.echo.root.visible=!1,_n("parting")}function l1(){Et.echo.root.visible=!1,Et.inGlass=!1,_n("attack"),qt("scream",Et.foe.root.position)}function c1(){_n("panel");let i="";function t(){let e='<h2 dir="ltr">'+(i||"\u2014 \u2014 \u2014")+"</h2>";cn("dial",e,[..."1234567890"].map(n=>[n,()=>{if(i+=n,i.length<3){t();return}if(i==="417"){let r=Et.items.find(s=>s.id==="vault");r.locked=!1,Mn(r,!0,Q,"hand",qt),En(11)}else si("wrong"),an.hear(Q,10),qt("knock",Q);Ki()}]).concat([["back",Ki]]))}t()}function h1(){if(!Ci())return;if(Zn||Ld(),je){je=null,ho=Q.yaw,qt("creep",Q);return}if(Zn)return;let i=hs;if(!i)return;if(i.hide){Re&&as(),hs=null,an.hide(Q,zn,Ar),je=Zn=i,Ti=0,ho=Q.yaw,qt("creep",i),Re=Ei=!1,lt("blind").className=i.hide,Q.yaw=i.yaw,Q.pitch=0,oi("blind",!0);return}let{id:t}=i,e=Ut.stage;if(t==="friend"){e===6&&Q.z>5.3&&bn(Q)===0?bd():Yn(e===6?"panic":"chat"+(e<2?0:e<4?1:e===4?2:3));return}if(an.hear(Q,7),t==="entry"&&e===6){bd();return}if(i.leaf){if(!bo(i,Q))return;if(t==="entry"&&i.locked){qt("locked",i),si("sealed");return}if(t==="attic"&&e===8)i.locked=!1,Mn(i,!0,Q,"hand",qt),En(9);else if(t==="vault"&&e===10){c1();return}else if(i.locked){qt("locked",i),si(i.id==="vault"?"needCode":"locked");return}else{if(i.motion&&!i.motion.blocked)return;if(i.motion?.blocked){Mn(i,!1,Q,"hand",qt);return}if(i.open&&li(i,Q.x,Q.z,.26,0)){si("stepBack");return}Mn(i,!i.open,Q,"hand",qt)}t==="gate"&&e===0&&(En(1),Yn("chat0","gateReply","gateEnd")),t==="entry"&&e===1&&(En(2),fs("chat1"));return}if(qt("click",i),t==="cabinet")i.out=!i.out,qt("door",i),i.out&&!Ut.notes.includes("rule")&&(Ut.notes.push("rule"),Rl(),Ji("rule"));else if(t==="drawer")i.out=!i.out,i.item==="fuse"&&e===2?(Ut.items.includes("fuse")||Ut.items.push("fuse"),En(3),si("fuse")):i.item==="key"&&e===7?(Ut.items.push("key"),Ut.notes.push("letter"),En(8),Ji("letter")):i.item==="key"&&e>=8&&Ji("letter");else if(t==="breaker")e===3?(Ut.items=Ut.items.filter(n=>n!=="fuse"),En(4),qt("breaker",i),Yn("chat2","stepsReply","stepsEnd")):si(e<3?"needFuse":"on");else if(t==="salon"||t==="dining")e===4?(Ut.base=t,En(5)):e===12&&t===Ut.base?(En(13),Re=!1):si(e<4?"needPower":t===Ut.base?"ready":Ut.base);else if(t==="bird"){if(!uo.wind())return;Yn("birdSong","birdReply")}else t==="tv"?(qt("static",i),fs("static"),Er=2):t==="press"?(Ut.notes.includes(t)||(Ut.notes.push(t),Rl()),Ji(t)):t==="portrait"||t==="plate"?Ut.notes.includes(t)?Ji(t):t==="portrait"&&e<5?(_n("panel"),cn("portrait",Pn("still"),[["back",Ki]])):(Re||os(),Re=!0,si("recordhint")):t==="reel"&&e>=11&&(e===11&&(qt("latch",i),Ut.notes.push(t),Ut.items.push(t),En(12)),Ji(t))}function Ld(){let{camera:i,items:t,friend:e,layout:n}=Et,r=i.getWorldDirection(Bn()),s=i.position,o=null,a=0;function c(l,u=l){if(!l.leaf&&!l.block&&Math.abs(l.y-s.y)>2.35||l.leaf&&!bo(l,Q)||l.block&&l.block.l!==bn(Q)||l.hide&&((Q.x-l.x)*Math.sin(l.yaw)-(Q.z-l.z)*Math.cos(l.yaw)<.055||Math.abs(Q.y-l.block.l*3.6)>.29))return;let m=Bn(u.x,u.y,u.z).sub(s),h=m.length();if(h>l.range||h<.04)return;let d=r.dot(m.normalize()),g=d-h*.038+(l.leaf&&!l.open?.065:0)-(l.leaf&&l.open?.082:0),x=l.hide?.58:l.id==="friend"?.31:l.rig?.44:l.id==="portrait"?.65:.335;d<=0||!l.leaf&&h*Math.sqrt(Math.max(0,1-d*d))>x||g<=a||n.see(Q,{x:u.x,y:Q.y,z:u.z},l.block)&&(o=l,a=g)}for(let l of t){if(l.leaf){if(l.id==="vault"&&Ut.stage<10&&Q.z>5)continue;if(l.id==="entry"&&Ut.stage===6&&Q.z<9&&Q.z>6.8&&Math.abs(Q.x)<1.22&&r.z>.94){c(l);continue}if(!bo(l,Q))continue;let u=su(l,s,r);Number.isFinite(u)&&c(l,s.clone().addScaledVector(r,u));continue}c(l)}if(e.root.visible){let l=e.root.position;c({id:"friend",x:l.x,y:l.y+1.36,z:l.z,range:3.2})}hs=o}function u1(){let i=hs;if(je)return Bt("leave");if(Zn||!i)return"";let{stage:t}=Ut;return i.id==="friend"||t===6&&i.id==="entry"?Bt("talk"):i.leaf&&i.id==="attic"&&t===8?Bt("unlock")+" \xB7 "+Bt("attic"):i.leaf&&i.id==="vault"&&t===10?Bt("enterCode"):i.leaf&&i.motion?.blocked?Bt("shut"):i.leaf&&i.motion?Bt("movingDoor"):i.leaf&&i.locked?Bt("padlock")+" \xB7 "+Bt(i.id):i.leaf?i.open?Bt("shut"):Bt("open")+" \xB7 "+Bt(i.id):i.cupboard&&i.out?Bt("shut"):i.slide&&i.out?Bt("push"):i.rig?t<5?Bt("setup"):Ut.base!==i.id?Bt("otherBase")+" \xB7 "+Bt(Ut.base):Bt(t===12?"splice":"ready"):i.id==="breaker"&&t>=4?Bt("on"):Bt(i.id)}function Bh(i){let{stage:t}=Ut,e=Ne==="parting"?[]:[Q];for(let n of[Et.friend,Et.foe])n.root.visible&&e.push(n.root.position);if(Et.clock.hand.rotation.z=t<7?0:.314,Et.clock.weight.rotation.z=t<7?.255*Math.sin(be*3.14):0,Et.print.visible=t===11,Et.print.scale.y=Xt.gentle?1:.994+.006*Math.sin(be*21),t===11)for(let[n,r]of Et.spools.entries())r.rotation.z+=i*(n?.7:.89);for(let n of Et.items)n.leaf&&ru(n,i,e),n.cupboard&&(n.cupboard.rotation.y+=((n.out?-2.94:0)-n.cupboard.rotation.y)*Math.min(1,i*6)),n.slide&&(n.slide.position.z+=((n.out?.42:0)-n.slide.position.z)*Math.min(1,i*9)),n.rig&&(n.rig.visible=n.id===Ut.base);Et.switch.rotation.x+=((t>=4?-.76:.76)-Et.switch.rotation.x)*Math.min(1,i*7),Et.screen.visible=Er>1.1,Et.screen.visible&&(Er-=i,Et.screen.scale.y=Xt.gentle?.94:.74+Math.random()*.23),Et.marks.visible=Re&&t>=9}var Sd="";function mo(){if(!Ut)return;let i=Ut.stage,t=Bt("ch"+Ul(i));t!==lt("chapter").textContent&&(lt("chapter").textContent=t);let e=Bt("obj"+i)+(i===12?" \xB7 "+Bt(Ut.base):"");e!==Sd&&(lt("task").textContent=e,Sd=e);for(let[n,r]of[["record",Re],["lamp",Ar],["sprint",Ei],["crouch",zn]])lt(n).classList.toggle("on",r)}function f1(i){if(oi("finder",Re),!Re){Ai=0;return}Ph+=i,lt("rec").textContent="\u25CF "+Bt("recording"),lt("counter").textContent=new Date(Ph*1e3).toISOString().slice(11,19);let t=hs?.id;t==="portrait"&&Ut.stage===5||t==="plate"&&Ut.stage===9?(Ai+=i,lt("rec").textContent="\u25CF "+Bt("recording")+" "+Math.min(100,Math.floor(Ai*64))+"%",lt("prompt").textContent="",Ai>1.56&&(Ut.notes.push(t),En(Ut.stage+1),as(),Re=!1,Ji(t))):Ai=0}function d1(i){let{camera:t,layout:e,friend:n,foe:r}=Et,s=Ut.stage,[o,a,c]=Il.read(i);Ti=Math.min(1,Math.max(0,Ti+i*(je?2.45:-2.95))),!Ti&&!je&&Zn&&(Zn=null,oi("blind",!1)),lt("blind").style.opacity=Ti;let l=Math.max(1,Math.hypot(a,o)),u=!Zn&&Math.hypot(a,o)>.13,m=(Ei||c)&&!zn&&!Al&&u,h=u?m?5.39:zn?1.38:2.79:0,d=Math.cos(Q.yaw),g=Math.sin(Q.yaw);if(h){let R={...Q};e.move(Q,(g*a+d*o)*i*h/l,(-d*a+g*o)*i*h/l);let w=Pe(Q,R);h=w/Math.max(.001,i),Ir(Rh,w,h)&&(Dr(Q,"player",h),an.hear(Q,zn?1.6:m?12:4.7))}m&&h>.15?(wi=Math.max(0,wi-i*.148*Math.min(1,h/5.39)),wi<=0&&(Al=!0,Ei=!1,mo())):(wi=Math.min(1,wi+i*.116),wi>.34&&(Al=!1)),lt("stamina").style.opacity=wi>=1?0:1,lt("stamina").firstElementChild.style.width=Math.max(0,wi*100)+"%";let x=Ti*Ti*(3-2*Ti);Tl+=((zn?.97:1.605)-Tl)*Math.min(1,i*11);let f=Math.cos(Rh.phase*2*J)*Math.min(1,h*.55)*(Xt.gentle?.25:1);t.position.set(Q.x,Q.y+Tl+.019*f,Q.z);let p=Q.yaw;if(Zn){let R=Zn,w=R.yaw,v=R.hide==="wardrobe"?.224:.122,y=Bn(R.x+Math.sin(w)*v,Q.y+(R.hide==="bed"?.234:1.474),R.z-Math.cos(w)*v);t.position.lerp(y,x),je&&(p=ho+Math.atan2(Math.sin(Q.yaw-ho),Math.cos(Q.yaw-ho))*x)}if(t.rotation.set(Q.pitch,-p,.007*f+.016*Math.sin(x*J),"YXZ"),s===13&&Q.z>23.54){_n("ending");return}if(Bh(i),be>=$i&&fo.length&&fs(...fo.shift()),n.speaking=be<$i&&be-Ad<2.8&&/^(chat.|gateEnd|fuseReply|stepsEnd|portraitEnd|panic)$/.test(us),s<7&&an.friend(i,be,Q,s,!1),s===5){let R=Re&&bn(Q)===0&&Q.z<-3&&Math.hypot(Q.x+1.35,Q.z+3)<4;if(r.root.visible=R,R){let w=Math.min(1,Ai/1.26);ri(r,-1.35,-.25,-3.12-.12*w,J-.42*(1-w)),r.animate(be,i,0,!1,.68,"stalking")}Er===0&&Q.z<4&&(Er=1,qt("knock",{x:0,y:3.6,z:-5}))}else s>=7&&an.tick(i,be,Q,zn,Ar,!!je,s,l1);if(!Ci())return;let M=uo.tick(i,be,Q,s,Re,je,h,an.state);Xt.gentle&&(M.lamps=Math.max(.82,M.lamps),M.beam=1),Ld();let b=u1();lt("prompt").textContent!==b&&(lt("prompt").textContent=b),lt("notice").textContent=Dh>be?Bt(Lh):"",Nh(be<$i?us:""),f1(i),mo();let _=an.state==="chasing"||an.state==="attacking",A=Re&&(r.root.visible&&Pe(Q,r.root.position)<6||Et.marks.visible&&bn(Q)===2);lt("view").style.filter=Re?"saturate(.32) contrast(1.12) brightness("+(A&&!Xt.gentle?1.055+Math.sin(be*19)*.113:1.08)+")":"",lt("vignette").style.background=_?"radial-gradient(transparent 46%,rgba(112,8,2,"+(.34+.1*Math.sin(be*9))+"))":"";let C=(s<4?0:s>=7?.29:.81)*M.lamps;wl+=((je?0:Ar?1:Re?.55:0)-wl)*Math.min(1,i*16),Et.draw(be,i,wl*M.beam,Re,C,!1),Re&&ld(i),Ur(i,Ne,Q,h,_,s>6,{...M,hidden:!!je})}function p1(i,t){let e=xn,{camera:n,vehicle:r,friend:s,foe:o}=Et,a=t?14:27,c=t?25+e*5:25+95*Math.pow(1-e/a,1.326);if(e>=a){t?Id():Oh();return}Et.litWindow.visible=!t&&e<22.5;let l=t?J:0;Q.z=c,Q.x=-1.85+Math.sin(c*.09)*.15,Q.yaw=l;let u=r.root;u.position.set(Q.x,0,c),u.rotation.y=l,r.wheel.rotation.z=.057*Math.sin(e*.917);let m=t?-1:1;ri(s,Q.x-.52*m,-.129,c+.083*m,l+J),s.speaking=t?e>3.5&&e<7:Math.floor(e/4.5)%2===1,s.animate(e,i,0,!0,t?.84:.19,"driving"),n.position.set(Q.x+.49*m,1.48+Math.sin(e*8)*.005,c+.229*m);let h=t?.66*Math.max(0,Math.sin(e*.642)):.12+.88*Math.max(0,Math.sin((e-2)*.563))*Math.min(1,(27-e)/8),d=t?0:Math.min(1,Math.max(0,(e-18.7)/2.8)),g=d*d*(3-2*d);if(n.position.y-=.151*g,n.position.z-=.31*g,n.rotation.set((-.164+.036*Math.cos(e*.591))*(1-g)+g*.154,l+h*(1-g)-g*.217,.012*Math.cos(e*.83),"YXZ"),t&&e>10){o.root.visible||qt("hiss"),ri(o,Q.x+.032,-.446,c-1.189,0),o.animate(e,i,0);let x=Math.min(1,(e-10)*.9);n.position.x+=.487*x,n.rotation.y=J+.25+(J-.25)*x,n.rotation.x=.136*x}else o.root.visible=!1;oi("finder",!t||e>7),lt("rec").textContent="\u25CF "+Bt("recording"),lt("counter").textContent=new Date((t?18e4:0)+e*1e3).toISOString().slice(11,19),Nh((t?"out":"intro")+(t?Math.min(3,Math.floor(e/3.5)):Math.floor(e/4.5))),lt("view").style.filter="brightness("+Math.min(1,e*1.8,(a-e)*1.46)+")",Et.draw(be,i,.09,!1,0,!0),Ur(i,Ne,Q,0,!1,!1)}function Dd(i){Pl(),requestAnimationFrame(Dd);let t=Math.max(.001,Math.min(.09,(i-Ih)/1e3||.016));if(Ih=i,!Ed||["menu","loading","panel"].includes(Ne))return;if(be+=t,xn=iu(Ne,xn,t,cs,El()),Ci()){d1(t);return}if(Ne==="intro"||Ne==="ending"){p1(t,Ne==="ending");return}let{camera:e,friend:n,foe:r}=Et;if(Ne==="parting"){if(n.speaking=xn<3.4||xn>6.8,Nh("go"+Math.min(2,Math.floor(xn/3.4))),xn>=10.2){Pd();return}xn>5.5&&(!El()||cs>=2)?(Mn(Et.layout.doors.find(l=>l.id==="entry"),!0,{x:0,z:7},"hand",qt),an.friend(t,be,Q,6,!0)):n.animate(be,t,0,!1,.81),Bh(t);let s=n.root.position,o=xn,a=Math.max(0,Math.min(1,(o-5.3)/1.8));e.position.set(.61+Math.sin(.36*o)*.28-.83*a,1.579+.014*Math.sin(o*2.7),6.34+Math.min(o,5)*.055-a*.54),e.lookAt(s.x,s.y+1.52-.29*a,s.z),lt("view").style.filter="brightness("+Math.max(0,Math.min(1,o*3,(10.2-o)*1.5))+")",Et.draw(be,t,.29,!1,.45,!1);let c=e.position;Ur(t,Ne,{x:c.x,y:c.y-1.5,z:c.z,yaw:Math.atan2(s.x-c.x,c.z-s.z)},0,!1,!1)}if(Ne==="attack"){if(xn>1.45){_n("panel"),cn("dead",Pn("advice"),[["retry",()=>po(!0)],["menu",Cr]]);return}let s=r.root.position;r.root.rotation.y=Math.atan2(Q.x-s.x,Q.z-s.z),r.animate(be,t,0,!1,1,"attacking");let o=r.head.localToWorld(Bn(0,.045,.02)),a=r.root.rotation.y,c=Bn(Math.sin(a),-.09,Math.cos(a));e.position.copy(o).addScaledVector(c,.373+.46*Math.exp(-xn*6)),e.lookAt(o),Xt.gentle||e.rotateZ(Math.sin(be*47)*.025),lt("view").style.filter="brightness("+Math.min(1,(1.45-xn)*3)+")",Ur(t,Ne,Q,0,!0,!0),Et.draw(be,t,.73,!1,0,!1)}}var Il=Md({pause:Rd,bag:Cl,use:h1,lamp(){Ar=!Ar,qt("click")},record(){je||(Re?as():os(),Re=!Re,qt("static"),Ai=0)},crouch(){zn=!zn,Ei=!1},sprint(){Ei=!Ei,zn=!1}},Ci,(i,t)=>{Q.yaw+=i,Q.pitch=Math.max(-1.25,Math.min(1.23,Q.pitch+t)),je&&(Q.yaw=je.yaw+Math.max(-.89,Math.min(.89,Q.yaw-je.yaw)),Q.pitch=Math.max(-.38,Math.min(.46,Q.pitch)))});lt("new").onclick=()=>Jn("game")?cn("new",Pn("confirm"),[["restart",()=>po()],["back",Cr]]):po();lt("continue").onclick=()=>po(!0);lt("settings").onclick=()=>Fh(Cr);lt("language").onclick=()=>Fh(Cr,!0);lt("credits").onclick=()=>Cd();lt("audio").onclick=()=>{Xt.mute=!Xt.mute,Hn("prefs",Xt),_o(),Mo()};lt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.documentElement.requestFullscreen||oi("full",!1);lt("skip").onclick=()=>{Ne==="intro"?Oh():Ne==="parting"?Pd():Ne==="ending"&&Id()};var wd=0,Td=0;function Pl(){let i=innerWidth,t=innerHeight;if(!i||!t||i===wd&&t===Td)return;wd=i,Td=t,Il.reset();let e=document.documentElement;e.style.setProperty("--screen-width",i+"px"),e.style.setProperty("--screen-height",t+"px"),e.style.setProperty("--vw",i*.01+"px"),e.style.setProperty("--vh",t*.01+"px"),e.classList.toggle("portrait",i/t<=1.1),e.classList.toggle("compact",i>t&&t<=500)}Pl();window.addEventListener("resize",Pl);window.visualViewport?.addEventListener("resize",Pl);document.addEventListener("visibilitychange",()=>{document.hidden&&Ci()&&Rd()});window.addEventListener("blur",()=>Il.reset());_o();Nl();$h();requestAnimationFrame(Dd);"serviceWorker"in navigator&&!document.getElementById("licenses")&&location.protocol!=="file:"&&location.hostname!=="appassets.androidplatform.net"&&navigator.serviceWorker.register("./sw.js").catch(console.warn);location.hostname==="appassets.androidplatform.net"||location.protocol==="file:"||document.getElementById("licenses")?lt("version").classList.add("ready"):"serviceWorker"in navigator&&navigator.serviceWorker.ready.then(()=>{lt("version").classList.add("ready"),lt("version").title=Bt("offline")});})();
