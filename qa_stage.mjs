export default async function run(page, ui) {
  await page.waitForTimeout(8000);
  return await page.evaluate(() => ({
    stage: window.__globeStage || 'not reached',
    error: window.__globeError || null,
    canvasVisible: document.querySelectorAll('.globe-card canvas')[1]?.style.visibility,
    loading: document.querySelector('.globe-loading')?.textContent || null,
  }));
}
