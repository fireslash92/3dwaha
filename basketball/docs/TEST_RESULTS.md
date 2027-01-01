# سجل الاختبار • 0.10.0

أُجريت الاختبارات محليًا باستخدام Chromium 133.0.6943.0 في Linux وPlaywright Python 1.62.0 ومحاكاة Node. شُغّل ملف index.html المبني، مع تقديم الزمن برمجيًا في الاختبارات الطويلة. لم تُستخدم تغييرات النتيجة لإكمال الحملة.

| الاختبار | النتيجة |
|---|---|
| tests/campaign.py | نجحت الفصول الثمانية من بدء القصة إلى نهاية الكأس عبر 11 محطة. مشى سالم نحو كل هدف واستُخدم E واختيرت الردود وسُجّلت رمية التدريب وأُكملت المباريات. نجحت إعادة التحميل من الخانة الأولى وتبديل الإنجليزية والدقة. |
| tests/sim.cjs | اكتملت 12 مباراة آلية في أربعة أحجام. انتصاران و10 هزائم للاعب المبرمج. ثلاث جولات تدريب منفصلة. ثمانية اتجاهات مع الكرة ودونها، تغيير اليد، العدو والتوقف، الرمي من مسافات متعددة، استرداد الكرة وثلاثة تمريرات. |
| tests/devices.py | لمس افتراضي عبر Chromium. رمية ناجحة عند كل خطوة عرض 30 و60 و120، حركة باللمس، تبديل الاتجاه، قبول دعوة، مغادرة ناصر وعودته، تشغيل الإعادة وتخطيها. جرى إعداد الحالات الفرعية مباشرة. |
| tests/display.py | لقطات 1920×1080 للقائمة والمشهد الافتتاحي والتمرير والدفاع والغبار والليل والخريطة. لم يرصد الاختبار استثناءات JavaScript غير معالجة. |
| العرض الترويجي | 224 إطارًا ملتقطًا من اللعبة مع إدخال مبرمج وتنقّل بين الحارة والمقهى والخضراء وصعراء والملعب، 14 ثانية 1088×612، H.264 وAAC. أُضيفت موسيقى الاستكشاف في المونتاج. |
| tests/tactics.cjs | نجحت حالات المراوغة والحاجز والانطلاق والمنطقة واختيار مسار تمرير وتجارب الرمية الحرة للاعب والخصم والإخفاق والمهلة. |
| tests/version.py | فتح حفظ من النسخة السابقة على نفس المسار، بدء مباراة مخصصة ٥ ضد ٥ بمؤقت ١٠ دقائق، تفعيل المهارة والمنطقة، تسجيل رمية حرة، فتح الإحصائيات ثم تجربة الرجوع التلقائي إلى الملعب الخارجي عند تعطيل WebGL2. لم تُلعب الدقائق العشر كاملة. |
| tests/town.py | دخلت جميع الغرف الاثنتي عشرة عبر نقاط السير، وفتحت الأنشطة ثم عدت إلى كل شارع. جرت تهيئة الانتشار لاختبار كل حي. |
| tests/activities.py | أكملت الأختام الستة والتمرينين بإدخال آلي، واشتريت قميصًا واستأجرت الدراجة وتحققت من الرصيد والقميص الذهبي واستعادة الغرفة بعد التحميل. |
| tests/navigation.py | اختبرت النقر الفعلي على البوابة والباب والنشاط والخروج، ومنع الدخول لحي مقفل، وانتقال الأب من المزرعة للبيت، وعودة سالم للمجلس بعد المباراة. |
| Windows | جُمّع ملف PE32+ x64 بواجهة رسومية. فُحص نوعه واستيراده للمكتبات. لم ينفذ على Windows. |

عولج تكرار رميات الخصم من أسفل السلة، وتداخل شخصيتي الحوار، وقص الكاميرا، وظهور لوحة فارغة في اختبار تبديل الاتجاه قبل استقرار الأبعاد. أُعيدت الاختبارات بعد التعديل. الملفات sim-output.txt وcampaign-run.txt تعرض أمثلة تشغيل، وقد تختلف نتائج الحملة مع العشوائية.

معدلات العرض في اختبار اللمس فواصل زمنية محاكاة. لم تُقاس معدلات الإطارات على GTX 1070 أو الهواتف، ولم تختبر أيدي تحكم فعلية أو Safari أو استهلاك الذاكرة طويل المدى. لم تختبر جميع التفرعات والنهايات ولا صحة اللكنة لدى مستمع محلي.
0.11 Chromium automation: rotation, XP and bench, departures, English, 390x844 viewport, same-path 0.10 migration, custom game, full campaign, district traversal and stamps passed. Node simulation and tactics passed. No physical Windows or iPhone run.
0.12 • Node sim, tactics and bench tests passed. Chromium bench, devices, rotation, version (0.11 same-path migration), campaign passed. Physical iPhone and Windows not tested.
0.13 • 1,600 seeded season cases. Browser campaign, bracket branches, staged tryout results, bench, 5v5 substitution, Arabic and English score ordering, V12 migration and legacy final passed. Chromium mobile viewport only, physical hardware not tested.
0.14 • Chromium campaign, league scenarios, V13 migration, scouting selection, entrance, skip, timer, archive persistence, reduced motion and portrait inspection. Node tests for five opponent behaviors, scoring response, tactics, substitutions and 1600 seeded schedules. Physical hardware untested.
0.15 • Browser campaign, V14 same-path migration, seeded finals both outcomes, replay, reduced motion, saved history and portrait rendering. Node tests cover 15 pairings, 21 scheduled results across seasons, score reversal and dialogue selection. No physical iPhone or Windows verification.
0.16 • Chromium campaign, same-path V15 migration, five story locks, challenge retries, staged stat outcomes for all objectives, save reload, standings and mobile layout passed. Node simulation, tactics, roster, rivalry and league tests passed. No physical Windows or iPhone test.

