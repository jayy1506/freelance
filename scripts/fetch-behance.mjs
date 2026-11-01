import fs from 'node:fs';

async function fetchBehance() {
  console.log('Fetching Behance page...');
  try {
    const res = await fetch('https://www.behance.net/gallery/255936499/SHUBHSM-SIDDHI', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9'
      }
    });
    console.log('HTTP Status:', res.status);
    const html = await res.text();
    console.log('Received HTML length:', html.length);
    fs.writeFileSync('scripts/behance-raw.html', html, 'utf-8');

    // Search for project modules or image URLs
    const matches = html.match(/https:\\?\/\\?\/mir-s3-cdn-cf\.behance\.net\\?\/project_modules\\?\/[^\s"',\\]+/g) || [];
    console.log(`Found ${matches.length} mir-s3-cdn-cf URLs.`);
    
    // Also look for window.__initial_state__
    if (html.includes('window.__initial_state__')) {
      console.log('Page contains window.__initial_state__!');
    }
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

fetchBehance();
