import type { Plugin } from "vite";
import projects from "./src/data/projects.json";

/**
 * One plain, crawlable page per study at /studies/<slug>/, an index at /studies/ and the sitemap.
 *
 * The app shows a study in an overlay at /#project/<slug>; search engines index none of that, because
 * everything after # is one page to them. These pages carry the same text from the same JSON, so they
 * cannot drift from the app, and each links to the interactive view.
 */
const SITE = "https://moosarazauaf.github.io";
const AUTHOR = "Muhammad Moosa Raza";
const ORCID = "https://orcid.org/0009-0009-1215-2021";

type Study = (typeof projects)[number] & { basis?: string[]; methods?: { label: string; text: string }[] };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clip = (s: string, n: number) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…");
// Inside <script type="application/ld+json">, "</" would end the script early.
const ld = (o: unknown) => JSON.stringify(o, null, 1).replace(/<\//g, "<\\/");

const CSS = `
:root{--paper:#f4f1ea;--ink:#0f1d16;--muted:#4f5a53;--line:#d8d4ca;--accent:#2f6b46}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:var(--accent);text-underline-offset:.18em}a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.skip{position:absolute;left:-999px}.skip:focus{left:1rem;top:1rem;background:var(--ink);color:var(--paper);padding:.5rem .8rem}
header,main,footer{max-width:46rem;margin:0 auto;padding:0 1rem}
header{display:flex;justify-content:space-between;gap:1rem;padding-top:1.2rem;padding-bottom:1.2rem;border-bottom:1px solid var(--line);font-size:.9rem}
header a{color:var(--ink);text-decoration:none;font-weight:600}
.meta{font:500 .78rem/1.5 ui-monospace,"JetBrains Mono",Consolas,monospace;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
h1{font-size:clamp(1.7rem,4.5vw,2.4rem);line-height:1.15;letter-spacing:-.02em;margin:.4rem 0 1rem}
h2{font-size:1.15rem;margin:2.2rem 0 .6rem}
.finding{font-size:1.15rem;border-left:3px solid var(--accent);padding-left:1rem}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(10rem,1fr));gap:.8rem;padding:0;list-style:none}
.metrics li{border:1px solid var(--line);border-radius:6px;padding:.7rem .8rem}.metrics b{display:block;font-size:1.25rem}
.metrics span{font-size:.85rem;color:var(--muted)}
figure{margin:1.6rem 0}img{max-width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:4px;background:#fff}
figcaption{font-size:.9rem;color:var(--muted);margin-top:.4rem}
.cta{display:flex;flex-wrap:wrap;gap:.8rem 1.4rem;margin:1.4rem 0}
.methods{border:1px solid var(--line);border-radius:6px;padding:.4rem 1rem;margin:0}.methods dt{font:600 .78rem/1.5 ui-monospace,"JetBrains Mono",Consolas,monospace;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-top:.6rem}.methods dd{margin:0 0 .4rem}
.tags{display:flex;flex-wrap:wrap;gap:.4rem;padding:0;list-style:none}.tags li{font-size:.8rem;border:1px solid var(--line);border-radius:99px;padding:.1rem .6rem}
.list{padding:0;list-style:none}.list li{border-top:1px solid var(--line);padding:1rem 0}.list li:last-child{border-bottom:1px solid var(--line)}
.list h2{margin:.2rem 0 .3rem;font-size:1.1rem}.list p{margin:.2rem 0;color:var(--muted)}
footer{margin-top:3rem;padding-top:1.2rem;padding-bottom:2.4rem;border-top:1px solid var(--line);font-size:.85rem;color:var(--muted)}
@media (prefers-color-scheme:dark){:root{--paper:#0f1d16;--ink:#eeeae0;--muted:#a9b3ab;--line:#2c3b33;--accent:#7fc79a}}
`;

const author = { "@type": "Person", name: AUTHOR, url: SITE + "/", sameAs: [ORCID, "https://github.com/moosarazauaf"] };

function page(o: { title: string; desc: string; path: string; image?: string; ld: unknown; body: string; type?: string }) {
  const url = SITE + o.path;
  const img = o.image ? SITE + "/" + o.image : SITE + "/img/share-card.jpg";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<meta name="author" content="${AUTHOR}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#f4f1ea">
<meta property="og:type" content="${o.type ?? "article"}">
<meta property="og:site_name" content="${AUTHOR}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.desc)}">
<meta name="twitter:image" content="${img}">
<script type="application/ld+json">${ld(o.ld)}</script>
<style>${CSS}</style>
</head>
<body>
<a class="skip" href="#main">Skip to the study</a>
<header><a href="/">${AUTHOR}</a><nav aria-label="Site"><a href="/studies/">All studies</a></nav></header>
<main id="main">
${o.body}
</main>
<footer>Every study is open: code, data sources and results. <a href="/">Interactive site</a> · <a href="${ORCID}">ORCID</a> · <a href="https://github.com/moosarazauaf">GitHub</a> · <a href="mailto:moosarazauaf@gmail.com">moosarazauaf@gmail.com</a></footer>
</body>
</html>
`;
}

function studyPage(p: Study) {
  const path = `/studies/${p.slug}/`;
  const where = p.sites.length ? p.sites.map((s) => s.district + ", " + s.province) : [p.country ? p.place.name : "All of Pakistan"];
  const desc = clip(p.finding, 158);
  const gallery = p.gallery ?? [];
  const figures = gallery
    .map((g, i) => `<figure><img src="/${esc(g.src)}" alt="${esc(g.caption)}" loading="${i ? "lazy" : "eager"}" decoding="async"><figcaption>Figure ${i + 1}. ${esc(g.caption)}</figcaption></figure>`)
    .join("\n");
  const body = `<article>
<p class="meta">${esc(p.kind)} · ${esc(p.theme)} · ${esc(p.year)} · ${esc(p.place.name)}</p>
<h1>${esc(p.title)}</h1>
<p class="finding">${esc(p.finding)}</p>
<ul class="metrics">${p.metrics.map((m) => `<li><b>${esc(m.value)}</b><span>${esc(m.label)}</span></li>`).join("")}</ul>
<div class="cta"><a href="${esc(p.repoUrl)}">Code and data on GitHub</a>${p.liveUrl ? `<a href="${esc(p.liveUrl)}">Live app</a>` : ""}<a href="/#project/${p.slug}">Open in the interactive site</a></div>
<h2>The study</h2>
<p>${esc(p.description)}</p>
${p.methods?.length ? `<h2>Methods</h2>\n<dl class="methods">${p.methods.map((m) => `<dt>${esc(m.label)}</dt><dd>${esc(m.text)}</dd>`).join("")}</dl>` : ""}
<h2>Results</h2>
<ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
${p.basis?.length ? `<h2>Limits</h2>\n<ul>${p.basis.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
<h2>Data and checks</h2>
<p><strong>Data:</strong> ${esc(p.evidence)}</p>
<p><strong>How the result was checked:</strong> ${esc(p.check)}</p>
<p><strong>Where:</strong> ${esc(where.join("; "))}</p>
<h2>Figures</h2>
${figures || `<figure><img src="/${esc(p.image)}" alt="${esc(p.short)}" decoding="async"></figure>`}
<ul class="tags" aria-label="Methods and data">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
</article>`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": SITE + path + "#study",
        headline: clip(p.title, 110),
        name: p.title,
        description: p.description,
        abstract: p.finding,
        url: SITE + path,
        mainEntityOfPage: SITE + path,
        image: gallery.length ? gallery.map((g) => SITE + "/" + g.src) : SITE + "/" + p.image,
        datePublished: p.year,
        author,
        inLanguage: "en",
        isAccessibleForFree: true,
        keywords: p.tags.join(", "),
        about: p.theme,
        spatialCoverage: {
          "@type": "Place",
          name: p.place.name,
          geo: { "@type": "GeoCoordinates", latitude: p.place.lat, longitude: p.place.lon },
        },
      },
      {
        "@type": "SoftwareSourceCode",
        name: p.title,
        codeRepository: p.repoUrl,
        author,
        isPartOf: { "@id": SITE + path + "#study" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: AUTHOR, item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Studies", item: SITE + "/studies/" },
          { "@type": "ListItem", position: 3, name: p.short, item: SITE + path },
        ],
      },
    ],
  };
  // Search results show about 60 characters: the full title when it fits, else the short name and place.
  const named = p.short.toLowerCase().includes(p.place.name.split(/[ ,']/)[0].toLowerCase());
  const base = p.title.length <= 60 ? p.title : named ? (p.country ? `${p.short}, ${p.country}` : p.short) : clip(`${p.short}, ${p.place.name}`, 60);
  const title = base.length + 13 <= 66 ? `${base} | Moosa Raza` : base;
  return page({ title, desc, path, image: p.image, ld: data, body });
}

function indexPage(list: Study[]) {
  const countries = [...new Set(list.map((p) => p.country ?? "Pakistan"))].join(" and ");
  const path = "/studies/";
  const body = `<p class="meta">Earth observation studies · ${esc(countries)}</p>
<h1>${list.length} open studies on floods, drought, land change, forests and water in ${esc(countries)}</h1>
<p>Each study is built from satellite data end to end, scored on data it was not fitted to, and published with its code. The <a href="/">interactive site</a> maps them by district.</p>
<ul class="list">${list
    .map((p) => `<li><p class="meta">${esc(p.theme)} · ${esc(p.place.name)}</p><h2><a href="/studies/${p.slug}/">${esc(p.title)}</a></h2><p>${esc(p.finding)}</p></li>`)
    .join("\n")}</ul>`;
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Earth observation studies by ${AUTHOR}`,
    url: SITE + path,
    author,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/studies/${p.slug}/`, name: p.title })),
    },
  };
  return page({
    title: `Earth observation studies of ${countries} | ${AUTHOR}`,
    desc: `${list.length} open remote sensing studies of ${countries}: floods, drought, soil moisture, land and carbon change, forests, rivers and subsidence, with code.`,
    path,
    ld: data,
    body,
    type: "website",
  });
}

function sitemap(list: Study[], today: string) {
  const urls = [
    { loc: SITE + "/", pri: "1.0" },
    { loc: SITE + "/studies/", pri: "0.9" },
    ...list.map((p) => ({ loc: `${SITE}/studies/${p.slug}/`, pri: "0.8" })),
    { loc: SITE + "/earthsift/", pri: "0.7" },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.pri}</priority></url>`).join("\n")}
</urlset>
`;
}

export function studyPages(): Plugin {
  return {
    name: "study-pages",
    apply: "build",
    generateBundle() {
      const list = projects as Study[];
      const slugs = new Set(list.map((p) => p.slug));
      if (slugs.size !== list.length) this.error("duplicate study slug in projects.json");
      for (const p of list) {
        if (!/^[a-z0-9-]+$/.test(p.slug)) this.error(`unsafe slug: ${p.slug}`);
        this.emitFile({ type: "asset", fileName: `studies/${p.slug}/index.html`, source: studyPage(p) });
      }
      this.emitFile({ type: "asset", fileName: "studies/index.html", source: indexPage(list) });
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap(list, new Date().toISOString().slice(0, 10)) });
    },
  };
}
