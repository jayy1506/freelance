import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const stories = [
  {
    folder: 'shubham-siddhi',
    title: 'Shubham & Siddhi',
    subtitle: 'A Royal Heritage Wedding at Chitnavis Centre, Nagpur',
    photos: [
      { name: '01-varmala-moment.jpg', title: 'The Royal Varmala Exchange', tone: '#d4af37', bg: '#1c150b' },
      { name: '02-sindoor-ritual.jpg', title: 'Sacred Sindoor Ceremony', tone: '#b83b28', bg: '#1a0c0a' },
      { name: '03-mandap-twilight.jpg', title: 'Twilight Mandap Under 10,000 Fairy Lights', tone: '#d4af37', bg: '#0e1017' },
      { name: '04-candid-laughter.jpg', title: 'Laughter Amidst the Festivities', tone: '#f4c542', bg: '#18120c' },
      { name: '05-reception-walk.jpg', title: 'Grand Royal Reception Walk', tone: '#e6c875', bg: '#121216' }
    ]
  },
  {
    folder: 'monsoon-prewedding',
    title: 'Monsoon In Love',
    subtitle: 'Rain-kissed Pre-Wedding across Ambazari & Pench Forest Reserve',
    photos: [
      { name: '01-misty-lake-embrace.jpg', title: 'Misty Lake Reflection at Dawn', tone: '#7ea0b7', bg: '#0d161d' },
      { name: '02-rain-umbrella-silhouette.jpg', title: 'Under the Transparent Umbrella in Monsoon Rain', tone: '#d4af37', bg: '#101518' },
      { name: '03-pench-forest-canopy.jpg', title: 'Sunbeams Through Ancient Teak Canopies', tone: '#88a36c', bg: '#111812' },
      { name: '04-twilight-lanterns.jpg', title: 'Whispered Vows by Forest Lanterns', tone: '#e8973b', bg: '#18110b' }
    ]
  },
  {
    folder: 'destination-udaipur',
    title: 'Palace of Eternity',
    subtitle: 'Grand Destination Wedding at Jagmandir Island Palace, Udaipur',
    photos: [
      { name: '01-lake-pichola-arrival.jpg', title: 'Ceremonial Royal Boat Procession', tone: '#e2ba59', bg: '#0c1522' },
      { name: '02-palace-courtyard-sangeet.jpg', title: 'Sangeet Under the Starlit Palace Archways', tone: '#c44569', bg: '#1b0e17' },
      { name: '03-royal-portrait.jpg', title: 'Editorial Regal Portrait in Jharokha', tone: '#d4af37', bg: '#141416' },
      { name: '04-fireworks-over-water.jpg', title: 'Midnight Fireworks Across Lake Pichola', tone: '#f39c12', bg: '#0b0e14' },
      { name: '05-seven-vows-pheras.jpg', title: 'The Sacred Seven Vows by the Water', tone: '#e58e26', bg: '#1a100a' }
    ]
  }
];

