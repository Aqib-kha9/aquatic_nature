const fs = require('fs');
const path = require('path');

const publicDir = './public';
function getImages(folder) {
  const dir = path.join(publicDir, folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.jpg') || f.endsWith('.png'))
    .map(f => '/' + folder + '/' + f);
}

// Map for Hero
const heroPosters = [
  getImages('Agri ex (Farmer Natural Farming traning)')[0],
  getImages('Aquacare All Type Aquariam Reletated Work')[0],
  getImages('AQUATIC Nature Bio Input')[0],
  getImages('AQUACONS Baseline Survey & Monitoring')[0],
  getImages('Mahima ALF (Food Product & Marketing)')[0]
];

let heroContent = fs.readFileSync('src/components/home/HeroSection.tsx', 'utf8');
let heroMatch = heroContent.match(/posterSrc: ".*?"/g);
if(heroMatch && heroMatch.length === 5) {
  for(let i=0; i<5; i++){
    heroContent = heroContent.replace(heroMatch[i], 'posterSrc: "' + heroPosters[i] + '"');
  }
  fs.writeFileSync('src/components/home/HeroSection.tsx', heroContent);
  console.log('HeroSection updated.');
}

// Map for Ecosystem
const ecoImages = [
  getImages('Agri ex (Farmer Natural Farming traning)')[1],
  getImages('Aquacare All Type Aquariam Reletated Work')[1],
  getImages('Mahima ALF (Food Product & Marketing)')[1],
  getImages('Incubation Center')[0],
  getImages('AQUACONS Baseline Survey & Monitoring')[1],
  getImages('AQUATIC Finance & Development Pvt. Ltd')[0]
];

let ecoContent = fs.readFileSync('src/components/sections/EcosystemSection.tsx', 'utf8');
let ecoMatch = ecoContent.match(/image: ".*?"/g);
if(ecoMatch && ecoMatch.length >= 6) {
  for(let i=0; i<6; i++){
    ecoContent = ecoContent.replace(ecoMatch[i], 'image: "' + ecoImages[i] + '"');
  }
  fs.writeFileSync('src/components/sections/EcosystemSection.tsx', ecoContent);
  console.log('EcosystemSection updated.');
}
