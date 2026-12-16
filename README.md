# Make / Believe

Nine interactive creative experiments and their reconstructed build briefs. The briefs describe the finished work; they are not verbatim transcripts. No API keys or live AI service are required.

## Run locally

Install Node.js, then run `npm install` and `npm run dev`. Open the local URL printed in the terminal. Vite reloads changes during development; some edits reset the canvas state. Build with `npm run build` and preview with `npm run preview`.

## Library choices

- [Vite](https://vite.dev/guide/) provides a fast local server and a production build for this static app.
- [p5.js](https://p5js.org/) is a beginner-friendly creative coding library. Gravity Playground, Alien Aquarium and Volcano Island use p5 in separate instances; it is loaded only when one of them is opened. The six existing canvas experiments remain self-contained so their original prompts and implementation stay understandable.
- [Lucide](https://lucide.dev/guide/packages/lucide) provides consistent SVG icons for common controls. Native buttons, details and dialog elements and CSS Grid/Flexbox provide the existing responsive shell without a framework dependency.
- [Phaser](https://phaser.io/) is a good next choice for the boss fight, dungeon and platform games: it has scenes, input and game physics. [Three.js](https://threejs.org/) is suited to a future true 3D diorama or planet. [PixiJS](https://pixijs.com/) is an alternative when a 2D artwork needs a larger GPU-rendered scene. These are intentionally not shipped until an experiment needs them. [Radix Primitives](https://www.radix-ui.com/primitives) offers accessible UI components, but its components require React; a migration is not justified for this small shell yet.

Deploy as a Render static site with build command `npm ci && npm run build` and publish directory `dist`.
