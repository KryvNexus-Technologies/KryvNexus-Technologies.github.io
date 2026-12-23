export default async function run(page, ui) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.reload({ waitUntil: 'networkidle', timeout: 60000 }).catch(() => { });
  await page.waitForTimeout(5000);
  const state = await page.evaluate(() => ({
    canvasVisible: document.querySelector('.globe-card canvas')?.style.visibility,
    loading: document.querySelector('.globe-loading')?.textContent || null,
  }));
  return { errors, state };
}
