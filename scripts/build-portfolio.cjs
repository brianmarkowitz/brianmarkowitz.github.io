"use strict";
// Build once with Node; GitHub Pages serves plain HTML. No runtime dependencies or client-side data fetching.
const fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm");
const root = path.resolve(__dirname, ".."),
  content = require("./editorial.cjs");
const rawProjects = vm.runInNewContext(
  fs.readFileSync(path.join(root, "projects.js"), "utf8") + ";rawProjects",
);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const couple = {
  id: 27,
  title: "Couples Alarm",
  systemId: "mobile",
  year: "",
  tags: [],
  stack: "",
  proof: "",
  demoUrl: "",
};
const allowed = new Set(content.publicIds);
// Permission to show a specific reviewed image is independent of permission
// to link out. Do not let a gallery or legacy file inherit the exception.
const reviewedScreens = require("./reviewed-screens.cjs");
const illustrationTypes = new Set([
  "Architecture illustration",
  "Concept illustration",
  "Conceptual illustration",
]);
const screenshotTypes = new Set([
  "App Store screenshot",
  "Product screenshot",
  "Archived screenshot",
  "Public screenshot",
  "Demo screenshot",
  "Gameplay screenshot",
]);
// The two existing game covers live outside static/. Keep the exception tied
// to the approved work and path, and never present key art as a screenshot.
const gameCovers = {
  30: "games/citybreak.avif",
  31: "games/good-hands.jpg",
};
const approvedCover = (visual, id) =>
  allowed.has(id) && visual.type === "Game artwork" &&
  Object.hasOwn(gameCovers, id) && visual.src === gameCovers[id];
function checkVisual(visual, project, id) {
  const cover = approvedCover(visual, id);
  const reviewed = reviewedScreens[id];
  const approvedScreen =
    allowed.has(id) ||
    (reviewed?.src === visual.src &&
      reviewed?.type === visual.type &&
      visual.src.startsWith("static/portfolio/screens/"));
  if (
    !cover && !illustrationTypes.has(visual.type) &&
    (!approvedScreen || !screenshotTypes.has(visual.type))
  ) {
    throw Error("Invalid visual or private screenshot: " + project);
  }
  if (typeof visual.alt !== "string" || !visual.alt.trim()) {
    throw Error("Missing media alt text: " + project);
  }
  if (
    (!cover && !/^static\/[a-zA-Z0-9_./-]+$/.test(visual.src)) ||
    visual.src.split("/").includes("..") ||
    !fs.existsSync(path.join(root, visual.src))
  ) {
    throw Error("Missing or unsafe media path: " + project + " " + visual.src);
  }
  if (
    !Number.isInteger(visual.width) ||
    !Number.isInteger(visual.height) ||
    visual.width < 1 ||
    visual.height < 1
  )
    throw Error("Invalid media dimensions: " + project);
}
const paws = {
  id: 28,
  title: "Forever Paws",
  year: "",
  systemId: "interface-labs",
  tags: [],
  stack: "",
  proof: "",
  demoUrl: "",
};
const all = [...rawProjects, couple, paws]
  .filter((p) => !(content.omit || []).includes(p.id))
  .map((p) => {
    const c = content.overrides[p.id] || {},
      m = content.media[p.id],
      pub = allowed.has(p.id);
    const url = pub ? c.url || p.demoUrl || p.codeUrl || "" : "";
    const x = {
      ...p,
      systemId: c.systemId || p.systemId,
      name: c.name || p.title,
      slug: c.slug || slug(p.title),
      discipline: c.discipline || content.categories[c.systemId || p.systemId],
      role: c.role || null,
      brief: c.brief || p.summary,
      contribution: c.contribution || p.architecture,
      outcome: c.outcome || p.impact,
      tech:
        c.tech ||
        p.stack
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
      url: /^https:\/\//i.test(url) ? url : "",
      secondaryUrl:
        pub && /^https:\/\//i.test(c.secondaryUrl || "") ? c.secondaryUrl : "",
      secondaryLabel: c.secondaryLabel || "Related public link",
      linkLabel:
        c.linkLabel ||
        (p.demoUrl && /login|protected/i.test(p.proof)
          ? "Visit site (sign-in required)"
          : p.demoUrl
            ? "Visit project"
            : "View source"),
      access:
        c.access ||
        (!pub
          ? "Project overview"
          : p.demoUrl && /login|protected/i.test(p.proof)
            ? "Sign-in required"
            : p.demoUrl
              ? "Public project"
              : "Source"),
      visual: m || null,
      gallery: c.gallery || [],
      appDownload: pub && /^https:\/\//i.test(c.appDownload || "") ? c.appDownload : "",
      sourceArchive: pub ? c.sourceArchive : null,
      installNote: c.installNote,
    };
    if (x.sourceArchive) {
      if (!/^static\/downloads\/[a-z0-9.-]+\.zip$/.test(x.sourceArchive))
        throw Error("Invalid download path for " + x.name);
      const file = path.join(root, x.sourceArchive);
      const digest = require("node:crypto").createHash("sha256").update(fs.readFileSync(file)).digest("hex");
      if (fs.readFileSync(file + ".sha256", "utf8").trim() !== digest + "  " + path.basename(file))
        throw Error("Checksum mismatch for " + x.name);
    }
    if (!x.visual)
      throw Error("Homepage project needs an approved image: " + x.name);
    if (reviewedScreens[p.id] && x.visual.src !== reviewedScreens[p.id].src) {
      throw Error("Expected the reviewed screenshot for " + x.name);
    }
    const hasScreen = screenshotTypes.has(x.visual.type) ||
      (approvedCover(x.visual, p.id) && x.gallery.some((m) => m.type === "Gameplay screenshot"));
    if (pub && (!x.url || !hasScreen)) {
      throw Error(
        "Public project needs a destination and a real screenshot: " + x.name,
      );
    }
    const visuals = [x.visual, ...x.gallery];
    for (const visual of visuals) checkVisual(visual, x.name, p.id);
    return x;
  })
  .sort((a, b) => content.order.indexOf(a.id) - content.order.indexOf(b.id));
