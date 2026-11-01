import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PHOTOS_DIR = path.resolve('photos');
const OUTPUT_DIR = path.resolve('public', 'optimized');
const MANIFEST_PATH = path.resolve('src', 'data', 'stories.json');
const PUBLIC_MANIFEST_PATH = path.resolve('public', 'stories.json');

const SUPPORTED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tiff']);

function formatTitle(slug) {
  // Convert slug to clean title
  return slug
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase())
    .replace(/\bAnd\b/g, '&');
}

function deriveCategory(slug) {
  const lower = slug.toLowerCase();
  if (lower.includes('prewedding') || lower.includes('pre-wedding')) return 'Pre-Wedding Story';
  if (lower.includes('destination') || lower.includes('palace') || lower.includes('udaipur')) return 'Destination Wedding';
  if (lower.includes('monsoon') || lower.includes('editorial')) return 'Editorial & Concept';
  return 'Royal Wedding Story';
}

function cleanPhotoAlt(filename, storyTitle) {
  const nameWithoutExt = path.parse(filename).name;
  const cleanName = nameWithoutExt
    .replace(/^\d+[-_]*/, '') // remove leading numbers like 01-
    .replace(/[-_]+/g, ' ')
    .trim();
  const formatted = cleanName.length > 0
    ? cleanName.charAt(0).toUpperCase() + cleanName.slice(1)
    : 'Moment';
  return `${storyTitle} - ${formatted}`;
}

async function runPipeline() {
  console.log('🚀 GDPF Image Processing Pipeline Starting...');
  
  if (!fs.existsSync(PHOTOS_DIR)) {
    console.warn(`Photos directory not found at: ${PHOTOS_DIR}`);
    fs.mkdirSync(PHOTOS_DIR, { recursive: true });
  }

  // Ensure output dirs
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const entries = fs.readdirSync(PHOTOS_DIR, { withFileTypes: true });
  const storyDirs = entries
    .filter(e => e.isDirectory())
    .map(e => e.name)
    .sort();

  console.log(`Found ${storyDirs.length} story folders in /photos/:`, storyDirs);

  const stories = [];

  for (const storyFolder of storyDirs) {
    const storyPath = path.join(PHOTOS_DIR, storyFolder);
    const storyOutDir = path.join(OUTPUT_DIR, storyFolder);
    fs.mkdirSync(storyOutDir, { recursive: true });

    const photoFiles = fs.readdirSync(storyPath)
      .filter(f => SUPPORTED_EXTS.has(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

    if (photoFiles.length === 0) {
      console.warn(`⚠️ Warning: Story folder '${storyFolder}' has no valid image files. Skipping.`);
      continue;
    }

    const storyTitle = formatTitle(storyFolder);
    const storyCategory = deriveCategory(storyFolder);
    const processedPhotos = [];

    console.log(`\n📸 Processing story: "${storyTitle}" (${photoFiles.length} photos)...`);

    for (const [index, file] of photoFiles.entries()) {
      const inputPath = path.join(storyPath, file);
      const baseName = path.parse(file).name.replace(/[^a-zA-Z0-9_-]/g, '_');
      
      const fullFileName = `${baseName}-1600.webp`;
      const thumbFileName = `${baseName}-600.webp`;

      const fullOutputPath = path.join(storyOutDir, fullFileName);
      const thumbOutputPath = path.join(storyOutDir, thumbFileName);

      const publicFullUrl = `/optimized/${storyFolder}/${fullFileName}`;
      const publicThumbUrl = `/optimized/${storyFolder}/${thumbFileName}`;

      // Read image metadata
      const image = sharp(inputPath);
      const metadata = await image.metadata();

      const origWidth = metadata.width || 1600;
      const origHeight = metadata.height || 1067;
      const aspectRatio = +(origWidth / origHeight).toFixed(3);

      // Generate Full 1600px WebP (only if doesn't exist or input is newer)
      let needsFull = true;
      if (fs.existsSync(fullOutputPath)) {
        const inMtime = fs.statSync(inputPath).mtimeMs;
        const outMtime = fs.statSync(fullOutputPath).mtimeMs;
        if (outMtime >= inMtime) needsFull = false;
      }
      if (needsFull) {
        await sharp(inputPath)
          .rotate() // auto-orient from EXIF
          .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 82, effort: 4 })
          .toFile(fullOutputPath);
      }

      // Generate Thumb 600px WebP
      let needsThumb = true;
      if (fs.existsSync(thumbOutputPath)) {
        const inMtime = fs.statSync(inputPath).mtimeMs;
        const outMtime = fs.statSync(thumbOutputPath).mtimeMs;
        if (outMtime >= inMtime) needsThumb = false;
      }
      if (needsThumb) {
        await sharp(inputPath)
          .rotate()
          .resize({ width: 600, height: 600, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 80, effort: 4 })
          .toFile(thumbOutputPath);
      }

      // Generate Tiny Blur Placeholder (LQIP)
      const blurBuffer = await sharp(inputPath)
        .rotate()
        .resize({ width: 20, height: 20, fit: 'inside' })
        .webp({ quality: 25 })
        .toBuffer();
      const placeholderBase64 = `data:image/webp;base64,${blurBuffer.toString('base64')}`;

      const alt = cleanPhotoAlt(file, storyTitle);

      processedPhotos.push({
        id: `${storyFolder}-${index + 1}`,
        rawName: file,
        alt,
        full: publicFullUrl,
        thumb: publicThumbUrl,
        placeholder: placeholderBase64,
        width: origWidth,
        height: origHeight,
        aspectRatio,
        isCover: index === 0
      });

      process.stdout.write(`  [${index + 1}/${photoFiles.length}] ${file} -> webp (1600, 600, blur)\r`);
    }

    console.log(`\n  ✓ Completed "${storyTitle}" with ${processedPhotos.length} optimized frames.`);

    stories.push({
      slug: storyFolder,
      title: storyTitle,
      category: storyCategory,
      photoCount: processedPhotos.length,
      cover: processedPhotos[0],
      photos: processedPhotos
    });
  }

  // Write manifest
  const manifestData = JSON.stringify({
    generatedAt: new Date().toISOString(),
    totalStories: stories.length,
    totalPhotos: stories.reduce((sum, s) => sum + s.photoCount, 0),
    stories
  }, null, 2);

  fs.writeFileSync(MANIFEST_PATH, manifestData, 'utf-8');
  fs.writeFileSync(PUBLIC_MANIFEST_PATH, manifestData, 'utf-8');

  console.log(`\n✨ Successfully generated manifest:`);
  console.log(`   - ${MANIFEST_PATH}`);
  console.log(`   - Total Stories: ${stories.length}`);
  console.log(`   - Total Photos: ${stories.reduce((acc, s) => acc + s.photoCount, 0)}`);
}

runPipeline().catch(err => {
  console.error('❌ Pipeline failed:', err);
  process.exit(1);
});
