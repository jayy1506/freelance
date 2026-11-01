import fs from 'node:fs';
import readline from 'node:readline';

async function scanLogs() {
  const filePath = 'C:/Users/jthak/.gemini/antigravity-ide/brain/9085940e-3801-46d6-91b5-4be1b3122732/.system_generated/logs/transcript_full.jsonl';
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  const found = new Set();
  for await (const line of rl) {
    if (line.includes('behance.net')) {
      const matches = line.match(/https:\\?\/\\?\/[^\s"',\\]+\.(jpg|jpeg|png|webp)/gi);
      if (matches) {
        for (const m of matches) {
          const clean = m.replace(/\\/g, '');
          if (clean.includes('behance.net')) {
            found.add(clean);
          }
        }
      }
    }
  }

  console.log(`Found ${found.size} image URLs:`);
  for (const u of found) {
    console.log(u);
  }
}

scanLogs().catch(console.error);
