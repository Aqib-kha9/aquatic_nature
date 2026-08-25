const fs = require('fs');
const path = require('path');

const publicDir = './public';
const skipFiles = ['src/data/team.ts', 'src/app/team/page.tsx', 'src/components/sections/MeetTeachers.tsx', 'src/components/sections/PrincipalMessage.tsx']; // Keep team as avatars

function getImages(folder) {
  const dir = path.join(publicDir, folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.jpg') || f.endsWith('.png'))
    .map(f => '/' + folder + '/' + f);
}

// All folders
const folders = fs.readdirSync(publicDir).filter(f => fs.statSync(path.join(publicDir, f)).isDirectory() && f !== 'images');

// Used images set
const usedImages = new Set();
// Re-calculate used ones
const clientsImgs = [...getImages('Our Client'), ...getImages('Gov. Associations')];
clientsImgs.forEach(i => usedImages.add(i));

const heroPosters = [
  getImages('Agri ex (Farmer Natural Farming traning)')[0],
  getImages('Aquacare All Type Aquariam Reletated Work')[0],
  getImages('AQUATIC Nature Bio Input')[0],
  getImages('AQUACONS Baseline Survey & Monitoring')[0],
  getImages('Mahima ALF (Food Product & Marketing)')[0]
];
heroPosters.forEach(i => usedImages.add(i));

const ecoImages = [
  getImages('Agri ex (Farmer Natural Farming traning)')[1],
  getImages('Aquacare All Type Aquariam Reletated Work')[1],
  getImages('Mahima ALF (Food Product & Marketing)')[1],
  getImages('Incubation Center')[0],
  getImages('AQUACONS Baseline Survey & Monitoring')[1],
  getImages('AQUATIC Finance & Development Pvt. Ltd')[0]
];
ecoImages.forEach(i => usedImages.add(i));


let remainingImages = [];
for (const f of folders) {
  const imgs = getImages(f);
  for (const img of imgs) {
    if (!usedImages.has(img)) {
      remainingImages.push({ src: img, category: f });
    }
  }
}

// Shuffle remaining
remainingImages = remainingImages.sort(() => Math.random() - 0.5);

// 1. Replace placeholders in other files
function replacePlaceholders(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replacePlaceholders(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
      // Normalize paths for windows
      const checkPath = fullPath.replace(/\\/g, '/');
      if (skipFiles.includes(checkPath)) continue;

      let content = fs.readFileSync(fullPath, 'utf8');
      
      let modified = false;
      while (content.includes('/images/avatar_placeholder.svg') && remainingImages.length > 0) {
        const nextImg = remainingImages.pop().src;
        content = content.replace('/images/avatar_placeholder.svg', nextImg);
        modified = true;
      }
      
      if (modified) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Replaced placeholders in: ' + fullPath);
      }
    }
  }
}

replacePlaceholders('./src');

// 2. Build the giant Gallery array for src/app/gallery/page.tsx
if (remainingImages.length > 0) {
  const galleryItems = remainingImages.map((img, idx) => {
    return {
      id: idx + 100, // offset
      type: 'image',
      title: img.category.substring(0, 25) + '...',
      category: 'Photos',
      src: img.src,
      description: 'Captured moment from ' + img.category
    };
  });
  
  const galleryPath = 'src/app/gallery/page.tsx';
  let galContent = fs.readFileSync(galleryPath, 'utf8');
  
  // Find the GALLERY_ITEMS array and replace it completely
  galContent = galContent.replace(/const GALLERY_ITEMS = \[[\s\S]*?\];/, 'const GALLERY_ITEMS = ' + JSON.stringify(galleryItems, null, 2) + ';');
  
  fs.writeFileSync(galleryPath, galContent, 'utf8');
  console.log('Gallery page updated with ' + remainingImages.length + ' images.');
}

console.log('Done.');
