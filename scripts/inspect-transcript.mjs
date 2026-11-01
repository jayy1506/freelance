import fs from 'node:fs';
import readline from 'node:readline';

async function inspectTranscript() {
  const filePath = 'C:/Users/jthak/.gemini/antigravity-ide/brain/9085940e-3801-46d6-91b5-4be1b3122732/.system_generated/logs/transcript_full.jsonl';
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  for await (const line of rl) {
    if (line.includes('read_browser_page') && line.includes('TOOL_RESULT')) {
      const parsed = JSON.parse(line);
      const text = typeof parsed.content === 'string' ? parsed.content : JSON.stringify(parsed);
      console.log('Found read_browser_page tool result! Length:', text.length);
      fs.writeFileSync('scripts/behance-page.txt', text);
      break;
    }
  }
}

inspectTranscript().catch(console.error);
