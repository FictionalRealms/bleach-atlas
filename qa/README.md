# Verification notes

The checks were run on an Apple M4 Mac mini with 32 GB of memory and macOS 26.6.2. The browser suites use the installed Chrome 159 and Playwright WebKit 27.2. I also opened the delivered server in normal Chrome. Native Safari did not provide a controllable window. The WebKit results below cover the engine available for testing, with no claim of a separate Safari run.

The [review log](CRITIQUE.md) includes paired captures of the actual site. The [reports](reports) give individual counts, dates and versions. The JSON files in this folder record the external verification separately.

## Content and links

- The [Wiki check](wiki.json) covered 142 distinct destinations. The 91 input titles resolved to 84 articles. Including redirects, 86 destinations point into particular sections. Each resolved article has a page ID, a revision ID and a rendered body. A section had to appear both in the section table and as an ID in the rendered body. The browser visits also compared the article links in the interface with the intended URLs. Automated reader-page requests can meet Fandom’s browser check. The audit uses Fandom’s public MediaWiki API for the content and anchors.
- The [region check](regions.json) records public status, embeddability and US availability for all 50 videos. I chose 38 VIZ uploads and 12 individually credited alternatives. The [Chrome](players.json) and [WebKit](players-webkit.json) audits each played all 50 excerpts in their articles. Both include timestamps and uploader details. A visible iframe or a successful metadata response alone cannot pass.
- The audit observes playback at normal speed. It checks the ID and both cue times, excludes ad playback, checks increasing video time and decoded frames, requires a sample within 0.85 seconds of the end, observes the player stop or reach the end and confirms the article removes the player. It records diagnostics only. No downloaded media are included. External links, playback rights and the player itself can change.
- I repeated real playback on [three articles in Chrome at 320 × 568](reports/excerpts-chrome-320x568.json) and [three in WebKit at 375 × 667](reports/excerpts-webkit-375x667.json). These use touch input in desktop browser engines. A separate layout check reserves the player at 15 viewport sizes with an empty frame so it can test clipping and closing without starting hundreds of streams.

## Interaction and framing

| Check | What it covers |
| --- | --- |
| [Article visits](reports/places-chrome-1440x900.json) | All 571 individual addresses plus nine separate street views. There are 260 authored entries, including the nine named districts, and 311 additional numbered sectors. Each visit checks WebGL, title, navigation, controls, link and unexpected external requests. |
| [Additional visits](reports/places-webkit-1366x768.json) | The 260 entries and nine streets in WebKit, [4K Chrome](reports/places-chrome-3840x2160.json) and [touch-sized Chrome](reports/places-chrome-390x844.json). |
| [District visits](reports/districts-chrome-1440x900.json) | With the markers hidden, the test projects the center of every sector into the browser. It uses pointer clicks in Chrome and [WebKit](reports/districts-webkit-1366x768.json), and [taps in a phone-sized window](reports/districts-chrome-390x844.json). It checks the selected address and the direction and number pickers, then returns with Escape. |
| [Map layout](reports/layout-chrome.json) | The overview and all 23 sections at 22 sizes. The 528 combinations were checked for collisions and clipping in [both engines](reports/layout-webkit.json). |
| [Reading column](reports/columns-chrome.json) | 295 combinations of articles, numbered districts, sections and time comparisons at 16 sizes in [both engines](reports/columns-webkit.json). Short screens allow scrolling. |
| [Doorways](reports/doors-chrome-1440x900.json) | 42 single entrances and 20 choices on the two sides of the bridge, hill, institute and standards. The [Espada and Privaron tests](reports/seats-chrome-1440x900.json) cover another thirteen destinations. [Building tests](reports/compounds-chrome-1440x900.json) visit every marked interior and return. |
| [Banner edges](reports/banners-chrome-1600x960.json) | Five points on each of 13 standards at three camera angles. [WebKit](reports/banners-webkit-1366x768.json), [4K Chrome](reports/banners-chrome-3840x2160.json), [narrow Chrome](reports/banners-chrome-390x844.json) and [narrow WebKit](reports/banners-webkit-390x844.json) bring the total to 975 checks. Each run also clicks a spot on Squad 8 that once opened Squad 10. |
| [Passages](reports/routes-chrome-1440x900.json) | Both ends and the inset action for each of seven paths. [Memory links](reports/memory-chrome-1512x952.json) cover changes of perspective and later gates. |
| [Time](reports/split-chrome-1440x900.json) | The two city pairs, dragging either control, orbit, history, reload, keyboard increments and both endpoints. |
| [Held arrow keys](reports/held-webkit.json) | A hundred steps forward and 39 back on each city in WebKit and [Chrome](reports/held-chrome.json). The address changes twice over the two gestures, and Back returns to the later era. |
| [Return to map](reports/return-chrome-normal-1440x900.json) | After a change of angle, zoom and position, the test visits a place, changes the article camera and comes back. The maximum projected marker difference across five cases was zero pixels in desktop Chrome, [WebKit](reports/return-webkit-normal-1366x768.json) and [the narrow layout](reports/return-chrome-reduced-390x844.json). |
| [Interruption](reports/resilience-chrome.json) | Ten cases including opening a long sequence of previews, back during a crossing, a second destination, motion preference changes, deep links, WebGL context recovery and an unavailable geometry worker. |
| [Journey](reports/chrome-normal-1512x952.json) | A complete visit with normal motion and [reduced motion](reports/chrome-reduced-1512x952.json). The site made no external requests during exploration. |

