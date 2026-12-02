# twinrise.github.io

The source of <https://twinrise.github.io/>: a static page listing the products built with [Shipstarter](https://github.com/twinrise/shipstarter-tanstack-start-core), our TanStack Start starter template.

GitHub Pages serves this repository's `main` branch as is. There is no build step.

| File          | What it is                                                         |
| ------------- | ------------------------------------------------------------------ |
| `index.html`  | The page: markup, styles, SEO meta tags and JSON-LD structured data |
| `favicon.svg` | The Shipstarter mark                                               |
| `robots.txt`  | Allows all crawlers and points them at the sitemap                 |
| `sitemap.xml` | Lists the page URLs. Update `lastmod` when the content changes      |
| `.nojekyll`   | Tells GitHub Pages to serve the files without running Jekyll       |

## Add a product

1. Add a card to the "Built with Shipstarter" list in `index.html`. Use descriptive link text that says what the product is, for example "Maxh3: MiniMax H3 AI video generator".
2. Add a matching `ListItem` to the `ItemList` in the page's JSON-LD block.
3. Update `lastmod` in `sitemap.xml`.
4. Add the product to the "Built with Shipstarter" table in the [template's README](https://github.com/twinrise/shipstarter-tanstack-start-core#built-with-shipstarter).
