import fs from 'node:fs';
import readline from 'node:readline';

async function findExactUrls() {
  const logPath = 'C:/Users/jthak/.gemini/antigravity-ide/brain/9085940e-3801-46d6-91b5-4be1b3122732/.system_generated/logs/transcript_full.jsonl';
  const fileStream = fs.createReadStream(logPath);
  const rl = readline.createInterface({ input: fileStream });

  for await (const line of rl) {
    if (line.includes('behance-urls.json') && line.includes('CodeContent')) {
      console.log('Found write_to_file for behance-urls.json!');
      const parsed = JSON.parse(line);
      console.log('Content snippet:', JSON.stringify(parsed).slice(0, 500));
      fs.writeFileSync('scripts/step40.json', JSON.stringify(parsed, null, 2));
      return;
    }
  }
  console.log('Not found via CodeContent, checking all lines with behance-urls.json...');
  const fileStream2 = fs.createReadStream(logPath);
  const rl2 = readline.createInterface({ input: fileStream2 });
  for await (const line of rl2) {
    if (line.includes('behance-urls.json')) {
      console.log('Line with behance-urls.json length:', line.length);
      fs.writeFileSync('scripts/step40-alt.json', line);
    }
  }
}

findExactUrls().catch(console.error);
