const fs = require('fs');

const file = 'src/app/gallery/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const mapping = {
  'AQUACONS Baseline Survey & Monitoring': 'AQUACONS',
  'AQUATIC Nature Bio Input': 'AquaXtract',
  'AQUATIC Finance & Development Pvt. Ltd': 'AQUATIC Fin. & Development',
  'Aquacare All Type Aquariam Reletated Work': 'AQUATIC Aqua Care',
  'Fisheries Tranning': 'AgriX',
  'Agri ex (Farmer Natural Farming traning)': 'AgriX',
  'Farmer Traning & Visit': 'AgriX',
  'Kisan Seminar': 'AgriX',
  'Natural Farming Demo – Site': 'AgriX',
  'Incubation Center': 'LIVOXA Foundation',
  'MSME & Startup Particepation': 'LIVOXA Foundation'
};

content = content.replace(/"category":\s*"[^"]+"/g, (match, offset, str) => {
  // Find the src property that follows this category to determine the folder
  const srcMatch = str.substring(offset).match(/"src":\s*"\/([^\/]+)\//);
  if (srcMatch && srcMatch[1]) {
    const folder = srcMatch[1];
    return '"category": "' + (mapping[folder] || 'AgriX') + '"';
  }
  return match;
});

content = content.replace(
  /const CATEGORIES = \[.*?\];/,
  'const CATEGORIES = ["All", "AQUACONS", "AquaXtract", "AquaVex", "AQUATIC Fin. & Development", "AgriX", "AQUATIC Aqua Care", "AquaVital", "Mahima ALF Enterprises", "LIVOXA Foundation", "NARIVA Foods", "AgriXA"];'
);

fs.writeFileSync(file, content);
console.log('Done!');
