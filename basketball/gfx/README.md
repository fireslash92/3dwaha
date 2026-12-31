# 3D stage
- `cast.js` characters: bodies, clothes, poses, crowd
- `world3d.js`, `kit.js` courts, streets, hall, rooms
- `sky.js` time of day and weather looks
- `stage.js` renderer, camera, ball, effects. Public calls: `boot`, `resize`, `frame`, `at`, `ground`, `headOf`, `sprite`
- `stage.bundle.js` the built file that `build.py` embeds, together with `assets/`
- `../stage.js` connects the game loop to the stage

`python build.py` needs nothing else. To change files in this folder, install `three@0.188 esbuild` and rebuild the bundle:

    npx esbuild gfx/index.js --bundle --minify --format=iife --global-name=Stage3D --outfile=gfx/stage.bundle.js

`tools/` holds the scripts that made `assets/`: `bake.py <mpfb2> <HumanGenWeb> <out>` then `lod.mjs` for the characters, `get_textures.py` for the Poly Haven textures. Paths at the top of `lod.mjs` and `get_textures.py` are relative to the folder they were run in.
