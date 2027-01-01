# 3D stage (0.26)
| Source | Used for | Licence |
|---|---|---|
| MakeHuman / MPFB2 (github.com/makehumancommunity/mpfb2) | body mesh, skeleton, weights, face and body shapes. Since 0.31 the faces, hair and skin tones are made by the game's own code | CC0 1.0 for the assets. The program itself (GPL) is not included |
| HumanGenWeb (github, browser port of MPFB2) | converted MakeHuman meshes, targets read by gfx/tools/bake.py | CC0 1.0 for the data, MIT for its code (not included) |
| Poly Haven: white_plaster_rough_01, patterned_clay_plaster, square_brick_paving, herringbone_pavement, sand_01, asphalt_02, wood_floor_deck | wall, ground and floor textures, recoloured and resized | CC0 1.0 |
| three.js 0.188 | renderer | MIT (docs/Three-LICENSE.txt) |
| meshoptimizer | build-time mesh reduction only | MIT |

Clothing, shoes, headwear, hoops, buildings, palms, crowd and all poses were made for this game in gfx/.

# Asset inventory
The game logic, vector environments, court, characters and animated poses were authored for this production. Geometry and pose definitions are editable directly in world.js, render.js, players.js, rooms.js, street.js, drills.js and activities.js. No artwork, game code or soundtrack from the named commercial references is included.

0.wav is the exploration score, 1.wav is the match score, 2.wav is the opening monologue. Created via Sound for this game. MP3 derivatives are embedded by build.py. Other cues are original synthesised Web Audio in core.js. Generated audio is subject to the applicable service terms. No exclusive rights or third-party clearance are asserted.

caller.mp3 is the match caller, a synthetic voice and not a real commentator. The lines were written for this game and generated offline with the Piper voice "ar_JO-kareem-medium" through sherpa-onnx. The model card names its training data (github.com/AliMokhammad/arabicttstrain) but refers to that page for the license, and the page was no longer reachable when this was made. Check this before any commercial release, or replace caller.mp3 and caller.json. The crowd is synthesised in atmos.js.

font.woff2 is font.ttf recompressed for the page, with the same glyphs. font.ttf is the unmodified Noto Sans Arabic Bold from the installed Noto package, SIL Open Font License 1.1. Its copyright and terms are in OFL.txt and embedded in index.html. Latin glyphs may fall back to installed Arial or sans-serif. Zig 0.13.0 is a build tool, with its notice in Zig-LICENSE.txt. Three.js 0.188.0 is bundled under the MIT license. See Three-LICENSE.txt. hall.mjs contains original artwork and the court generator. esbuild 0.28.2 was used for bundling. The launcher links Windows system APIs. Playwright, Chromium, Node, Python and FFmpeg are development tools and are not bundled.