## Measuring motion

| Run | Drawing buffer | Observations |
| --- | --- | --- |
| [Chrome, one session](reports/session-chrome-3840x2160@1.json) | 3840 × 2160 at 1× | All 34 views with the same document and WebGL canvas. The median view averaged 60 fps, with a range of 59.09–60.01. The 95th percentile in every view was at most 16.8 ms. Three of 4,386 intervals exceeded 24 ms, two in Rukongai and one at the Senzaikyū. All three were 33.3 ms. |
| [WebKit, one session](reports/session-webkit-1920x1080@2.json) | 1920 × 1080 at 2× | In the same 34 views with a 3840 × 2160 drawing buffer, six of 4,386 intervals exceeded 24 ms. The maximum interval was 63 ms. The 95th percentile was at most 20 ms in every view. WebKit’s headless callback rate can exceed the physical refresh rate. |
| [Chrome with reloads](reports/orbit-variable-chrome-3840x2160@1.json) | 3840 × 2160 at 1× | 25 views averaged 60 fps, rounded to a whole frame. Nine consecutive views ranged from 40.53 to 58.2 fps, with 262 intervals over 24 ms. All 4,420 samples had active drawing and a change of model-view matrix. |
| [Repeat city visits](reports/repeated-cities-4k.json) | 3840 × 2160 at 1× | Three orbits each of Karakura and Seireitei after isolating the marker overlay. Each averaged 60 fps. |
| [WebKit with reloads](reports/retina-webkit-1920x1080@2.json) | 1920 × 1080 at 2× | The same 34 views and 4,420 active samples. Headless WebKit often scheduled callbacks faster than 60 Hz. Two views averaged below 60 fps. The lowest was Rukongai at 49.69. Of 4,386 intervals, 92 exceeded 24 ms and the longest was 80 ms. |
| [WebKit halls](reports/halls-webkit-1920x1080@2.json) | 1920 × 1080 at 2× | Four passes each in the Captains’ Assembly, Espada Meeting Hall and Sages’ Benches. In the Captains’ Assembly the 95th percentile in each run was 18–19 ms. There were three intervals over 24 ms out of 516, down from [thirteen before moving the controls with the fabric](reports/before-banners-halls.json). |
| [Chrome travel](reports/travel-chrome-3840x2160@1.json) and [repeat](reports/travel-repeat-chrome-3840x2160@1.json) | 3840 × 2160 at 1× | Fourteen moves per run. The 95th percentile stayed at or below 16.8 ms on each move. The first run had 3 of 1,032 intervals over 24 ms and a peak of 66.6 ms. The second had 4 of 1,016 and a peak of 50.1 ms. |
| [WebKit travel](reports/travel-webkit-1920x1080@2.json) and [repeat](reports/travel-repeat-webkit-1920x1080@2.json) | 1920 × 1080 at 2× | The same moves. The first run had 62 of 1,438 intervals over 24 ms and a peak of 183 ms. The repeat had 16 of 1,590 and a peak of 54 ms. The four changes of era in that repeat had 95th percentiles of 12–18 ms. |

The reload test opens a new document for each view. A second test visits the same views in a different order within one session. The latter keeps the canvas and the atlas’s cache intact as it moves between views. Both send pointer movements to the map and sample 130 animation callbacks per view after warm-up. They observe WebGL draw calls and changes to the model-view matrix so a static canvas cannot score as a smooth orbit. Both the document lifetime and the order of visits change between the two tests. The results do not establish a single cause for the slower intervals. The travel test measures the first visits in a fourteen-step sequence after a 180 ms hover. Screenshot capture is disabled during timing. These numbers describe browser callback intervals and active drawing on this machine. They cannot guarantee the display’s actual presentation rate, the performance of every computer or uninterrupted playback from an internet connection.

