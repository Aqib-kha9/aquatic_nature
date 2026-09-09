// Runtime verification for Phase C swap 12h: careers, careers/[id], contact, about, verticals
const base = "http://localhost:3011";

const endpoints = [
  ["siteConfig", "/api/content/siteConfig", 1],
  ["certifications", "/api/content/certifications", 6],
  ["partners", "/api/content/partners", 22],
  ["brandPhilosophy", "/api/content/brandPhilosophy", 11],
  ["timelineEvents(about)", "/api/content/timelineEvents?placement=about", 12],
  ["jobs", "/api/content/jobs", 4],
  ["faqs(contact)", "/api/content/faqs?placement=contact", 4],
  ["verticals", "/api/content/verticals", 11],
  ["coreValues", "/api/content/coreValues", 5],
];

async function main() {
  let jobId = null;
  let jobTitle = "";
  for (const [name, path, expected] of endpoints) {
    try {
      const res = await fetch(base + path);
      const body = await res.json();
      const data = body.data;
      const cnt = Array.isArray(data) ? data.length : 1;
      const ok = res.status === 200 && cnt === expected;
      console.log(`${ok ? "PASS" : "FAIL"} ${name}: HTTP ${res.status}, items=${cnt} (expected ${expected})`);
      if (name === "jobs" && Array.isArray(data) && data.length > 0) {
        jobId = data[0].id;
        jobTitle = data[0].title || "";
      }
      if (name === "siteConfig" && Array.isArray(data) && data.length > 0) {
        console.log(`     doc0.name=${data[0].name}, cin=${data[0].cin}`);
      }
    } catch (e) {
      console.log(`ERROR ${name}: ${e.message}`);
    }
  }

  const pages = [
    ["/careers", "Open Positions"],
    ["/careers/" + (jobId ?? "1"), jobTitle || "Job"],
    ["/contact", "0755-4481984"],
    ["/about", "AQUATIC NATURE PRIVATE LIMITED"],
    ["/verticals", "AgriXa"],
  ];
  for (const [p, marker] of pages) {
    try {
      const res = await fetch(base + p);
      const text = await res.text();
      const hasMarker = text.includes(marker);
      console.log(`${res.status === 200 && hasMarker ? "PASS" : "FAIL"} ${p}: HTTP ${res.status}, len=${text.length}, marker(${marker})=${hasMarker}`);
    } catch (e) {
      console.log(`ERROR ${p}: ${e.message}`);
    }
  }
}

main();
