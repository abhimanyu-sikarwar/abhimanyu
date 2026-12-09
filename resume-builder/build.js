// Builds the frontend resume from content.js:
//   - content/resume/data.json           (the site's /resume page)
//   - Abhimanyu_Sikarwar_frontend.docx    (docx-js, ATS-friendly)
//   - Abhimanyu_Sikarwar_frontend.pdf     (same layout as HTML, printed by headless Chrome)
//   - Abhimanyu_Sikarwar_frontend.json    (JSON Resume v1.0.0)
// Usage: npm run build   (from resume-builder/)
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, AlignmentType,
  LevelFormat, TabStopType, BorderStyle,
} = require("docx");
const c = require("./content");

const REPO = path.resolve(__dirname, "..");
const OUT_DIR = REPO;
const BASE = "Abhimanyu_Sikarwar_frontend";
const SITE_DATA = path.join(REPO, "content", "resume", "data.json");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FONT = "Arial";
const BODY = 21; // half-points: 10.5 pt
const MARGIN = 1080; // 0.75 in
const PAGE_W = 11906; // A4
const PAGE_H = 16838;
const DARK = "222222";
const MUTED = "444444";

// ---------- DOCX ----------
const run = (text, opts = {}) => new TextRun({ text, font: FONT, size: BODY, color: DARK, ...opts });

// Right-aligned dates use a real tab character so ATS parsers see a separator.
const rightTab = () => run("\t");
const dateTabs = [{ type: TabStopType.RIGHT, position: PAGE_W - 2 * MARGIN }];

const sectionHeading = (text) =>
  new Paragraph({
    keepNext: true,
    spacing: { before: 200, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "888888", space: 2 } },
    children: [run(text.toUpperCase(), { bold: true, size: 22, characterSpacing: 10 })],
  });

const contactChildren = [];
c.contact.forEach((item, i) => {
  if (i > 0) contactChildren.push(run("  |  ", { size: 19, color: MUTED }));
  const r = run(item.text, { size: 19, color: DARK });
  contactChildren.push(item.link ? new ExternalHyperlink({ link: item.link, children: [r] }) : r);
});

const docChildren = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [run(c.name, { bold: true, size: 40 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 60 },
    children: [run(c.headline, { size: 23, color: MUTED })],
  }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: contactChildren }),

  sectionHeading("Summary"),
  new Paragraph({ spacing: { after: 40 }, children: [run(c.summary)] }),

  sectionHeading("Skills"),
  ...c.skills.map(([label, items]) =>
    new Paragraph({ spacing: { after: 30 }, children: [run(`${label}: `, { bold: true }), run(items)] })
  ),

  sectionHeading("Experience"),
];

c.experience.forEach((job, idx) => {
  docChildren.push(
    new Paragraph({
      keepNext: true,
      spacing: { before: idx === 0 ? 40 : 160, after: 0 },
      tabStops: dateTabs,
      children: [run(job.title, { bold: true }), rightTab(), run(job.dates, { bold: true })],
    }),
    new Paragraph({
      keepNext: true,
      spacing: { after: job.context ? 0 : 40 },
      children: [run(`${job.company}, ${job.location}`, { italics: true })],
    })
  );
  if (job.context) {
    docChildren.push(
      new Paragraph({
        keepNext: true,
        spacing: { after: 40 },
        children: [run(job.context, { size: 19, color: MUTED })],
      })
    );
  }
  job.bullets.forEach((b) =>
    docChildren.push(
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 30 }, children: [run(b)] })
    )
  );
});

docChildren.push(sectionHeading("Projects"));
c.projects.forEach((p, idx) => {
  docChildren.push(
    new Paragraph({
      keepNext: true,
      spacing: { before: idx === 0 ? 40 : 140, after: 0 },
      tabStops: dateTabs,
      children: [run(p.name, { bold: true }), rightTab(), run(p.dates, { bold: true })],
    }),
    new Paragraph({
      keepNext: true,
      spacing: { after: 40 },
      children: [
        new ExternalHyperlink({ link: `https://${p.link}`, children: [run(p.link, { italics: true })] }),
        run(` | ${p.tech}`, { italics: true }),
      ],
    }),
    ...p.bullets.map(
      (b) => new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 30 }, children: [run(b)] })
    )
  );
});

docChildren.push(sectionHeading("Education"));
c.education.forEach((e, idx) =>
  docChildren.push(
    new Paragraph({
      keepNext: true,
      spacing: { before: idx === 0 ? 0 : 100 },
      tabStops: dateTabs,
      children: e.dates
        ? [run(e.degree, { bold: true }), rightTab(), run(e.dates, { bold: true })]
        : [run(e.degree, { bold: true })],
    }),
    new Paragraph({ children: [run(`${e.institution}, ${e.location}`, { italics: true })] })
  )
);

