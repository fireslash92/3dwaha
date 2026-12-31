# 0.22 • Reference applications
Original implementation. No external game code, art or audio was imported in this update. Source paths, blob IDs and license observations are in references22.json.
* iso-hoops informed the five-position contest and interpolating the down-crossing time. The V22 solver traces the trajectory against a circular rim before applying a score.
* Open-Court informed camera lead and checking the frame in both orientations.
* Basketball-2D-Game and Isometric2DGame informed spacing, timing and explicit move phases. The guard reads the attacker's velocity. Only one weak-side defender can leave a mark to help in man coverage.
* G.Isometric and phaser-isometric-demo informed the coordinate round-trip and grounded depth regression tests. V21 already had the transforms.
* swish-shot and Basketball-Game-2D informed separate tests for upward travel, side contact and single scoring.
Run python tests/contact22.py index.html with Playwright and Chromium. baseline21.json uses the older unreflected crossing estimate. contact22.json accounts for changes of direction in the same step. The synthetic edge grid excludes 384 initial states embedded in metal. The numerical solver uses straight segments over 1/120 second, one rim response per tick and a 24-iteration cap. These checks do not establish perfect physics or device performance.