const byId = Object.fromEntries(all.map((p) => [p.id, p])),
  featured = content.featured.map((id) => byId[id]);
const href = (p) => "work/" + p.slug + "/",
  two = (n) => String(n).padStart(2, "0");
const urlBase = "https://brianmarkowitz.github.io/",
  assetVersion = "20270101c";
const markPath = "static/portfolio/open-cube.svg";
const mark = fs.readFileSync(path.join(root, markPath), "utf8").trim();
const mail = "mailto:bmarko@gmail.com",
  linkedin = "https://www.linkedin.com/in/brian-markowitz-126709/",
  github = "https://github.com/brianmarkowitz";
const paths = {
  right: "M4 12h16m-7-7 7 7-7 7",
  left: "M20 12H4m7-7-7 7 7 7",
  up: "M12 20V4m-7 7 7-7 7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
  ext: "M5 19 19 5M6 5h13v13",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  pad: "M8 5h8c3 0 4.4 2.2 5 5l1 6a2.7 2.7 0 0 1-4.6 2.4L14.7 16H9.3l-2.7 2.4A2.7 2.7 0 0 1 2 16l1-6c.6-2.8 2-5 5-5ZM5.8 10.5h4m-2-2v4m6.6-1.2h.2m2.5-2.2h.2",
};
const icon = (name) => name
  ? `<svg class="icon icon-${name}" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
  : "";
const link = (url, text, c = "inline-link", arrow = "ext") =>
  `<a href="${esc(url)}" class="${c}">${esc(text)}${icon(arrow)}</a>`;
const motionBoot = `<script>try{if(localStorage.getItem("portfolio.motion")==="paused")document.documentElement.dataset.motion="paused"}catch(e){}</script>`;
const pageCapture = (filename, alt) => {
  const src = "static/portfolio/" + filename + ".jpg";
  if (!/^[a-z0-9-]+$/.test(filename) || !fs.existsSync(path.join(root, src))) {
    throw Error("Missing or invalid share image: " + src);
  }
  return { src: `${src}?v=${assetVersion}`, alt, width: 1200, height: 630 };
};
const head = (title, description, prefix, page, image) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0d0f12">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${urlBase + page}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${urlBase + page}">
  <meta property="og:image" content="${urlBase + esc(image.src)}">
  <meta property="og:image:width" content="${image.width}">
  <meta property="og:image:height" content="${image.height}">
  <meta property="og:image:alt" content="${esc(image.alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${prefix}static/portfolio/open-cube-32.png?v=${assetVersion}" type="image/png" sizes="32x32">
  <link rel="icon" href="${prefix}${markPath}?v=${assetVersion}" type="image/svg+xml" sizes="any">
  <link rel="apple-touch-icon" href="${prefix}static/portfolio/open-cube-180.png?v=${assetVersion}" sizes="180x180">
  <link rel="preload" href="${prefix}static/portfolio/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
  ${motionBoot}
  <link rel="stylesheet" href="${prefix}styles.css?v=${assetVersion}">
  <link rel="stylesheet" href="${prefix}motion.css?v=${assetVersion}">
  <script defer src="${prefix}portfolio.js?v=${assetVersion}"></script>
</head>
`;
const nav = (base) => `
  <div class="backdrop" aria-hidden="true"></div>
  <a class="skip" href="#main">Skip to content</a>
  <header class="mast">
    <div class="wrap mast-inner">
      <a class="brand" href="${base || "#top"}" aria-label="Brian Markowitz portfolio home">${mark}${base ? "<span>Brian Markowitz</span>" : ""}</a>
      <nav aria-label="Main navigation">
        <a class="nav-link" href="${base}#index">Projects</a>
        <a class="nav-link" href="${base}games/">${icon("pad")}Games</a>
        <a class="nav-link" href="${base}#about">About</a>
        <a class="contact-link" href="${mail}"><span>Get in touch</span><span>Contact</span>${icon("ext")}</a>
      </nav>
      <button id="motion-control" type="button" hidden aria-label="Pause motion"></button>
    </div>
  </header>`;
