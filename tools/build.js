// Regenera el CV en PDF (ES y EN) y la imagen para compartir (assets/og.jpg).
// Uso: node tools/build.js   (necesita Playwright: npm i -g playwright && npx playwright install chromium)
const { chromium } = require("playwright");
const path = require("path");
const root = path.resolve(__dirname, "..");
const url = (f) => "file://" + path.join(root, f);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const lang of ["es", "en"]) {
    await p.goto(url("cv.html") + "?lang=" + lang, { waitUntil: "networkidle" });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(root, `assets/nicolas-arcila-cv-${lang}.pdf`), format: "A4", printBackground: true });
  }
  const og = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await og.goto(url("tools/og.html"), { waitUntil: "networkidle" });
  await og.evaluate(() => document.fonts.ready);
  await og.screenshot({ path: path.join(root, "assets/og.jpg"), type: "jpeg", quality: 85 });
  await b.close();
  console.log("Listo: CV ES/EN y og.jpg");
})();
