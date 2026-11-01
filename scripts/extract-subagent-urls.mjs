import fs from 'node:fs';
import readline from 'node:readline';

async function extractUrls() {
  const logPath = 'C:/Users/jthak/.gemini/antigravity-ide/brain/9085940e-3801-46d6-91b5-4be1b3122732/.system_generated/logs/transcript_full.jsonl';
  const fileStream = fs.createReadStream(logPath);
  const rl = readline.createInterface({ input: fileStream });

  const allUrls = new Set();
  for await (const line of rl) {
    if (line.includes('mir-s3-cdn-cf.behance.net')) {
      const matches = line.match(/https:\\?\/\\?\/mir-s3-cdn-cf\.behance\.net[^\s\"',<>\\]+/g);
      if (matches) {
        for (const m of matches) {
          const clean = m.replace(/\\/g, '');
          if (clean.includes('/project_modules/') || clean.includes('/fs/') || clean.includes('/1400/') || clean.includes('/max_1200/')) {
            allUrls.add(clean);
          }
        }
      }
    }
  }

  const list = Array.from(allUrls);
  console.log(`Successfully found ${list.length} Behance image URLs!`);
  fs.writeFileSync('scripts/behance-urls.json', JSON.stringify(list, null, 2), 'utf-8');
  console.log('Saved to scripts/behance-urls.json');
}

extractUrls().catch(console.error);