const footer = `
  <footer class="site-foot">
    <div class="wrap foot-inner">
      <span>Brian Markowitz <b>/</b> Engineering portfolio</span>
      ${link("#top", "Back to top", "foot-link", "up")}
    </div>
  </footer>
</body>
</html>
`;
const label = (n, s) =>
  `<p class="kicker"><span>${n}</span><i aria-hidden="true"></i>${s}</p>`;
const tags = (xs) =>
  `<ul class="tags" aria-label="Technologies and methods">${xs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const picture = (m, base, priority = false) =>
  `<img src="${base + esc(m.src)}" alt="${esc(m.alt)}" width="${m.width}" height="${m.height}" ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const img = (m, base, priority = false) => `
    <figure class="plate">
      <a class="plate-content" href="${base + esc(m.src)}">${picture(m, base, priority)}<span>View full image ${icon("ext")}</span></a>
      <figcaption><strong>${esc(m.type)}</strong> ${esc(m.caption)}</figcaption>
    </figure>`;
const showcases = featured
  .map((p, i) => `
        <a href="${href(p)}" class="showcase ${p.systemId === "games" ? "cover" : "screen"}" aria-label="Featured project ${esc(p.name)} — Read case study"${i ? " hidden" : ""}>
          <span class="feature-visual">${picture(p.visual, "", i === 0)}</span>
          <span class="showcase-caption">
            <span class="feature-label">Featured project</span>
            <span class="feature-title">${esc(p.name)}${icon("ext")}</span>
          </span>
        </a>`)
  .join("");
// Inline the architecture drawing so the same motion preference applies to it.
const board = fs
  .readFileSync(path.join(root, "static/portfolio/software-stack.svg"), "utf8")
  .trim();
const diagram = `<figure class="system-figure">${board}
      <figcaption>Anatomy of a software system</figcaption>
    </figure>`;
const intro = `
<section class="hero" id="work" aria-labelledby="intro-title">
  <div class="wrap hero-inner">
    <div class="hero-type">
      <p class="eyebrow">Engineering portfolio</p>
      <h1 id="intro-title">Brian<br>Markowitz<span>.</span></h1>
      <p class="hero-role">Principal data architect <span>&amp;</span> software developer</p>
      <p class="hero-blurb">I build data systems for scientific research, apps for everyday life and games you can play in a browser.</p>
      <div class="hero-actions">
        ${link("#index", "Explore projects", "action", "down")}
        ${link(byId[16].url || href(byId[16]), "Interactive résumé", "text-link")}
      </div>
    </div>
    <section class="featured" aria-label="Featured case studies" aria-roledescription="carousel">
      <div class="slides" aria-live="polite" aria-atomic="true">${showcases}
      </div>
      <div class="stepper" hidden>
        <span class="position"><span id="slide-number">01</span> / ${two(featured.length)}</span>
        <button type="button" aria-label="Previous case study">${icon("left")}</button>
        <button type="button" aria-label="Next case study">${icon("right")}</button>
      </div>
    </section>
    <noscript><p class="other-features">More featured work ${featured
      .slice(1)
      .map((p) => link(href(p), p.name, "text-link", "right"))
      .join("")}</p></noscript>
  </div>
</section>`;
const filters = ["all", ...Object.keys(content.categories), "public"]
  .map((key, i) => `<button type="button" data-filter="${key}" aria-pressed="${i === 0}">${key === "games" ? icon("pad") : ""}${i === 0 ? "All" : key === "public" ? "Public projects" : esc(content.categories[key])}</button>`)
  .join("\n        ");
