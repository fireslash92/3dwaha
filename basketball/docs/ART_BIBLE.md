# فوق السلة • Art bible

## Composition

Keep the sport readable at a glance. The eye should move from orange ball to ivory rim net to the warm far sideline. The fictional neighborhood borrows its character from ordinary places in Al Buraimi. Keep the roof tanks, wall units, striped awnings, karak sign and planted palms. Preserve an unobstructed lane from the centre mark to each hoop.

Projection in logical pixels is (40x − 24y, 13x + 22y − 40z). One vertical metre is 40 units. The court measures 28 × 15 m with hoops at x = ±12.4 m and z = 3.05 m. Typical façades span 5–7 m. Preserve vertical edges and let roof planes follow the court axes. Use the existing projected sign helper so Arabic text retains its natural shaping.

## Palette and light

| Role | Colour | Treatment |
| --- | --- | --- |
| Character contour | #202032 | 1.3–1.8 logical pixels with round joins |
| Eave and rail | #273446 | Split sunlit planes from side planes |
| Sand and wall shade | #F1B47A / #AB6150 | Warm stucco, roof highlights, low-contrast paving |
| Repaired Hamasa court | #287679 / #DE6840 | Teal field and orange paint, ivory markings |
| Ball | #FF772C / #AD3926 | Rotating dark seams, fixed glint |
| Interface | #102239 / #FFF3DA | Noto Sans Arabic with orange and mint accents |

Use three or four decisive flat values per subject. Reserve broad gradients for sky, atmosphere and illumination. Let low sunlight cast palm shadows toward the lower left. Players have translucent contact ellipses so their feet remain readable through jumps. At night, cool the background and pool yellow around the lamps. Dust softens the distance. Rain uses angled streaks over the environment.

## Production

The original artwork lives in the drawing functions of `world.js` and `players.js`. There is no external model or sprite sheet to relink. Cache seeded architecture, surface texture, court and skyline on the 3560 × 2300 environment plate. Keep animation in live passes. After a palette or geometry change, inspect all districts at daylight, dusk and night with both court restoration states.

Players stand about 80 logical pixels tall, with heads approximately 22 pixels wide. Exaggerated headbands, curls and collars identify players at match zoom. A planar joint rig places feet, knees, hips, shoulders, elbows and wrists relative to the projected ground. The arms use a two-segment reach constraint. Running, breathing and hand poses share the same frame. Facing comes from movement logic independently of the dribble. A faint ball silhouette signals possession when the player's back hides it.

Keep Arabic labels short and test right-to-left controls at phone width. Reserve the centre of the court for play. Place readable text on opaque navy where decorative detail crosses the HUD.
