const lines = `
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
subtitles|Subtitles|زیرنویس
gentle|Reduce flashes and camera motion|کاهش چشمک و لرزش دوربین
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
guide|Move with the left stick. Drag to look. Aim at an object and tap the hand. Tap sprint or crouch to toggle. Record to reveal traces. The bag holds evidence and objectives.|با اهرم سمت چپ حرکت کن. برای نگاه کردن انگشتت را بکش. نشانه را روی شیء بگیر و دکمهٔ دست را بزن. برای دویدن یا نشستن یک بار بزن. با فیلم‌برداری ردها را ببین. سرنخ‌ها و هدفت در کیف هستند.
keys|WASD move · Drag or arrows look · E use · Shift sprint · C crouch · F light · R record · I journal · Esc pause|حرکت WASD · نگاه با کشیدن یا جهت‌ها · تعامل E · دویدن Shift · نشستن C · چراغ F · ضبط R · کیف I · توقف Esc
tip|Left stick to move  ·  Drag to look  ·  Hand to interact|اهرم چپ برای حرکت · کشیدن برای نگاه · دست برای تعامل
tipPC|WASD to move  ·  Drag to look  ·  E to interact|حرکت WASD · کشیدن برای نگاه · تعامل E
credit|A game by 2007 Studio|ساختهٔ استودیو ۲۰۰۷
with|Built with Three.js · Sound and art created with OpenAI tools|ساخته‌شده با Three.js · صدا و تصویر با ابزارهای OpenAI
end|The promise is broken|قول شکسته شد
after|The stream ended at 00∶03. A new recording has started in the back seat.|پخش زنده ساعت ۰۰∶۰۳ تمام شد. ضبط تازه‌ای از صندلی عقب شروع شده است.
ch1|I    Arrival|۱    ورود
ch2|II    Something is wrong|۲    یک جای کار می‌لنگد
ch3|III    Alone|۳    تنها
ch4|IV    The villa’s secret|۴    راز ویلا
ch5|V    Midnight|۵    نیمه‌شب
obj0|Open the iron gate and enter the courtyard.|در آهنی را باز کن و وارد حیاط شو.
obj1|Open the villa’s front door.|در ورودی ویلا را باز کن.
obj2|Find a spare fuse in the kitchen drawer, back right.|فیوز یدکی را از کشوی آشپزخانه در انتهای سمت راست بردار.
obj3|Take the right stairs from the back hall to the basement breaker.|از انتهای راهرو، پله‌های راست را پایین برو و برق را وصل کن.
obj4|Set up at the equipment case in the front lounge or dining room.|کیف تجهیزات را در پذیرایی یا ناهارخوری جلوی ویلا باز کن.
obj5|Record the portrait behind the main staircase in the back hall.|از عکس پشت راه‌پلهٔ اصلی در انتهای راهرو فیلم بگیر.
obj6|Meet Arman by the front door.|کنار در ورودی به آرمان برس.
obj7|Search the master bedroom drawer. Upstairs, front left.|کشوی اتاق‌خواب اصلی در سمت چپِ جلوی طبقهٔ بالا را بگرد.
obj8|Unlock the attic stairs on the right, upstairs.|قفل راه‌پلهٔ زیرشیروانی در سمت راست طبقهٔ بالا را باز کن.
obj9|Film the attic plate. Count each group from left to right.|از صفحهٔ زیرشیروانی فیلم بگیر. خط‌ها را از چپ به راست بشمار.
obj10|Use the three counts on the basement vault, opposite the breaker.|سه عدد را روی قفل اتاق مخفی زیرزمین، روبه‌روی جعبه‌فیوز، وارد کن.
obj11|Inspect the projector in the hidden screening room.|دستگاه نمایش را در اتاق مخفی بررسی کن.
obj12|Load the reel at your camera case.|حلقه را در دوربین خودت بگذار.
obj13|Run through the front door and gate to the car!|از در اصلی و حیاط رد شو و به ماشین برس!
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
cabinet|Open cabinet|باز کردن کابینت
rule|A loose page|برگ جداشده
ruleText|Mother kept the wardrobe doors oiled. When the Witness came looking, we put out the lamp and slipped inside. If she saw where we hid, even the strongest lock could not keep her out.|مادر همیشه لولای در کمدها را روغن می‌زد. وقتی شاهد به دنبالمان می‌آمد چراغ را خاموش می‌کردیم و آرام توی کمد می‌رفتیم. اگر می‌دید کجا پنهان شدیم، محکم‌ترین قفل هم مانعش نمی‌شد.
drawer|Open drawer|باز کردن کشو
push|Push drawer in|بستن کشو
wardrobe|Hide in wardrobe|پنهان شدن داخل کمد
bed|Hide under bed|پنهان شدن زیر تخت
leave|Leave hiding place|بیرون آمدن
tv|Switch on television|روشن کردن تلویزیون
static|The cable’s cut. Why is it still warm?|سیم قطع شده. پس چرا هنوز گرمه؟
breaker|Repair breaker|تعمیر جعبه‌فیوز
on|The circuit is live.|برق وصل است.
setup|Set up camera|آماده کردن دوربین
splice|Thread film and end stream|وصل کردن فیلم و پایان پخش
needPower|The sockets are dead. Find the breaker.|پریزها برق ندارند. جعبه‌فیوز را پیدا کن.
needFuse|One fuse is missing. Check the kitchen.|یک فیوز کم است. آشپزخانه را بگرد.
ready|The backup camera is running.|دوربین دوم در حال ضبط است.
talk|Talk to Arman|صحبت با آرمان
portrait|Family portrait|عکس خانوادگی
recording|Recording|در حال ضبط
recordhint|Turn on the camera and keep the frame steady.|دوربین را روشن کن و قاب را ثابت نگه دار.
press|Newspaper clipping|بریدهٔ روزنامه
pressText|October 1927. Local photographer Davoud Nouri vanished during a private screening. His daughter Mina says he had promised to keep the camera rolling until sunrise. Police found an empty chair and a reel that ran for twenty-four hours.|مهر ۱۳۰۶. داوود نوری، عکاس محلی، حین نمایش خصوصی فیلم ناپدید شد. دخترش مینا می‌گوید پدرش قول داده بود تا طلوع آفتاب فیلم بگیرد. پلیس فقط یک صندلی خالی و یک حلقه فیلم بیست‌وچهارساعته پیدا کرد.
portraitText|Davoud and Mina, 1927. On the back, in pencil, “Only the two of us were there.” The bandaged woman is moving in the recording.|داوود و مینا، ۱۳۰۶. پشت عکس با مداد نوشته‌اند «فقط ما دو نفر آنجا بودیم.» زنِ باندپیچ در فیلم حرکت می‌کند.
still|Davoud and Mina, 1927. A faint shape stands between them.|داوود و مینا، ۱۳۰۶. سایه‌ای کم‌رنگ بین آن دو ایستاده است.
fuse|Ceramic fuse|فیوز سرامیکی
key|Attic key|کلید زیرشیروانی
letter|Mina’s letter|نامهٔ مینا
letterText|Father called her the Witness. She lives in promises made before a lens. She took his face first. I hid his last film in the basement. Use this key upstairs. Only a recording can see the three groups on the attic plate. Count the marks from left to right to open the screening room. — Mina|پدر اسمش را «شاهد» گذاشته بود. او در قول‌هایی زنده است که جلوی دوربین می‌دهیم. اول صورت پدر را گرفت. آخرین فیلمش را در زیرزمین پنهان کردم. با این کلید به زیرشیروانی برو. سه دسته خط روی صفحه فقط در فیلم دیده می‌شوند. آن‌ها را از چپ به راست بشمار تا اتاق نمایش باز شود. — مینا
plate|Glass negative|نگاتیو شیشه‌ای
plateText|Still frame from the attic. Count the scratches in each group, from left to right.|یک قاب از فیلم زیرشیروانی. خط‌های هر دسته را از چپ به راست بشمار.
reel|The last reel|آخرین حلقهٔ فیلم
reelText|Mina’s voice, barely audible. “I threaded his last reel through the camera. Father looked into the lens and took back his promise. The door opened. He was halfway to the car when I remembered the promise he made me.”|صدای مینا به‌سختی شنیده می‌شود. «آخرین حلقه را توی دوربین گذاشتم. پدر توی لنز نگاه کرد و قولش را پس گرفت. در باز شد. نصف راه ماشین را رفته بود که یاد قولی افتادم که به من داده بود.»
wrong|The latch did not move.|زبانه تکان نخورد.
dial|Enter three digits|سه رقم وارد کن
ghost|The Witness|شاهد
intro0|Me — We’re live. Twenty-four hours in the Nouri villa. Just me and this camera.|من — لایو شروع شد. بیست‌وچهار ساعت توی ویلای نوری. فقط من و این دوربین.
intro1|Arman — Hey. Look at me for a second. If I say run, you run. Promise?|آرمان — هی، یه لحظه منو نگاه کن. اگه گفتم بدو، می‌دوی. قول می‌دی؟
intro2|Me — I promise. Now say hi. They think I came alone.|من — قول می‌دم. حالا یه سلامی بکن. فکر می‌کنن تنها اومدم.
intro3|Arman — You told them you’d stay till tomorrow? You didn’t tell me.|آرمان — به اینا گفتی تا فردا می‌مونی؟ به من که نگفته بودی.
intro4|Me — You heard me, chat. Whatever happens, I’m staying. I give you my word.|من — شنیدین بچه‌ها؟ هر اتفاقی بیفته می‌مونم. قول می‌دم.
intro5|Arman — That’s two promises. Which one are you going to break?|آرمان — شد دو تا قول. کدومشو می‌خوای بشکنی؟
chat0|Arman — The chain’s already off. I checked it this morning. It was padlocked.|آرمان — زنجیرش بازه. صبح خودم دیدم قفل داشت.
chat1|Arman — Try the kitchen drawer for a fuse. I’ll bring the cases in.|آرمان — کشوی آشپزخونه رو بگرد، شاید فیوز پیدا کنی. من کیف‌ها رو میارم.
chat2|Arman — Stop walking a second. Hear that? One more step after yours.|آرمان — یه لحظه وایسا. شنیدی؟ بعد از قدم تو یکی دیگه هم اومد.
chat3|Arman — Behind the stairs. The camera found three faces. I only see two.|آرمان — پشت پله‌ها رو ببین. دوربین سه تا صورت پیدا کرده. من دوتا می‌بینم.
panic|Arman — She’s looking straight at me. Meet me at the front door. Now.|آرمان — زل زده به من. بیا دم در ورودی. همین الان.
go0|Arman — Remember the car? I’m saying it now. Run.|آرمان — حرف توی ماشین یادت هست؟ الان دارم می‌گم. بدو!
go1|Me — There are four thousand people watching. I promised them.|من — چهار هزار نفر دارن می‌بینن. بهشون قول دادم.
go2|Arman — You promised me first. I’ll keep the engine running.|آرمان — اول به من قول دادی. ماشینو روشن نگه می‌دارم.
alone|Me — Arman? The handle’s gone cold. Someone’s in the bedroom upstairs.|من — آرمان؟ دستگیره یخ زده. یکی توی اتاق‌خواب بالاست.
vow|Me — I take it back. I’m leaving. Arman, I’m coming!|من — قولمو پس می‌گیرم. دارم می‌رم. آرمان، اومدم!
out0|Me — Drive. Please, just drive.|من — راه بیفت. تو رو خدا فقط برو.
out1|Arman — You kept your promise.|آرمان — سر قولت موندی.
out2|Me — I broke it. I told them I was leaving.|من — نه، شکستمش. بهشون گفتم دارم می‌رم.
out3|The Witness — You kept the first one.|شاهد — به قول اولت وفا کردی.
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
