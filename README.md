# Brian Markowitz · Engineering portfolio

A static GitHub Pages portfolio with five featured case studies and 31 project pages. [Citybreak](work/citybreak/) and [Good Hands](work/good-hands/) have separate project and Play links. The [Games page](games/) also launches both games.

Visitors can search, filter and switch between grid and list views. The browser history entry remembers those choices when returning from a project. The carousel opens with [FluGlobe](work/fluglobe-visualization/) and changes only with the controls, arrow keys or a horizontal swipe. The project grid starts with the two games. All projects and play links work without JavaScript.

The homepage, project pages and Games page share an animated backdrop in `motion.css`. The pause button in the header saves a site-wide preference in local storage when available. The background, scroll effects, hover animations and architecture diagram respect reduced motion. The backdrop and diagram pause in hidden tabs, and the diagram also pauses offscreen.

## Updating the site

1. Edit the inventory in `projects.js` and the presentation, ordering, and public destination allowlist in `scripts/editorial.cjs`. Preserve existing slugs when renaming a project. The featured list controls the homepage and the next case links.
2. Add vetted local images to `static/portfolio/` and include the source path, type, dimensions, caption, and descriptive alt text. The build requires a screenshot and HTTPS destination for public entries. For project overviews without an outbound link, use a reviewed screenshot from `scripts/reviewed-screens.cjs` or a labeled illustration. The screenshot exception is scoped to the exact project, asset path and type. Review the image itself before adding it, including every record, identifier and visible account. Keep private dashboards and personal records out of public assets. The existing Pages exclusions for legacy images are in `_config.yml`.
3. Run `node scripts/build-portfolio.cjs` and include the regenerated homepage, project pages, and Markdown index with source changes. Pages serves the checked-in HTML.
4. Preview with `python3 -m http.server 8000 --bind 127.0.0.1`. Check desktop and mobile, original-size image links, featured navigation, the Games and Public projects filters, combined search and reset, and direct project and play links. Check the layout with scripts disabled and with reduced motion.
5. When the homepage or game project introductions change, refresh their share previews in `static/portfolio/`. Capture the first 1200 × 630 pixels with reduced motion and save as `portfolio-showcase.jpg`, `citybreak-share.jpg` or `good-hands-share.jpg`. Update the older `portfolio-showcase.png` URL with the same homepage capture.

The header and favicon share [one SVG](static/portfolio/open-cube.svg). The header hides the dark tile behind the cube. For the PNG fallback, render the SVG at 32 × 32 with transparent corners. For the mobile home screen icon, render it at 180 × 180 on `#0d0f12`.

## Image sources

The two game covers come from the existing Games page by bmarko and Entropy Studios. The build allows only the corresponding project to use each cover from `games/` and still requires a gameplay screenshot. The Citybreak capture shows the player at street level in Westhaven. The Good Hands capture shows the repair bot crossing the wire above the workbench. Both come from the games’ own development captures.

DM Sans is served locally from `static/portfolio/fonts/`. The Latin variable font comes from `@fontsource-variable/dm-sans` 6.0.2 under the [SIL Open Font License](static/portfolio/fonts/OFL.txt).

[Weekly for Codex](https://github.com/brianmarkowitz/weekly-for-codex) uses a native Ventura menu screenshot from the project's demo with fictional workspace readings. The original PNG is stored locally.

The following public interfaces were captured on December 12, 2026. The screenshots are stored locally as WebP files.

- [FluGlobe](https://fluglobe.vercel.app/) shows the atlas, route panel, timeline and sample data.
- [ClawdMarks](https://www.clawdmarks.com/) shows the public directory after the welcome screen.
- [Couples Alarm](https://couplesalarm.com/) supplies the secondary landing-page capture. The main image groups Brian’s existing App Store artwork for setup, the listening check, and scheduling (English panels 02, 03 and 05).
- [Vibe Coding Journey](https://vibe-journey-xi.vercel.app/) shows the course introduction.
- [Interactive Résumé](https://brianresume.vercel.app/?table=skills) shows the Skills table and relationships.
- [ResumeDB](https://resumedb.vercel.app/) shows the simulated SQL editor and skills matrix results.
- [Vanessa Markowitz](https://www.vanessamarkowitz.com/) shows the performance and booking homepage.
- [Aerospace Orbital Command](https://isstracker-nine.vercel.app/) shows the loaded map and telemetry, cropped above the third-party camera embed.

[Bailey’s memorial](https://foreverpaws.love/bailey-0s6r38) and the [Forever Paws homepage](https://foreverpaws.love/) retain the public captures from November 25, 2026.

Guarded Environment Refresh, Neo4j Natural Language UI and MySQL Natural Language Query System retain the original concept artwork. Poster Presenter AI Bot uses an OpenAI ImageGen concept illustration. No suitable product screen was found for those four projects. The original illustration prompts are recorded in [illustrations.md](scripts/illustrations.md).

### Additional reviewed screenshots · December 12, 2026

The image catalog and outbound links have separate review criteria. The following 15 entries have screenshots and retain their existing project discussion links. Their underlying applications are not linked from this portfolio.

- Public website captures show the AI prototyping guide, technical assessment introduction, DMBMarko player, Patch Blog index and Prompt Library starter collection.
- Public prototype captures show the Compliance Tracker seeded requester queue, HRSA demonstration landing page and D-TAIP scenario selector. The HRSA workspace reported data unavailable during review. The capture shows only the working introduction.
- ResumeAI / CREW shows the matching results view from the October 22 candidate review build with documented synthetic applicants. Mission Control shows a local build with sample health data, cropped before the inventory table. Neither screenshot reports real outcomes.
- Agent Skills Library shows a local static catalog. The iDPCC dashboard shows the local fixture view. ImmPort Intervention/Cohort Export shows the local sign-in page only.
- Brian Wiki shows the archived locked screen. The ImmPort log uses an archived detail of the retry controls with the study, run and operator headers excluded. The original legacy files remain excluded from Pages.
