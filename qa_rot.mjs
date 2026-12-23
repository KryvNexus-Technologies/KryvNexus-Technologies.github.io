export default async function run(page, ui) {
  await page.setViewportSize({ width: 1280, height: 900 });
  try { await page.waitForSelector('.globe-loading', { state: 'detached', timeout: 40000 }); } catch (e) { }
  await page.waitForTimeout(1500);
  // Freeze auto-rotation by checking group exists, then try candidate rotations
  const tries = [
    { x: 23, y: 60 },
    { x: -23, y: 60 },
    { x: 23, y: -60 },
    { x: -23, y: -60 },
  ];
  const shots = [];
  for (let i = 0; i < tries.length; i++) {
    await page.evaluate(({ x, y }) => {
      const g = document.querySelector('.globe-card');
      // access group via closure is impossible; use heuristic: find canvas and rotate via window handle
      // We stored nothing; instead monkey-patch: set on window.__globeGroup if exists
      if (window.__globeGroup) {
        window.__globeGroup.rotation.y = y * Math.PI / 180;
        window.__globeGroup.rotation.x = x * Math.PI / 180;
      }
    }, tries[i]);
    await page.waitForTimeout(400);
    await page.screenshot({ path: `qa_rot_${i}.png` });
    shots.push(`qa_rot_${i}.png`);
  }
  return shots;
}
