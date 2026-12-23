export default async function run(page, ui) {
  const errors = [];
  page.on('pageerror', (e) => errors.push('PAGEERROR: ' + String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
  await page.waitForTimeout(20000);
  return await page.evaluate(() => {
    const canvases = [...document.querySelectorAll('.globe-card canvas')].map(c => ({
      id: c.id || '(renderer)',
      visible: c.style.visibility,
      opacity: c.style.opacity,
    }));
    return {
      canvases,
      loading: document.querySelector('.globe-loading')?.textContent || null,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    };
  }).then(r => ({ ...r, errors }));
}
