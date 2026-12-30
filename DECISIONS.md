# Design decisions

## Scope

The personal atlas contains spoilers for the manga, the original TV anime, Thousand-Year Blood War and the Hell one-shot. Anime-specific material is labeled. Names use familiar romanizations, with selective Japanese type. The target is the owner's Mac on desktop Chrome and Safari. The clip region is the United States, based on the Mac locale and YouTube's country setting. VIZ is the first choice. Unofficial clips are allowed if both the scene and playback check out.

## Reading a universe without a common scale

I chose a set of individually orbitable reliefs, like architectural models on a printed sheet. Connecting paths show ways of crossing worlds. Their length and curvature have no geographic meaning. Soul Society and the Human World are joined by a Senkaimon crossing via the Dangai here. A Hell Butterfly allows a guided passage that avoids exposure to the Dangai. The Garganta surrounds the worlds. A void view attached to the Dangai shows that relationship. The Wandenreich city is drawn separately so it is possible to visit it even when it occupies the same space as Seireitei. Return trips through Hell's gates are an exploration convenience.

Seireitei sits inside Rukongai. Directions at the city's four gates are documented. All 320 districts can be found by number and direction. I use eight rows of ten sectors per quadrant, with increasing distance in bands. Nine district names have confirmed numbers and directions. Fugai has neither and is a separate, explicitly approximate marker. The order of the squad compounds and the coordinates of individual buildings are visual interpretations.

The second invasion and the later transformation of the palace into Wahrwelt are separate views. The five royal towns are documented, their relative positions are inferred. The Espada do not have ten documented private palaces. For members without a named dwelling, I used a documented battlefield or earlier court and labeled the interpretation. Las Noches can change its own corridors. There is no fixed floor plan here.

Hell uses evidence from the manga and one-shot. The scene is a symbolic threshold. It does not assign film-only geography to the manga. London and Reverse London appear as a small companion-series inset because the requested Wiki index includes them.

## Materials and implementation

I chose a hand-built, ink-on-paper visual language with flat pigments, printed shadows and a red navigation accent. No third-party character art, maps, video thumbnails or scene stills are part of the local visuals. All 3D forms are built from code. Font files and the Three.js runtime are local with their licenses. A loopback-only Node server runs without an install or build. There is no database, account, analytics code or deployment. The bundled files make the map usable offline. Following a reference or choosing to play an embedded YouTube scene makes a request to that provider.

## Close views

A red door denotes a deeper layer, a triangle a scene. The eye control hides labels for looking at the art. For a building whose contents would be hidden by its neighbors, the atlas can lift the compound out of its surroundings. Architectural details, furniture and colors are interpretations. The drawings pick out a memorable moment or detail for each location. They can show different dates. Ichigo’s inner landscapes are memories, placed together to make their relationship visible.

The miniature of a building can offer several doors. Each starts at a marked position in the building and opens its own view. The return control and Escape climb back through the same levels. Inside the Captains’ Assembly I hung the thirteen standards in a shallow arc so each is visible. Their arrangement and the seating order in the Espada Meeting Hall are inferred. Both are also indexes into the map. The four leaves in the Crest Room, seals in the detention rooms, station typography and details at the four replica pillars are my own visual interpretations.

On the standards, the lettering and lower number both respond to a click. The target follows the angle of the fabric and stays inside its stitching so one standard's border does not take a click meant for another. In a fully edge-on view the number and the location index remain useful ways to choose a squad.

## What counts as a location

- I used the English Locations index as a starting inventory, then followed places from its article tables, the story, the official episode summaries and supporting articles. A sign, a distinct room, a gate or a scene with a recognizable setting can warrant a visit. I did not turn every fight or organizational unit into a coordinate. This is an editorial atlas. A complete inventory of every unnamed alley, light-novel aside, game stage or speculative prison level would go beyond its scope.
- The original TV anime and expanded Thousand-Year Blood War scenes have explicit continuity notes where applicable. Film-only visits and the Hell Verse descent are separated from the main geography. The film’s Hell is reached from Hell’s section tabs. The old world is a memory at the palace. The three spheres in the Primordial Sea are symbols of the coming division, as are the juxtaposed burial ground and underworld in the memorial rite. No additional realm or position is asserted for Kazui’s shrine.
- I kept Karakura’s guide entries for the homes of Keigo and Mizuiro, labeled their Naruki connection and linked them back to that city. The city limits and distances are inferred. The western towns and London are insets. Ichigo’s first-person landscapes sit behind the clinic article. Old Karakura Station, the level crossings and the river bends are a schematic town, with legibility taking priority over distance.
- The Wiki redirects “North Alley of Wandering Spirits” to Rukongai’s district table. I treat this as an alias. West 3, despite its name Hokutan, is in the western quadrant. Fugai’s sixth ward is a ward within a district of unknown direction and number. The district grid has nine number-and-name pairs, one separate unsited name and 311 entries identified just by quadrant and number. The named pairs have their own street views. They share their sector’s write-up and address, with a final `/street` for a bookmark.
- I use a cutaway to retain the narrative connection between the two sides of a place. Examples include the quartz tips and the forest beneath, the cellular rooms in a prison section, and the view of the scaffold from Rukia’s window. Furniture and proportions are original design choices. The barrier diagrams group the 72 layers in six stacks for readability. Grouping, spacing, the shape of the breach and the relative scale of the structures are invented.

## Passage rules

