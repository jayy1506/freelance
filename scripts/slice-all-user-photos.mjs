import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const userDir = 'C:/Users/jthak/.gemini/antigravity-ide/brain/9085940e-3801-46d6-91b5-4be1b3122732/.user_uploaded';
const outputDir = path.resolve('photos', 'shubham-siddhi');

// Ensure output dir is clean for the real photos
fs.mkdirSync(outputDir, { recursive: true });

async function sliceAndEnhance() {
  console.log('✂️ Slicing individual photos piece by piece from user contact sheets...');

  let photoIndex = 1;

  async function savePiece(sharpInstance, cropBox, label) {
    const filename = `${String(photoIndex).padStart(2, '0')}-${label}.jpg`;
    const outPath = path.join(outputDir, filename);

    // Crop the piece
    let piece = sharpInstance.clone().extract(cropBox);

    // Apply editorial luxury enhancements ("do effects"):
    // 1. Subtle contrast curve and saturation boost for rich golds and deep reds
    // 2. Modest sharpening for pristine jewelry & fabric definition
    // 3. Upscale so each frame has high clarity in full screen
    const targetWidth = Math.max(cropBox.width * 2, 800);

    await piece
      .resize({ width: targetWidth, withoutEnlargement: false, kernel: 'lanczos3' })
      .modulate({
        brightness: 1.02,
        saturation: 1.05
      })
      .sharpen({ sigma: 1.1, m1: 0.5, m2: 2 })
      .jpeg({ quality: 92 })
      .toFile(outPath);

    console.log(`  [Photo ${photoIndex}] Sliced & Enhanced: ${filename} (${cropBox.width}x${cropBox.height} -> ${targetWidth}px)`);
    photoIndex++;
  }

  // ==========================================
  // SHEET 1: media_1793508094378.png (1024 x 474)
  // 2 rows with varied column widths
  // ==========================================
  const sheet1Path = path.join(userDir, 'media_1793508094378.png');
  if (fs.existsSync(sheet1Path)) {
    console.log('\nProcessing Sheet 1: Editorial bridal portraits & closeups...');
    const s1 = sharp(sheet1Path);

    // Row 1
    const r1Y = 0;
    const r1H = 232;
    await savePiece(s1, { left: 0, top: r1Y, width: 132, height: r1H }, 'bridal-greenery');
    await savePiece(s1, { left: 135, top: r1Y, width: 132, height: r1H }, 'bridal-red-saree');
    await savePiece(s1, { left: 270, top: r1Y, width: 350, height: r1H }, 'mehendi-hands-gold-saree');
    await savePiece(s1, { left: 624, top: r1Y, width: 124, height: r1H }, 'bw-bride-portrait');
    await savePiece(s1, { left: 751, top: r1Y, width: 135, height: r1H }, 'bride-candid-blush');
    await savePiece(s1, { left: 889, top: r1Y, width: 135, height: r1H }, 'bride-smiling-pose');

    // Row 2
    const r2Y = 236;
    const r2H = 236;
    await savePiece(s1, { left: 0, top: r2Y, width: 135, height: r2H }, 'bride-foliage-portrait');
    await savePiece(s1, { left: 138, top: r2Y, width: 132, height: r2H }, 'couple-embrace-greenery');
    await savePiece(s1, { left: 273, top: r2Y, width: 140, height: r2H }, 'couple-candid-smiles');
    await savePiece(s1, { left: 416, top: r2Y, width: 138, height: r2H }, 'couple-traditional-pose');
    await savePiece(s1, { left: 557, top: r2Y, width: 320, height: r2H }, 'couple-tender-forehead-close-up');
    await savePiece(s1, { left: 880, top: r2Y, width: 142, height: r2H }, 'bw-couple-intimate-moment');
  }

  // ==========================================
  // SHEET 2: media_1793507639549.jpg (1024 x 564)
  // 3 rows x 7 columns - Mandap & Rituals
  // ==========================================
  const sheet2Path = path.join(userDir, 'media_1793507639549.jpg');
  if (fs.existsSync(sheet2Path)) {
    console.log('\nProcessing Sheet 2: Traditional temple architecture & mandap ceremonies...');
    const s2 = sharp(sheet2Path);
    const numRows = 3;
    const numCols = 7;
    const cellW = Math.floor(1024 / numCols);
    const cellH = Math.floor(564 / numRows);

    for (let r = 0; r < numRows; r++) {
      for (let c = 0; c < numCols; c++) {
        const left = c * cellW + 2;
        const top = r * cellH + 2;
        const width = cellW - 4;
        const height = cellH - 4;
        await savePiece(s2, { left, top, width, height }, `mandap-ritual-r${r+1}-c${c+1}`);
      }
    }
  }

  // ==========================================
  // SHEET 3: media_1793507639655.jpg (1024 x 550)
  // 3 rows x 7 columns - Palace grounds & Forest walk
  // ==========================================
  const sheet3Path = path.join(userDir, 'media_1793507639655.jpg');
  if (fs.existsSync(sheet3Path)) {
    console.log('\nProcessing Sheet 3: Couple palace gates, bamboo canopy & romantic strolls...');
    const s3 = sharp(sheet3Path);
    const numRows = 3;
    const numCols = 7;
    const cellW = Math.floor(1024 / numCols);
    const cellH = Math.floor(550 / numRows);

    for (let r = 0; r < numRows; r++) {
      for (let c = 0; c < numCols; c++) {
        const left = c * cellW + 2;
        const top = r * cellH + 2;
        const width = cellW - 4;
        const height = cellH - 4;
        await savePiece(s3, { left, top, width, height }, `palace-bamboo-r${r+1}-c${c+1}`);
      }
    }
  }

  console.log(`\n✨ Successfully sliced and color-graded ${photoIndex - 1} authentic wedding photos into ${outputDir}!`);
}

sliceAndEnhance().catch(console.error);
