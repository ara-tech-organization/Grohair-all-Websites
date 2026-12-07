const fs = require('fs');
const path = require('path');

// Basic PNG header skip to get dimensions
function getPngDimensions(filePath) {
    const buffer = fs.readFileSync(filePath);
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    return { width, height };
}

try {
    const imgPath = 'c:/Users/karth/OneDrive/Documents/Ara/Grohair-thirumazhisai - Copy/src/images/GFC FORM.png';
    const dims = getPngDimensions(imgPath);
    console.log(`Dimensions: ${dims.width}x${dims.height}`);
} catch (e) {
    console.error(e);
}
