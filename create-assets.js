const fs = require('fs');
const path = require('path');

// Create simple SVG placeholders and convert to data URLs
const assetsDir = path.join(__dirname, 'assets');

if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Create a simple SVG template
const createSVG = (size, text) => `
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#EC4899;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#grad)" />
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size/8}" font-weight="bold" fill="white" text-anchor="middle" dy=".3em">${text}</text>
</svg>`;

// Write SVG files
fs.writeFileSync(path.join(assetsDir, 'icon.svg'), createSVG(1024, '🛡️'));
fs.writeFileSync(path.join(assetsDir, 'adaptive-icon.svg'), createSVG(1024, '🛡️'));
fs.writeFileSync(path.join(assetsDir, 'splash.svg'), createSVG(2048, 'SHAKTI'));
fs.writeFileSync(path.join(assetsDir, 'favicon.svg'), createSVG(48, 'S'));

console.log('✅ Asset placeholders created successfully!');
console.log('Note: SVG files created. For production, convert to PNG using:');
console.log('  - icon.png (1024x1024)');
console.log('  - adaptive-icon.png (1024x1024)');
console.log('  - splash.png (2048x2048)');
console.log('  - favicon.png (48x48)');
