const lines = `
padlock|Locked|قفل است
stepBack|Step clear of the door.|از جلوی در کنار برو.
needCode|The lock has three numbers.|قفل سه رقمی است.
unlock|Unlock|باز کردن قفل
enterCode|Enter code|وارد کردن رمز
movingDoor|Door in motion|در دارد حرکت می‌کند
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
opacity|Control opacity|وضوح دکمه‌ها
sensitivity|Look padSize|Touch control size|اندازهٔ دکمه‌های لمسی
opacity|Control opacity|وضوح دکمه‌ها
sensitivity|حساسیت چرخش دوربین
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
advice|Break its line of sight before hiding. Crouch and turn off your light to slip away.|اول از جلو چشمش دور شو. بعد چراغو خاموش کن، بشین و یه جا قایم شو.
saved|Checkpoint saved|بازی ذخیره شد
offline|Ready offline|آمادهٔ بازی آفلاین
nosave|Local storage unavailable. Keep this tab open.|ذخیره‌سازی در دسترس نیست. این صفحه را باز نگه دار.
loadfail|Could not load the game. Check WebGL 2 and the downloaded files.|بازی بارگذاری نشد. پشتیبانی از وب‌جی‌ال ۲ و فایل‌های دانلودشده را بررسی کن.
help|Controls|راهنمای بازی
guide|Move with the left stick and drag to look. Aim and tap the hand to interact. Tap sprint or crouch to toggle. Film clues with the camera. Review evidence in the journal. If you’re followed, break line of sight before hiding.|با اهرم سمت چپ حرکت کن و با کشیدن انگشت اطراف را ببین. نشانه را روی وسیله بگیر و دکمهٔ دست را بزن. برای دویدن یا نشستن یک بار بزن. از سرنخ‌ها فیلم بگیر و در دفترت مرورشان کن. اگر تعقیبت کردند، قبل از پنهان شدن از دیدشان خارج شو.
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
needFuse|A fuse is missing.|جای یکی از فیوزها خالی است.
otherBase|Camera set up in|محل دوربین
ready|The backup camera is running.|دوربین دوم در حال ضبط است.
talk|Talk to Arman|صحبت با آرمان
portrait|Family portrait|عکس خانوادگی
recording|Recording|در حال ضبط
recordhint|Keep the subject in frame.|قاب دوربین را ثابت نگه دار.
press|Newspaper clipping|بریدهٔ روزنامه
pressText|October 1927. The inquest into the fire at Nouri Studio has reopened. A neighbour heard a woman beating on the cellar door long after the photographer told the firemen his wife was away. Davoud Nouri has since disappeared. His daughter Mina is staying with relatives.|مهر ۱۳۰۶. تحقیق دربارهٔ آتش‌سوزی عکاسخانهٔ نوری از سر گرفته شد. داوود نوری به مأموران اطفائیه گفته بود همسرش در سفر است. یکی از همسایگان می‌گوید پس از رسیدن مأموران هنوز صدای زنی را می‌شنیده که به درِ زیرزمین می‌کوبیده. از داوود نوری خبری در دست نیست. مینا، دختر خانواده، نزد بستگانش به سر می‌برد.
portraitText|Davoud and Mina, 1927. The shape between them only appears on video. Arman was standing just where she looked.|داوود و مینا، ۱۳۰۶. توی عکس بینشان خالی است. فقط توی فیلم می‌شود صورت زن را دید. نگاهش درست به جایی است که آرمان ایستاده بود.
still|Davoud and Mina, 1927. Is that a shadow between them?|داوود و مینا، ۱۳۰۶. آن لکهٔ بینشان سایه است؟
fuse|Ceramic fuse|فیوز سرامیکی
key|Attic key|کلید زیرشیروانی
letter|Mina’s letter|نامهٔ مینا
letterText|Dear Aunt, I found Mother’s things behind the glass plates. Father locked the screening room again. I copied his combination onto a spoiled negative upstairs. The key is yours. If he comes back, please take me away before he finds the film. Mina|خاله جان، وسایل مادر را پشت شیشه‌های عکاسی پیدا کردم. پدر باز اتاق نمایش را قفل کرده. رمزش را روی یکی از نگاتیوهای خرابِ زیرشیروانی خط انداختم. کلید را برایت گذاشتم. اگر پدر برگشت، قبل از اینکه فیلم را پیدا کند بیا دنبالم. مینا
plate|Glass negative|نگاتیو شیشه‌ای
transcribe|Trace the scratches|رونویسی خط‌ها
plateText|Three groups of cuts under the silver coating. The light picks them up at an angle.|زیر لایهٔ نقره سه دسته خراش افتاده. نور که کج می‌تابد، پیدایشان می‌شود.
reel|The last reel|آخرین حلقهٔ فیلم
reelText|Davoud’s last take. Through the smoke he holds the door closed. “I promise I’ll open it as soon as the film runs out.” The strip loops back on itself. From behind the door Rana knocks twice. The second camera catches the same two knocks, here and now.|آخرین برداشت داوود. از لای دود پیداست که در را محکم گرفته. «قول می‌دم تا فیلم تموم شد در رو باز کنم.» دو سر فیلم را به هم چسبانده‌اند. رعنا از پشت در دو بار می‌کوبد. همین حالا صدای همان دو ضربه از دوربین دوم می‌آید.
wrong|The latch did not move.|زبانه تکان نخورد.
dial|Enter three digits|سه رقم وارد کن
ghost|The Witness|شاهد
intro0|Me — We’re live. Can you hear the rain over the engine?|من — صدام میاد بچه‌ها؟ این‌قدر بارون میاد که صدای موتور رو هم نمی‌شنوم.
intro1|Arman — {name}, I agreed to one night. Where did twenty-four hours come from?|آرمان — {name}، قرارمون یه شب بود. بیست‌وچهار ساعت رو از کجا آوردی؟
intro2|Me — You still owe me for our first stream. Your mum was our only viewer.|من — لایو اولمون یادت رفته؟ اگه مامانت نمی‌اومد یه نفرم نگاهمون نمی‌کرد.
intro3|Arman — She called twice on the way. I told her I’d get you home safe.|آرمان — تو راه دو بار زنگ زده. بهش گفتم خودم سالم می‌رسونمت خونه.
intro4|Me — You heard it here. I won’t leave the villa for a whole day. I promise.|من — بچه‌ها، همه شنیدین دیگه. تا فردا همین موقع پامو از ویلا بیرون نمی‌ذارم. قول می‌دم.
intro5|Arman — {name}, keep an eye on the round window.|آرمان — {name}، حواست به اون پنجره گِرده باشه.
chat0|Arman — Leave the gate open, will you?|آرمان — درو نبندیا، باشه؟
gateReply|Me — You can still wait in the car.|من — هنوزم می‌تونی تو ماشین بمونی.
gateEnd|Arman — If that door shuts, I want to be on your side of it.|آرمان — اگه بازم در قفل شد چی؟ می‌خوام این‌ورش پیش تو باشم.
paperAsk|Me — He told the firemen she wasn’t even here.|من — به مأمورا گفته زنش اصلاً اینجا نبوده.
paperAnswer|Arman — Then who was knocking when they got here?|آرمان — پس وقتی رسیدن کی داشته به در می‌کوبیده؟
paperPromise|Arman — If we lose each other, meet me at the car.|آرمان — اگه همدیگه رو گم کردیم، بیا دم ماشین.
secondCamera|Arman — Where do you want the wide shot?|آرمان — دوربین دومو کجا بذارم؟
frameAnswer|Me — Somewhere we can see who comes down those stairs.|من — یه جایی که ببینیم کی از اون پله‌ها میاد پایین.
chat1|Arman — The lights are dead. Think they kept a spare fuse?|آرمان — هیچی روشن نمی‌شه. فکر می‌کنی فیوز یدکی داشته باشن؟
fuseFound|Me — Got one. Where’s the box?|من — پیدا کردم. جعبه‌فیوز کجاست؟
fuseReply|Arman — I saw thick cables going downstairs. Let’s follow them.|آرمان — اون سیمای کلفتو دیدی؟ می‌رفتن پایین. بیا ببینیم کجا می‌رن.
chat2|Arman — Hold still. Listen to the floor above us.|آرمان — وایسا. گوش کن ببین از بالا چی میاد.
stepsReply|Me — We stopped walking. It didn’t.|من — آرمان، ما دوتا که وایسادیم… پس این صدای پای کیه؟
stepsEnd|Arman — Let’s get the second camera up.|آرمان — بیا دوربین دوم رو راه بندازیم.
chat3|Arman — Face detection just picked up three people.|آرمان — صبر کن… چرا دور سه تا صورت کادر کشیده؟
portraitReply|Me — Where?|من — کجا؟
portraitEnd|Arman — The family picture. Hold the camera still.|آرمان — توی عکس خانوادگی. دوربین رو ثابت نگه دار.
hello|Me — Hey, everyone! We finally made it. That’s the villa right behind me.|من — بچه‌ها چطورین؟ بالاخره رسیدیم! اینم همون ویلایی که قولشو داده بودیم.
challenge|Arman — We’re staying till morning. Let’s see if the stories check out.|آرمان — قراره تا صبح اینجا بمونیم. ببینیم این چیزایی که می‌گن راسته یا نه.
who|Me — Arman… who opened that door?|من — آرمان… اون درو کی باز کرد؟
denial|Me — What the hell was that? No… I’m seeing things.|من — این دیگه چی بود؟… نه، فکر کنم توهم زدم.
panic|Arman — {name}! She looked straight at me. I’m going outside.|آرمان — {name}، زل زد تو چشمام! من دارم می‌رم بیرون.
go0|Arman — Give me your hand. Look at me! I’m not going back in there.|آرمان — دستتو بده. منو نگاه کن! به خدا دیگه پامو اون تو نمی‌ذارم.
go1|Me — The backup is still running. Give me a minute to get it.|من — دوربین دوم هنوز روشنه. یه دقیقه وایسا برش دارم.
go2|Arman — Leave it, {name}. I’ll get the car started. Come straight out.|آرمان — ولش کن، {name}، تو رو خدا! من ماشینو روشن می‌کنم، تو هم زود بیا.
alone|Me — Arman? The handle’s gone.|من — آرمان؟ دستگیره نیست.
aloneReply|Me — There’s a name scratched into the lock. Mina.|من — یه اسمی رو قفل کَندن… مینا.
letterReply|Me — This was meant for her aunt. It never left the house.|من — نامه رو واسه خاله‌ش نوشته. پس چرا هنوز اینجاست؟
atticWhisper|The Witness — How long did you promise?|شاهد — قول دادی چقدر بمونی؟
counts|Me — Three groups, just like the wheels on that lock.|من — سه دسته‌ست. قفل هم سه تا چرخ داشت.
chairReply|Me — That’s the same chair.|من — این همون صندلیه.
lastFilm|Me — Our camera’s picking up the knocking. I need to see what’s there.|من — صدای در زدن از دوربین خودمون میاد. باید ببینم چی ضبط کرده.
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
aside6|Did the picture just move?|تابلوئه تکون خورد یا من خستم؟
aside7|Turn the torch back this way|یه لحظه نور بنداز این‌ور
aside8|Anyone else recording this?|کسی داره اسکرین رکورد می‌گیره؟
aside9|My dog just started growling|سگم داره به گوشی غُر می‌زنه
aside10|Please tell me Arman’s watching too|تو رو خدا بگین آرمانم تو لایوه
aside11|Was that a woman crying?|یه خانوم داشت گریه می‌کرد؟
aside12|I can hear her in my left ear|صداش تو گوش چپمه
aside13|My screen froze. Are you okay?|تصویر من پرید. خوبی؟
aside14|You can break a promise. Just run.|قولو بی‌خیال، فقط بدو
aside15|I swear she knows where you are|به خدا می‌دونه کجایی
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
fromLeft|The notches read from left to right.|خط‌ها را از چپ به راست می‌خواندند.
fromRight|The emulsion faces away. Read the groups from right to left.|روی شیشه به سمت دیوار است. دسته‌ها را از راست به چپ بخوان.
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
