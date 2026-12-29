# Changelog

## Unreleased

### Fixed
- `render.mjs` left out a misspelt option without a word, so `--stil 0` rendered the whole film. It now stops and names the option.
- `render.mjs --glb --mp4` wrote only the model, and `--still 0 --mp4` only the still. Outputs that cannot go in one run now say so.

## 1.5.0 (2026-12-29)

### Added
- A box of clay stickers on the front page: eyes, glasses, noses, moustaches, hats, ears, ties, shoes, stars, hearts and more. Drag one onto a creature, or tap it and it goes where it belongs. It is real clay that bends and hops along, sticker eyes and mouths become the face, and stickers travel in the link and the film. Links from before still open as they were.
- `d.stick()`, `kit.fitting()` and `kit.sticker()` do the same in code, for any creature made with `kit.doodle()`.
- `render.mjs --clear` leaves out the paper behind a scene, so a still or a WebP is see-through round the clay. The title of the README is made with it, from `scripts/title.js`.
- Show it to others, in the Keep it card, copies your drawing's link ready to paste and points to the thread where people post theirs. The bottom of the front page links there too.
- Everybody who helps gets a clay creature in the README. `scripts/people.js` makes them.
- A broken link on the site ends on a page of its own, with a squashed lump of clay and the way back to drawing. By yuvvalhushcoder (#61).

### Changed
- After Keep it, the card says what it is doing while the film is made: three lumps of clay hop, it counts the pieces as they are shaped, and the heading says the film is being made until it is ready. In a gift it says so in the opener's language.
- Picking another place is quick: while the card is open the other places are sculpted ahead, and a place you go back to is kept.

### Fixed
- Pad Hop never started where the browser blocks storage, and showed no end card after a record run where storage is full. Both now work, and the best score lasts until the page is closed. By imanhaikal (#65).
- Pad Hop's end card said "1 rows", and called a run that only equalled the best one your best yet. By Song-d-s (#48).
- A mistyped scene path now prints one line with the missing path and exits 1 instead of Node's import stack. A scene that exists but has a syntax error still shows the full Node diagnostic. By humoge7502 (#69).
- A misspelt `--light` wrote a black picture. It now stops and lists the names there are. By MalcolmChen97 (#57).
- A cartoon face could come out with big black lumps for eyes and a second pair of eyes on its hair. Big round eyes, touching ones and one that hangs over the edge of the face are now the eyes, with the pupils that were drawn in them.
- An outline that was coloured in stayed a black lump with stripes on it. It now takes the colour it was filled with, and what was drawn inside stays on top.
- A head drawn in open lines round big eyes stayed a bent wire. It is now a head.
- A mouth of ours could appear beside the one that was drawn, or across a door or a beak. It no longer does, and eyes keep clear of a drawn nose.
- Hair drawn over a head took the face. The face goes on the head.
- Save the film or Save a picture pressed before the film was up did nothing. It now says it will save once the film is ready, and does.
- Draw one for me gave no sign that it was still drawing, so a second press seemed to do nothing. It now dims until the drawing is done.
- The faded picture behind the wait showed the middle of the table, often the cat that was already there. It now shows what was drawn, crayon lines included.
- On a slow phone, Draw one for me could come apart: the clay rose before the last lines were down, and the figure's legs stood up as a creature of their own.
- Pages other than the front page had no icon, so browsers asked for a `/favicon.ico` the site does not have.
- With three.js 186 or newer in a page, three.js warned on every stage that soft shadow maps are gone. The kit now asks for the shadow map those releases use anyway.
- `npx claymation bunny.js --still` in a project whose package.json names no `"type"` printed a warning from Node about the module type. It no longer does.
- When part of the film did not arrive, the card only showed a small note under the buttons. It now says the film did not come out and offers Try again.

## 1.4.0 (2026-12-28)

### Added
- **Draw something and it comes alive.** The site's front page is a sheet of paper: draw a line and it swells into clay, opens its eyes and gets up. Pull limbs out of it, press it, draw it friends, then watch it play the lead in a clay pond, on a floating island or beside your own words in clay letters, and save the film.
- `kit.doodle()` turns drawn lines into a clay creature, and `kit.alive()` gives it things to do. `assets/scenes/doodle.js`, also `claymation/doodle` in the npm package, is a whole scene from a drawing, and its `starring()` puts a drawing in the star's place in another scene. `say` sets the words of `clay-letters.js`, in up to three rows, on steps of clay.
- A face you draw is the face it gets: the line of its mouth, its eyes where you put them, in their colours, one eye or three. Coloured dots lower down stay spots. Without one the face goes where there is room for it, clear of any door or window.
- A creature hangs where it was drawn until your hand has rested, and nothing else on the table moves meanwhile, so a slow drawer can go on with it.
- **A link to the film.** Copy the link and whoever opens it sees the film you made, in the place you chose and with your words. The card they open is in their own language, in eight of them.
- Clay letters have a heart, `♥`, and in a browser every alphabet: Thai, Japanese, Cyrillic or an accented É is traced from the machine's own font and rolled from the same coils. The small marks over Thai letters are drawn larger than a font has them, so that two vowels cannot be taken for each other. `kit.canSpell()` says whether a text can be made.
- **Copy for a web page.** The playground and the panel under a drawing give you a whole page that plays what you just made.
- Seven creatures fit on the table and all of them are in the film, at the sizes they were drawn. What was drawn high up, like a sun, stays in the sky.
- `mountStage({ clear: true })` leaves out the paper behind a scene, so it floats on the page's own colour. The example landing page uses it.
- The playground stops a loop that never ends and names the line.
- The README has a whole page with a clay hero to copy, a React component beside it, and the example page has a button for the first. The scenes are in the npm package, as `claymation/scenes/lily-pond.js` and so on.
- The playground says so when a piece is cut flat because it outgrew its box, and names the line.
- Creatures move the way they are built: on legs they walk, something long creeps like a caterpillar, a ball waddles, and whoever has no arms bows instead of waving. `life.play('go')` picks the one that fits.
- `clay({ hand: 1 })`: a surface for close-ups, with thumbed cups that meet in soft ridges, drag lines, and light that soaks through the edges. `clay({ rest: true })` keeps the marks on clay that is bent.
- `claySet({ lampSize })`: a key lamp with a size, so shadows are crisp at the feet and soft further off.
- `flats` in `piece()` and `handmade()`: broad facets where a thumb flattened the clay. `grip` and `offset` in `clay()`: darker hollows, and marks that differ between pieces of the same shape.
- `assets/scenes/bunny.js`, the shortest whole scene. The playground opens on it.
- The scene viewer takes `&poster=picture.jpg` and shows it while the clay is sculpted. The showcase uses it, so a scene no longer starts as an empty page.
- The playground lists the clay letters and a drawing that comes alive, and the showcase links each live scene to it.
- **A fresh pair of eyes on a part you doubt.** Step 4 of SKILL.md now lets the agent show a reviewer that has seen nothing the still and one yes-or-no question about a part it is unsure of. In a test on old renders (`evals/fresh-eyes/`) it saw a known flaw when the question named it, but it is not a way to find flaws nobody suspected: with questions written from the prompt alone it caught 1 of 6. Idea from u/WillowFar6967 on r/ClaudeCode.
- `kit.sculpted()`: run a scene's build in a worker, send over what it sculpted, and build the scene on the page without sculpting.

### Changed
- Fingerprints are finer, fewer and softer, and smudges wander, so they look pressed in and less like wood grain.
- `sd.coil` skips the parts of a long coil that are far away. The shape is the same; the lily pond's rim sculpts in about three quarters of the time.
- The landing page example matches the set's paper to the page, not the page to the paper. Its sky keeps the blue it was given and the edge of the canvas no longer shows.
- The island and the snail scene open in the playground without a warning about a piece cut flat, and a test keeps it so for every scene listed there.
- `mountStage()` listens for Space and `s` only when it fills the page, so a hero inside a page no longer stops Space from scrolling. Pass `keys: true` to keep them.
- A disposed clay material is let go. The kit used to hold on to every one it had made.
- The Films page leads with what agents made from one sentence, and it and the playground now look like the front page.
- A lens with `blur: 0` skips the blur passes, and the lamp's soft shadows no longer leave a light line under feet.
- Highlights at the very edge of a clay piece are held back. One white pixel there used to turn into a glowing bead in the lens.
- The pages load the minified three.js.
- The outline of dark clay in front of bright paper is smooth on low-resolution screens too.
- Eyes blink less often, and pupils no longer poke through closed lids.
- The kit works in pages with newer three.js, up to 0.188. Clay shadows used to stop compiling after 0.165. The command line still needs 0.162.
- The stills in `evals/` are JPEG now, so the files that installing the skill fetches come to about 48 MB instead of 137 MB.

### Fixed
- **Keep it** made the page stand still for up to four seconds while the film's set was sculpted. A worker does that now, and begins when the hand has rested, so the film is often there at once.
- The crayon lagged behind the hand. Creatures are posed in a third of the time, those that hold still are not posed at all, and the table is not drawn again while a line is.
- The site could stand there without any clay when the CDN it loads three.js from was slow. It now serves its own copy.
- Crayon lines vanished when the window changed size or the page lowered its picture quality while somebody was drawing.
- A drawing of many lines made the page stand still for about a second while it was sculpted. Its pieces are now made a few at a time while the crayon is still on the paper.
- A shape drawn in several lines, a house in six or a cat shaded in with thirty, came out as clay wire. The lines of a drawing are now read together: what they close off or shade in is a body, what sticks out of it is a limb, and a face drawn inside is its face.
- Opening the site shortly after a release could run new pages on the old files the browser still had, and the film then failed with a line of code for a message. Every release now has its own file addresses, and a fault says what to do about it.

## 1.3.0 (2026-12-23)

Most of this release comes from a second round of evals: the five prompts that came out "ok" and the two that came out "weak" were run again, the causes went into the kit and the skill, and then fresh agents redid all seven from the prompt alone. Those seven went from 0 good, 5 ok and 2 weak to 4 good, 3 ok and none weak. Everything is in `evals/round2/`, including the blind runs and what still looks wrong.

### Added
- **The sea.** `kit.sea()` is a stretch of water made of long swells that lean and break, with foam on the crests and round the shores you give it. It loops cleanly, and `heightAt(x, z, t)` tells a boat or a buoy where the surface is. The lighthouse eval, which had a flat sheet for a sea, uses it.
- **Four-legged animals.** `kit.critter()` builds a cat, a fox, a dog, a mouse or a bear cub standing, curled up or as a loaf, with a choice of ears, muzzle and tail, open or closed eyes, coat, belly, points and stripes. The cat and fox evals were rebuilt on it, and blind agents picked it up on their own.
- **Colour in patches.** `piece(..., { paint })` and `kit.paintGeometry()` colour a piece by position and normal, so a belly, a stripe or a scorched crust is paint on one shape and not a second shape on top.
- **Baked food.** `kit.baked()` paints a dark crust, pale sides, a scored cut and a dusting of flour on bread, buns and pies.
- `op.folds()` creases a shape in soft folds, for cloth, a sack, or a balloon lying on the grass.
- `kit.reach()` measures how far ahead the camera can see along a track, and the docs give the rule for a runner game: two seconds ahead at the starting speed, one at top speed, on a phone as well as a wide screen. The penguin game went from 1.2 s to 3.3 s of look-ahead on a phone.
- `kit.overlap()` says how much of one character the one in front hides. The snail used to hide 61% of the turtle in the race eval; now 13%. There is a line for it in the skill's checklist.
- `render.mjs --stats` shows how big each piece's sculpting cells are on screen, and lists the pieces whose detail is finer than the screen can show. The balloon eval took 26 s and 3.5 M triangles to build; trimming what the list pointed at brought it to 4 s and 1.7 M.
- `npm run bench` (`scripts/bench-build.mjs`): each scene's build time and a digest of its geometry, to show a speed change moved no vertex.
- **A rainy light.** `light: 'rainy'` is cool, soft and a little dim, for wet days and grey skies; it suits a blue-grey backdrop. It sits beside `studio`, `morning`, `golden`, `overcast` and `night` in `kit.LIGHTS`, the playground's picker, `?light=` links and the `LightName` type. Thanks [@flaviomartil](https://github.com/flaviomartil) (#14).
- **Sound in Pad Hop.** A soft plop for each hop, a splash when the frog misses a pad and a thud when the run ends any other way, all made in Web Audio with no sound files. A sound button (or <kbd>M</kbd>) mutes it, and the choice is remembered. Thanks [@flaviomartil](https://github.com/flaviomartil) (#13).
- A test that fails when a new light preset is missing from the playground, the link loader or the types.

### Changed
- **Scenes build about 40% faster, with the same clay.** `sculpt()` no longer allocates in the loops that visit every grid cell, and the value noise behind lumps and dents makes no closures per sample. Every vertex, normal, colour and index is byte for byte what it was: on the example scenes and the eval scenes, build time went from 29.0 s to 17.0 s and from 60.5 s to 35.6 s in total on one Linux CPU, and the geometry digests did not change.
- The README links the playground and the evals.
- `.claude-plugin/plugin.json` carries the package version again; it had stayed at 1.0.0.

## 1.2.0 (2026-12-13)

### Changed
- `sd.cone` is now a real cone: a flat base at `cy`, straight sides, rounded edges (new optional `r`). It used to be a tapered capsule whose round base bulged below `cy` and wider than `rb`, so tent roofs and hats came out as blobs. The old shape is still there as `sd.drop`, and the bundled scenes use it, so they look exactly as before.

### Fixed
- Loops no longer repeat and skip frames. Wrapping time into the loop with floating point landed some frames a hair before their boundary, so a third of the frames of a 12 fps loop were shown twice while their neighbours never appeared (and some at 15 and 30 fps even without wrapping). Every clip and the gallery were affected; they play smoothly now.
- The breakfast scene's steam and yolk now go round a whole number of times in the loop, so it no longer jumps where it wraps.
- A page that overrides one lens or set option (`overrides: { lens: { blur: 2 } }`) keeps the scene's other options instead of losing them.

### Added
- The playground can save the scene you are editing as a GLB model.
- **Glows, beams and flames.** `kit.glow()` is a material for visible light: added on top and fading out at its outline, so a cone reads as a soft beam and a sphere as a halo. A new section in `set-light-lens.md` gives the recipes for flames (unlit, colours at most 1), the light they throw, and beams.
- `render.mjs --crop x,y,w,h` zooms into a box of a still, drawn at `--ss` times the size, in place of ImageMagick. `--still end` shoots the last frame of the loop. `--loopcheck` measures whether a loop jumps where it wraps.
- `render.mjs --stats` lists the pieces that take longest to sculpt and draw the most triangles, with their colour and position.
- `kit.frame()` takes `tallTarget`, `tallWidth` and `tallHeight`, so a phone can show the heart of a wide scene.
- Notes in the skill for things a first render usually gets wrong: empty edges and floor, white going beige under warm light, torn stripes on thin skins.
- `evals/`: ten prompts run through the skill from scratch, with every round, the scores and what went wrong. The fixes in this release come from it.

## 1.1.0 (2026-12-13)

### Fixed
- Pieces cut by their bounds (a foot pressed flat on the floor, a bowl cut level) are now closed with a flat face. They used to be open underneath, which showed as a ring in the shadow when a piece lifted off the floor.
- The lens blur no longer breaks small bright spots, like the highlight on a bead eye, into a grid of dots. It now takes 17 taps instead of 7 at the same blur size.
- Small nicks in the clay surface have softer edges, so they read as dents rather than stamped marks.
- The starter scene: the bird's head stays in focus through the hop, the snail shell is a real rolled spiral, and the mushroom's spots are pressed into the cap instead of hovering above it.

### Added
- **Use it without an agent.** The kit is an npm package, `claymation`, with TypeScript types: `import { text, piece, createStage } from 'claymation'`, `mountStage` from `claymation/mount`, and `npx claymation scene.js --webp` for the renderer. three stays a peer dependency at 0.162.
- **Export to GLB and OBJ.** `render.mjs --glb` writes the pieces with their colours, baked shadow and clay finish, the scene's camera, and the loop as stop-motion keyframes that play on twos in Blender or any glTF viewer. `--at` exports one pose, `--obj` one pose with the colours baked into the vertices, `--set` brings the backdrop and `--scale` sets the size in metres. In the browser: `toGLB()` and `toOBJ()` from `clayexport.js`.
- **Words and logos in clay.** `text()` rolls letters from coils (or cuts them from a slab), one mesh per letter so each can move; `logo()` turns any SVG path into a clay slab. New scene `clay-letters.js` and a gallery entry.
- `stage.pose(t)` poses a scene without rendering it.
- Tests for letters and logos, for exporting real scenes, and for the package's files and types.
- Tests for closed meshes, a test workflow on Node 22 and 24, issue templates, and this changelog.

## 1.0.0 (2026-12-13)

First release. See the [release notes](https://github.com/fournarin/claymation/releases/tag/v1.0.0).
