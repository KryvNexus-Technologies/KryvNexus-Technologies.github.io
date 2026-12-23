export default async function run(page, ui) {
  await page.setViewportSize({ width: 1280, height: 900 });
  try { await page.waitForSelector('.globe-loading', { state: 'detached', timeout: 40000 }); } catch (e) { }
  await page.waitForTimeout(1500);
  await page.evaluate(() => { window.__rotPaused = true; });
  const tries = [
    { label: 'A_x+23_y-76', x: 23, y: -76 },
    { label: 'B_x-23_y-76', x: -23, y: -76 },
    { label: 'C_x+23_y+76', x: 23, y: 76 },
    { label: 'D_x-23_y+76', x: -23, y: 76 },
  ];
  for (let i = 0; i < tries.length; i++) {
    await page.evaluate(({ x, y }) => window.__setGlobeRotation(x, y), tries[i]);
    await page.waitForTimeout(400);
    await page.screenshot({ path: `qa_rot_${i}.png` });
  }
  return tries.map(t => t.label);
}
