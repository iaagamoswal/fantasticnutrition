const fs = require('fs');
const path = require('path');

const sectionsDir = path.join(__dirname, 'shopify-theme', 'sections');

fs.readdirSync(sectionsDir).forEach(file => {
  if (file.endsWith('.liquid')) {
    const content = fs.readFileSync(path.join(sectionsDir, file), 'utf8');
    const match = content.match(/{%\s*schema\s*%}([\s\S]*?){%\s*endschema\s*%}/);
    if (match) {
      try {
        JSON.parse(match[1]);
        // console.log(`[OK] ${file}`);
      } catch (e) {
        console.error(`[ERROR] Invalid schema in ${file}:`, e.message);
      }
    } else {
      console.warn(`[WARN] No schema found in ${file}`);
    }
  }
});
console.log("Schema validation complete.");
