# طلب عائشة من Tripo

**الصورة المرجعية للأسلوب:** `docs/nasser-ref.png` (لوحة ناصر بثلاث زوايا)، حتى تطلع عائشة بنفس الأسلوب والنِّسب.
**الشكل الحالي للمقارنة:** `docs/aisha-3views-game.png`.

**النص (بالإنجليزية لأن Tripo يفهمه أفضل):**

> Chibi anime 3D game character, same style and proportions as the reference boy (big head about 45% of the height, large hazel-brown eyes with a dark upper lid and a small highlight, small nose, open smile). A young Omani girl, about 10 years old, friendly and brave. She wears a long blue dress (dishdasha style) reaching the ankles, with an orange embroidered band at the hem and cuffs and a thin white line above it, and a vertical orange embroidered stripe down the front of the chest. A pink-red head scarf (shayla) wraps the head like a hood, leaving the face open, wrapping under the chin, draping over the shoulders, with small pale pink dots printed on it and one end hanging down the front. A dark fringe of hair shows under the scarf. Orange trousers (sirwal) show at the ankles, red-brown slippers. Arms down at the sides with closed hands, standing straight, symmetrical A-pose, full body, neutral grey background, soft studio light, clean stylized hand-painted textures, game-ready, low poly friendly.

**الإعدادات:** Image + Text إلى 3D، والخامة مفعّلة (PBR مو ضروري)، والطوبولوجيا عادية، ونحو ١٠ آلاف وجه. يُصدَّر GLB.

**بعد التحميل:**
```
node tools/blender/glb_decode.mjs aisha_tripo.glb assets/source/aisha_tripo.glb
blender -b --factory-startup --python-exit-code 1 -P tools/blender/nasser_import.py -- --in assets/source/aisha_tripo.glb --out assets/models/aisha.glb --hem 3.5 --face <جهة الوجه> --preview /tmp/a
```
