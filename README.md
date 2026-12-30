# BLEACH · Realm Atlas

[**Explore the seven realms**](https://fictionalrealms.github.io/bleach-atlas/) · [Map sources and credits](SOURCES.md)

An unofficial fan atlas of Tite Kubo’s *Bleach*. Follow a passage from Karakura Town to Soul Society or compare Seireitei before and during the invasion.

Seven realms, 23 maps and 260 named places. All 320 Rukongai districts are addressable, including nine with named street views. The atlas contains full spoilers through Thousand-Year Blood War and the Hell one-shot.

![The seven realms and their crossings](qa/screens/overview.png)

## Run locally

From the repository root, run the following command.

```sh
npm start
```

Open the local address printed in Terminal, normally [127.0.0.1:4173](http://127.0.0.1:4173/). Press Control-C in Terminal to stop. The server chooses a free port if 4173 is busy.

Node.js 20 or newer is the only runtime requirement. `node start.mjs` works directly, including from a path with spaces. No package download, build, login or API key is needed. Open the HTTP address in a WebGL 2 browser. Opening `index.html` as a file bypasses the server and breaks module loading and player identification.

## Take a first trip

1. Select **Human World**. Open **Urahara Shop** and descend to its study chamber. At the sliding doors choose the **Senkaimon**. In the Dangai follow the second Senkaimon to Soul Society.
2. Choose **Gotei 13** and open **Squad 13** for Ukitake’s pond. The First Division’s **Captains’ Assembly** has thirteen banners. Each leads to its squad. Switch to **Rukongai**. Press `M` to clear the labels and pick a sector on the rings, or search for `East 76` to visit Sakahone.
3. Return to **Seireitei**. Turn and zoom the city before changing **Before** to **Invasion**. The city changes under the same camera. Drag the time control or the diagonal line to stop halfway. Pick an endpoint to restore the markers. Karakura also has a **Town / Replica** comparison.
4. Follow the **Garganta** to Hueco Mundo, open **Las Noches** and choose a numbered chair in the **Espada Meeting Hall**. The chair opens the corresponding quarters or battlefield. The dark space around the realms is itself explorable under **Dangai → Garganta**.
5. In **Schatten Bereich**, enter **Silbern** or follow the **Gate of the Sun** to the later palace. The **Valley of Screams** links that palace to the Garganta.

Select a miniature, its name, a route or a point on the map. A small red doorway leads to another view. A triangle marks a scene available in the place’s article. The **Index** lists every section, including chambers. A section heading there opens its list, and **Open map** enters that view. Location addresses in the browser bar can be bookmarked or copied. They use the local server’s address.

| Control | Action |
| --- | --- |
| Drag, or arrow keys | Orbit. Dragging the enlarged overview pans across the realms. |
| Scroll, pinch or `+` / `−` | Zoom toward the pointer or map center |
| Shift-drag, secondary-button drag, Shift + arrows | Pan |
| `R` | Restore the composed view |
| `M` | Toggle markers within a realm |
| `⌘ K`, `Ctrl K` or `/` | Search names, aliases and district numbers. Accents are optional. |
| Up / down, then Return in search | Move through results and open a place |
| `Escape` | Close a panel or step back a level |
| `F` | Toggle full screen when available |
| **All realms** or the wordmark | Return to the seven-realm view |

The map honors the system’s reduced-motion setting. The information button explains the marks and controls. On shorter screens the reading column scrolls separately. When you return from an article to the same map, your previous angle and zoom are restored.

Select the play symbol in an article to watch its scene. If the browser pauses playback, press Play inside the video. **Close scene** removes the player. **Watch on YouTube** opens the full source at the same starting time.

## Edit the atlas

- [public/data/locations.js](public/data/locations.js) contains place names, map coordinates, Wiki targets, original descriptions, labels and related locations. The roster of named Rukongai districts appears below the authored entries. The other numbered sectors are generated there.
- [public/data/worlds.js](public/data/worlds.js) holds the introductions and Wiki targets for the seven realms, the other map sections and both time comparisons. It also defines the passages. [public/data/clips.js](public/data/clips.js) attaches one optional YouTube scene to a place by its ID.
- [public/art](public/art) contains the original geometry and ink shaders. [public/app](public/app) contains the camera, controls, navigation and typography placement. The runtime and licensed web fonts are in [vendor](public/vendor) and [fonts](public/fonts).

A place is a call to `place(id, name, [east, height, south], wiki, text, options)`. Use a unique lowercase ID with letters, digits and hyphens. The Wiki field takes an English article title and an optional `#Section heading`. Keep the ID stable when changing a name. Use `main:1` for a prominent label, `alias` for additional search names, `jp` for Japanese lettering, `note` for continuity and `parent` for a nearby place in the same layer. `links` accepts additional IDs. `enter` opens an interior. `passage` identifies a connected realm.

For example, search for `place("shop",` in `locations.js`. Its first line contains the name, coordinates and Wiki reference. Change the quoted text on the next line to revise the shop description. Keep the ID `"shop"` and its `enter:"study"` option to preserve bookmarks and the entrance below the shop. The named districts use the shorter `districts` table further down. To change an introduction, look under `realms`, `chapters`, `cutaways` or `comparisons` in `worlds.js`.

The lower part of the file connects records to 3D views. A `plate` is a compound, an `estate` is a Zero Division city and a `study` is a close view. A room can have one coordinate on the map, another inside the compound and an independent camera in the detailed model. Moving the coordinates changes the marker. To move architecture, edit the corresponding model as well. See [public/art](public/art) and [renderer.js](public/app/renderer.js) for geometry and framing. Reload after saving.

To attach a scene, use the same ID in `clips.js`. Enter the video ID, a short caption, the uploader and two **absolute** times in seconds measured from the start of the source. Update the live checks below after changing a link or clip.

## Privacy and references

The server binds only to the loopback interface. The map, fonts and models work without a network connection. It has no analytics, account, deployment or database. A Wiki link opens a third-party page. A scene loads YouTube’s privacy-enhanced player only after a click. The provider receives normal network information and may serve ads. Player availability can change by region and date. No videos, soundtracks, manga pages or anime stills are stored with the atlas.

Read [DECISIONS.md](DECISIONS.md) for the treatment of incomplete geography and different continuities, [SOURCES.md](SOURCES.md) for references and [qa/CRITIQUE.md](qa/CRITIQUE.md) for the browser review log.

## Performance

On this M4 Mac, continuous orbit in one Chrome session at 3840 × 2160 averaged **59.1–60.0 fps** across 34 views. Three of 4,386 frame intervals exceeded 24 ms. A separate test that reloaded the entire document for each view was more variable, and travel between maps showed occasional pauses in both engines.

These are browser measurements. Hardware, display settings and other running apps affect frame timing. I tested Chrome and WebKit on the Mac. I could not verify the native Safari app. The [verification notes](qa/README.md) include the slower runs and the differences between the tests.

## Reproduce the checks

`npm test` runs local consistency, geometry, route and server tests using the bundled runtime and saved verification records. `npm run check:wiki` renews the live Wiki audit. The browser checks use the development packages, which are optional for ordinary use.

```sh
npm ci
npx playwright install webkit
npm run check:regions
npm run check:clips
npm run check:clips -- --webkit
node qa/journey.mjs chrome normal 1512x952
node qa/journey.mjs webkit normal 1366x768
node qa/index.mjs chrome 1512x952
node qa/layout.mjs chrome
node qa/places.mjs chrome 1440x900 full
node qa/doors.mjs chrome 1440x900
node qa/compounds.mjs chrome 1440x900
node qa/seats.mjs chrome 1440x900
node qa/player-layout.mjs webkit
node qa/bench.mjs chrome 3840 2160 1 all,soul,human,shadow,royal,hueco,dangai,hell reports/realms session
```

The Chrome tests use the installed Google Chrome. Browser tools start a second server on a free loopback port and stop it at the end. Live audits need internet access. Each full clip check plays all 50 excerpts at normal speed and takes about 24 minutes on this Mac. Use `npm run check:clips -- --resume` to reuse matching successful checks from the past six hours in the same browser version. You can combine it with `--webkit`. The layout check is separate and uses an empty frame.

See [the verification notes](qa/README.md) for results and limitations.


## Publishing updates

GitHub Pages serves the root of the `gh-pages` branch. After testing and committing changes to `public/` on `main`, run the following commands from the repository root.

```sh
git push origin main
git subtree push --prefix public origin gh-pages
```
