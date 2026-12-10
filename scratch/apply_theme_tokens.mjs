import fs from "node:fs";
import path from "node:path";

const roots = [
  path.resolve("src/app"),
  path.resolve("src/components"),
];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts")) out.push(full);
  }
  return out;
}

function transformLine(line) {
  let next = line;

  // 1. Hover text on hover:bg-[#A8D0A6] / group-hover:bg-[#A8D0A6]
  next = next.replace(/hover:text-\[#101827\]/g, "hover:text-brand-on-primary");
  next = next.replace(/group-hover:text-\[#101827\]/g, "group-hover:text-brand-on-primary");

  // 2. When solid bg-[#A8D0A6], bg-[#87CEFA], or bg-[#96c494] (no opacity slash) shares the line with text-[#101827]
  if (/(?:bg-\[#A8D0A6\]|bg-\[#87CEFA\]|bg-\[#96c494\])(?![/0-9])/.test(next)) {
    next = next.replace(/text-\[#101827\]/g, "text-brand-on-primary");
  }

  // 3. Remaining text-[#101827] (light tint badges, headings, icons on light surfaces)
  next = next.replace(/text-\[#101827\]/g, "text-brand-dark");

  // 4. SVG stopColor attributes
  next = next.replace(/stopColor="#A8D0A6"/gi, 'stopColor="var(--brand-primary)"');
  next = next.replace(/stopColor="#87CEFA"/gi, 'stopColor="var(--brand-secondary)"');

  // 5. Tailwind utility prefixes with palette hexes
  next = next.replace(/-\[#A8D0A6\]/gi, "-brand-primary");
  next = next.replace(/-\[#96c494\]/gi, "-brand-hover");
  next = next.replace(/-\[#87CEFA\]/gi, "-brand-secondary");
  next = next.replace(/-\[#3f7d4f\]/gi, "-brand-text");
  next = next.replace(/-\[#101827\]/gi, "-brand-dark");

  return next;
}

const files = roots.flatMap((r) => walk(r));
let changed = 0;

for (const file of files) {
  const original = fs.readFileSync(file, "utf8");
  const lines = original.split(/\r?\n/);
  const eol = original.includes("\r\n") ? "\r\n" : "\n";
  const updated = lines.map(transformLine).join(eol);
  if (updated !== original) {
    fs.writeFileSync(file, updated, "utf8");
    changed++;
    console.log("Updated:", path.relative(process.cwd(), file));
  }
}

console.log(`Done. Updated ${changed} file(s).`);
