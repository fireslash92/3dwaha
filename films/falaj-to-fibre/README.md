# From Falaj to Fibre · من الفلج إلى الألياف

A 70-second bilingual motion graphic on digital transformation in Oman. 1920×1080, 30 fps.

Oman's first network carried water. One unbroken camera move follows a falaj from its spring until the water becomes data, passes each milestone as a physical object, then pulls back to show the walk was on the map of Oman all along.

- `falaj-to-fibre.mp4`: the film
- `index.html`: the same film, live in the browser (serve the folder, press Play)
- `src/world.js`: the models · `src/main.js`: camera, light, timing · `src/score.py`: music and sound · `src/render.mjs`: export

## Rebuild

```bash
npm install && npm run build
pip install numpy scipy && npm run audio
npm run render                       # needs Playwright and ffmpeg
node src/render.mjs stills 11 28 69  # check single frames
```

## Figures

| On screen | Source |
| --- | --- |
| ~3,000 aflaj | [UNESCO nomination 1207](https://webarchive.unesco.org/web/20180108235914/http://whc.unesco.org/uploads/nominations/1207.pdf), written before the 2006 listing |
| 2,277 of 2,523 services (90%) | [MTCIT 2025 report, via Times of Oman](https://timesofoman.com/article/168582-omans-government-digital-transformation-programme-achieves-94-performance-by-end-of-2025) |
| Tahawul performance 73% → 94% | Same report |
| 29M+ transactions a year | [Same report, via Muscat Daily](https://www.muscatdaily.com/2026/02/21/digital-push-lifts-government-services-to-94-target-rate/). "Almost one every second" is our arithmetic: 29M ÷ 31.5M seconds |
| UN rank 50 → 41 → 33 | [UN 2022 and 2024](https://publicadministration.un.org/egovkb/en-us/Data/Country-Information/id/127-Oman), [UN survey 2026](https://desapublications.un.org/file/23141/download) |
| 9% of GDP | [NCSI and MTCIT survey, via Foreign Ministry](https://www.fm.gov.om/en/61710/) |

Older reports put the digital economy near 2% of GDP, using a narrower definition. The film does not show that as growth.

The phone screen is an invented layout, not the real gov.om portal. Network lines on the map are illustrative. The outline is Natural Earth's, via `world-atlas`.

## Built with

three.js and GSAP. Direction follows ideas from HyperFrames' motion doctrine and the `explainer-video` director playbook. Typeface: Alexandria (SIL Open Font License).
