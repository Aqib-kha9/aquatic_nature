// Quick API consistency check after cache refresh.
// Confirms /api/content/verticals docs carry `logo` and impactMetrics has 11 docs incl. verticals.
const BASE = process.env.BASE ?? "http://localhost:3000";

function asArray(x) {
  if (Array.isArray(x)) return x;
  if (x && typeof x === "object") {
    if (Array.isArray(x.docs)) return x.docs;
    if (Array.isArray(x.data)) return x.data;
  }
  return [];
}

async function getJson(path, headers = {}) {
  const res = await fetch(`${BASE}${path}`, { headers });
  if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}`);
  return res.json();
}

async function main() {
  // 1) normal request — served from `use cache` (should now be the fresh entry)
  const verticals = asArray(await getJson("/api/content/verticals"));
  const withLogo = verticals.filter((d) => d.logo);
  console.log(`[normal]    verticals docs: ${verticals.length} | with logo: ${withLogo.length}/${verticals.length}`);
  if (withLogo.length) console.log("   sample logo:", withLogo[0].logo);

  // 2) no-cache request (bypasses use cache — source of truth)
  const vNoCache = asArray(await getJson("/api/content/verticals", { "Cache-Control": "no-cache" }));
  console.log(`[no-cache]  verticals docs: ${vNoCache.length} | with logo: ${vNoCache.filter((d) => d.logo).length}/${vNoCache.length}`);

  // 3) impactMetrics sanity (should be 11 and include the verticals metric)
  const im = asArray(await getJson("/api/content/impactMetrics"));
  console.log(`[normal]    impactMetrics docs: ${im.length}`);
  const ids = im.map((d) => d.id ?? d.metricId ?? d.key).filter(Boolean);
  console.log("   ids:", ids.join(", "));
  console.log("   has 'verticals' metric:", ids.includes("verticals"));
}

main().catch((err) => {
  console.error("VERIFY FAILED:", err.message);
  process.exit(1);
});
