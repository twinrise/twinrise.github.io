# twinrise.github.io

The source of <https://twinrise.github.io/>, the homepage of Twinrise: the AI products [Maxh3](https://maxh3.io/), [H3img](https://h3img.app/) and [AI Rap Video](https://rapvideoai.io/), and the open-source [Shipstarter](https://github.com/twinrise/shipstarter-tanstack-start-core) TanStack Start template they are built on.

GitHub Pages serves this repository's `main` branch as is. There is no build step.

| File | What it is |
| --- | --- |
| `index.html` | The page: markup, styles, SEO meta tags and JSON-LD structured data |
| `images/` | Product preview images and the avatar |
| `favicon.svg` | The site icon |
| `scripts/avatar.mjs` | Generates the avatar concepts as SVG: `node scripts/avatar.mjs avatars` |
| `robots.txt` | Allows all crawlers and points them at the sitemap |
| `sitemap.xml` | Lists the page URLs. Update `lastmod` when the content changes |
| `.nojekyll` | Tells GitHub Pages to serve the files without running Jekyll |

## Add a project

1. Add an `<article class="item">` card to the Products or Open source section of `index.html`. Use link text that says what the project is, for example "Maxh3: MiniMax H3 AI video generator".
2. Put its preview image (1200 × 630) in `images/` and give it a descriptive `alt`.
3. Add a matching `ListItem` to the `ItemList` in the page's JSON-LD block.
4. Update `lastmod` in `sitemap.xml`.
5. If it is built with Shipstarter, also add it to the "Built with Shipstarter" table in the [template's README](https://github.com/twinrise/shipstarter-tanstack-start-core#built-with-shipstarter).