0.17 • Chromium media, campaign, finals and v16 migration passed. Six club point totals, one reward per interview, archived stats, 390x844 and English checked. No native Windows or physical iPhone run.

0.18 • Chromium tests/cinema.py verified 8–9 to 11–9, replay completion and skip without changing save, Maryam dialogue on a mobile viewport. Campaign, media and finals passed.

0.19 • Chromium tests/academy.py covers two live passes, simulated outcomes, persistent rewards, press queue, 390x844, English and festival. Media, cinema, finals and v18 migration checked. No physical iPhone or Windows test.

0.20 • Chromium tests/youth.py exercises a full simulated game, staged loss, reload, staged championship, 390x844, ceremony replay without another reward and English. Academy, cinema, festival, finals, media, v19 migration and 5v5 simulation passed. Windows and physical iPhone untested.

0.21 • Chromium nights.py covers a full Hamasa simulation, late challenge, duplicate reward protection, staged outcomes for five other districts, mentoring, Arabic phone and English. Navigation, youth, academy, 0.20 migration and 5v5 tests passed. No physical iOS or Windows test.

0.22 • See contact22.json and IMPLEMENTATION22.md. Simulated multi-touch, 10-shot completion, timer expiration, save isolation, v21 migration, night and youth modes tested in Chromium. No Windows or physical iPhone test.

0.23 | Chromium: same spot reply, both outcomes, story save isolation, portrait spot button and shooting target size, 0.22 same-path migration, 5v5 simulation, cinema, controls, arc challenge and story suites passed. Windows and physical iPhone untested.

0.24 | Node triangle24 tests on two difficulty levels and all other CJS suites passed. Chromium triangle24: 2 passes, 1 assist, 2 points. Portrait 390x844 checked. Prior save V23 restored at same origin. Physical devices untested.

0.25 | Chromium relayFull25: completed 2–9, one assist, pennant saved. relay25: exhibition isolation, failed objective, retry, one-time bonus. All CJS tests and district, triangle24, horse23, controls22, devices and prior save migration passed. Physical iPhone and Windows untested.

0.26 | 3D stage. All seven CJS suites passed. All 27 browser suites passed in Chromium with software rendering, 3D active (contact22 needs the game path as argument). Real GPU frame rate, physical phones and Safari untested.

0.27 | Movement and play. All eight CJS suites passed, including the new `tests/moves26.cjs`. All 27 browser suites passed in Chromium with software rendering. `arena` needed a longer screenshot timeout and `relay25` a longer click timeout in this slow renderer (0.26 fails `arena` the same way with the old limit). Suites not touched by the last pump-fake scope fix were not repeated after it. Not tested on a physical phone, Safari or a hardware GPU.

0.28 | Lessons, line-ups and difficulty. All ten CJS suites passed, including `traits28` and `balance`, plus all 28 browser suites with the new `coach28` (Chromium, software rendering). Balance run, 40 games per cell, wins for a beginner / regular / expert script. 1v1: Casual 78/100/100%, Normal 85/85/95%, Competitive 25/90/85%. 3v3: Casual 68/95/100%, Normal 33/48/75%, Competitive 18/58/48%. Scripts stand in for people; no human play-test yet. Not tested on a physical phone, Safari or a hardware GPU.

0.29 | Defense and atmosphere. All eleven CJS suites passed, including the new `defense29` and `balance`, plus all 29 browser suites with the new `atmos29` and two more lessons in `coach28` (Chromium, software rendering). Balance, 40 games per cell, wins for a beginner / regular / expert script in 3v3: Casual 95/95/100%, Normal 55/60/90%, Competitive 13/48/75%. `nights` now waits for the end of the match: a tie that went to overtime could outlast its fixed budget in under 1% of runs, in 0.28 too. The caller's lines were checked with a speech recogniser, not by a listener. Not tested on a physical phone, Safari or a hardware GPU.

0.30 | Two players and daily goals. All twelve CJS suites and all 30 browser suites passed (Chromium, software rendering), including `duo30.cjs` and `duo30.py`. With the same simple script on both sides, player 1 won 61/50/43% of 1v1, 2v2 and 3v3 matches, inside the 30–70% band the suite allows. Solo balance is unchanged from 0.29. The second player was tested with simulated keys; gamepad input has no automated test. Not tested on a physical phone, Safari or a hardware GPU.

0.31 | Anime look. All twelve CJS suites and all 31 browser suites passed (Chromium, software rendering), including the new `anime31`. `campaign` ran past its 170 s limit beside two other suites, then passed in 164 s in a second run with more time. Drawing one frame costs 20 to 30% more than 0.30 in software rendering, for the ink lines. Not tried on a real phone or graphics card.
