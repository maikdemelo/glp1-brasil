const sharp = require('sharp');
const fs = require('fs');
const sizes = [72, 96, 128, 144, 152, 384];

async function gen() {
  const svg = fs.readFileSync('icon.svg');
  for (const s of sizes) {
    await sharp(svg).resize(s, s).png().toFile(`icon-${s}.png`);
    console.log('Generated icon-' + s + '.png');
  }
}

gen().catch(console.error);