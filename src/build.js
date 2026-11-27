// Generates the website (index.html, pt/index.html) and the printable résumé pages
// used to render the PDFs. Run from the repo root: `node src/build.js`.
const fs = require("fs");
const path = require("path");
const C = require("./content.js");
const S = C.shared;
const ROOT = path.join(__dirname, "..");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const today = new Date().toISOString().slice(0, 10);

function site(d) {
  const u = d.ui;
  const isPt = d.lang !== "en";
  const base = isPt ? "../" : "";
  const work = d.work.map((w) => `
      <article class="case">
        <header>
          <h3>${esc(w.title)}</h3>
          <p class="case-context">${esc(w.context)}</p>
        </header>
        <div class="case-body">
          <p>${esc(w.body)}</p>
          <p class="case-stack">${esc(w.stack)}</p>
        </div>
      </article>`).join("");

  const jobs = d.jobs.map((j) => `
      <li class="job">
        <p class="job-dates">${esc(j.dates)}</p>
        <div>
          <h3>${esc(j.role)}, <span class="job-company">${esc(j.company)}</span></h3>
          ${j.intro ? `<p class="job-intro">${esc(j.intro)}</p>` : ""}
          <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        </div>
      </li>`).join("");

  const earlier = d.earlier.map(([c, r, y]) => `
      <li class="job job--short">
        <p class="job-dates">${esc(y)}</p>
        <div><h3>${esc(r)}, <span class="job-company">${esc(c)}</span></h3></div>
      </li>`).join("");

  const layers = u.layers.map(([n, t], i) => `
        <div class="layer${i === 0 ? " layer--top" : ""}" style="--i:${u.layers.length - 1 - i}">
          <span class="layer-name">${esc(n)}</span>
          <span class="layer-text">${esc(t)}</span>
        </div>`).join("");

  return `<!doctype html>
<html lang="${d.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(S.shortName)} · ${esc(d.title)}</title>
<meta name="description" content="${esc(d.hero.sub)}">
<meta property="og:title" content="${esc(S.shortName)} · ${esc(d.title)}">
<meta property="og:description" content="${esc(d.hero.headline)}">
<meta property="og:type" content="profile">
<link rel="alternate" hreflang="en" href="${S.site}/">
<link rel="alternate" hreflang="pt-BR" href="${S.site}/pt/">
<link rel="preload" href="${base}assets/fonts/ibm-plex-sans-condensed-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/site.css">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%232846C4'/><text x='16' y='22' font-family='Arial' font-weight='700' font-size='16' fill='white' text-anchor='middle'>DP</text></svg>">
</head>
<body>
<a class="skip" href="#main">${isPt ? "Pular para o conteúdo" : "Skip to content"}</a>
<header class="top wrap">
  <a class="brand" href="${isPt ? "/pt/" : "/"}">${esc(S.shortName)}</a>
  <nav aria-label="${isPt ? "Idioma e currículo" : "Language and résumé"}">
    <a href="${u.switchHref}" hreflang="${isPt ? "en" : "pt-BR"}" lang="${isPt ? "en" : "pt-BR"}">${esc(u.switchLabel)}</a>
    <a class="btn btn--small" href="${base}cv/${d.file}.pdf">${esc(u.downloadCv)}</a>
  </nav>
</header>

<main id="main">
  <section class="hero wrap">
    <div class="hero-text">
      <p class="hero-role">${esc(d.title)}</p>
      <h1>${esc(d.hero.headline)}</h1>
      <p class="hero-sub">${esc(d.hero.sub)}</p>
      <p class="hero-actions">
        <a class="btn" href="${base}cv/${d.file}.pdf">${esc(u.downloadCv)}</a>
        <a href="mailto:${S.email}">${esc(u.email)}</a>
        <a href="${S.linkedin}" rel="me">LinkedIn</a>
        <a href="${S.github}" rel="me">GitHub</a>
      </p>
    </div>
    <figure class="stack" aria-label="${esc(u.stackCaption)}">
      <div class="layers">${layers}
      </div>
      <figcaption>${esc(u.stackCaption)}</figcaption>
    </figure>
  </section>

  <section class="section wrap" aria-labelledby="work">
    <div class="section-head">
      <h2 id="work">${esc(u.work)}</h2>
      <p>${esc(u.workIntro)}</p>
    </div>
    <div class="cases">${work}
    </div>
  </section>

  <section class="section wrap" aria-labelledby="experience">
    <div class="section-head"><h2 id="experience">${esc(u.experience)}</h2></div>
    <ol class="jobs">${jobs}${earlier}
    </ol>
  </section>

  <section class="section wrap" aria-labelledby="skills">
    <div class="section-head"><h2 id="skills">${esc(u.skills)}</h2></div>
    <dl class="skills">${d.skills.map(([k, v]) => `
      <div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
    </dl>
  </section>

  <section class="section wrap facts">
    <div>
      <h2>${esc(u.certs)}</h2>
      <ul>${d.certs.map(([c, y]) => `<li>${esc(c)} <span class="muted">${y}</span></li>`).join("")}</ul>
    </div>
    <div>
      <h2>${esc(u.education)}</h2>
      <p>${esc(d.edu[0])}<br><span class="muted">${esc(d.edu[1])}, ${esc(d.edu[2])}</span></p>
    </div>
    <div>
      <h2>${esc(u.languages)}</h2>
      <ul>${d.langs.map(([l, v]) => `<li>${esc(l)} <span class="muted">${esc(v)}</span></li>`).join("")}</ul>
    </div>
  </section>
</main>

<footer class="contact">
  <div class="wrap">
    <h2>${esc(u.contact)}</h2>
    <p>${esc(u.contactText)}</p>
    <p class="contact-mail"><a href="mailto:${S.email}">${esc(S.email)}</a></p>
    <p class="contact-links">
      <a href="${S.linkedin}" rel="me">LinkedIn</a>
      <a href="${S.github}" rel="me">GitHub</a>
      <a href="${base}cv/${d.file}.pdf">PDF</a>
      <a href="${base}cv/${d.file}.docx">${esc(u.downloadCvAlt)}</a>
    </p>
    <p class="muted small">${esc(u.updated)} ${today}</p>
  </div>
</footer>
</body>
</html>
`;
}

function resume(d) {
  const h = { en: ["Summary", "Experience", "Skills", "Certifications", "Education", "Languages"], "pt-BR": ["Resumo", "Experiência", "Competências", "Certificações", "Formação", "Idiomas"] }[d.lang];
  const sec = (title, body) => `<section class="r-sec"><h2>${title}</h2><div>${body}</div></section>`;
  const jobs = d.jobs.map((j) => `
    <div class="r-job">
      <div class="r-job-head"><h3>${esc(j.role)} <span>· ${esc(j.company)}, ${esc(j.place)}</span></h3><span class="r-dates">${esc(j.dates)}</span></div>
      ${j.intro ? `<p class="r-intro">${esc(j.intro)}</p>` : ""}
      <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
    </div>`).join("") + `<p class="r-earlier">${esc(d.earlierLabel)}: ${d.earlier.map(([c, r, y]) => `${esc(r)}, ${esc(c)} (${esc(y)})`).join(" · ")}</p>`;
  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><title>${esc(S.name)}</title>
<link rel="stylesheet" href="resume.css"></head><body>
<header class="r-head">
  <div>
    <h1>${esc(S.name)}</h1>
    <p class="r-title">${esc(d.title)}</p>
  </div>
  <p class="r-contact">${esc(d.location)}<br>${esc(S.phone)}<br><a href="mailto:${S.email}">${esc(S.email)}</a><br>
  <a href="${S.linkedin}">linkedin.com/in/primosource</a> · <a href="${S.github}">github.com/PrimOox</a><br>
  <a href="${S.site}">primoox.github.io</a></p>
</header>
${sec(h[0], `<p>${esc(d.summary)}</p>`)}
${sec(h[3], `<ul class="r-plain">${d.certs.map(([c, y]) => `<li>${esc(c)} <span class="r-muted">(${y})</span></li>`).join("")}</ul>`)}
${sec(h[1], jobs)}
${sec(h[2], `<dl class="r-skills">${d.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`)}
${sec(h[4], `<p>${esc(d.edu[0])} · ${esc(d.edu[1])} <span class="r-muted">(${esc(d.edu[2])})</span></p>`)}
${sec(h[5], `<p>${d.langs.map(([l, v]) => `${esc(l)} (${esc(v)})`).join(" · ")}</p>`)}
</body></html>`;
}

fs.writeFileSync(path.join(ROOT, "index.html"), site(C.en));
fs.mkdirSync(path.join(ROOT, "pt"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "pt", "index.html"), site(C.pt));

const print = path.join(__dirname, ".print");
fs.mkdirSync(print, { recursive: true });
fs.copyFileSync(path.join(__dirname, "resume.css"), path.join(print, "resume.css"));
for (const k of ["en", "pt"]) fs.writeFileSync(path.join(print, `${C[k].file}.html`), resume(C[k]));
console.log("site + print pages written");
