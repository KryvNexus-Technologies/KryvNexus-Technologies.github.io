export default async function run(page, ui) {
  const widths = [375, 768, 1280];
  const results = {};
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.waitForTimeout(1500);
    const r = await page.evaluate(() => {
      const cw = document.documentElement.clientWidth;
      const sw = document.documentElement.scrollWidth;
      const overflows = [...document.querySelectorAll('*')]
        .filter(el => {
          const b = el.getBoundingClientRect();
          return (b.right > cw + 1 || b.left < -1) && !el.closest('.neon-border');
        })
        .slice(0, 8)
        .map(el => (el.className || el.tagName) + ' right=' + Math.round(el.getBoundingClientRect().right));
      const globeSection = document.querySelector('.globe-card');
      const globe = document.getElementById('globe');
      return {
        scrollWidth: sw, clientWidth: cw, hScroll: sw > cw, overflows,
        globeHeight: globeSection ? Math.round(globeSection.getBoundingClientRect().height) : null,
        globeRendered: globe ? globe.style.visibility : null,
        loadingGone: !document.querySelector('.globe-loading'),
        labels: document.querySelectorAll('.globe-label').length,
      };
    });
    await page.screenshot({ path: `qa_${w}.png`, fullPage: false });
    results[w] = r;
  }
  return results;
}
