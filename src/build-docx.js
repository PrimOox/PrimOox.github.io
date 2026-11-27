// Builds the editable Word résumés (cv/*.docx) from content.js.
// Run from the repo root: `node src/build-docx.js`.
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, AlignmentType,
  LevelFormat, TabStopType, BorderStyle,
} = require("docx");
const C = require("./content.js");
const S = C.shared;

const FONT = "Arial";
const ACCENT = "2846C4";
const INK = "15212C";
const GREY = "56626E";
const RIGHT = 10204; // A4 11906 - 2 * 851 (15 mm margins)

const t = (text, o = {}) => new TextRun({ text, font: FONT, size: 19, color: INK, ...o });

function build(d) {
  const heads = d.lang === "en"
    ? ["Summary", "Certifications", "Experience", "Skills", "Education", "Languages"]
    : ["Resumo", "Certificações", "Experiência", "Competências", "Formação", "Idiomas"];
  const kids = [];

  kids.push(new Paragraph({ children: [t(S.name, { size: 40, bold: true })] }));
  kids.push(new Paragraph({ spacing: { after: 60 }, children: [t(d.title, { size: 23, color: ACCENT })] }));
  kids.push(new Paragraph({ children: [t(`${d.location}  |  ${S.phone}  |  ${S.email}`, { size: 17, color: GREY })] }));
  kids.push(new Paragraph({
    spacing: { after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: ACCENT, space: 6 } },
    children: [
      new ExternalHyperlink({ link: S.linkedin, children: [t("linkedin.com/in/primosource", { size: 17 })] }),
      t("  |  ", { size: 17, color: GREY }),
      new ExternalHyperlink({ link: S.github, children: [t("github.com/PrimOox", { size: 17 })] }),
      t("  |  ", { size: 17, color: GREY }),
      new ExternalHyperlink({ link: S.site, children: [t("primoox.github.io", { size: 17 })] }),
    ],
  }));

  const H = (s) => new Paragraph({
    keepNext: true, spacing: { before: 200, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "C9D1D9", space: 3 } },
    children: [t(s, { bold: true, size: 22, color: ACCENT })],
  });
  const bullet = (s) => new Paragraph({ numbering: { reference: "b", level: 0 }, spacing: { after: 30 }, children: [t(s)] });

  kids.push(H(heads[0]));
  kids.push(new Paragraph({ children: [t(d.summary)] }));

  kids.push(H(heads[1]));
  d.certs.forEach(([c, y]) => kids.push(new Paragraph({ spacing: { after: 20 }, children: [t(c), t(`  (${y})`, { color: GREY })] })));

  kids.push(H(heads[2]));
  d.jobs.forEach((j, i) => {
    kids.push(new Paragraph({
      keepNext: true, spacing: { before: i ? 140 : 0, after: 30 },
      tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
      children: [t(j.role, { bold: true, size: 20 }), t(`  ·  ${j.company}, ${j.place}`, { color: GREY, size: 20 }), t(`\t${j.dates}`, { color: GREY, size: 18 })],
    }));
    if (j.intro) kids.push(new Paragraph({ keepNext: true, spacing: { after: 40 }, children: [t(j.intro, { color: GREY })] }));
    j.bullets.forEach((b) => kids.push(bullet(b)));
  });
  kids.push(new Paragraph({
    spacing: { before: 100 },
    children: [t(`${d.earlierLabel}: ${d.earlier.map(([c, r, y]) => `${r}, ${c} (${y})`).join("  ·  ")}`, { color: GREY, size: 18 })],
  }));

  kids.push(H(heads[3]));
  d.skills.forEach(([k, v]) => kids.push(new Paragraph({ spacing: { after: 40 }, children: [t(`${k}: `, { bold: true }), t(v)] })));

  kids.push(H(heads[4]));
  kids.push(new Paragraph({ children: [t(d.edu[0], { bold: true }), t(`  ·  ${d.edu[1]}  (${d.edu[2]})`, { color: GREY })] }));

  kids.push(H(heads[5]));
  kids.push(new Paragraph({ children: [t(d.langs.map(([l, v]) => `${l} (${v})`).join("  ·  "))] }));

  return new Document({
    creator: S.name, title: `${S.name} — ${d.title}`,
    styles: { default: { document: { run: { font: FONT, size: 19 } } } },
    numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } }, run: { color: ACCENT } } }] }] },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 794, bottom: 737, left: 851, right: 851 } } }, children: kids }],
  });
}

(async () => {
  for (const k of ["en", "pt"]) {
    fs.writeFileSync(path.join(__dirname, "..", "cv", `${C[k].file}.docx`), await Packer.toBuffer(build(C[k])));
  }
  console.log("docx written");
})();
