export default async function run(page, ui) {
  await page.setViewportSize({ width: 1280, height: 900 });
  try { await page.waitForSelector('.globe-loading', { state: 'detached', timeout: 40000 }); } catch (e) { }
  await page.waitForTimeout(2000);
  const state = await page.evaluate(() => ({
    stage: window.__globeStage || 'not reached',
    error: window.__globeError || null,
    arcExists: !!window.__globeArc,
    arcOpacity: window.__globeArc ? +window.__globeArc.material.opacity.toFixed(3) : null,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  await page.screenshot({ path: 'qa_1280.png', fullPage: false });

  await page.setViewportSize({ width: 375, height: 800 });
  await page.waitForTimeout(1000);
  const mob = await page.evaluate(() => {
    const cw = document.documentElement.clientWidth;
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: cw,
      hScroll: document.documentElement.scrollWidth > cw,
      overflows: [...document.querySelectorAll('*')]
        .filter(el => { const b = el.getBoundingClientRect(); return (b.right > cw + 1 || b.left < -1) && !el.closest('.neon-border'); })
        .slice(0, 5).map(el => el.className || el.tagName),
      labels: document.querySelectorAll('.globe-label').length,
    };
  });
  await page.screenshot({ path: 'qa_375.png', fullPage: false });
  return { desktop: state, mobile: mob };
}
