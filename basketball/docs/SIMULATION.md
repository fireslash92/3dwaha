# فوق السلة • دليل الملعب

## أول رمية

فريقك يهاجم السلة على يمين الشاشة، ويدافع عن اليسرى. جرّب الرمية الأولى من موقع البداية في التدريب من دون حركة. اضغط المسافة باستمرار ثم أفلتها بعد نصف ثانية تقريبًا عند وصول المؤشر إلى منطقة التصويب. ابتعد عن المدافع قبل التصويب. في التدريب تعود إليك الكرة تلقائيًا بعد التسجيل، ويمكنك ملاحقتها بعد الإخفاق.

| المفتاح الافتراضي | الوظيفة داخل الملعب |
| --- | --- |
| WASD أو الأسهم | حركة باتجاه الشاشة. اجمع بين اتجاهين للتحرك قطريًا |
| Shift | عدو سريع يستهلك الطاقة |
| Space | اضغط ثم أفلت للتسديد. من دون الكرة اقفز للصدّ أو التقاط كرة مرتدة |
| Q و R | تبديل يد التنطيط والدوران على الترتيب. لكل حركة فترة تعافٍ قصيرة |
| E | مرّر نحو زميل، أو بدّل المدافع عند الاستحواذ المنافس |
| Z و X | تمريرة مرتدة وأخرى عالية على الترتيب |
| F | حاول قطع الكرة مرة عند الضغط. استمر بالضغط لاتخاذ وضعية الدفاع |
| Tab | التبديل بين التوازن والانتشار والاختراق والحاجز والانطلاق |
| C | مراوغة خلف الظهر |
| V | تبديل دفاع المنطقة ورجل لرجل |
| G | مهارة اللاعب. تستمر ٣٫٢ ثانية وتحتاج إلى طاقة، ويعاد إتاحتها بعد ١٦ ثانية |

عند التمرير استخدم اتجاه الحركة لتفضيل زميل معين. بعد الاستلام تنتقل السيطرة إلى اللاعب المستلم. عند فقدان الكرة اركض باتجاه السلة اليسرى، واقف بين حامل الكرة والسلة، ثم اقفز مع بداية تسديدته. الاقتراب أثناء العدو يساعد على تنفيذ الغطس.

## قواعد الحارة

- التدريب فردي بلا مؤقت. تتوفر مباريات لاعب ضد لاعب وفريقين من لاعبين أو ثلاثة أو خمسة لكل فريق.
- الرمية العادية بنقطتين، والبعيدة بثلاث. اتجاه اللعب ثابت. زمن الهجمة ١٨ ثانية، والارتداد الهجومي يعيد الوقت إلى ١٤ ثانية.
- يفوز من يصل للهدف أولًا أو يتقدم عند نهاية الوقت. تمنح حالة التعادل ٢٠ ثانية إضافية، وتتكرر عند الحاجة.
- الخروج بالكرة وانتهاء وقت الهجمة ينقلان الاستحواذ. بعد التسجيل يستأنف الطرف الآخر اللعب من تشكيل ثابت. عند احتساب خطأ قطع الكرة، تسدّد رمية حرة بنقطة واحدة ثم يتبدّل الاستحواذ. يُطلِق اللاعب الرمية تلقائيًا بعد أربع ثوانٍ إذا لم يُفلت الزر.
- المسافة والتوقيت والضغط الدفاعي والطاقة والمهارة تؤثر في دقة الرمية. المطر يقلل ثبات الحركة وارتداد الكرة. مستوى الصعوبة يغيّر استجابة الدفاع ومسافة المراقبة وتوقيت التصدي.

## Simulation and scope

The game advances Match.step in 1/120 s increments. Each player has movement velocity in court coordinates, a projected facing angle with a turn-rate limit, a separate hand flag and a phase for action and gait. During possession personBall supplies the release anchor from the animated rig. Airborne shots move under 9.81 m/s² gravity. Scoring requires descending through the plane of the intended basket inside the scoring radius. A scored ball enters a separate state so it cannot score again. The rim, backboard, floor and net use simplified contact responses. The net stretches in response to a made basket.

This build uses neighborhood rules. One free throw follows a steal foul. There are no manual inbound pass controls, referee reviews, traveling calls, position-specific substitutions or formal playbook. Spacing, cuts and help defense are heuristics. Defense uses marking and local help, with an optional zone and a screen and roll tactic. Only one local human controls a side. Quick restarts reposition players and ball. Practice also resets directly after an out-of-bounds event. The enlarged scoring allowance, assisted target selection, contact checks at fixed intervals and contextual dunk animation favor accessibility. The system does not implement a fully constrained hand-to-rim dunk, continuous collision detection for every contact, or a physical cloth net.

## Reproducible checks

Run `node tests/sim.cjs` from the source root. The test uses a seeded random stream, the actual player rig and the match simulation in Node, without drawing graphics. The original run completed all twelve timed matches, two scripted player-side wins and ten losses. See sim-output.txt for the seeded results. Three separate practice runs covered stationary and moving shooting, and idling. Additional assertions covered all eight directions with and without possession, sprinting, stable heading, stopping and restarting, hand switching, two-point and three-point scoring, a deliberately missed shot with recovery, launching each of three pass types and possession consistency. These tests check simulation behavior. They do not measure display latency, phone performance, controller support or difficulty balance in human play.

An earlier run exposed repeated AI layups against the underside of the rim. Adjusting the approach target, close finish and bank target removed that loop in the repeated test.
# 0.12 • Match management
B opens the rotation panel during a team match. Players rest on the bench and retain personal stats across stints. Automated substitutions are optional and default off. When enabled, the freshest reserve replaces a teammate below 45% energy if the gap exceeds 24 percentage points at a restart. A manual request takes precedence. No changes during shots, before a free throw or after the final whistle. No bench for 5v5 with the current roster. Live participation time excludes delays and free throws. Historical time starts from zero for 0.11 saves. Balanced offense selects a cutter and spaces the wings. Portrait framing includes teammates and the attacking rim.
# 0.14 • Matchday
Story league games use openFixture for a skippable 5.7 second entrance. Temporary poses leave clocks, possession and live player positions untouched. Reduced motion bypasses it. Scout the next club from the league menu. Select an opening tactic or switch during play. Sa’ara presses, Al Qadi screens, Al Khadra favors range, Souq passes early, and Khandaq plays zone. Fans respond by allegiance to made baskets, with stronger reactions to threes and decisive scores. Archives in rim1 hold finished seasons including the team name, score list, champion, group rank and ending. Previous opponent fixtures are reconstructed by the unchanged deterministic season schedule. Previously overwritten seasons cannot be retrieved.
# 0.15 • Cup ceremony and head-to-head
League fixtures save the outcome and dialogue before an optional closing scene. Captain and teammates are the active winning lineup for the final. The deciding basket is the first score above the losing team's final total. Reduced motion skips the closing sequence. The scene replay is presentation-only. Rivalries derive from saved schedules, with the current season replacing any duplicate archive entry. The silent preview uses a staged 11–9 result in a local test save.
# 0.16 • District stories
Five optional 3v3 stories unlock from existing league and cup meetings. Each has a portrait, dialogue, skippable entrance, live objective, retry and persistent ending. Team goals count even in a loss. Finishing a story adds 2 XP and up to 3 culture beyond standard match rewards. League standings are separate. The save field tales is optional in rim1.
Animated hems, arm swing, kit detailing, eye highlights, projected ground shadows and wet reflections use the existing procedural characters. The two highest quality levels include reflections and atmosphere. The silent preview switches from sunset to a rainy night to show both lighting setups.
