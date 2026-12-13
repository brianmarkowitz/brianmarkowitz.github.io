# Brian Markowitz · Engineering portfolio

A static GitHub Pages site with three featured case studies, a searchable gallery, and 29 shareable project pages. The featured work changes only when a visitor selects an arrow. Without JavaScript all three links and all 29 cards remain available. The animated architecture diagram in About respects reduced motion and has a persistent pause control.

## Updating the site

1. Edit the inventory in `projects.js` and the presentation, ordering, and public destination allowlist in `scripts/editorial.cjs`. Preserve existing slugs when renaming a project. The featured list controls the homepage and the next case links.
2. Add vetted local images to `static/portfolio/` and include the source path, type, dimensions, caption, and descriptive alt text. The build requires a screenshot and HTTPS destination for public entries. For project overviews without an outbound link, use a reviewed screenshot from `scripts/reviewed-screens.cjs` or a labeled illustration. The screenshot exception is scoped to the exact project, asset path and type. Review the image itself before adding it, including every record, identifier and visible account. Keep private dashboards and personal records out of public assets. The existing Pages exclusions for legacy images are in `_config.yml`.
3. Run `node scripts/build-portfolio.cjs` and include the regenerated homepage, project pages, and Markdown index with source changes. Pages serves the checked-in HTML.
4. Preview with `python3 -m http.server 8000 --bind 127.0.0.1`. Check desktop and mobile, original-size image links, featured navigation, the public filter, combined search and reset, and direct project links. Check the layout with scripts disabled. Refresh the homepage share image if the opening view changes.

## Image sources

[Weekly for Codex](https://github.com/brianmarkowitz/weekly-for-codex/tree/prepare/weekly-for-codex) uses a native Ventura menu screenshot from the project's demo with fictional workspace readings. The original PNG is stored locally.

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
