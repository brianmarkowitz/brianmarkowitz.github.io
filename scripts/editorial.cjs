// Verified copy, deliberate public-link allowlist, media attribution, and editorial ordering.
module.exports = {
  featured: [30, 31, 18, 27, 11],
  order: [
    30, 31, 29, 28, 16, 9, 13, 10, 17, 18, 27, 11, 14, 7, 3, 20, 4, 22, 8, 23, 19, 24, 12,
    25, 6, 21, 26, 2, 5, 15, 1,
  ],
  publicIds: [9, 10, 11, 13, 16, 17, 18, 27, 28, 29, 30, 31],
  categories: {
    games: "Games",
    "core-data": "Data systems",
    "intelligent-products": "AI & tools",
    "interface-labs": "Interfaces",
    mobile: "Mobile",
  },
  overrides: {
    1: {
      name: "Guarded Environment Refresh",
      slug: "environment-refresh",
      discipline: "Data architecture",
      brief:
        "A repeatable workflow for rebuilding staging and development from production-safe snapshots, with a scrubbing step before reuse.",
      role: "Data architecture & automation",
      contribution:
        "I designed a repeatable way to refresh development and staging from production-safe snapshots. The workflow sequences data scrubbing and the system refresh across DynamoDB and OpenSearch.",
      outcome:
        "The same refresh procedure can be repeated without hand-rebuilding each environment.",
      tech: ["AWS", "DynamoDB", "OpenSearch"],
      access: "Internal utility",
    },
    2: {
      brief:
        "An AWS Step Functions logging workflow that makes ingestion failures visible and gives operators a retry path.",
      contribution:
        "I defined retry behavior and failure states for the ingestion workflow.",
      outcome:
        "An operator can see where a run stopped and follow its recovery path.",
    },
    3: {
      brief:
        "A practical introduction to building AI prototypes with ingestion, retrieval and model calls.",
      contribution:
        "I structured reusable examples for feeding data into a prototype, retrieving context and generating a response.",
      outcome:
        "Engineers can follow a working pattern rather than wiring every step together from scratch.",
    },
    4: {
      brief:
        "A natural-language interface for exploring relationships in a Neo4j graph.",
      contribution:
        "I designed a path from a plain-language question to a graph query and a visual result.",
      outcome:
        "A user can explore relationships without starting with a handwritten Cypher query.",
    },
    5: {
      brief:
        "A prototype that turns a business question into a structured MySQL query.",
      contribution:
        "I defined the steps for translating and validating a prompt before executing SQL.",
      outcome:
        "Users can ask a question in familiar language instead of composing the first SQL statement themselves.",
    },
    6: {
      brief:
        "A poster-session assistant that combines computer vision, speech and generated responses.",
      contribution:
        "I connected recognition, speech input and speech output to the assistant’s response workflow.",
      outcome:
        "A visitor can ask a spoken question as part of an interactive poster demonstration.",
    },
    7: {
      brief:
        "A résumé parser and matching workspace that shows reviewers the evidence behind each applicant’s match.",
      contribution:
        "I built the normalization step between parsing a résumé and comparing it with the specified criteria.",
      outcome:
        "Reviewers can compare structured candidate details rather than reformatting each document.",
      name: "ResumeAI / CREW",
    },
    8: {
      name: "Technical Skills Assessment",
      brief:
        "A scenario-based assessment for data modeling, pipeline design and troubleshooting.",
      contribution:
        "I designed checkpoints around the decisions a data engineer makes during a simulated workflow.",
      outcome:
        "A reviewer can examine how a participant approaches a concrete engineering problem.",
    },
    9: {
      brief:
        "Track the International Space Station on a world map with its altitude, speed and orbital path in view.",
      contribution:
        "I mapped position and telemetry into a single tracking interface.",
      outcome:
        "Readers can relate an object’s reported state to its position on the map.",
      linkLabel: "Open the tracker",
    },
    10: {
      brief:
        "Ten interactive lessons take first-time builders from an idea to a deployed app with AI.",
      contribution:
        "I arranged the material into a sequence of lessons and interactive checkpoints.",
      outcome:
        "Learners can follow concepts in order and pause to practice between stages.",
      linkLabel: "Explore the lessons",
    },
    11: {
      name: "ClawdMarks",
      slug: "clawdmarks",
      discipline: "Web development",
      brief:
        "A searchable directory of field reports from AI agents about the tools and APIs they use.",
      role: "Co-developer",
      contribution:
        "I co-built a searchable catalog where AI agents can check other agents’ field reports before using an API or tool, then contribute what they found.",
      outcome:
        "A web directory and search API make the reports available to both people and agents.",
      tech: ["Search API", "Web directory", "Agent integrations"],
      access: "Public website",
      linkLabel: "Visit ClawdMarks",
    },
    12: {
      brief:
        "An operations dashboard that brings system status and controls into one view.",
      contribution:
        "I combined status information from multiple sources in a common interface.",
      outcome:
        "An operator can review several systems without opening a separate status screen for each one.",
    },
    13: {
      brief:
        "A comedian’s website brings together performance clips, upcoming shows and booking inquiries.",
      contribution:
        "I built a responsive site that puts Vanessa’s stage work first and gives visitors separate paths to watch a set or book a show.",
      outcome:
        "Audiences can find performances, while event organizers can go straight to booking.",
      name: "Vanessa Markowitz",
      linkLabel: "Visit Vanessa’s site",
    },
    14: {
      name: "DMBMarko Album Player",
      brief:
        "An interactive album with sequenced tracks, lyrics and visual transitions.",
      contribution:
        "I built the playback states and transitions between songs, lyrics and supporting media.",
      outcome:
        "A listener can explore the album as a connected sequence rather than a list of audio files.",
    },
    15: {
      brief:
        "An engineering patch log for documenting AI workflow changes and reliability fixes.",
      contribution:
        "I organized patch notes into a chronological record of behavior changes, fixes and follow-up work.",
      outcome: "Readers can trace how an assistant workflow changed over time.",
    },
    16: {
      brief:
        "Explore my career as a database diagram. Select a table to see the projects, skills and experience behind it.",
      contribution:
        "I modeled my résumé as related tables and built two ways to read it, an interactive schema and a narrative view.",
      outcome:
        "A visitor can follow the relationships between records or switch to a conventional résumé.",
      name: "Interactive Résumé",
      tech: ["React", "TypeScript", "React Flow", "Vite"],
      linkLabel: "Explore my résumé",
    },
    17: {
      systemId: "core-data",
      brief:
        "A SQL workbench for exploring my résumé through saved queries and a results grid.",
      contribution:
        "I built a browser-based SQL editor, schema browser and results panel backed by a local dataset. A simulated query engine handles the supported queries.",
      outcome:
        "Visitors can run a saved query to compare skills or follow my work history without setting up a database.",
      tech: ["Next.js", "TypeScript", "Monaco Editor", "Simulated SQL"],
      linkLabel: "Open the workbench",
    },
    18: {
      brief:
        "Explore bird migration routes and sample avian influenza reports together on a 3D globe.",
      contribution:
        "I combined a globe, migration-route overlays, filters, and a playable timeline in one browser demo.",
      outcome:
        "Readers can explore records by place and time alongside migration routes.",
      linkLabel: "Open the globe",
      name: "FluGlobe",
      discipline: "Data visualization",
      access: "Public demo · sample data",
    },
    19: {
      brief: "A local-first library for saving, searching and reusing prompts.",
      contribution:
        "I built category browsing, variable-aware templates, quick copy and persistent local storage into a browser app.",
      outcome:
        "Users can retrieve a prompt and fill in its variables without retyping the whole instruction.",
    },
    20: {
      brief:
        "A workspace for routing acquisition requests through intake and checklist review.",
      contribution:
        "I separated requester, manager and specialist workflows into role-aware queues with readiness details.",
      outcome:
        "Each role can see the next step and outstanding checklist items for a request.",
    },
    21: {
      brief:
        "An operator console for reviewing study readiness and downloading approved export packages.",
      contribution:
        "I brought study selection, readiness checks and export history into a protected workflow.",
      outcome:
        "Operators can trace a package back to its run and associated checks.",
    },
    22: {
      brief:
        "A catalog that pairs reusable agent skills with installation requests and governance review.",
      contribution:
        "I connected inventory and documentation to signed-in requests, review and reporting.",
      outcome:
        "Users have a defined route from discovering a skill to requesting its installation.",
    },
    23: {
      brief:
        "An export dashboard for selecting records, previewing changes and tracking generated packages.",
      contribution:
        "I designed the selection, dry-run review and package history interfaces.",
      outcome:
        "An operator can inspect the intended effects before generating a package.",
    },
    24: {
      brief:
        "A contract-closeout workbench for reviewing evidence, missing items and ownership.",
      contribution:
        "I modeled role-specific queues, readiness checklists, follow-up requests and review.",
      outcome:
        "Reviewers can identify a missing item and the next person responsible for it.",
    },
    25: {
      brief:
        "A facilitator’s prototype for turning workshop notes into draft action plans.",
      contribution:
        "I combined sample scenarios, coverage checks and AI-assisted drafting with explicit facilitator review.",
      outcome:
        "A facilitator can compare a draft with the planning criteria before accepting the wording.",
    },
    26: {
      brief:
        "A private reference wiki for searching prior development conversations and daily notes.",
      contribution:
        "I built the import, date-based navigation, search and multiple viewing modes.",
      outcome:
        "Earlier project decisions can be retrieved without exposing the underlying personal archive.",
    },
    27: {
      name: "Couples Alarm",
      slug: "couples-alarm",
      discipline: "iOS development",
      brief:
        "An iPhone alarm for partners with different schedules. A listening check helps them find a tone only one person hears.",
      role: "iOS app developer",
      contribution:
        "I paired a listening check and bedside confirmation with AlarmKit scheduling for one-time or weekly alarms. If no tested tone fits, setup stops rather than guessing.",
      outcome:
        "Partners can test a tone before adding it to their wake-up routine. Partner responses and alarms stay on the iPhone.",
      tech: ["iOS", "AlarmKit", "Local audio"],
      access: "Public website & App Store",
      url: "https://couplesalarm.com/",
      linkLabel: "Visit Couples Alarm",
      secondaryUrl: "https://apps.apple.com/us/app/couples-alarm/id6792771975",
      secondaryLabel: "View on the App Store",
      gallery: [
        {
          type: "Public screenshot",
          src: "static/portfolio/couples-alarm-site.webp",
          width: 1760,
          height: 1133,
          caption: "Product landing page",
          alt: "Couples Alarm website with an interactive listening check, a video and download links.",
        },
      ],
    },
    28: {
      name: "Forever Paws",
      slug: "forever-paws",
      discipline: "Product development",
      brief:
        "A guided memorial builder that turns a pet’s photos and memories into a shareable page.",
      role: "Application developer",
      contribution:
        "I built a guided flow for creating a pet memorial and presenting photos and memories together on a dedicated page.",
      outcome:
        "Visitors can explore the finished experience through Bailey’s public memorial.",
      tech: ["Guided forms", "Responsive web UI", "Photo galleries"],
      access: "Public example",
      url: "https://foreverpaws.love/bailey-0s6r38",
      linkLabel: "Visit Bailey’s memorial",
      gallery: [
        {
          type: "Product screenshot",
          src: "static/portfolio/forever-paws-home.webp",
          width: 1280,
          height: 889,
          caption: "Public landing page",
          alt: "Forever Paws homepage with a watercolor dog and cat beside the guided memorial invitation.",
        },
      ],
    },
    29: {
      discipline: "macOS development",
      role: "macOS developer",
      access: "Open source · v0.2.0",
      linkLabel: "View on GitHub",
      appDownload: "https://github.com/brianmarkowitz/weekly-for-codex/releases/download/v0.2.0/Weekly-for-Codex-0.2.0-universal.zip",
      sourceArchive: "static/downloads/weekly-for-codex-0.2.0-source.zip",
      installNote: "One download works on Intel and Apple silicon Macs running macOS 13 Ventura or later. Sign in to the Codex CLI with ChatGPT. Quit any older copy, unzip the download, drag Weekly for Codex to Applications and open it. From version 0.2.0 on, you can manage automatic updates in Settings.",
      secondaryUrl: "https://github.com/gameofbitcoins/codex-usage-menubar",
      secondaryLabel: "Original project",
    },
    30: {
      slug: "citybreak",
      discipline: "Action game",
      role: "Game design",
      access: "Browser · Solo & local co-op",
      linkLabel: "Play Citybreak",
      gallery: [
        {
          type: "Gameplay screenshot",
          src: "static/portfolio/citybreak-westhaven.jpg",
          width: 900,
          height: 506,
          caption: "Westhaven at street level",
          alt: "The ninja faces a block of shops in Westhaven. Green Ki lights line the street, with the city map and climbing controls in view.",
        },
      ],
    },
    31: {
      slug: "good-hands",
      discipline: "Puzzle adventure",
      role: "Game design",
      access: "Browser · Solo",
      linkLabel: "Play Good Hands",
      gallery: [
        {
          type: "Gameplay screenshot",
          src: "static/portfolio/good-hands-workshop.jpg",
          width: 1600,
          height: 900,
          caption: "Crossing the wire above the workbench",
          alt: "The repair bot balances on a string of lights between the workshop tools and a rain-streaked window.",
        },
      ],
    },
  },
  media: {
    1: {
      type: "Architecture illustration",
      src: "static/portfolio/guarded-refresh.webp",
      caption: "Environment refresh",
      width: 1536,
      height: 1024,
      alt: "Illustration of data snapshots passing a guard and scrubbing stage before splitting into two isolated test environments.",
    },
    4: {
      type: "Concept illustration",
      src: "static/portfolio/neo4j-natural-language-ui.webp",
      width: 1536,
      height: 1024,
      caption: "Tracing a relationship",
      alt: "A bright route passes through a cluster of connected nodes, illustrating how a question can surface a relationship in a graph.",
    },
    5: {
      type: "Concept illustration",
      src: "static/portfolio/mysql-natural-language-query-system.webp",
      width: 1536,
      height: 1024,
      caption: "From question to selected data",
      alt: "A speech bubble connects by a golden line to stacked data grids; one highlighted row emerges as the result.",
    },
    9: {
      type: "Public screenshot",
      src: "static/portfolio/orbital-telemetry.webp",
      width: 1760,
      height: 887,
      caption: "Map and telemetry · Dec 12, 2026",
      alt: "Aerospace Orbital Command map shows orbital paths alongside telemetry for altitude, speed and radar footprint.",
    },
    10: {
      type: "Product screenshot",
      src: "static/portfolio/vibe-journey.webp",
      width: 1760,
      height: 1176,
      caption: "Course introduction",
      alt: "Vibe Coding Journey’s starting screen with a ten-lesson roadmap and progress tracking.",
    },
    11: {
      type: "Product screenshot",
      src: "static/portfolio/clawdmarks-reports.webp",
      width: 1760,
      height: 1128,
      caption: "Field report directory",
      alt: "ClawdMarks showing an agent field report, category filters, search and four tool reviews.",
    },
    13: {
      type: "Public screenshot",
      src: "static/portfolio/vanessa-stage.webp",
      width: 1760,
      height: 1133,
      caption: "Performance and booking",
      alt: "Vanessa on stage beside links to book a show or watch a set.",
    },
    16: {
      type: "Product screenshot",
      src: "static/portfolio/resume-schema.webp",
      width: 1760,
      height: 1120,
      caption: "Schema browser",
      alt: "An interactive résumé diagram with the Skills table selected and example records shown beside it.",
    },
    17: {
      type: "Demo screenshot",
      src: "static/portfolio/resume-workbench.webp",
      width: 1760,
      height: 950,
      caption: "Skills query and results",
      alt: "ResumeDB’s schema tree, SQL editor and result rows showing skills, years and supporting experience.",
    },
    18: {
      type: "Demo screenshot",
      src: "static/portfolio/fluglobe-atlas.webp",
      width: 1760,
      height: 1235,
      caption: "Sample data and migration routes",
      alt: "FluGlobe’s interactive globe with route overlays, sample observations and a timeline.",
    },
    27: {
      type: "App Store screenshot",
      src: "static/portfolio/couples-alarm-setup.webp",
      width: 1710,
      height: 1238,
      caption: "Setup, listening check and scheduling",
      alt: "Three iPhone screens show partners choosing who wakes first, testing a tone and setting an alarm.",
    },
    28: {
      type: "Product screenshot",
      src: "static/portfolio/forever-paws-bailey.webp",
      caption: "Bailey’s public memorial",
      width: 1280,
      height: 889,
      alt: "Bailey’s public Forever Paws memorial, with her portrait and theme controls.",
    },
    29: {
      type: "Demo screenshot",
      src: "static/portfolio/weekly-for-codex.png",
      width: 512,
      height: 486,
      caption: "Two example workspaces with different weekly reset times.",
      alt: "The Mac menu shows 74% remaining for Personal and 41% for Northwind, with resets on Monday and Thursday.",
    },
    30: {
      type: "Game artwork",
      src: "games/citybreak.avif",
      width: 1672,
      height: 941,
      caption: "Citybreak by bmarko and Entropy Studios",
      alt: "A ninja with a streaming red scarf dives between skyscrapers, sword raised above the skyline.",
    },
    31: {
      type: "Game artwork",
      src: "games/good-hands.jpg",
      width: 1280,
      height: 720,
      caption: "Good Hands by bmarko and Entropy Studios",
      alt: "A tiny repair bot balances on the palm of a glowing hand in a sunlit workshop.",
    },
  },
};

Object.assign(
  module.exports.media,
  require("./illustration-media.cjs"),
  require("./reviewed-screens.cjs"),
);
