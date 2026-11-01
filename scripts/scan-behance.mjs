import fs from 'node:fs';
import readline from 'node:readline';

async function scanForBehance() {
  const filePath = 'C:/Users/jthak/.gemini/antigravity-ide/brain/9085940e-3801-46d6-91b5-4be1b3122732/.system_generated/logs/transcript_full.jsonl';
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  let lineCount = 0;
  for await (const line of rl) {
    lineCount++;
    if (line.includes('255936499') || line.includes('SHUBHSM')) {
      console.log(`Line ${lineCount} mentions SHUBHSM: length ${line.length}`);
      // Find URLs in this line
      const urls = line.match(/https?:\/\/[^\s"'<>\\]+/g) || [];
      const imgUrls = urls.filter(u => u.includes('mir-') || u.includes('behance') || u.includes('jpg') || u.includes('png') || u.includes('webp'));
      if (imgUrls.length > 0) {
        console.log(`Found ${imgUrls.length} relevant URLs on line ${lineCount}:`);
        for (const u of imgUrls) {
          console.log(' - ' + u);
        }
      }
    }
  }
}

scanForBehance().catch(console.error);
