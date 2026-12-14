# Sharamoff

Ihar Sharamau’s portfolio for web design, UI design, and web development. [Visit sharamoff.com](https://www.sharamoff.com/)

## Local development

Run the following from the project root with Node.js 22 or later and npm installed.

```sh
npm ci
npx gulp
```

Gulp builds the site into `BUILD/` and starts BrowserSync at `http://localhost:3000`. Changes to watched source files trigger the corresponding build task.

| Command | Output |
| --- | --- |
| `npx gulp build` | Builds the site without starting a server |
| `npx gulp html:build` | Builds the HTML pages |
| `npx gulp style:build` | Compiles and minifies the SCSS |
| `npx gulp js:build` | Bundles and minifies the JavaScript |
| `npx gulp image:build` | Copies images from `SRC/img/` |
| `npx gulp seo:build` | Copies `robots.txt`, `sitemap.xml`, and `.htaccess` |

## Project structure

- `SRC/index.html` contains the portfolio grid, project descriptions in HTML templates, and the shared Project Info dialog.
- `SRC/me.html` contains the About page.
- `SRC/style/` holds SCSS. Tile styles live in `_content-projects.scss`, and dialog styles live in `_modal-info.scss`.
- `SRC/js/` holds JavaScript. The interaction logic lives in `_function.js`.
- `BUILD/` contains the site's publishable files, including standalone assets and project case directories.

### Project directories in `BUILD/`

| Directory | Project |
| --- | --- |
| `BUILD/_alpen-club` | Front-end layout demo for the Alpen Club ski resort website, with room listings, dining and event information, and a photo gallery. |
| `BUILD/_gvinico` | Case study of a Shopify B2B marketplace connecting Georgian wineries with international distributors, covering brand identity, the wine catalog, winery profiles, and wholesale purchasing. |
| `BUILD/_gvinico-winemap` | Standalone demo of Gvinico’s interactive SVG map of Georgian wine regions. |
| `BUILD/_mantera-residence` | Front-end layout demo for a seafront real estate development in Sochi, showcasing residences, villas, amenities, and concierge services. |
| `BUILD/_q35` | 3D visualization case study for the Q35 corner shower, featuring still renders, promotional animation, and glass and hardware finish variants. |

## Publishing

Build the site, then publish the updated files from `BUILD/` to the portfolio’s `httpdocs` directory in Plesk. Include the hidden `.htaccess` file when publishing redirect changes. The current Gulp tasks leave existing case directories and root-level assets such as PDFs, favicons, and `site.webmanifest` in place. If one of those assets changes in `SRC/`, copy it to `BUILD/` before publishing. Avoid clearing the build or server directory as part of a routine deployment.

The portfolio’s canonical URL is `https://www.sharamoff.com/`. Test server-side redirects on the hosted site. A redirect enforced by the host before Apache processes `.htaccess` can add a hop for an `http://` URL. Mobilographia lives at `https://mg.sharamoff.com/` and has its own document root and `.htaccess` in Plesk.
