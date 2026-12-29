# Notice

The code, the meshes and the drawings of this package are under the MIT licence (see [LICENSE](LICENSE) and [LICENSES/MIT.txt](LICENSES/MIT.txt)).

**Every mesh and drawing is drawn by this package's own code** from plain geometry: boxes, cylinders, extruded outlines and flat shapes, placed by published sizes. Photographs were looked at for where parts sit, and some positions and sizes on the phones and tablets were read as individual measurements from the makers' published dimensional drawings. On some machines the outline and the places of the parts follow a photograph of the device: `data/drawn-from.json` names each of them and the page of every photograph, and `machines.json` marks them `traced`. No machine released up to version 1.10.1 was traced. No third-party 3D file, icon set or photograph is included. Letters and simple shapes on keys and buttons identify the controls. Outside the eight cells below, the package uses its own label art and carries no maker’s logo or brand printing.

## Battery labels

The eight AA, AAA, C and D cells from Duracell Coppertop and Energizer MAX carry their makers’ names and labels to show the real products. The same labels appear on those cells in battery bays. The Duracell lettering uses the supplied wordmark outline. The Energizer lettering follows the heading on the E93 and E95 product sheets. The AA, C and D dimensions follow drawings 3432322, E93 and E95.

Duracell and Energizer are trademarks of their respective owners. This project is not affiliated with, sponsored by or endorsed by either maker. The package’s MIT licence does not cover those marks.

The small sounds of moving parts (`data/sounds`) were generated for this package. None is a recording of a maker's sound, such as a start-up chime.

All trademarks belong to their owners, and this project is not affiliated with, sponsored by or endorsed by any of them.

## The list of machines

`data/wishlist.json` and `docs/wishlist.md` list machines still to come. Where an entry gives a size, it was read from Wikipedia, from Apple's spec pages or, for the NUC line, from Intel's and ASUS's product pages (Intel's through the Internet Archive) and Intel's own product brief and product specification PDFs (the NUC5i5RYK brief, the CMB1BB specification) and in a few cases a retailer's or reviewer's page, and the entry names its page in `dimensionsSource`, entry by entry. Wikipedia's text is under the [Creative Commons Attribution-ShareAlike 4.0 licence](https://creativecommons.org/licenses/by-sa/4.0/); those sizes keep that licence as far as it covers them. Apple's pages are Apple's, under [its site terms](https://www.apple.com/legal/internet-services/terms/site.html), and are used by this project's decision, with no licence from Apple. Intel's and ASUS's pages are theirs, under their own site terms, and are likewise used by this project's decision with no licence from them. So are Samsung's pages and GSMArena's, where the Galaxy Tab rows name them. None of these sizes is under this package's MIT licence, and neither file is in the published package.

The published package carries the names of the machines (`src/wishlist.data.ts`), under which no shape is drawn, and their tags (`src/tags.data.ts`, the `./tags` entry): plain facts such as a CPU's name, how many cores and how much memory, read from the same pages and, for the operating system, wireless, weight, colour and the year a machine was discontinued, from each machine's own page: Apple's spec pages, Intel's Ark pages, Raspberry Pi's product briefs, the makers' pages for the iPhones, iPads and Galaxy Tabs, and Wikipedia's articles (CC BY-SA 4.0). The page of every such tag is named in `data/wishlist.json` (`tagSources`). This package's MIT licence covers its own work; whatever rights those sources hold in what they publish stay theirs.

Its colours (`src/colours.data.ts`, the `./colours` entry) are the same kind of plain fact: the maker's name for a colour, and the page that says the machine came in it, from the makers' own pages (Apple, Microsoft), EveryMac and Wikipedia (CC BY-SA 4.0). A few swatch values are the colour boxes of a Wikipedia article, which `swatch.source` names; the words' chips and the rest are this package's own.

## What it uses

The published package has no runtime dependency of its own. These are peer dependencies the caller installs, and tools used to build and test it; none of their code is copied into the package.

| Name | Version | Licence | Used for |
| --- | --- | --- | --- |
| three | 0.186.1 (peer, >=0.170.0) | MIT | The geometry of the builders, the 3D view |
| react | 19 (optional peer, >=18) | MIT | The React wrapper |
| react-dom | 19 | MIT | Testing the wrapper |
| typescript | 5.9 | Apache-2.0 | The build |
| esbuild | 0.25 | MIT | Bundling the demo |
| @playwright/test | 1.64.0 | Apache-2.0 | The browser tests |
| @axe-core/playwright | 4.14 | MPL-2.0 | Accessibility scans in the browser tests |
| @biomejs/biome | 2.6 | MIT or Apache-2.0 | Lint |
| vitest, @vitest/coverage-v8 | 5.1 | MIT | Unit tests and coverage |
| @types/node, @types/react, @types/react-dom, @types/three | 24, 19, 19, 0.186 | MIT | Types |

The demo site bundles three and, on its check page, react and react-dom, each under the MIT licence.
