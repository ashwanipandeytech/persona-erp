const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

walkDir('./src', (filePath) => {
  if (filePath.endsWith('.css')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let newContent = content
      .replace(/background-color: white;/g, 'background-color: var(--color-bg-white);')
      .replace(/background: white;/g, 'background: var(--color-bg-white);')
      .replace(/color: white;/g, 'color: var(--color-text-light);')
      .replace(/#f8f9fa/g, 'var(--color-bg-hover)')
      .replace(/#ffffff/g, 'var(--color-bg-white)')
      .replace(/#fff/gi, 'var(--color-bg-white)')
      .replace(/#333333/g, 'var(--color-text-dark)')
      .replace(/#333/gi, 'var(--color-text-dark)')
      .replace(/#e0e0e0/g, 'var(--color-border)')
      .replace(/box-shadow: 0 4px 6px rgba\(0,0,0,0\.05\);/g, 'box-shadow: var(--shadow-md);')
      .replace(/border-radius: 8px/g, 'border-radius: var(--border-radius)');
    
    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent);
      console.log('Updated:', filePath);
    }
  }
});