function mediaLabel(p) {
  if (p.systemId === "games") return "Browser game";
  if (p.url) return "Public project";
  if (illustrationTypes.has(p.visual.type)) return "Illustration";
  return p.visual.type;
}
const cards = all
  .map((p) => {
    const search = [p.title, p.name, p.discipline, content.categories[p.systemId], p.brief, p.contribution, ...p.tech, ...p.tags];
    return `
    <li class="index-card" data-group="${esc(p.systemId)}" data-public="${Boolean(p.url)}" data-search="${esc(search.join(" ").toLowerCase())}">
      <div class="index-card-art plate-${p.id}${screenshotTypes.has(p.visual.type) ? " screenshot" : ""}">
        ${picture(p.visual, "")}
      </div>
      <div class="index-card-copy">
        <div class="index-card-meta"><span>${esc(p.discipline)}</span><span>${esc(mediaLabel(p))}</span></div>
        <h3 id="project-${p.id}">${link(href(p), p.name, "index-card-link", "right")}</h3>
        <p>${esc(p.brief)}</p>
      </div>${p.systemId === "games" && p.url ? `
      <a class="play-link" href="${esc(p.url)}" aria-label="${esc(p.linkLabel)}">Play</a>` : ""}
    </li>`;
  })
  .join("");
const index = `
<section class="index-section section" id="index" aria-labelledby="index-title">
  <div class="wrap">
    <div class="section-heading">
      <h2 id="index-title">Projects</h2>
      <span id="count" role="status" aria-atomic="true"><span>${all.length}</span><span class="sr"> projects</span></span>
      <label class="search" hidden>${icon("search")}<span class="sr">Search projects</span><input type="search" id="search" placeholder="Search projects" autocomplete="off"></label>
    </div>
    <div id="controls" hidden>
      <div role="group" aria-label="Filter projects" class="filters">
        ${filters}
      </div>
      <div class="view-switch" role="group" aria-label="Project layout">
        <button type="button" data-view="grid" aria-label="Grid view" title="Grid view" aria-pressed="true">${icon("grid")}</button>
        <button type="button" data-view="list" aria-label="List view" title="List view" aria-pressed="false">${icon("list")}</button>
      </div>
    </div>
    <ol class="index-list" id="index-list">${cards}
    </ol>
    <div class="index-empty" id="index-empty" hidden>
      <h3>No matching projects</h3>
      <p>Try another term or clear the filters.</p>
      <button id="reset" class="plain-button">Clear filters</button>
    </div>
  </div>
</section>`;
const about = `
<section class="about section" id="about" aria-labelledby="about-title">
  <div class="wrap about-grid">
    <div class="about-copy">
      <h2 id="about-title">About me<span>.</span></h2>
      <p>I’m Brian Markowitz, a principal data architect and software developer. I help research teams track how data moves through their systems and recover when a step fails.</p>
      <p>My personal projects often start with a question. Can an alarm wake just one person? Could a database diagram double as a résumé? What if you could climb a skyscraper and then cut it in half?</p>
      <div class="contacts">${link(mail, "Email Brian", "action")}${link(linkedin, "LinkedIn", "text-link")}${link(github, "GitHub", "text-link")}</div>
    </div>
    ${diagram}
  </div>
</section>`;
fs.writeFileSync(
  path.join(root, "index.html"),
  head(
    "Brian Markowitz | Software Development & Data Architecture",
    "Explore Brian Markowitz’s data systems, apps and browser games, including Citybreak and Good Hands.",
    "",
    "",
    pageCapture("portfolio-showcase", `Brian Markowitz’s engineering portfolio. ${featured[0].visual.alt}`),
  ) + `<body id="top">${nav("")}
<main id="main">${intro}${index}${about}
</main>${footer}`,
);
for (const p of all) {
  const base = "../../",
    isGame = p.systemId === "games",
    ix = featured.indexOf(p),
    next = ix < 0 ? null : featured[(ix + 1) % featured.length],
    source = p.sourceArchive && base + p.sourceArchive,
    download = p.appDownload || source,
    primary = download
      ? link(download, p.appDownload ? "Download for Mac" : "Download source ZIP", "action", "down") +
        link(p.url, p.linkLabel, "text-link")
      : p.url
      ? link(p.url, p.linkLabel, isGame ? "action launch" : "action")
      : link(
          mail + "?subject=" + encodeURIComponent("Portfolio: " + p.name),
          "Discuss this work",
          "action",
          "right",
        );
  const downloads = [];
  if (p.appDownload)
    downloads.push(link(p.appDownload + ".sha256", "App checksum (SHA-256)", "inline-link", "down"));
  if (source) {
    if (p.appDownload)
      downloads.push(link(source, "Download source ZIP", "inline-link", "down"));
    downloads.push(link(source + ".sha256", p.appDownload ? "Source checksum (SHA-256)" : "SHA-256 checksum", "inline-link", "down"));
  }
  if (download && p.secondaryUrl)
    downloads.push(link(p.secondaryUrl, p.secondaryLabel));
  const meta = [...(p.role ? [["My role", p.role]] : []), [isGame ? "Play modes" : "Access", p.access]];
  if (isGame) meta.push(["Credits", "bmarko × Entropy Studios"]);
  const secondary = isGame
    ? link(base + "games/", "Both games", "text-link", "right")
    : !download && p.secondaryUrl ? link(p.secondaryUrl, p.secondaryLabel, "text-link") : "";
  const notes = (n, title, text) =>
    `<section class="note"><h2 class="kicker"><span>${n}</span>${esc(title)}</h2><p>${esc(text)}</p></section>`;
  const gallery = p.gallery.map((m) => img(m, base)).join("");
  const details = `<main id="main">
    <section class="detail-hero"><div class="wrap">
      <a class="back" href="../../#index">${icon("left")}All projects</a>
      <div class="detail-grid">
        <div>
          ${label(ix < 0 ? "Project" : "Case " + two(ix + 1), esc(p.discipline))}
          <h1>${esc(p.name)}<span>.</span></h1>
          <p class="detail-deck">${esc(p.brief)}</p>
          <div class="contacts">${primary}${secondary}</div>
          ${isGame ? `<p class="play-note">${esc(p.proof)}</p>` : ""}
        </div>
        ${img(p.visual, base, true)}
      </div>
    </div></section>
    <div class="wrap article-grid">
      <div class="article-body">
        ${notes("01", isGame ? "Game design" : "What I built", p.contribution)}
        ${notes("02", isGame ? "How to play" : "What it enables", p.outcome)}
        <section class="note"><h2 class="kicker"><span>03</span>Tools &amp; methods</h2>${tags(p.tech)}</section>${download && p.installNote ? notes("04", "Installation", p.installNote) : ""}
        ${gallery}
      </div>
      <aside class="detail-meta">
        ${meta.map(([k, v]) => `<div><small>${esc(k)}</small><strong>${esc(v)}</strong></div>`).join("")}
        ${downloads.join("")}${link("../../#index", "All projects", "inline-link", "right")}
      </aside>
    </div>
    ${next ? `<section class="next-case"><div class="wrap"><p>Next case study</p>${link("../../" + href(next), next.name, "next-link", "right")}</div></section>` : ""}
  </main>`.replace(/^[ \t]+$/gm, "");
  const dir = path.join(root, href(p));
  fs.mkdirSync(dir, { recursive: true });
  const preview = approvedCover(p.visual, p.id)
    ? pageCapture(p.slug + "-share", `${p.name} project page. ${p.visual.alt}`)
    : p.visual;
  fs.writeFileSync(
    path.join(dir, "index.html"),
    head(p.name + " | Brian Markowitz", p.brief, base, href(p), preview) +
      `<body id="top">${nav(base)}\n${details}${footer}`,
  );
}
fs.writeFileSync(
  path.join(root, "Demo Projects Portfolio.md"),
  "# Brian Markowitz: project index\n\nPublic portfolio overviews; a project being listed here does not grant access to the underlying system.\n\n" +
    all
      .map(
        (p) =>
          "- [" +
          p.name +
          "](" +
          href(p) +
          ") · " +
          p.discipline +
          " · " +
          p.brief,
      )
      .join("\n") +
    "\n",
);
console.log("Built " + all.length + " static project pages and home.");
