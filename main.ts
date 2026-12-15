// Friday deploys: calendar management, relocated to the incident channel.
import * as fs from "node:fs";

function fridayLine(): string {
  const venue = "the incident channel";
  return `Deploying on Friday is just moving your weekend plans into ${venue}.`;
}

const line = fridayLine();
if (line.length > 140) throw new Error(`line is ${line.length} chars, cap is 140`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");
console.log(`friday line: ${line.length} chars`);
