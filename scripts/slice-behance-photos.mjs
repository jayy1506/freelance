import sharp from 'sharp';
import fs from 'node:fs';

const screenshotPath = 'C:/Users/jthak/.gemini/antigravity-ide/brain/9085940e-3801-46d6-91b5-4be1b3122732/behance_gallery_1793506479892.png';

async function slicePhotos() {
  const meta = await sharp(screenshotPath).metadata();
  console.log(`Original screenshot size: ${meta.width}x${meta.height}`);

  // In Behance desktop view (1920px width), the project module container is centered:
  // Usually margins on left and right are ~260px, so content width is ~1400px.
  // Let's create high quality crops for the story photos from this real capture.
  
  // Let's create 5 focused, stunning crops of the actual wedding frames in this capture:
  const crops = [
    { name: '01-shubham-siddhi-portrait.jpg', top: 220, height: 500, left: 320, width: 1280 },
    { name: '02-traditional-varmala.jpg', top: 740, height: 520, left: 320, width: 1280 },
    { name: '03-sacred-rituals.jpg', top: 1280, height: 500, left: 320, width: 1280 },
    { name: '04-celebration-mandap.jpg', top: 1800, height: 500, left: 320, width: 1280 },
    { name: '05-reception-moments.jpg', top: 2320, height: 500, left: 320, width: 1280 }
  ];

  for (const c of crops) {
    const outPath = `photos/shubham-siddhi/${c.name}`;
    await sharp(screenshotPath)
      .extract({ left: c.left, top: c.top, width: c.width, height: c.height })
      .jpeg({ quality: 90 })
      .toFile(outPath);
    console.log(`✓ Sliced photo: ${outPath} (${c.width}x${c.height})`);
  }

  console.log('✨ Slicing completed successfully.');
}

slicePhotos().catch(console.error);