I compared three ways to change the paper tone during a change of era. In [36 interleaved trials](reports/era-comparison.json), the normal fade had 42 intervals over 24 ms in 1,240 samples, with a single pause of 245 ms. A second layer fading out had 35 in 1,289. An immediate color change had 34 in 1,356. The [20-trial repeat in Seireitei](reports/era-repeat.json) reversed the ordering of the two fades. The normal one had 19 in 1,170 with a peak of 54 ms. The alternative had 25 in 1,151 with a peak of 95 ms. I kept the simpler native background transition. The results show variability even after removing continuous changes to inherited text color.

## Running the browser checks

The [root README](../README.md) includes the one-command launch and the optional development setup. Run these from the project root after installing the development packages. Browser runs use their own temporary loopback server. See the top of each script for additional size and browser options. Run the motion checks individually, without other rendering tasks in progress.

```sh
node qa/journey.mjs chrome normal 1512x952
node qa/journey.mjs webkit normal 1366x768
node qa/journey.mjs chrome reduced 390x844
node qa/columns.mjs chrome
node qa/layout.mjs webkit
node qa/index.mjs chrome 1512x952
node qa/districts.mjs chrome 1440x900
node qa/districts.mjs webkit 1366x768
node qa/districts.mjs chrome 390x844
node qa/held.mjs webkit
node qa/held.mjs chrome
node qa/routes.mjs chrome 1440x900
node qa/seats.mjs webkit 1366x768
node qa/banners.mjs chrome 1600x960
node qa/banners.mjs chrome 3840x2160
node qa/banners.mjs webkit 1366x768
node qa/banners.mjs chrome 390x844
node qa/banners.mjs webkit 390x844
node qa/compounds.mjs chrome 390x844
node qa/return.mjs chrome normal 1440x900
node qa/comparison.mjs webkit 1366x768 2
node qa/resilience.mjs chrome
node qa/memories.mjs chrome 1512x952
node qa/verify-player.mjs --size=320x568 46 cleaner tenshintai
node qa/verify-player.mjs --webkit --size=375x667 46 council white
node qa/capture.mjs review 1600x960 overview,/soul,/soul/compare/50
node qa/eras.mjs webkit live,opacity,static 3 era-comparison human,soul
node qa/eras.mjs webkit opacity,live 5 era-repeat soul
node qa/bench.mjs webkit 1920 1080 2 soul/soul/council,hueco/noches/espada,soul/court/benches,hueco/noches/espada,soul/court/benches,soul/soul/council,hueco/noches/espada,soul/soul/council,soul/court/benches,soul/soul/council,hueco/noches/espada,soul/court/benches reports/halls
node qa/transit.mjs chrome travel 3840x2160 1 measure
node qa/transit.mjs webkit travel 1920x1080 2 measure
node qa/transit.mjs chrome travel-repeat 3840x2160 1 measure
node qa/transit.mjs webkit travel-repeat 1920x1080 2 measure
```

To repeat the complete orbit test on both engines, use the same list of views.

```sh
views='all,human,soul,royal,hueco,dangai,hell,shadow,soul/invasion,soul/rukon,soul/squads,royal/wahr,hueco/noches,human/human/shop,soul/soul/tower,soul/squads/squad-13,royal/royal/hooden,hueco/hueco/wound,soul/compare/50,human/compare/50,hueco/noches/espada,human/human/sorrows,soul/invasion/hq,shadow/shadow/sky-stair,human/human/ichigo-room,soul/soul/hill,soul/soul/46,hueco/forest/roots,human/replica/false-sky,human/inner/truth,human/human/station,soul/soul/council,soul/soul/waves,soul/soul/reigai'
node qa/bench.mjs chrome 3840 2160 1 "$views" reports/orbit-variable
node qa/bench.mjs webkit 1920 1080 2 "$views" reports/retina
mixed='soul/rukon,soul/invasion/hq,human,soul/soul/tower,hueco/forest/roots,hell,human/compare/50,soul/soul/waves,royal/wahr,human/human/ichigo-room,royal,royal/royal/hooden,human/inner/truth,soul/invasion,human/human/sorrows,all,human/human/shop,soul/soul/46,dangai,soul/compare/50,soul/soul/council,soul/squads,shadow/shadow/sky-stair,soul,soul/squads/squad-13,human/replica/false-sky,shadow,hueco/noches/espada,soul/soul/reigai,hueco/noches,soul/soul/hill,hueco,hueco/hueco/wound,human/human/station'
node qa/bench.mjs chrome 3840 2160 1 "$mixed" reports/session session
node qa/bench.mjs webkit 1920 1080 2 "$mixed" reports/session session
```

