# خامات النسخة الواقعية
كلها من [Poly Haven](https://polyhaven.com) برخصة CC0 (استخدام حر، بلا شرط ذكر المصدر)، مصغّرة ومضغوطة WebP.

| الملف | الأصل |
|---|---|
| `sand`، `sandN` | gravelly_sand |
| `rock`، `rockN` | cliff_side |
| `bark` | bark_brown_02 |
| `sky` | kloofendal_43d_clear_puresky |
| `b1`، `b2`، `b3` (و`N`) | namaqualand_boulder_02، 03، 05 |
| `cliff`، `cliffN` | namaqualand_cliff_02 |
| `grass` | forrest_ground_01 |
| `floor` | forrest_ground_03 |
| `wall`، `wallN` | plaster_stone_wall_01 |
| `stone` | coral_stone_wall |
| `wood` | rough_wood |
| `pbark` | pine_bark |
| `shrub` | wild_rooibos_bush |
| `models.json` | أشكال الصخور والجرف والشجيرة، يخففها `tools/blender/real_pack.py` |

الملف المنتهي بـ `N` خريطة بروز (normal map).

## ناصر الواقعي (`nasser.glb`)
- الجسم والوجه والشعر والقميص والبنطلون والحذاء: بيانات MakeHuman (CC0 1.0) من حزمة npm ‏`ara3d-data` 1.4.0. ما استعملنا حركاتها ولا كودها.
- القماش والجلد: `rough_linen` و`brown_leather` و`hessian_230` من Poly Haven (CC0).
- ذيل الثوب واللثمة والحزام والشنطة والحركات مبنية في `tools/blender/nasser_real.py`.
- إعادة البناء: شغّل `nasser_real.py` (سطر الاستعمال في أوله)، ثم `node tools/pack-one.mjs in.glb assets/real/nasser.glb` (يحتاج @gltf-transform وmeshoptimizer وsharp).

## الوحوش الواقعية (`mon_wolf.glb`، `mon_lizard.glb`، `mon_scorpion.glb`)
- الذئب: جسمه وعظامه من «Wolf» في OpenGameArt ‏(CC0، https://opengameart.org/content/wolf-1 ، الملف `wolf.zip`). الفرو والألوان والعيون والأنياب والمخالب من عندنا.
- الضبّ والعقرب: منحوتان بالكامل في `tools/blender/monsters_real.py`، وخاماتهما (القشور والدرع) مولّدة فيه.
- إعادة البناء: شغّل `monsters_real.py` لكل وحش (سطر الاستعمال في أوله)، ثم `node tools/pack-one.mjs in.glb assets/real/mon_X.glb 512`.
- ألوان النقاط محفوظة كما تُرسم (sRGB)، و`src/ow/realfoes.js` يلغي تفتيح المحمّل لها مرة واحدة.

## عائشة الواقعية (`aisha.glb`) وحارس النور (`mon_guardian.glb`)
- عائشة: الجسم والبشرة والعيون والحذاء من بيانات MakeHuman نفسها التي لناصر (CC0)، والثوب واللحاف والحزام والمغزل مبنية في `tools/blender/aisha_real.py`.
- الحارس: بومة منحوتة بالكامل في `tools/blender/guardian_real.py`، بلا ملفات من الخارج.
- إعادة البناء: شغّل الملف (سطر الاستعمال في أوله)، ثم `node tools/pack-one.mjs in.glb out.glb 512` لعائشة و`1024` للحارس.
