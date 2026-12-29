const lines = `
padlock|Locked|قفل است
stepBack|Step clear of the door.|از جلوی در کنار برو.
needCode|The lock has three numbers.|قفل سه رقمی است.
unlock|Unlock|باز کردن قفل
enterCode|Enter code|وارد کردن رمز
movingDoor|Door in motion|در دارد حرکت می‌کند
title|Abandoned Villa|ویلای متروکه
tag|Some promises should never be made.|بعضی قول‌ها را نباید داد.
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
sensitivity|Look sensitivity|حساسیت چرخش دوربین
volume|Master volume|صدای کلی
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
empty|Nothing collected yet.|هنوز چیزی برنداشته‌ای.
retry|Retry checkpoint|تلاش دوباره از آخرین ذخیره
dead|It kept you|گرفتارت کرد
advice|Break its line of sight before hiding. Crouch and turn off your light to slip away.|قبل از پنهان شدن از دیدش خارج شو. بنشین و چراغ را خاموش کن تا متوجهت نشود.
saved|Checkpoint saved|بازی ذخیره شد
offline|Ready offline|آمادهٔ بازی آفلاین
nosave|Local storage unavailable. Keep this tab open.|ذخیره‌سازی در دسترس نیست. این صفحه را باز نگه دار.
loadfail|Could not load the game. Check WebGL 2 and the downloaded files.|بازی بارگذاری نشد. پشتیبانی از وب‌جی‌ال ۲ و فایل‌های دانلودشده را بررسی کن.
help|Controls|راهنمای بازی
guide|Move with the left stick and drag to look. Aim and tap the hand to interact. Tap sprint or crouch to toggle. Film clues with the camera. Review evidence in the journal. If you’re followed, break line of sight before hiding.|با اهرم سمت چپ حرکت کن و با کشیدن انگشت اطراف را ببین. نشانه را روی وسیله بگیر و دکمهٔ دست را بزن. برای دویدن یا نشستن یک بار بزن. از سرنخ‌ها فیلم بگیر و در دفترت مرورشان کن. اگر تعقیبت کردند، قبل از پنهان شدن از دیدشان خارج شو.
keys|WASD move · Drag or arrows look · E use · Shift sprint · C crouch · F light · R record · I journal · Esc pause|حرکت WASD · نگاه با کشیدن یا جهت‌ها · تعامل E · دویدن Shift · نشستن C · چراغ F · ضبط R · کیف I · توقف Esc
tip|Left stick to move  ·  Drag to look  ·  Hand to interact|اهرم چپ برای حرکت · کشیدن برای نگاه · دست برای تعامل
tipPC|WASD to move  ·  Drag to look  ·  E to interact|حرکت WASD · کشیدن برای نگاه · تعامل E
credit|2007 Studio|ساخته استودیو ۲۰۰۷
ultra|Ultra|فوق‌العاده
resolution|Render resolution|وضوح تصویر
preset|Match quality|طبق کیفیت
native|Native|وضوح نمایشگر
adaptive|Dynamic resolution|تنظیم خودکار وضوح
stats|Show resolution and FPS|نمایش وضوح و نرخ فریم
rotate|Turn your device sideways|گوشی را افقی بگیر
with|Built with Three.js · Sound and art created with OpenAI tools|ساخته‌شده با Three.js · صدا و تصویر با ابزارهای OpenAI
end|The promise is broken|قول شکسته شد
after|The stream ended at 00∶03. A new viewer has joined.|پخش زنده ساعت ۰۰∶۰۳ تمام شد. یک بینندهٔ تازه وارد شد.
ch1|I    Arrival|۱    ورود
ch2|II    Something is wrong|۲    یک جای کار می‌لنگد
ch3|III    Alone|۳    تنها
ch4|IV    The villa’s secret|۴    راز ویلا
ch5|V    Midnight|۵    نیمه‌شب
obj0|Open the iron gate.|درِ آهنی حیاط را باز کن.
obj1|Go up the path and open the front door.|مسیر سنگی را دنبال کن و درِ ویلا را باز کن.
obj2|Back right kitchen · Check the drawer.|کشوی آشپزخانه، آخر راهرو سمت راست
obj3|Take the right stairs down. Fit the fuse on the back wall.|از پله‌های سمت راست پایین برو. جعبه‌فیوز روی دیوار پشتی است.
obj4|Set up the camera in the lounge or dining room.|دوربین را در پذیرایی یا ناهارخوری بگذار.
obj5|Film the family portrait behind the main stairs.|از عکس خانوادگی پشت راه‌پلهٔ اصلی فیلم بگیر.
obj6|Meet Arman at the front door.|دم درِ ورودی پیش آرمان برو.
obj7|Upstairs, search the drawer in the front left bedroom.|برو طبقهٔ بالا. کشوی اتاق جلویی سمت چپ را بگرد.
obj8|Unlock the attic stairwell on the right, upstairs.|طبقهٔ بالا، سمت راست، قفل درِ زیرشیروانی را باز کن.
obj9|Film the black plate at the far end of the attic.|از صفحهٔ سیاه ته زیرشیروانی فیلم بگیر.
obj10|Enter the three counts opposite the basement fuse box.|سه عدد را روی قفل روبه‌روی جعبه‌فیوز زیرزمین بزن.
obj11|Watch the screen. Take the reel.|پرده را نگاه کن. حلقهٔ فیلم را بردار.
obj12|Load the reel at your camera case.|حلقهٔ فیلم را کنار کیف دوربین جا بزن.
obj13|Run out the front door. Get to the car!|از درِ اصلی بزن بیرون. خودت را به ماشین برسان!
salon|Lounge|پذیرایی
dining|Dining room|ناهارخوری
open|Open|باز کردن
shut|Close door|بستن در
gate|Iron gate|در آهنی
entry|Front door|در ورودی
door|Door|در
attic|Attic|زیرشیروانی
vault|Projection room|اتاق نمایش
locked|The keyhole is shaped like a camera.|سوراخ قفل شبیه دوربین است.
sealed|There is no handle on this side anymore.|دستگیرهٔ این طرف در ناپدید شده.
shutCabinet|Close cabinet|بستن کابینت
cabinet|Open cabinet|باز کردن کابینت
rule|A loose page|برگ جداشده
ruleText|Mother kept the wardrobe doors oiled. When the Witness came looking, we put out the lamp and slipped inside. If she saw where we hid, even the strongest lock could not keep her out.|مادر همیشه لولای در کمدها را روغن می‌زد. وقتی شاهد به دنبالمان می‌آمد چراغ را خاموش می‌کردیم و آرام توی کمد می‌رفتیم. اگر می‌دید کجا پنهان شدیم، محکم‌ترین قفل هم مانعش نمی‌شد.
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
unsafe|Lose her first.|اول گمش کن.
lookTray|Examine the tray|بررسی سینی
noPaper|Me — Nothing in the developer. Just my reflection.|من — توی محلول ظهور چیزی نیست. فقط بازتاب خودمه.
pressReply|Me — That shutter was behind me.|من — صدای شاتر از پشت سرم اومد.
pressStill|Me — That’s the wardrobe behind me.|من — این همون کمدیه که پشت سرمه.
gramophone|Play the record|پخش صفحه
spinning|Record playing|در حال پخش صفحه
musicFirst|Me — That tune carries right down the stairs.|من — صدای این آهنگ تا پایین پله‌ها می‌ره.
musicSecond|Me — Let her follow the music. I need to move.|من — بذار دنبال صدا بیاد. باید از اینجا برم.
bird|Wind the music box|کوک کردن جعبهٔ موسیقی
birdSong|Me — I know this tune. Mum used to hum it.|من — این آهنگ رو بلدم. مامانم همیشه زمزمه‌اش می‌کرد.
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
needFuse|One fuse is missing. Check the kitchen.|یک فیوز کم است. آشپزخانه را بگرد.
otherBase|Camera set up in|محل دوربین
ready|The backup camera is running.|دوربین دوم در حال ضبط است.
talk|Talk to Arman|صحبت با آرمان
portrait|Family portrait|عکس خانوادگی
recording|Recording|در حال ضبط
recordhint|Keep the subject in frame.|قاب دوربین را ثابت نگه دار.
press|Newspaper clipping|بریدهٔ روزنامه
pressText|October 1927. Photographer Davoud Nouri disappeared during a screening in his home. “He promised he’d film until sunrise,” said his daughter Mina. She waited at the door until dawn. Police found the projector still running. In every frame, an empty chair.|مهر ۱۳۰۶. داوود نوری، عکاس، هنگام نمایش فیلم در خانه‌اش ناپدید شد. مینا، دخترش، گفت «قول داده بود تا صبح فیلم بگیرد.» تا سپیده‌دم دمِ در منتظر ماند. وقتی پلیس رسید، دستگاه نمایش هنوز روشن بود. در تمام قاب‌ها فقط یک صندلی خالی دیده می‌شد.
portraitText|Davoud and Mina, 1927. Mina wrote on the back, “There were only two of us.” In the recording a third face turns towards Arman.|داوود و مینا، ۱۳۰۶. مینا پشت عکس نوشته «فقط ما دو نفر بودیم.» توی فیلم، صورت سومی به طرف آرمان می‌چرخد.
still|Davoud and Mina, 1927. Is that a shadow between them?|داوود و مینا، ۱۳۰۶. آن لکهٔ بینشان سایه است؟
fuse|Ceramic fuse|فیوز سرامیکی
key|Attic key|کلید زیرشیروانی
letter|Mina’s letter|نامهٔ مینا
letterText|Father called her the Witness. Make a promise on camera and she’ll hold you to it. I hid his last reel in the basement. This key opens the attic. Film the black glass there. Count each group of scratches from the left to get the screening room code. — Mina|پدر اسمش را گذاشته بود «شاهد». اگر جلوی دوربین قولی بدهی، نمی‌گذارد زیرش بزنی. آخرین فیلم پدر را در زیرزمین پنهان کردم. این کلیدِ زیرشیروانی است. از شیشهٔ سیاه آنجا فیلم بگیر. خط‌های هر دسته را از چپ به راست بشمار تا رمز اتاق نمایش را پیدا کنی. — مینا
plate|Glass negative|نگاتیو شیشه‌ای
transcribe|Trace the scratches|رونویسی خط‌ها
plateText|Still frame from the attic. Count the scratches in each group, from left to right.|یک قاب از فیلم زیرشیروانی. خط‌های هر دسته را از چپ به راست بشمار.
reel|The last reel|آخرین حلقهٔ فیلم
reelText|Mina, in the last frame. “Father kept his word. So she kept him. Run this film through the camera you made your promise to. Look into the lens and take it back. The moment the door opens, run.”|مینا، در آخرین قاب. «پدر سر قولش ماند. شاهد هم او را پیش خودش نگه داشت. این فیلم را با همان دوربینی پخش کن که جلویش قول دادی. توی لنز نگاه کن و قولت را پس بگیر. تا در باز شد، فرار کن.»
wrong|The latch did not move.|زبانه تکان نخورد.
dial|Enter three digits|سه رقم وارد کن
ghost|The Witness|شاهد
intro0|Me — We’re live. One more turn and you’ll see the villa.|من — بچه‌ها، لایو شروع شد. این پیچ رو رد کنیم ویلا رو می‌بینین.
intro1|Arman — Tell me that bit about twenty-four hours was a joke.|آرمان — بگو اون بیست‌وچهار ساعت رو شوخی کردی.
intro2|Me — Remember our first stream? Just you, me and your mum watching.|من — اولین لایومون یادته؟ فقط من و تو بودیم و مامانت که نگامون می‌کرد.
intro3|Arman — She still watches. She made me promise to bring you home.|آرمان — هنوزم می‌بینه. ازم قول گرفته سالم برت گردونم.
intro4|Me — A full day inside. No stepping out till tomorrow night. I promise.|من — یه شبانه‌روز اون تو می‌مونم. تا فردا شب بیرون نمیام. قول می‌دم.
intro5|Arman — There. Top window. Did you see that light go out?|آرمان — اونجا رو. پنجرهٔ بالایی. دیدی چراغش خاموش شد؟
chat0|Arman — Leave the gate open, will you?|آرمان — در رو باز بذار، باشه؟
gateReply|Me — You can still wait in the car.|من — هنوزم می‌تونی تو ماشین بمونی.
gateEnd|Arman — If that door shuts, I want to be on your side of it.|آرمان — اگه اون در بسته شد، می‌خوام این طرفش کنار تو باشم.
paperAsk|Me — His daughter waited by the door till morning.|من — دخترش تا صبح دم در منتظرش موند.
paperAnswer|Arman — My mum used to do that. Left the hall light on.|آرمان — مامانم هم همین‌طوری بود. چراغ راهرو رو روشن می‌ذاشت.
paperPromise|Arman — If we lose each other, meet me at the car.|آرمان — اگه همدیگه رو گم کردیم، پای ماشین می‌بینمت.
secondCamera|Arman — Where do you want the wide shot?|آرمان — نمای باز رو کجا بگیریم؟
frameAnswer|Me — Somewhere we can see who comes down those stairs.|من — یه جایی که ببینیم کی از اون پله‌ها میاد پایین.
chat1|Arman — No power. Check the kitchen for a spare fuse.|آرمان — برق نداریم. ببین تو آشپزخونه فیوز یدکی هست؟
fuseFound|Me — Got one. Where’s the box?|من — پیدا کردم. جعبه‌فیوز کجاست؟
fuseReply|Arman — The basement. I’ll come down with you.|آرمان — زیرزمینه. منم باهات میام.
chat2|Arman — Hold still. Listen to the floor above us.|آرمان — وایسا. گوش کن ببین از بالا چی میاد.
stepsReply|Me — We stopped walking. It didn’t.|من — ما که وایسادیم. اون هنوز داره راه می‌ره.
stepsEnd|Arman — Let’s get the second camera up.|آرمان — بیا دوربین دوم رو راه بندازیم.
chat3|Arman — Face detection just picked up three people.|آرمان — دوربین سه تا صورت تشخیص داده.
portraitReply|Me — Where?|من — کجا؟
portraitEnd|Arman — In that photo behind the stairs. Zoom in.|آرمان — توی اون عکس پشت پله‌ها. از نزدیک بگیر.
panic|Arman — She turned to look at me. Meet me at the door. Now.|آرمان — برگشت نگام کرد. بیا دم در. همین الان.
go0|Arman — She used my mum’s voice. She said to leave you here.|آرمان — با صدای مامانم گفت بذارم اینجا بمونی.
go1|Me — Arman, I promised everyone. Just give me a minute.|من — آرمان، به همه قول دادم. فقط یه دقیقه بهم وقت بده.
go2|Arman — I made a promise too. I’ll keep the engine running.|آرمان — منم قول دادم. ماشین رو روشن نگه می‌دارم.
alone|Me — Arman? The handle’s gone.|من — آرمان؟ دستگیره نیست.
aloneReply|Me — That noise again. The bedroom just above me.|من — باز همون صدا. از اتاق خواب بالای سرمه.
letterReply|Me — Mina hid the key here. She knew someone would come.|من — مینا کلید رو اینجا قایم کرده. می‌دونسته یکی میاد.
atticWhisper|The Witness — How long did you promise?|شاهد — قول دادی چقدر بمونی؟
counts|Me — Three groups. Left to right. That’s the lock downstairs.|من — سه دسته خط، از چپ به راست. رمز قفل پایینه.
chairReply|Me — That’s the same chair.|من — این همون صندلیه.
lastFilm|Me — She left me a way out. I need our camera.|من — مینا یه راه فرار برام گذاشته. باید برگردم پیش دوربینمون.
vow|Me — I take it back. I’m going home.|من — قولم رو پس می‌گیرم. دارم می‌رم خونه.
out0|Me — Drive, Arman. Don’t look back.|من — برو آرمان. پشت سرت رو نگاه نکن.
out1|Arman — You ended the stream, right?|آرمان — لایو رو قطع کردی، دیگه؟
out2|Me — Yeah. Why are people still joining?|من — آره. پس چرا هنوز دارن میان توی لایو؟
out3|The Witness — You promised.|شاهد — قول دادی.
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
