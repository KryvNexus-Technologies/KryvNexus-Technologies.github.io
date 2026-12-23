export default async function run(page, ui) {
  const result = await page.evaluate(async () => {
    try {
      const c = new AbortController();
      const t = setTimeout(() => c.abort(), 12000);
      const r = await fetch('https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json', { signal: c.signal });
      clearTimeout(t);
      const j = await r.json();
      return { ok: r.ok, status: r.status, features: j.features?.length, bytes: (await r.clone().arrayBuffer()).byteLength };
    } catch (e) { return { error: String(e) }; }
  });
  return result;
}
