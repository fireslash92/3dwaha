# فوق السلة • الشخصيات

ترتبط أرقام الشخصيات بترتيب الأسماء في `story.js` وبسجل العلاقات في ملف الحفظ. عند إضافة شخصية، استخدم رقمًا جديدًا وحافظ على ترتيب الشخصيات السابقة.

| المعرّف | الشخصية | العلامة البصرية | الدافع والحوار |
| --- | --- | --- | --- |
| 0 | سالم | شعر مدبّب وعصابة نعناعية في الملعب | في التاسعة عشرة. يبدأ بإصلاح السلة، ويتعلّم أن إفساح المجال لزملائه جزء من القيادة. |
| 1 | مازن | شعر بنّي مجعد وقميص أصفر | صديق يحب كرة القدم. يقبل التحدي ساخرًا، ثم يسأل عن قميص الفريق لأمّه. |
| 2 | راشد | شعر مسرّح إلى الجانب ولحية داكنة وقميص عنابي | دفع ثمن طباعة جدول لدوري لم يحضره سوى فريقه. تشكّكه نابع من التجربة. |
| 3 | حمد | كُمّة بيضاء مزخرفة ولحية شائبة ودشداشة | لاعب سابق. يتعرّف إلى صوت الحديد ويشرح توقيت التسديدة بجملة قصيرة. |
| 4 | ناصر | عصابة ذهبية وشعر مجعد وقميص فيروزي | يبرّر احتفاظه بالطابة بأن زملاءه لا يتحركون. قد يقود التدريب أو يخرج من المجموعة. |
| 5 | يوسف | أطول قامة وقميص أزرق داكن | يخاف من تصوير أخطائه. في الدوري يطلب الطابة بنفسه. |
| 6 | مريم | عباءة داكنة وحجاب بخط نعناعي | تنظّم الفعاليات وتعرض ثمن كل قرار. وقت الصغار وطلب المقهى يتنافسان على عصر واحد. |
| 7 | أبو سالم | مصرّ بخطوط ذهبية ولحية شائبة | يلاحظ أن دفتر الكليّة في مكانه منذ الخميس. يربط استقرار الفريق بدراسة ابنه. |

## Production notes

In `players.js` the numeric ID selects face, hair, palette, stature and everyday costume. A CSS colour switches to numbered sportswear. Extra athletes reuse variations of these features. Keep Maryam's civilian silhouette intact. Use `p.number` for jersey numbers, independent of ID.

The rig accepts speed, gait in radians, screen facing in radians, jump height in metres, signed hand, possession, bounce height, action and phase. Typical pose names include idle, talk, sit, cheer, celebrate, sad, tired, defend, steal, pass, catch, cross, spin, shoot, layup, dunk, block and rebound. Several actions share a pose family. The renderer can display more poses than the current story requests.

To check changes, inspect each ID from front, rear and side. Walk with each hand, sample a crossover at phases 0, 0.5 and 1, then inspect the shooting hand near phase 0.55. Keep the projecting hand consistent with the simulation. Changing pose functions can move the release point.