const doc = new Document({
  creator: c.name,
  title: `${c.name} – Resume`,
  styles: { default: { document: { run: { font: FONT, size: BODY } } } },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 300, hanging: 220 } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: PAGE_W, height: PAGE_H },
          margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
        },
      },
      children: docChildren,
    },
  ],
});

// ---------- HTML -> PDF ----------
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const contactHtml = c.contact
  .map((i) => (i.link ? `<a href="${i.link}">${esc(i.text)}</a>` : esc(i.text)))
  .join('<span class="sep"> | </span>');

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${esc(c.name)} – Resume</title>
<style>
  @page { size: A4; margin: 0.75in; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; font-size: 10.5pt; line-height: 1.32; color: #222; }
  a { color: #222; text-decoration: none; }
  h1 { font-size: 20pt; text-align: center; margin-bottom: 2pt; }
  .headline { font-size: 11.5pt; text-align: center; color: #444; margin-bottom: 3pt; }
  .contact { font-size: 9.5pt; text-align: center; margin-bottom: 3pt; }
  .sep { color: #444; }
  h2 { font-size: 11pt; letter-spacing: 0.5pt; text-transform: uppercase; border-bottom: 0.75pt solid #888;
       padding-bottom: 1pt; margin: 10pt 0 4pt; break-after: avoid; }
  .skills p { margin-bottom: 1.5pt; }
  .job { margin-top: 8pt; }
  .job:first-of-type { margin-top: 2pt; }
  .row { display: flex; justify-content: space-between; font-weight: bold; }
  .company { font-style: italic; }
  .context { font-size: 9.5pt; color: #444; margin-bottom: 2pt; }
  .jobhead { break-inside: avoid; break-after: avoid; }
  ul { margin-left: 15pt; }
  li { margin-bottom: 1.5pt; padding-left: 1pt; }
  .edu + .edu { margin-top: 5pt; }
</style></head><body>
<h1>${esc(c.name)}</h1>
<div class="headline">${esc(c.headline)}</div>
<div class="contact">${contactHtml}</div>
<h2>Summary</h2>
<p>${esc(c.summary)}</p>
<h2>Skills</h2>
<div class="skills">${c.skills.map(([l, i]) => `<p><b>${esc(l)}:</b> ${esc(i)}</p>`).join("")}</div>
<h2>Experience</h2>
${c.experience
  .map(
    (j) => `<div class="job"><div class="jobhead">
  <div class="row"><span>${esc(j.title)}</span><span>${esc(j.dates)}</span></div>
  <div class="company">${esc(j.company)}, ${esc(j.location)}</div>
  ${j.context ? `<div class="context">${esc(j.context)}</div>` : ""}</div>
  <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`
  )
  .join("\n")}
<h2>Projects</h2>
${c.projects
  .map(
    (p) => `<div class="job"><div class="jobhead">
  <div class="row"><span>${esc(p.name)}</span><span>${esc(p.dates)}</span></div>
  <div class="company"><a href="https://${p.link}">${esc(p.link)}</a> | ${esc(p.tech)}</div></div>
  <ul>${p.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`
  )
  .join("\n")}
<h2>Education</h2>
${c.education
  .map(
    (e) => `<div class="edu"><div class="row"><span>${esc(e.degree)}</span><span>${esc(e.dates || "")}</span></div>
<div class="company">${esc(e.institution)}, ${esc(e.location)}</div></div>`
  )
  .join("\n")}
</body></html>`;

// ---------- JSON Resume (https://jsonresume.org/schema) ----------
const MONTHS = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
const isoDate = (s) => {
  const t = s.trim();
  if (/present/i.test(t)) return undefined;
  const m = t.match(/^([A-Z][a-z]{2}) (\d{4})$/);
  return m ? `${m[2]}-${MONTHS[m[1]]}` : t; // "Aug 2022" -> "2022-08", "2014" stays "2014"
};
const dateRange = (s) => {
  const [start, end] = s.split("–");
  return { startDate: isoDate(start), endDate: isoDate(end) };
};
// Split "a, b (c, d), e" on top-level commas only.
const splitList = (s) => {
  const out = [];
  let depth = 0, cur = "";
  for (const ch of s) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) { out.push(cur.trim()); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
};
const findContact = (pred) => c.contact.find(pred);
const profile = (network, domain) => {
  const item = findContact((i) => i.link && i.link.includes(domain));
  return item && { network, username: item.link.split("/").filter(Boolean).pop(), url: item.link };
};

const jsonResume = {
  $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
  basics: {
    name: c.name,
    label: c.headline,
    email: findContact((i) => i.link && i.link.startsWith("mailto:")).text,
    phone: findContact((i) => /^\+/.test(i.text)).text,
    url: findContact((i) => i.link && !/mailto:|linkedin|github/.test(i.link)).link,
    summary: c.summary,
    location: { city: "Bengaluru", region: "Karnataka", countryCode: "IN" },
    profiles: [profile("LinkedIn", "linkedin.com"), profile("GitHub", "github.com")].filter(Boolean),
  },
  work: c.experience.map((j) => ({
    name: j.company,
    position: j.title,
    location: j.location,
    ...dateRange(j.dates),
    ...(j.context ? { summary: j.context } : {}),
    highlights: j.bullets,
  })),
  projects: c.projects.map((p) => {
    const [name, description] = p.name.split(" – ");
    return {
      name,
      description,
      url: `https://${p.link}`,
      ...dateRange(p.dates),
      highlights: p.bullets,
      keywords: splitList(p.tech),
      type: "side project",
    };
  }),
  education: c.education.map((e) => {
    const [studyType, ...area] = e.degree.split(", ");
    return {
      institution: `${e.institution}, ${e.location}`,
      studyType,
      ...(area.length ? { area: area.join(", ") } : {}),
      ...(e.dates ? dateRange(e.dates) : {}),
    };
  }),
  skills: c.skills.map(([name, items]) => ({ name, keywords: splitList(items) })),
  meta: { version: "v1.0.0", lastModified: new Date().toISOString().slice(0, 19) },
};

// ---------- Site data (format read by templates/resume.html) ----------
const siteMonth = (s) => isoDate(s) || "Present";
const siteRange = (s) => {
  const [start, end] = s.split("–");
  return { startDate: siteMonth(start), endDate: siteMonth(end) };
};
const siteData = {
  name: c.name,
  contact: {
    email: jsonResume.basics.email,
    phone: jsonResume.basics.phone,
    linkedin: findContact((i) => /linkedin/.test(i.text)).text,
    github: findContact((i) => /github/.test(i.text)).text,
    website: findContact((i) => i.link && !/mailto:|linkedin|github/.test(i.link)).text,
    location: "Bengaluru, Karnataka, India",
  },
  title: c.headline,
  summary: c.summary,
  skills: c.skills.flatMap(([, items]) => splitList(items)),
  experience: c.experience.map((j) => ({
    company: j.company,
    title: j.title,
    location: j.location,
    ...siteRange(j.dates),
    ...(j.context ? { summary: j.context } : {}),
    bullets: j.bullets,
  })),
  projects: c.projects.map((p) => {
    const [, description] = p.name.split(" – ");
    return {
      name: p.name,
      description,
      url: p.link,
      ...siteRange(p.dates),
      technologies: splitList(p.tech),
      highlights: p.bullets,
    };
  }),
  education: c.education.map((e) => {
    const out = { institution: e.institution, degree: e.degree, location: e.location };
    if (e.dates) {
      const { startDate, endDate } = siteRange(e.dates);
      Object.assign(out, { startDate, graduationDate: endDate });
    }
    return out;
  }),
};

(async () => {
  fs.writeFileSync(SITE_DATA, JSON.stringify(siteData, null, 2) + "\n");
  console.log("Wrote", SITE_DATA);

  const jsonPath = path.join(OUT_DIR, `${BASE}.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(jsonResume, null, 2) + "\n");
  console.log("Wrote", jsonPath);

  const docxPath = path.join(OUT_DIR, `${BASE}.docx`);
  fs.writeFileSync(docxPath, await Packer.toBuffer(doc));

  // Print the HTML with a throwaway Chrome profile so it never touches your own browser.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "resume-build-"));
  const htmlPath = path.join(tmp, "resume.html");
  fs.writeFileSync(htmlPath, html);

  const pdfPath = path.join(OUT_DIR, `${BASE}.pdf`);
  const profile = path.join(tmp, "chrome-profile");
  fs.rmSync(pdfPath, { force: true });
  execFileSync(
    CHROME,
    [
      "--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--user-data-dir=${profile}`,
      `--print-to-pdf=${pdfPath}`, `file://${htmlPath}`,
    ],
    { stdio: "ignore" }
  );
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log("Wrote", docxPath);
  console.log("Wrote", pdfPath);
})();