- An overview path opens a choice of endpoints. Inside a realm, the passage row crosses directly. On a selected door, a circular control lies on the actual entrance and provides the same journey. The entrance point can differ from the position of a label over a building. The chapter list and search remain usable with markers hidden.
- Common crossings make up the overview graph. The royal palanquin path uses the Shiba cannon in the uphill direction. The Chōkaimon at Hōōden gives access to a direct trip to the living world. Its return requires synchronization, so the atlas offers the outbound trip from that specific gate.
- The Gate of the Sun and the Valley of Screams open into the later Wahrwelt. They are local to those parts of the story. A search between unrelated realms uses a short path through the main graph. The caption gives any intermediate stops. A direct bookmark, the overview or a browser history restoration opens the requested state without simulating a journey. Reduced motion also goes straight to the destination.
- The invasion and the exchange of Karakura use a common coordinate frame within each pair. The moving front is an original way of comparing two states. Clicking an endpoint sends a wave out from the center. Dragging the scale gives a diagonal cut through two models instead. Dragging the cut itself moves the same control. Both halves move together when you orbit or zoom. A bookmark preserves the amount of the split. Neither the speed of the change nor the line is part of the story. I hide markers between the two endpoints to avoid implying that buildings from two times stand beside one another.
- Returning from an article to its map preserves the chosen angle, zoom and pan. A reset or a new map starts with a composed shot. A saved location opens in its own framing so it works on a differently sized screen.
- The cannon on the Shiba estate and the replica under the Twelfth Division are distinct visits. Only the latter has the wartime replica route. The passage beside the royal forge leads to the Human World. A link from the forge or the Dangai training passage to Ichigo’s mind uses rain to signal a change of perspective. I treat a memory as a narrative connection.

- I save a comparison when a drag ends or a held key is released. This keeps a long sweep from filling the history stack or hitting WebKit’s write limit. The model follows the pointer and the keyboard throughout the gesture.

## Editing the geography

I kept the 260 place entries and the district generator together in `locations.js`. The chapter introductions, their sources and the two comparisons live with the realms in `worlds.js`. A separate `clips.js` ties playback cues to stable place IDs so editing a description or moving a marker leaves the video unchanged. I grouped each entry’s name, source, text, search terms and links in one place. All 320 districts share a numbering rule. The nine named ones add their own descriptions. The renderer and navigation code use those IDs as well.

## Scenes and network boundaries

I favored a single scene in its location, with a short caption and a quiet play control. I used VIZ where a good matching moment was available. Unofficial sources are labeled with the uploader. The selection is deliberately sparse when footage only mentions a place, has an unrelated soundtrack, is geographically blocked or cannot be confirmed in the embedded player. Scenes are never fetched for thumbnails. The third-party player appears inside the article after a click. Closing a scene removes the player, and leaving the article also stops it. The map itself makes no external request. The checks in the project run separately from the app.

I kept 38 VIZ scenes and 12 clearly credited unofficial uploads. I chose short excerpts around an identifiable place, with the full source a click away. During review, four longer selections experienced a playback interruption near the one-minute mark. I tightened the cues and checked the resulting excerpts through the end in Chrome and WebKit. The US metadata, uploader identity and in-player checks are separate. An iframe appearing on a page alone would say little about whether the clip could be watched.

Short windows give the scene more vertical space while it plays. On a phone the camera recenters in the smaller area above the article. The map remains interactive. The player is removed when closed, and keyboard focus returns to the play control.

## Rendering choices

I chose a local WebGL 2 renderer with an orthographic camera and native DOM text. Every scene is a navigable volume. The models have crisp polygonal silhouettes and separate strokes. Occlusion and sunlight are baked from the geometry under one fixed studio light. A procedural screen pattern and a sheet of fine grain provide the print texture. Shading is stable while orbiting. Only camera moves, direct manipulation and changes to the view request new WebGL frames.

Worker builds transfer mesh buffers to the main thread. Hovering or focusing a destination can warm it, with a short queue, a bounded cache and a synchronous fallback. This keeps heavy work off the input path. Preset shot angles and zoom are adjusted per subject, with restrained camera arcs and a cut at the edges of close-ups to preserve a clear reading margin. Native browser type, vector lines and high-resolution WebGL keep controls and linework usable on the target Mac. On narrow screens the scene sits above the text. The desktop composition is the priority.

## Type, motion and devices

Anton sets the large headings. Barlow Condensed sets the realm names, Manrope carries the descriptions and IBM Plex Mono sets the navigation details. I used the Japanese type available on this Mac for the short parallel names. The large lettering is live type. The numbered standards, signs and window lettering use a local texture sheet painted from type at model construction time.

I left the atlas silent between scenes. The geography does the work of establishing each realm. The slashed view into Karakura, the moon over Las Noches and the court against a red disc are deliberate compositions. The overview gives the largest area to Soul Society so that the distinction between the walled city and surrounding districts survives at a distance. The smallest crossings should still be recognizable by their symbols.

The renderer keeps a native 3840 × 2160 surface at both standard and double density. On larger high-density desktops it limits supersampling to about 9.6 million pixels, with a floor of one drawing pixel per CSS pixel. Text and map controls remain at the browser’s own resolution. A separate overlay keeps movement of the many city markers from invalidating the rest of the sheet. The performance target is continuous orbit on the target Mac. Animation speed depends on the display, browser, power state and other workloads.


## Keeping time changes responsive

The paper tone changes on its own composited surface. I switch inherited ink at the middle of that fade to avoid repainting every piece of text on every frame. Turning the whole effect off made the timing easier but lost the transition into the red sky. The final choice keeps both cities visible in the cut.

The geometry queue builds likely destinations in advance. I reserve early texture uploads for a specific destination after the pointer or keyboard focus pauses on it. A preview can reuse the same six-model cache as a visit. The eviction order protects the active model, a comparison partner and the models involved in an ongoing return or change of era. This keeps speculative work bounded when browsing the index.

