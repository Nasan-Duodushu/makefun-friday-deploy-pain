// A 4:58 p.m. Friday ship, retold as a one-person fire service.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const beats: readonly string[] = [
  "I deployed at 4:58 on Friday",
  "then spent the whole weekend as the fire department",
  "for one candle I had lit myself.",
];

function assemble(parts: readonly string[]): string {
  const sentence = parts.join(" ").replace(/\s+/g, " ").trim();
  if (sentence.includes("\n")) throw new Error("entry must stay on one line");
  if (sentence.length > 140) throw new Error(`entry is ${sentence.length} chars, cap is 140`);
  return sentence;
}

const entry = assemble(beats);
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(destination, { recursive: true });
await writeFile(join(destination, "entry.txt"), `${entry}\n`, "utf8");
console.log(`wrote ${entry.length}-character Friday line`);
