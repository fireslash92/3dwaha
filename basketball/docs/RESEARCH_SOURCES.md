# Production notes and public references
The research informed the implementation. No sample code or external imagery was imported.

- https://bur.gov.om/en/explore-alburaimi.html — local heritage reference. The streets, shops and court map are fictional.
- https://github.com/trailofbits/skills-curated/blob/main/plugins/openai-develop-web-game/skills/openai-develop-web-game/SKILL.md — browser feedback loop. Internal brief used here: assign module ownership and common units, build a complete play path, replay deterministic inputs, inspect visible output and preserve regressions.
- https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas — pre-render repeated scenery and bound backing resolution.
- https://github.com/godotengine/godot-demo-projects/tree/master/2d/isometric — depth ordering reference.
- https://github.com/forinda/canvas-games/tree/main/tutorials/16-basketball — trajectory research. The implementation uses custom projected positions and a fixed simulation.
- https://github.com/inkle/ink and https://github.com/phaserjs/phaser — considered for story logic and runtime. A small state table and browser APIs kept the build self-contained. A heavyweight engine, navigation mesh, physics middleware and embedded desktop browser would add packaging work for the single court.
- https://github.com/notofonts/arabic — Arabic type family. License verified from the installed package.
- https://github.com/microsoft/playwright and https://playwright.dev/python/docs/api/class-touchscreen — browser checks. Python Playwright 1.62.0 and headless Chromium 158.0.8127.0 via @sparticuz/chromium 158.0.1 were exercised together. The test runner is separate from the game.
- https://ziglang.org/learn/overview/ and https://learn.microsoft.com/windows/win32/api/libloaderapi/nf-libloaderapi-getmodulefilenamew — cross build and Windows path handling.

This was a focused comparison. No claim of exhaustive maintenance, license or benchmark review for every suggested engine. Version 0.9 adds Three.js 0.188.0 for the indoor court. Repository and license https://github.com/mrdoob/three.js . WebGL2 documentation https://threejs.org/docs/#WebGLRenderer . The module was bundled locally and rendered in Chromium 133.0.6943.0. The base game can run without WebGL2.
