# Browser design reviews

The initial working version was viewed in desktop Chrome on the Apple M4 with WebGL 2. Reviews use actual captures of the running site. The paired images show the earlier capture on the left and a later one on the right. Several changes span more than one review. The [release overview](screens/overview.png) shows the result.

## 01 / Composition and legibility

The first 1600 × 940 overview had a convincing negative-space composition, but the Senkaimon and Tenchūren labels sat on architecture, the long Garganta route appeared to meet the wrong realm and the undersides crossed the Japanese captions. On the realm views, the spot labels overlapped each other near Sōkyoku Hill. The outer district ring looked like punctuation, the Dangai like a solid mass. The fifth Zero estate sat behind the citadel. The pale landforms needed printed shadows to hold the buildings together.

I reworked the route splines, moved their captions to the free spans, opened the palace angle and introduced an ink vortex around the near Senkaimon. The cutaway in the Dangai now exposes the path and the Cleaner. I replaced radial dots with irregular blocks, gabled homes, trees and four avenues. Each model bakes a light field and an overhead field for printed shadows. Label collision tests now use rendered text widths. Follow-up shots at 1600 × 940 and 3840 × 2160 show separated titles and routes and a legible central court.

![Two early iterations of the seven-realm overview](https://cdn.jsdelivr.net/gh/FictionalRealms/bleach-atlas@a1273bd2b04eda45b337df405b3e0650442ae684/qa/screens/composition.jpg)

## 02 / Close views and precision

At 1440 × 900, selecting Sōkyoku Hill, Squad locations or North 80 could put buildings directly under the reading column and menu. Several pins duplicated the selected title over the subject. The forest clipped the header. The district grid all but disappeared under the houses. At 4K the thin paths faded when scaled down.

I reserved a clear text column and control edges at every zoom, reframed major landmarks and replaced duplicate selected captions with a locator ring. A spatially projected grid now maps all 320 sectors with a pointer hit test and highlights the nine documented addresses. District selectors and index search provide equivalent access. Paths scale with resolution. Chrome and WebKit follow-up captures verified the changes.

[Compare the district maps](screens/districts.jpg)

## 03 / Story and scale

The close-up review exposed that a pole cut across both Urahara Shop and the clinic. Several minor buildings read as stacks of slabs, especially when enlarged. The academy, laboratories, prison, royal kitchens and Espada rooms warranted more than a roof and a marker. The scene key needed to explain which interiors were interpretive cutaways.

I cleared and redesigned the street fronts. Kurosaki Clinic now has a second floor, examination-room windows, a red cross sign and a bicycle. Urahara Shop has a fabric awning, stock, a vending machine, signs and a delivery truck. Small red doors tell the reader which map labels lead deeper. The shop leads to a subterranean landscape with a shaft and two usable crossings. Central 46 seats forty sages and six judges. The prison is a vertical section. The inner world combines two memories and is labeled symbolic. I took a second set of desktop captures of these places. Two obstructions survived the review. Neighbors hid the lower right corner of the clinic, and Sōkyoku Hill dominated the academy shot. I carried these forward into the next review.

[Compare the clinic views](screens/clinic.jpg)

## 04 / Neighborhoods

At 1600 × 940 the Gotei 13 plate made the divisions easy to find, but a closer look at Squad Thirteen showed a nearly identical set of roofs with no sign of Ukitake’s pond. The laboratory was indistinguishable from a house. Each landmark needed a human-scale reading.

I built thirteen studies with tiled ridges, household fittings and squad banners. All thirteen were reviewed side by side at 1400 × 852. Small props now pick out individual stories, including the Third Division’s drying rack, the Fifth’s turntable and the Thirteenth’s bridge and koi. The city keeps miniature versions of the compounds. The academy, Kuchiki estate and Shiba residence have close views too. I lowered the reading angle inside the offices and pulled back from the cannon. In Karakura I moved the dojo and middle school out of the clinic doorway, added Karasu River and gave the station, school, parks and storefronts recognizable fittings. At 1440 × 900 the clinic doors and lettering are fully visible.

## 05 / Inside the dome and above the court

The 1600 × 940 Las Noches cutaway read as a row of identical cylinders. The first royal houses shared a roofline. The Dangai had a rectangular block for the Cleaner and two of the Hell markers sat on blank stone. Close views had fuzzy edges at precisely the scale where I wanted them to feel sharpest.

I built the Las Noches rooms around individual details, including the aperture in Orihime’s room, the teacups in the Espada hall, the slit of daylight in Aaroniero’s chamber and the long instruments in the control room. The Cleaner has a tapered body with a golden eye and trailing strands. The Hell one-shot has a toothed opening and a physical blade. Street close-ups now use an oblique cut inspired by panel gutters. Follow-up views across all five royal cities showed a final problem. From the springs, the next estate could intrude from the top of the frame. The royal close views lift a single disc from the group and use a lower angle on its buildings.

[Compare the views through the Dangai](screens/dangai.jpg)

## 06 / Finding a place

The flat list hid the difference between a room and a realm. In the next version the index opens on seven chapters. A section shows the places inside it and an action for its map. Rukongai has a separate number grid. I tested a keyboard trip down a column from East 66 to East 76 and inspected the index at 390, 1366 and 1512 pixels wide. Root maps, submaps and the numbered district list all fit.

## 07 / First visits and camera motion

Five frames from each of fourteen journeys made the model swap conspicuous. Building the next model on the main thread compounded the problem. One interval reached 116.7 ms in the [early timing run](reports/before-motion-chrome-1440x900@1.json). I moved preparation to a worker, warmed likely destinations and tuned the angle and scale of the approach. The closer camera now pulls back for long lateral moves. The next strip showed the new model taking over within the same silhouette. [The second timing run](reports/after-motion-chrome-1440x900@1.json) excludes the cost of taking screenshots.

## 08 / Entrances

A marker on Urahara Shop made a good signpost at town scale. Up close it became a button on the roof. I separated the place coordinate from the entrance, placed the action on the shop door and repeated this for other passages. I checked the doorway on the near Senkaimon, the palace gate and the tear into the Garganta. Then I tested the buttons using a mouse, a keyboard and touch.

[Compare the entrance at Urahara Shop](screens/gate.jpg)

## 09 / Comparing the same city

The first held comparison had red fragments on the towers. The cut in the geometry and the graphics over it did not share an edge. I gave the signs and the buildings one diagonal boundary. The line itself can be dragged. Subsequent captures at 26%, 50% and 78% showed a continuous cut through both cities. I also checked orbit, zoom, bookmarks, keyboard movement and the two endpoints in Karakura.

[Compare the two halves of Seireitei](screens/comparison.jpg)

## 10 / The human scale

The crossings and houses were too similar from street level. A train platform, roof and bridge competed for attention in the station view. I built a separate station with track, catenary, railings, roof supports and a two-car train. I gave the homes distinct entrances, replaced blurred sign surfaces and opened the line of sight across the river. I checked how the train and lettering held up from the reverse angle. At the school, the roof and classroom now relate to the same building. The room framing keeps the red sun out of the ceiling.

[Compare Old Karakura Station](screens/station.jpg)

## 11 / The Espada

The first table shot made the far chairs difficult to select. A dark chair hid another, and the high seat vanished behind the row. I changed the composition, separated the controls and used a contrasting head chair. The ten seats and three Privaron doors now lead to individual places. The first battlefield studies had similar debris. I replaced it with different signs of impact, including a crater for Yammy. I checked all thirteen outward trips and returns on desktop and touch.

## 12 / Seeing through a section

In the view of the Shattered Shaft, the well looked capped. In the Forest of Menos, the branches filled the picture and the upper desert vanished. I cut away the front of the shaft to reveal its depth and showed both ends of the quartz trees in one view. I pulled back from Ashido’s refuge to clear the top of the frame. The suspended staircase near Silbern used to disappear behind the palace. Now it reaches a cell that can be entered from the stair.

[Shattered Shaft](screens/shaft.jpg) · [Quartz Canopy](screens/canopy.jpg) · [Suspended Stair](screens/stair.jpg)

## 13 / Time and memory

The training passage looked like another view of the Cleaner. The Two Zangetsu showed a rain-soaked skyline with little reason to stop. I separated the caught current, four points of restraint and the empty walkway. I gave each inner landscape its own scale and palette. The pair of blades is now visible in silhouette at thumbnail size. I followed the new rain transitions from the Dangai and the royal forge and checked that I could return to the right place.

[Training Passage](screens/passage.jpg) · [The Two Zangetsu](screens/blades.jpg)

## 14 / Around Sōkyoku Hill

The original framing hid the relation of the bridge, the stair and the cell. I rebuilt the hill section around the walk from the tower. In the next capture the cave was dark enough to disappear, so I opened the rock face and set the entrance by hand. The bridge now leads in both directions. I replaced a closed roof at Central 46 with a separated upper compound and exposed hall, then added exterior ribs to make the cut legible when rotated.

![Sōkyoku Hill and the path to the tower](https://cdn.jsdelivr.net/gh/FictionalRealms/bleach-atlas@a1273bd2b04eda45b337df405b3e0650442ae684/qa/screens/hill.jpg)

[Compare Central 46](screens/assembly.jpg)

## 15 / Reading while exploring

At 1366 × 768 the last links and page controls slipped below the article. I moved the pager into the back row and made spacing respond to the actual height of the content. In phone captures the red disc behind Zaraki was running into the bottom controls. I moved it into the map area. The final column test sets 295 views at each of 16 sizes in each engine. A second check opens the articles in the live application.

[Compare the same court entry at 1366 × 768](screens/column.jpg)

## 16 / Inside a squad

The commander’s office and the captains’ meeting opened on almost the same tiled roof. I built the rooms, framed the distant tower in the office window and turned the thirteen hanging standards into entrances. In the first hall capture the transparent parts of the central lettering printed white. Fixing the material restored the fabric around the glyph. I adjusted the infirmary angle to expose the beds and made the academy targets opaque. The small-screen check found a covered button, so label placement now reserves the projected control positions before adding names. I reopened all twenty rooms from their compounds and came back through their headers and Escape.

![Captains’ Assembly before and after the interior study](https://cdn.jsdelivr.net/gh/FictionalRealms/bleach-atlas@a1273bd2b04eda45b337df405b3e0650442ae684/qa/screens/banners.jpg)

## 17 / A playing scene in a short window

At 375 × 667 the player fit and the close control fell below the edge. At 320 × 568 even the player was clipped. I removed the fade while playing and borrowed vertical space from the model. The next screenshots showed the bottom of Central 46 cut off. The camera now uses the remaining height and the closest controls recede on short screens. I checked eight article layouts at each of 15 sizes per engine. The separate end-to-end playback check uses real players.

Rapid resizing in WebKit also exposed repeated notifications when a column adjusted its own padding. Observing the outer box fixed this. All 528 map and viewport combinations then passed on both engines.


## 18 / Moving a dense map

Still images concealed a problem. In the [first broad 4K run](reports/before-pins-4k.json), Karakura and Seireitei dropped to 44 and 47 fps. The same city geometry in Rukongai held 60. I repeated the camera path with different marker and mask settings. The location math took a fraction of a millisecond on most frames. The slowdown varied even between identical passes. I constrained the overlay’s repaint area and let the browser composite each marker’s motion independently. In the [repeat run](reports/repeated-cities-4k.json), all six orbits of the two cities held 60 fps with the same full-resolution buffer and labels enabled. I checked a wider set of views separately. The measurements are in [the verification notes](README.md).


## 19 / A change of paper

The [first double-density WebKit travel run](reports/before-webkit-travel.json) had visible pauses. Several were clustered in the first half-second of a change of era. Turning off the color transition for a diagnostic pass made those clusters disappear. I separated the paper from the foreground, kept the paper fade and changed the ink once during it. I also moved lettering and texture preparation ahead of the first shot when a reader pauses on a destination.

Four frames from the revised invasion show the title staying legible and the camera holding its angle as the Wandenreich reaches the walls. I repeated the transition in both directions, checked Karakura and tried moving between ten buildings before committing to a visit. The active model survived the sequence and the last choice still opened correctly.

![Four frames of the second invasion, read from left to right](https://cdn.jsdelivr.net/gh/FictionalRealms/bleach-atlas@a1273bd2b04eda45b337df405b3e0650442ae684/qa/screens/sequence.jpg)


## 20 / When the banner points to the next squad

A [WebKit orbit](reports/before-banners-webkit.json) of the Captains’ Assembly fell to 47 fps. The next [four orbits](reports/before-banners-halls.json) all passed 60, though one still had thirteen long frames. I tried holding the thirteen invisible links at a fixed size while orbiting. Those [four diagnostic passes](reports/banner-diagnostic.json) had no intervals above 24 ms. The old rectangles also extended beyond the cloth when viewed at an angle. In the left capture, pointing inside the eighth banner brought up Squad 10.

I now project the height and the slant of each standard and move the target with a single transform. The first version covered the border stitching, so the edge of Squad 12 could catch clicks meant for 10. Pulling the target inside the stitching fixed it. Both captures below use the same camera and pointer coordinates. The right one now names Squad 8.

![Squad 8 at the same angle before and after correcting the hit area](https://cdn.jsdelivr.net/gh/FictionalRealms/bleach-atlas@a1273bd2b04eda45b337df405b3e0650442ae684/qa/screens/targets.png)

A separate [test](banners.mjs) projects five points on each banner from the geometry. It checks which control would receive a click and repeats the old misdirected click. I tried three angles at five browser sizes. All 975 points and all five clicks reached the intended squads.

## 21 / The address stops before the red line

An automated trip through every district reached WebKit’s limit on rapid history writes. It was moving much faster than someone reading a map, so I added a short pause between districts. I could also reproduce the limit with an ordinary control. Holding a time slider’s arrow key for a complete sweep and then partway back left the red line at 61% and the [browser address at the invasion](reports/before-held-webkit.json).

The atlas now renders every repeat and saves the comparison when the key comes up or the control loses focus. In [Chrome](reports/held-chrome.json) and [WebKit](reports/held-webkit.json), 139 steps now make two address changes. The exact comparison survives a copied link. Back returns to the invasion or replica. I checked the pointer drag, divider drag, orbit, reload and both time buttons again after that change.
