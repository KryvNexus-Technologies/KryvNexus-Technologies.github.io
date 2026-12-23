export default async function run(page, ui) {
  await page.setViewportSize({ width: 1280, height: 900 });
  // wait up to 40s for the land-data fetch to finish (large GeoJSON)
  try {
    await page.waitForSelector('.globe-loading', { state: 'detached', timeout: 40000 });
  } catch (e) { /* still loading or fallback shown */ }
  await page.waitForTimeout(2000);
  return await page.evaluate(() => {
    const canvas = document.querySelector('.globe-card canvas:not(#globe)') || document.querySelector('.globe-card canvas');
    const loading = document.querySelector('.globe-loading');
    return {
      loadingText: loading ? loading.textContent : null,
      canvasCount: document.querySelectorAll('.globe-card canvas').length,
      canvasVisible: canvas ? canvas.style.visibility : null,
      canvasSize: canvas ? [canvas.width, canvas.height] : null,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    };
  });
}
