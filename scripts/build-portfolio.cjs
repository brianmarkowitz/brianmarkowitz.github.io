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
]);
function checkVisual(visual, project, id) {
  const reviewed = reviewedScreens[id];
  const approvedScreen =
    allowed.has(id) ||
    (reviewed?.src === visual.src &&
      reviewed?.type === visual.type &&
      visual.src.startsWith("static/portfolio/screens/"));
  if (
    !illustrationTypes.has(visual.type) &&
    (!approvedScreen || !screenshotTypes.has(visual.type))
  ) {
    throw Error("Invalid visual or private screenshot: " + project);
  }
  if (typeof visual.alt !== "string" || !visual.alt.trim()) {
    throw Error("Missing media alt text: " + project);
  }
  if (
    !/^static\/[a-zA-Z0-9_./-]+$/.test(visual.src) ||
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
    if (pub && (!x.url || !screenshotTypes.has(x.visual.type))) {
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
  cssVersion = "20261212-showcase";
const arrows = {
  right: '<span class="arrow" aria-hidden="true">→</span>',
  ext: '<span class="arrow" aria-hidden="true">↗</span>',
  down: '<span class="arrow" aria-hidden="true">↓</span>',
};
const mail = "mailto:bmarko@gmail.com",
  linkedin = "https://www.linkedin.com/in/brian-markowitz-126709/",
  github = "https://github.com/brianmarkowitz";
const link = (url, label, c = "inline-link", arrow = "ext") =>
  `<a href="${esc(url)}" class="${c}">${esc(label)} ${arrows[arrow] || ""}</a>`;
const motionBoot = `<script>try{if(localStorage.getItem("portfolio.motion")==="paused")document.documentElement.dataset.motion="paused"}catch(e){}</script>`;
const head = (title, description, prefix, page, image) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#12191b">${page === "" ? motionBoot : ""}<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${urlBase + page}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${urlBase + page}">${image ? `<meta property="og:image" content="${urlBase + esc(image)}">` : ""}<link rel="icon" href="${prefix}static/portfolio/monogram.svg" type="image/svg+xml"><link rel="stylesheet" href="${prefix}styles.css?v=${cssVersion}"></head>`;
const nav = (base) =>
  `<a class="skip" tabindex="0" href="#main">Skip to content</a><header class="mast"><div class="wrap mast-inner"><a class="brand" href="${base || "#top"}" aria-label="Brian Markowitz portfolio home"><img src="${base}static/portfolio/monogram.svg" alt="" width="36" height="36"><span>Brian Markowitz</span></a><nav aria-label="Main navigation"><a class="nav-link" href="${base}#work"><span class="nav-full">Featured work</span><span class="nav-short">Work</span></a><a class="nav-link" href="${base}#index"><span class="nav-full">All projects</span><span class="nav-short">Index</span></a>${link(base + "#about", "About", "nav-link", "")}<a class="contact-link" href="${mail}">Contact ${arrows.ext}</a></nav></div></header>`;
const footer = (base) =>
  `<footer class="site-foot"><div class="wrap foot-inner"><span>Brian Markowitz <b>/</b> Engineering portfolio</span>${link("#top", "Back to top", "foot-link", "")}</div></footer>`;
const label = (n, s) =>
  `<p class="kicker"><span>${n}</span><i aria-hidden="true"></i>${s}</p>`;
const tags = (xs) =>
  `<ul class="tags" aria-label="Technologies and methods">${xs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const picture = (m, base, priority = false) =>
  `<img src="${base + esc(m.src)}" alt="${esc(m.alt)}" width="${m.width}" height="${m.height}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const img = (m, base, priority = false) =>
  `<figure class="plate"><a class="plate-content" href="${base + esc(m.src)}">${picture(m, base, priority)}<span>View full image ${arrows.ext}</span></a><figcaption><strong>${esc(m.type)}</strong> ${esc(m.caption)}</figcaption></figure>`;
const showcases = featured
  .map(
    (p, i) =>
      `<a href="${href(p)}" class="showcase" aria-label="Read the ${esc(p.name)} case study" ${i ? "hidden" : ""}>
     ${picture(p.visual, "", i === 0)}
     <span class="showcase-caption"><span>${two(i + 1)} / ${two(featured.length)}</span> ${esc(p.name)} ${arrows.right}</span>
   </a>`,
  )
  .join("");
// Keep the board inline so reduced-motion follows the page, even in browsers
// that handle the preference differently inside an image document.
const board = fs
  .readFileSync(path.join(root, "static/portfolio/software-stack.svg"), "utf8")
  .trim();
const diagram = `<figure class="system-figure">${board}<figcaption><span class="board-caption">Anatomy of a software system</span><button id="motion-control" class="motion-control" type="button" aria-controls="portfolio-board"><span class="motion-icon" aria-hidden="true"></span><span class="motion-label">Pause motion</span></button></figcaption></figure>`;
const intro = `<section class="hero"><div class="wrap hero-inner">
  <div class="hero-type">
    <p class="hero-label"><i aria-hidden="true"></i>Engineering portfolio</p>
    <h1>Brian<br>Markowitz<span>.</span></h1>
    <p class="hero-role">Principal data architect <span>&amp;</span> software developer</p>
    <p class="hero-blurb">I build data systems for scientific research and software for everyday life, from an interactive atlas to an alarm for two.</p>
    <div class="hero-actions">${link("#index", "Explore all " + all.length + " projects", "action", "down")}${link(byId[16].url || href(byId[16]), "Interactive résumé", "hero-text-link")}</div>
  </div>
  <section id="work" class="featured" aria-label="Featured case studies">
    <div aria-live="polite" aria-atomic="true">${showcases}</div>
    <div class="stepper" hidden>
      <button type="button" aria-label="Previous case study">←</button>
      <button type="button" aria-label="Next case study">→</button>
    </div>
    <noscript>${featured
      .slice(1)
      .map((p) => link(href(p), p.name, "hero-text-link", "right"))
      .join("")}</noscript>
  </section>
</div></section>`;
const filters = ["all", "public", ...Object.keys(content.categories)]
  .map(
    (key, i) =>
      `<button type="button" data-filter="${key}" aria-pressed="${i === 0}">${i === 0 ? "All" : key === "public" ? "Public projects" : esc(content.categories[key])}</button>`,
  )
  .join("");
function mediaLabel(p) {
  if (p.url) return "Public project";
  if (illustrationTypes.has(p.visual.type)) return "Illustration";
  return p.visual.type;
}
const cards = all
  .map(
    (p) => `
  <li class="index-card" data-group="${esc(p.systemId)}" data-public="${Boolean(p.url)}" data-search="${esc([p.title, p.name, p.discipline, content.categories[p.systemId], p.brief, p.contribution, p.tech.join(" "), p.tags.join(" ")].join(" ").toLowerCase())}">
    <a class="index-card-link" href="${href(p)}" aria-labelledby="project-${p.id}">
      <div class="index-card-art plate-${p.id}${screenshotTypes.has(p.visual.type) ? " screenshot" : ""}">${picture(p.visual, "")}</div>
      <div class="index-card-copy">
        <div class="index-card-meta"><span>${esc(p.discipline)}</span><span>${esc(mediaLabel(p))}</span></div>
        <h3 id="project-${p.id}">${esc(p.name)}${arrows.right}</h3>
        <p>${esc(p.brief)}</p>
      </div>
    </a>
  </li>`,
  )
  .join("");
const index = `<section class="index-section section" id="index" aria-labelledby="index-title"><div class="wrap">
  <div class="section-heading"><h2 id="index-title">Projects<span>.</span></h2><span id="count" role="status">${all.length} projects</span></div>
  <div id="controls" hidden><div class="index-tools">
    <div role="group" aria-label="Filter projects" class="filters">${filters}</div>
    <label class="search"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m15 15 6 6" stroke="currentColor" stroke-width="1.7"/></svg><span class="sr">Search projects</span><input type="search" id="search" placeholder="Search projects" autocomplete="off"></label>
  </div></div>
  <ol class="index-list" id="index-list">${cards}</ol>
  <div class="index-empty" id="index-empty" hidden><h3>No matching projects</h3><p>Try another term or clear the filters.</p><button id="reset" class="plain-button">Clear filters</button></div>
</div></section>`;
const about = `<section class="about section" id="about" aria-labelledby="about-title"><div class="wrap about-grid"><div class="about-copy"><h2 id="about-title">About me<span>.</span></h2><p>I work on both sides of the screen. In research software, I design how records move through a system and how an operator can spot and recover from a failed run. In my own apps, I get to follow a problem all the way from the first idea to the App Store.</p><div class="contacts">${link(mail, "Email Brian", "action", "right")}${link(linkedin, "LinkedIn", "hero-text-link")}${link(github, "GitHub", "hero-text-link")}</div></div>${diagram}</div></section>`;
fs.writeFileSync(
  path.join(root, "index.html"),
  head(
    "Brian Markowitz | Software Development & Data Architecture",
    "Engineering portfolio of Brian Markowitz. Explore case studies in iOS development, data architecture, and web applications, plus an index of selected projects.",
    "",
    "",
    "static/portfolio/portfolio-showcase.png",
  ) +
    `<body id="top">${nav("")}<main id="main">${intro}${index}${about}</main>${footer("")}<script defer src="portfolio.js?v=${cssVersion}"></script></body></html>\n`,
);
for (const p of all) {
  const base = "../../",
    ix = featured.indexOf(p),
    next = ix < 0 ? null : featured[(ix + 1) % featured.length],
    source = p.sourceArchive && base + p.sourceArchive,
    download = p.appDownload || source,
    primary = download
      ? link(download, p.appDownload ? "Download for Mac" : "Download source ZIP", "action", "down") +
        link(p.url, p.linkLabel, "hero-text-link")
      : p.url
      ? link(p.url, p.linkLabel, "action")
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
  const meta = [...(p.role ? [["My role", p.role]] : []), ["Access", p.access]];
  const notes = (n, title, text) =>
    `<section class="note"><div>${label(n, title)}</div><p>${esc(text)}</p></section>`;
  const gallery = p.gallery.map((m) => img(m, base)).join("");
  const details = `<main id="main">
    <section class="detail-hero"><div class="wrap">
      <a class="back" href="../../#index">← All projects</a>
      <div class="detail-grid">
        <div>
          ${label(ix < 0 ? "Project" : "Case " + two(ix + 1), esc(p.discipline))}
          <h1>${esc(p.name)}<span>.</span></h1>
          <p class="detail-deck">${esc(p.brief)}</p>
          <div class="contacts">${primary}${!download && p.secondaryUrl ? link(p.secondaryUrl, p.secondaryLabel, "hero-text-link") : ""}</div>
        </div>
        ${img(p.visual, base, true)}
      </div>
    </div></section>
    <div class="wrap article-grid">
      <div class="article-body">
        ${notes("01", "What I built", p.contribution)}
        ${notes("02", "What it enables", p.outcome)}
        <section class="note">${label("03", "Tools & methods")}${tags(p.tech)}</section>${download && p.installNote ? notes("04", "Installation", p.installNote) : ""}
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
  fs.writeFileSync(
    path.join(dir, "index.html"),
    head(p.name + " | Brian Markowitz", p.brief, base, href(p), p.visual?.src) +
      `<body id="top">${nav(base)}${details}${footer(base)}</body></html>\n`,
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