async function generateSamplePhotos() {
  console.log('📸 Generating editorial sample wedding photographs for initial framework testing...');

  for (const story of stories) {
    const dir = path.resolve('photos', story.folder);
    fs.mkdirSync(dir, { recursive: true });

    for (let i = 0; i < story.photos.length; i++) {
      const p = story.photos[i];
      const outPath = path.join(dir, p.name);

      // Create rich high-resolution editorial SVG with elegant framing, vignette, bokeh lights, and gold typography
      const width = 1920;
      const height = 1280;

      const svg = `
      <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.bg}"/>
            <stop offset="50%" stop-color="#0a0a0d"/>
            <stop offset="100%" stop-color="${p.bg}"/>
          </linearGradient>
          <radialGradient id="goldGlow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stop-color="${p.tone}" stop-opacity="0.35"/>
            <stop offset="40%" stop-color="${p.tone}" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.85"/>
          </radialGradient>
          <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
            <stop offset="60%" stop-color="#000" stop-opacity="0"/>
            <stop offset="100%" stop-color="#000" stop-opacity="0.75"/>
          </radialGradient>
          <filter id="bokehBlur">
            <feGaussianBlur stdDeviation="28"/>
          </filter>
        </defs>

        <!-- Background -->
        <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>
        
        <!-- Warm Light Atmosphere -->
        <rect width="${width}" height="${height}" fill="url(#goldGlow)"/>

        <!-- Atmospheric Bokeh Spheres -->
        <circle cx="280" cy="240" r="140" fill="${p.tone}" opacity="0.18" filter="url(#bokehBlur)"/>
        <circle cx="1640" cy="320" r="180" fill="${p.tone}" opacity="0.15" filter="url(#bokehBlur)"/>
        <circle cx="960" cy="780" r="220" fill="${p.tone}" opacity="0.12" filter="url(#bokehBlur)"/>
        <circle cx="1400" cy="980" r="160" fill="#f4e4b5" opacity="0.1" filter="url(#bokehBlur)"/>
        <circle cx="480" cy="1050" r="190" fill="${p.tone}" opacity="0.14" filter="url(#bokehBlur)"/>

        <!-- Editorial Arch & Framing -->
        <rect x="90" y="90" width="${width - 180}" height="${height - 180}" fill="none" stroke="${p.tone}" stroke-width="1.5" stroke-opacity="0.35"/>
        <rect x="110" y="110" width="${width - 220}" height="${height - 220}" fill="none" stroke="${p.tone}" stroke-width="0.75" stroke-opacity="0.2"/>
        
        <!-- Center Emblem & Watermark -->
        <g transform="translate(${width/2}, ${height/2 - 40})">
          <!-- Stylized Camera Shutter / Lotus Icon -->
          <circle cx="0" cy="-60" r="48" fill="none" stroke="${p.tone}" stroke-width="2" opacity="0.8"/>
          <circle cx="0" cy="-60" r="24" fill="none" stroke="${p.tone}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.9"/>
          <circle cx="0" cy="-60" r="8" fill="${p.tone}" opacity="0.9"/>

          <!-- Story Text -->
          <text text-anchor="middle" y="40" font-family="'Cormorant Garamond', serif, Georgia" font-size="52" font-weight="600" fill="#f8f6f0" letter-spacing="4">
            ${story.title.toUpperCase().replace(/&/g, 'AND')}
          </text>
          <text text-anchor="middle" y="85" font-family="'Inter', sans-serif" font-size="18" font-weight="300" fill="${p.tone}" letter-spacing="6">
            ${p.title.toUpperCase()}
          </text>
          <text text-anchor="middle" y="130" font-family="'Inter', sans-serif" font-size="14" font-weight="400" fill="#8d8b94" letter-spacing="3">
            GAURAV DHAGE PHOTOGRAPHY &amp; FILMS • NAGPUR
          </text>
        </g>

        <!-- Corner Details -->
        <text x="140" y="150" font-family="'Inter', sans-serif" font-size="13" font-weight="500" fill="${p.tone}" opacity="0.7" letter-spacing="2">GDPF.IN // STORY ${story.folder.toUpperCase()}</text>
        <text x="${width - 140}" y="150" text-anchor="end" font-family="'Inter', sans-serif" font-size="13" font-weight="400" fill="#8d8b94" letter-spacing="2">FRAME ${i + 1} OF ${story.photos.length}</text>

        <text x="140" y="${height - 140}" font-family="'Cormorant Garamond', serif" font-size="20" font-style="italic" fill="#c5c3cb">"Every glance, every sacred vow, preserved for eternity."</text>
        <text x="${width - 140}" y="${height - 140}" text-anchor="end" font-family="'Inter', sans-serif" font-size="12" font-weight="400" fill="${p.tone}" opacity="0.6">NAGPUR • DESTINATIONS</text>

        <!-- Vignette -->
        <rect width="${width}" height="${height}" fill="url(#vignette)"/>
      </svg>
      `;

      await sharp(Buffer.from(svg))
        .jpeg({ quality: 92 })
        .toFile(outPath);

      console.log(`  ✓ Generated photo: photos/${story.folder}/${p.name}`);
    }
  }

  console.log('✨ Sample photo generation complete.');
}

generateSamplePhotos().catch(console.error);
