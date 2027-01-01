const lines = `
padlock|Locked|قفل شده
stepBack|Step clear of the door.|یه قدم از در فاصله بگیر.
needCode|It takes a three-digit code.|رمز این قفل سه‌رقمیه.
unlock|Unlock|باز کردن قفل
enterCode|Enter code|وارد کردن رمز
movingDoor|Wait for the door to stop.|صبر کن تا در وایسه.
title|Abandoned Villa|ویلای متروکه
tag|Some promises should never be made.|بعضی قول‌ها رو نباید داد.
new|New Game|بازی جدید
continue|Continue|ادامه بازی
settings|Settings|تنظیمات
language|Language|زبان
credits|Credits|سازندگان
phones|Headphones recommended|با هدفون بازی کنید
sound|Sound|صدا
full|Full screen|تمام‌صفحه
resume|Resume|ادامه
back|Back|بازگشت
close|Close|بستن
menu|Main menu|منوی اصلی
restart|Start over|شروع دوباره
confirm|This will replace your last checkpoint.|آخرین ذخیره‌ات جایگزین می‌شود.
pause|Paused|توقف بازی
skip|Skip  ›|رد کردن
quality|Graphics|کیفیت تصویر
low|Low|پایین
medium|Medium|متوسط
high|High|بالا
padSize|Touch control size|اندازهٔ دکمه‌های لمسی
opacity|Control opacity|شفافیت دکمه‌ها
sensitivity|Look sensitivity|حساسیت چرخش دوربین
volume|Master volume|بلندی صدا
music|Music|موسیقی
fx|Effects|جلوه‌های صوتی
gentle|Reduce flashing and camera shake|کاهش سوسوی نور و لرزش دوربین
nextExchange|Continue  ›  ·  Hold to skip|ادامه  ‹  ·  برای رد کردن نگه دارید
nextLine|Continue  ›|ادامه  ‹
reveal|Show full line|نمایش کامل
autoTalk|Advance dialogue automatically|ادامهٔ خودکار گفت‌وگو
subtitles|Subtitles|زیرنویس
bag|Field journal|دفتر یادداشت
sprint|Sprint|دویدن
crouch|Crouch|نشستن
lamp|Flashlight|چراغ‌قوه
record|Recording camera|دوربین فیلم‌برداری
use|Interact|تعامل
tape|Last recording|آخرین فیلم ضبط‌شده
inventory|Inventory|وسایل
empty|Nothing collected yet.|هنوز چیزی برنداشتی.
retry|Retry checkpoint|تلاش دوباره از آخرین ذخیره
dead|It kept you|گرفتارت کرد
advice|Break its line of sight before hiding. Crouch and turn off your light to slip away.|اول از جلو چشمش دور شو. بعد چراغو خاموش کن، بشین و یه جا قایم شو.
saved|Checkpoint saved|بازی ذخیره شد
offline|Ready offline|آمادهٔ بازی آفلاین
nosave|Local storage unavailable. Keep this tab open.|ذخیره‌سازی در دسترس نیست. این صفحه را باز نگه دار.
loadfail|Could not load the game. Check WebGL 2 and the downloaded files.|بازی باز نشد. فایل‌های دانلودشده و پشتیبانی مرورگر از WebGL 2 رو بررسی کن.
help|Controls|راهنمای بازی
guide|Move with the left stick and drag to look. Aim and tap the hand to interact. Tap sprint or crouch to toggle. Film clues with the camera. Review evidence in the journal. If you’re followed, break line of sight before hiding.|با دکمهٔ گردِ سمت چپ حرکت کن. برای نگاه کردن به اطراف، انگشتت رو روی صفحه بکش. نشونه رو روی وسایل بگیر و دکمهٔ دست رو بزن. برای دویدن یا نشستن یه بار بزن، برای برگشتن به حالت عادی دوباره بزن. از سرنخ‌ها فیلم بگیر و توی دفترت مرورشون کن. اگه افتاد دنبالت، اول از دیدش خارج شو، بعد قایم شو.
keys|WASD move · Drag or arrows look · E use · Shift sprint · C crouch · F light · R record · P phone · Double-click for mouse look · I journal · Esc pause|حرکت WASD · نگاه با کشیدن یا جهت‌ها · تعامل E · دویدن Shift · نشستن C · چراغ F · ضبط R · گوشی P · دو کلیک برای قفل نشانگر · کیف I · توقف Esc
tip|Left stick to move  ·  Drag to look  ·  Hand to interact|اهرم چپ برای حرکت · کشیدن برای نگاه · دست برای تعامل
tipPC|WASD to move  ·  Drag to look  ·  E to interact|حرکت WASD · کشیدن برای نگاه · تعامل E
credit|2007 Studio|ساخته استودیو ۲۰۰۷
ultra|Ultra|فوق‌العاده
resolution|Render resolution|وضوح تصویر
preset|Match quality|طبق کیفیت
native|Native|وضوح نمایشگر
adaptive|Dynamic resolution|تنظیم خودکار وضوح
stats|Show resolution and FPS|نمایش وضوح و نرخ فریم
results|Performance during play|عملکرد حین بازی
session|Play time, FPS and last resolution|زمان بازی، نرخ فریم و آخرین وضوح
intervals|Frame time · median / P95|زمان هر فریم · میانه و صدک ۹۵
stalls|Frames of 100 ms or more|فریم‌های ۱۰۰ میلی‌ثانیه‌ای و بیشتر
inputLag|Input to drawing · P95|از لمس تا شروع ترسیم · صدک ۹۵
timingHelp|Recent samples while the counter was on. Input ends at the start of drawing. Display delay is extra.|نمونه‌های اخیر وقتی شمارنده روشن بوده. زمان لمس تا شروع ترسیم محاسبه شده و تأخیر نمایشگر را شامل نمی‌شود.
rotate|Turn your device sideways|گوشی را افقی بگیر
end|Ending 1 of 3 · The passenger|پایان ۱ از ۳ · مسافر
after|Arman drove until the rain stopped. At the first red light he counted three faces in the mirror. The knocking came from under your seat.|آرمان تا وقتی بارون بند اومد، یه‌سره رانندگی کرد. پشت اولین چراغ قرمز، توی آینه سه تا صورت دید. این بار از زیر صندلی تو می‌کوبیدن.
ch1|I    Arrival|۱    ورود
ch2|II    Something is wrong|۲    یک جای کار می‌لنگد
ch3|III    Alone|۳    تنها
ch4|IV    The villa’s secret|۴    راز ویلا
ch5|V    The last frame|۵    آخرین قاب
obj0|Open the gate.|درِ حیاط را باز کن.
obj1|Enter the villa.|وارد ویلا شو.
obj2|Find a fuse.|فیوز را پیدا کن.
obj3|Restore the power.|برق را وصل کن.
obj4|Set up the second camera.|دوربین دوم را کار بگذار.
obj5|Record the family portrait.|از عکس خانوادگی فیلم بگیر.
obj6|Catch up with Arman.|خودتو برسون به آرمان.
obj7|Find Mina’s key.|کلید مینا را پیدا کن.
obj8|Unlock the attic.|قفل زیرشیروانی را باز کن.
obj9|Film the glass negative.|از نگاتیو شیشه‌ای فیلم بگیر.
obj10|Open the projection room.|درِ اتاق نمایش را باز کن.
obj11|Recover Davoud’s last reel.|آخرین حلقهٔ فیلم داوود را بردار.
obj12|Return to your recording.|به محل ضبط برگرد.
obj13|Reach the car.|خودتو برسون به ماشین.
salon|Lounge|پذیرایی
dining|Dining room|ناهارخوری
open|Open|باز کردن
shut|Close door|بستن در
gate|Iron gate|در آهنی
entry|Front door|در ورودی
door|Door|در
attic|Attic|زیرشیروانی
vault|Projection room|اتاق نمایش
locked|The keyhole is shaped like a camera.|جای کلیدش شبیه دوربینه.
sealed|There is no handle on this side anymore.|این طرف که دستگیره داشت…
shutCabinet|Close cabinet|بستن کابینت
cabinet|Open cabinet|باز کردن کابینت
rule|A loose page|برگ جداشده
ruleText|A page from Mina’s schoolbook. “Father used to shut us in the linen press when he had clients. Mother taught me to darken the lamp with my sleeve. Even through a crack, a little light gives you away.”|از دفتر مشق مینا. «وقتی پدر مشتری داشت، ما را توی کمد رختخواب‌ها حبس می‌کرد. مادر یادم داد چطور با آستینم جلوی نور چراغ را بگیرم. نور از لای در هم که بتابد، آدم را لو می‌دهد.»
drawer|Open drawer|باز کردن کشو
takeFuse|Take fuse|برداشتن فیوز
takeKey|Take key and letter|برداشتن کلید و نامه
drawerSpace|Step back to open fully|برای باز شدن کشو کمی عقب برو
push|Push drawer in|بستن کشو
wardrobe|Hide in wardrobe|پنهان شدن داخل کمد
bed|Hide under bed|پنهان شدن زیر تخت
leave|Leave hiding place|بیرون آمدن
tv|Switch on television|روشن کردن تلویزیون
develop|Develop the photograph|ظاهر کردن عکس
dimLamp|Turn off the flashlight|چراغ‌قوه را خاموش کن
unsafe|Lose her first.|اول از دیدش خارج شو.
lookTray|Examine the tray|بررسی سینی
noPaper|Me — Nothing in the developer. Just my reflection.|من — توی سینی هیچی نیست… فقط صورت خودمو می‌بینم.
pressReply|Me — That shutter was behind me.|من — صدای شاتر از پشت سرم اومد.
pressStill|Me — That’s the wardrobe behind me.|من — این همون کمدیه که پشت سرمه.
gramophone|Play the record|پخش صفحه
spinning|Record playing|در حال پخش صفحه
musicFirst|Me — That tune carries right down the stairs.|من — صدای این آهنگ تا پایین پله‌ها می‌ره.
musicSecond|Me — Let her follow the music. I need to move.|من — تا حواسش به آهنگه باید در برم.
bird|Wind the music box|کوک کردن جعبهٔ موسیقی
birdSong|Me — Mum used to hum that. How does it go again?|من — مامانم اینو زیر لب می‌خوند… بقیه‌ش چی بود؟
birdReply|The Witness — You missed a note.|شاهد — یه نُت رو جا انداختی.
tvOff|Switch off television|خاموش کردن تلویزیون
static|Me — That’s our hallway. The cord’s been cut.|من — این که راهروی خودمونه. سیمش رو بریدن.
tvDoor|Me — That’s Arman leaving. Who filmed this?|من — این آرمانه که داره می‌ره. کی ازش فیلم گرفته؟
tvAnswer|The Witness — He left you here.|شاهد — اینجا تنهات گذاشت.
breaker|Repair breaker|تعمیر جعبه‌فیوز
on|The circuit is live.|برق وصل است.
setup|Set up camera|آماده کردن دوربین
splice|Thread film and end stream|وصل کردن فیلم و پایان پخش
needPower|The sockets are dead. Find the breaker.|پریزها برق ندارند. جعبه‌فیوز را پیدا کن.
needFuse|A fuse is missing.|جای یکی از فیوزها خالی است.
otherBase|Camera set up in|محل دوربین
ready|The backup camera is running.|دوربین دوم در حال ضبط است.
talk|Talk to Arman|صحبت با آرمان
portrait|Family portrait|عکس خانوادگی
recording|Recording|در حال ضبط
recordhint|Keep the subject in frame.|سوژه رو توی کادر نگه دار.
press|Newspaper clipping|بریدهٔ روزنامه
pressText|October 1927. The inquest into the fire at Nouri Studio has reopened. A neighbour heard a woman beating on the cellar door long after the photographer told the firemen his wife was away. Davoud Nouri has since disappeared. His daughter Mina is staying with relatives.|مهر ۱۳۰۶. تحقیق دربارهٔ آتش‌سوزی عکاسخانهٔ نوری از سر گرفته شد. داوود نوری به مأموران اطفائیه گفته بود همسرش در سفر است. یکی از همسایگان می‌گوید پس از رسیدن مأموران هنوز صدای زنی را می‌شنیده که به درِ زیرزمین می‌کوبیده. از داوود نوری خبری در دست نیست. مینا، دختر خانواده، نزد بستگانش به سر می‌برد.
portraitText|Davoud and Mina, 1927. The shape between them only appears on video. Arman was standing just where she looked.|داوود و مینا، ۱۳۰۶. توی عکس بینشان خالی است. فقط توی فیلم می‌شود صورت زن را دید. نگاهش درست به جایی است که آرمان ایستاده بود.
still|Davoud and Mina, 1927. Is that a shadow between them?|داوود و مینا، ۱۳۰۶. آن لکهٔ بینشان سایه است؟
fuse|Ceramic fuse|فیوز سرامیکی
key|Attic key|کلید زیرشیروانی
letter|Mina’s letter|نامهٔ مینا
letterText|Dear Aunt, I found Mother’s things behind the glass plates. Father locked the screening room again. I copied his combination onto a spoiled negative upstairs. The key is yours. If he comes back, please take me away before he finds the film. Mina|خاله جان، وسایل مادر را پشت شیشه‌های عکاسی پیدا کردم. پدر باز اتاق نمایش را قفل کرده. رمزش را روی یکی از نگاتیوهای خرابِ زیرشیروانی خط انداختم. کلید را برایت گذاشتم. اگر پدر برگشت، قبل از اینکه فیلم را پیدا کند بیا دنبالم. مینا
plate|Glass negative|نگاتیو شیشه‌ای
transcribe|Trace the scratches|کپی کردن خراش‌ها
plateText|Three groups of cuts under the silver coating. The light picks them up at an angle.|زیر لایهٔ نقره سه دسته خراش افتاده. نور که کج می‌تابد، پیدایشان می‌شود.
reel|The last reel|آخرین حلقهٔ فیلم
reelText|Davoud’s last take. Through the smoke he holds the door closed. “I promise I’ll open it as soon as the film runs out.” The strip loops back on itself. From behind the door Rana knocks twice. The second camera catches the same two knocks, here and now.|آخرین برداشت داوود. از لای دود پیداست که در را محکم گرفته. «قول می‌دم تا فیلم تموم شد در رو باز کنم.» دو سر فیلم را به هم چسبانده‌اند. رعنا از پشت در دو بار می‌کوبد. همین حالا صدای همان دو ضربه از دوربین دوم می‌آید.
wrong|The latch did not move.|زبانه تکان نخورد.
dial|Enter three digits|سه رقم وارد کن
ghost|The Witness|شاهد
intro0|Me — We’re live. Can you hear me over the rain?|من — خب، لایویم! بچه‌ها صدام میاد یا فقط صدای بارونه؟
intro1|Arman — Hang on, {name}. Twenty-four hours? You said one night.|آرمان — یه لحظه، {name}… بیست‌وچهار ساعت؟ به من که گفتی یه شب!
intro2|Me — Your mum’s watching, Arman. Remember when she was our entire audience?|من — آرمان، مامانت اومد تو لایو! یادته اولین بار فقط خودِ اون نگامون می‌کرد؟
intro3|Arman — She’s called twice already. Mum, I’ll get us both home. Promise.|آرمان — تا حالا دو بار زنگ زده. مامان جان، قول می‌دم جفتمون سالم برگردیم خونه.
intro4|Me — You all heard him. Here’s my promise. I’m staying in that villa till this time tomorrow.|من — خب، اینم از قول آرمان. منم قول می‌دم تا فردا همین موقع پامو از ویلا بیرون نذارم.
intro5|Arman — {name}, see that round window? Keep the camera on it.|آرمان — {name}، اون پنجرهٔ گِرد رو می‌بینی؟ دوربینو بگیر سمتش.
chat0|Arman — Leave the gate open, will you?|آرمان — درو نبندیا، باشه؟
gateReply|Me — You can still wait in the car.|من — هنوزم می‌تونی تو ماشین بمونی.
gateEnd|Arman — If that gate shuts, I want to be on the same side as you.|آرمان — اگه در بسته شه، نمی‌خوام من یه طرفش باشم، تو یه طرفش.
paperAsk|Me — He told the firemen she wasn’t even here.|من — به مأمورا گفته زنش اصلاً اینجا نبوده.
paperAnswer|Arman — So who was banging on the door when they got there?|آرمان — پس وقتی رسیدن، کی داشته می‌کوبیده به در؟
paperPromise|Arman — If we lose each other, meet me at the car.|آرمان — اگه همدیگه رو گم کردیم، بیا دم ماشین.
secondCamera|Arman — Where do you want the wide shot?|آرمان — دوربین دومو کجا بذارم؟
frameAnswer|Me — Point it at the stairs. I want to see who comes down.|من — رو به پله‌ها بذار. ببینیم کی میاد پایین.
chat1|Arman — No power. Any chance they left a spare fuse?|آرمان — برق نداریم. می‌گی یه فیوز یدکی اینجا پیدا می‌شه؟
fuseFound|Me — Got one. Where’s the box?|من — پیدا کردم. جعبه‌فیوز کجاست؟
fuseReply|Arman — Those thick cables go downstairs. Come on.|آرمان — دیدی اون سیما از کجا رد می‌شدن؟ بیا بریم پایین.
chat2|Arman — Hold still. Listen to the floor above us.|آرمان — وایسا. گوش کن ببین از بالا چی میاد.
stepsReply|Me — We stopped walking. It didn’t.|من — آرمان، ما دوتا که وایسادیم… پس این صدای پای کیه؟
stepsEnd|Arman — Let’s get the second camera up.|آرمان — بیا دوربین دوم رو راه بندازیم.
chat3|Arman — Face detection just picked up three people.|آرمان — صبر کن… چرا دور سه تا صورت کادر کشیده؟
portraitReply|Me — Where?|من — کجا؟
portraitEnd|Arman — The family picture. Hold the camera still.|آرمان — توی عکس خانوادگی. دوربین رو ثابت نگه دار.
hello|Me — Hey, everyone! We finally made it. That’s the villa right behind me.|من — بچه‌ها چطورین؟ بالاخره رسیدیم! اینم همون ویلایی که قولشو داده بودیم.
challenge|Arman — He promised you a whole day. I reckon he’ll be out by sunrise.|آرمان — حالا این رفیقمون به شما قول یه شبانه‌روز داده… من می‌گم تا صبحم دووم نمیاره!
who|Me — Arman… who opened that door?|من — آرمان… اون درو کی باز کرد؟
denial|Me — What the hell was that? No… I’m seeing things.|من — این دیگه چی بود؟… نه، فکر کنم توهم زدم.
panic|Arman — {name}, she was looking right at me. I need some air.|آرمان — {name}… دیدی؟ زل زده بود تو چشمام! بذار برم بیرون، نفسم بالا نمیاد.
go0|Arman — Look at me. My hands won’t stop shaking. I can’t go back in.|آرمان — منو ببین… دستامو ببین چه جوری می‌لرزه. به خدا نمی‌تونم برگردم اون تو.
go1|Me — The backup is still running. Give me a minute to get it.|من — دوربین دوم هنوز روشنه. یه دقیقه وایسا برش دارم.
go2|Arman — Please, {name}. Leave it. I’ll start the car. Come straight out.|آرمان — {name}، تو رو خدا بی‌خیالش شو. من می‌رم ماشینو روشن کنم. معطل نکنیا!
alone|Me — Arman? Where’s the handle?|من — آرمان؟… دستگیره‌ش کو؟
aloneReply|Me — Someone scratched a name into the lock. Mina.|من — روی قفل یه اسم کَندن… مینا.
letterReply|Me — This was meant for her aunt. It never left the house.|من — نامه رو واسه خاله‌ش نوشته. پس چرا هنوز اینجاست؟
atticWhisper|The Witness — How long did you promise?|شاهد — قول دادی چقدر بمونی؟
counts|Me — Three groups. Three wheels on the lock.|من — سه دسته‌ست… قفله هم سه تا چرخ داشت.
chairReply|Me — That’s the same chair.|من — این همون صندلیه.
lastFilm|Me — That knocking’s on the backup feed. What’s it filming?|من — صبر کن… این صدای در از دوربین دومه. ببینم چی داره می‌گیره.
vow|Me — I’m breaking my promise. Open the door.|من — زیر قولم می‌زنم. در رو باز کن.
out0|Me — Drive, Arman. Don’t look back.|من — برو آرمان. پشت سرت رو نگاه نکن.
out1|Arman — I heard you knocking from inside the boot.|آرمان — از توی صندوق صدات می‌اومد. داشتی در می‌زدی.
out2|Me — Arman, both my hands are right here.|من — آرمان، دستامو ببین. هر دوتاش اینجاست.
out3|The Witness — You left me inside.|شاهد — منو همون تو جا گذاشتی.
phone|Phone|گوشی
proofNote|Archival print|عکس ظاهرشده
proofNoteText|Rana is reflected in the wardrobe glass. Under the print an embossed studio seal matches the newspaper photograph. The two images together would reopen the case.|تصویر رعنا در شیشهٔ کمد افتاده. مُهر برجستهٔ زیر عکس با مُهر عکس روزنامه یکی است. این دو عکس کنار هم می‌توانند پرونده را دوباره به جریان بیندازند.
recordNote|First take|برداشت اول
recordNoteText|A voice beneath the melody. “Rana Nouri. Take one.” A soft click every time the tune comes round. The locket in the invoice photograph has the same catch. The name and the locket might be enough to return what was cut from the film.|زیر صدای موسیقی می‌شود شنید «رعنا نوری، برداشت اول». هر بار که آهنگ از نو شروع می‌شود، صدای بسته شدن قفل کوچکی می‌آید. همان قفلی که روی گردنبندِ توی عکس رسید هست. شاید با اسم و گردنبندش بشود تصویر حذف‌شدهٔ رعنا را به فیلم برگرداند.
finish|One last take|آخرین برداشت
decide|The film loops at the splice. What will you leave on the recording?|فیلم به محل اتصال دو سرش می‌رسد و از اول شروع می‌شود. می‌خواهی چه چیزی از امشب به جا بماند؟
route1|Cut the feed|پخش را قطع کن
route2|Broadcast the evidence|مدارک را پخش کن
route3|Restore Rana’s frame|قاب رعنا را به فیلم برگردان
end2|Ending 2 of 3 · On the record|پایان ۲ از ۳ · شهادت
after2|By morning the photographs were everywhere. Police found the bricked-up exit behind the screen. Arman comes home alone. On the recovered footage, you are still holding the door open.|تا صبح عکس‌ها همه‌جا پخش شد. پلیس پشت پردهٔ نمایش یه در پیدا کرد که جلوش دیوار کشیده بودن. آرمان تنها برگشت خونه. توی فیلمی که پیدا کردن، هنوز درو باز نگه داشتی.
end3|Ending 3 of 3 · In her own name|پایان ۳ از ۳ · به نام خودش
after3|You and Arman gave Mina’s letter and the locket to her granddaughter. She already had the family photograph. For the first time, all three faces were there.|تو و آرمان نامه و گردنبندو رسوندین به نوهٔ مینا. عکس خانوادگی رو خودش داشت. می‌گفت اولین باره که صورت هر سه‌تاشون توی عکس پیداست.
proof0|Me — Arman, save the stream. I’ve found the picture.|من — آرمان، لایو رو ذخیره کن. عکس رو پیدا کردم.
proof1|Arman — {name}, I can see you on the screen. Why is your seat empty?|آرمان — {name}، توی تصویر می‌بینمت. پس چرا صندلیت خالیه؟
proof2|Me — Someone has to hold the door.|من — یکی باید در رو باز نگه داره.
proof3|Arman — I’m coming back for you.|آرمان — برمی‌گردم دنبالت.
free0|Me — Rana Nouri. Take one.|من — رعنا نوری، برداشت اول.
free1|Arman — Look. She’s walking out.|آرمان — نگاه کن. داره از خونه میاد بیرون.
free2|Me — Stop the camera. Let her go.|من — دوربین رو خاموش کن. بذار بره.
free3|Arman — It stopped on its own.|آرمان — خودش خاموش شد.
aside0|Arman, blink twice if you need help|آرمان اگه زورت کردن دو بار پلک بزن
aside1|Can barely hear you over the rain|صدای بارون نمی‌ذاره صداتونو بشنوم
aside2|How far from town is this place?|این ویلا چقدر از شهر دوره؟
aside3|First time catching you guys live!|اولین باره به لایوتون می‌رسم!
aside4|Who's staying till morning?|کیا تا صبح بیدارن؟
aside5|Just put my headphones on. Big mistake.|هندزفری گذاشتم، بد کاری کردم
aside6|Did the picture just move?|اون تابلو تکون خورد یا چشمام خسته‌ست؟
aside7|Turn the torch back this way|یه لحظه نور بنداز این‌ور
aside8|Anyone else recording this?|کسی داره اسکرین رکورد می‌گیره؟
aside9|My dog just started growling|سگم داره به گوشی غُر می‌زنه
aside10|Is Arman still in the chat?|بچه‌ها آرمان هنوز تو لایوه؟
aside11|Was that a woman crying?|یه خانوم داشت گریه می‌کرد؟
aside12|I can hear her in my left ear|صداش تو گوش چپمه
aside13|Did the stream freeze for everyone?|واسه شما هم تصویر گیر کرد؟
aside14|Forget the promise. Run!|بی‌خیال قولت، فرار کن!
aside15|I swear she knows where you are|به خدا می‌دونه کجایی
aside16|Which camera are you using?|دوربینتون چیه؟
aside17|Can someone pin the challenge?|یکی بگه چالش چیه تازه اومدم
aside18|Please tell me there’s a way out back|از پشت خونه هم راه داره؟
aside19|Did you check upstairs yet?|بالا رو هم گشتین؟
aside20|You two are arguing like my parents|شما دوتا باز افتادین به جون هم؟
aside21|Let’s see the footage from the other camera|تصویر اون یکی دوربینو نشون بده
aside22|My little sister just left the room|خواهر کوچیکم گذاشت رفت از اتاق بیرون
aside23|Anyone got headphones on? Listen closely.|هر کی هدفون داره یه لحظه دقیق گوش بده
aside24|Can we vote to end this early?|بچه‌ها رأی بدیم تمومش کنه؟
aside25|Mute the chat and listen|چت رو ببند گوش کن
aside26|I’m watching this through my fingers|دارم از لای انگشتام نگاه می‌کنم
aside27|Someone save the stream, please|یکی لایو رو سیو کنه توروخدا
liveGlass|There was a face by your shoulder|کنار شونه‌ت یه صورت بود
liveBox|The last note came from behind you|صدای آخری از پشت سرت اومد
liveStill|That’s the inside of this room|این که همین اتاقه
liveSlats|Something’s looking through the gap|داره از لای در نگاه می‌کنه
liveCrash|Rewind! Right behind you!|بزن عقب! درست پشت سرت!
live0|We hear the rain.|صدای بارون میاد.
live1|Anyone else see the window?|پنجره رو دیدین؟
live2|Your lights just went out.|چراغاتون خاموش شد.
live3|That sounded close.|صدا خیلی نزدیک بود.
live4|I can see the stairs now.|الان پله‌ها پیداست.
live5|Wait. How many faces?|وایسا، چند تا صورت بود؟
live6|Arman, turn around!|آرمان، برگرد!
live7|Where did he go?|کجا رفت؟
live8|Can you read the letter?|نامه رو می‌خونی؟
live9|I hear steps above you.|بالای سرت صدای پاست.
live10|There are cuts in the glass.|روی شیشه خط افتاده.
live11|Is that a projector?|این صدای آپاراته؟
live12|Play it again.|یه بار دیگه پخشش کن.
live13|Get out of there!|از اونجا برو بیرون!
liveCup|You didn’t even touch it|تو که اصلاً بهش دست نزدی
liveNoise|What broke?|چی شکست؟
liveHunt|Behind you!|پشت سرت!
liveTrip|We lost the lights again.|باز برق رفت.
liveWhisper|Who else is talking?|اون یکی صدا مال کیه؟
yourName|Your name|اسمت
visitorName|Sina|سینا
difficulty|Difficulty|درجهٔ سختی
normal|Normal|عادی
hard|Hard|سخت
nightmare|Nightmare|کابوس
switchOn|Turn on light|روشن کردن چراغ
switchOff|Turn off light|خاموش کردن چراغ
tripped|The breaker tripped.|فیوز پرید.
resetBreaker|Reset the breaker|وصل کردن برق
heard|Loud impact|صدای ضربه
rules0|Limited guidance. Checkpoints. Light fades when you hide.|راهنمایی محدود و ذخیرهٔ خودکار. موقع پنهان شدن چراغ خاموش می‌شود.
rules1|Longer hunts. More outages. Clues need interpretation.|تعقیب طولانی‌تر، قطعی برق بیشتر و معماهای دشوارتر.
rules2|One life. No saves. Carry batteries and turn off your light yourself. Your previous save is safe.|یک جان، بدون ذخیره. باتری پیدا کن و چراغ را خودت خاموش کن. ذخیرهٔ قبلی‌ات دست‌نخورده می‌ماند.
begin|Go live|شروع پخش زنده
locker|Open cupboard|باز کردن کابینت
fridge|Open refrigerator|باز کردن یخچال
table|Hide under table|پنهان شدن زیر میز
battery|Spare batteries|باتری یدکی
emptyCell|The flashlight is dead.|باتری چراغ‌قوه تمام شد.
locket|Silver locket|گردنبند نقره
locketText|Two initials inside the lid. D and R. Inside, a curl of black hair is sewn into blue silk.|روی درِ قاب دو حرف حک شده، «د» و «ر». یک دسته موی سیاه را به آستر ابریشمیِ آبی دوخته‌اند.
receipt|Studio invoice|رسید عکاسخانه
receiptText|Rana Nouri. Twelve copies. Retouch the burn on the left cheek. Do not send a copy to the house. The last package was opened. Enclosed with the order, a photograph of my locket and a shellac record.|رعنا نوری، دوازده قطعه. جای سوختگی روی گونهٔ چپ را رتوش کنید. به خانه نفرستید. بستهٔ قبلی را باز کرده بودند. عکس گردنبندم و یک صفحهٔ گرامافون را هم همراه سفارش فرستاده‌ام.
photograph|Torn photograph|عکس پاره
photographText|On the back, in Mina’s hand. “Mother, a week before the fire. They told me she’d already gone.”|پشت عکس، به خط مینا: «مادرم، یک هفته قبل از آتش‌سوزی. به من گفته بودند آن موقع دیگر اینجا نبوده.»
fromLeft|Read the groups from left to right.|دسته‌ها را از چپ به راست بخوان.
fromRight|The emulsion faces away. Read the groups from right to left.|پشت شیشه رو به توست. دسته‌ها را از راست به چپ بخوان.
complement|The dial records the gaps. Each strip once held nine marks.|قفل با تعداد خط‌های پاک‌شده باز می‌شود. هر نوار اول نُه خط داشت.
hard0|The gate|درِ حیاط
hard1|Inside|ورود به ویلا
hard2|A missing fuse|فیوز گمشده
hard3|Power|برق
hard4|The wide shot|نمای باز
hard5|Three faces|سه چهره
hard6|Arman|آرمان
hard7|Mina’s key|کلید مینا
hard8|The locked stairs|پلکان قفل‌شده
hard9|Black glass|شیشهٔ سیاه
hard10|The dial|قفل رمزی
hard11|Last frame|آخرین قاب
hard12|Your recording|فیلم خودت
hard13|Run|فرار کن
`
export const dict = Object.fromEntries(
  lines
    .trim()
    .split('\n')
    .map((l) => {
      let [k, ...v] = l.split('|')
      return [k, v]
    }),
)
export const chapter = (n) => (n < 5 ? 1 : n < 7 ? 2 : n < 8 ? 3 : n < 12 ? 4 : 5)
