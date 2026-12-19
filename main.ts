import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { sentence } from "./sentence.ts";

export const MIN_LEN = 1;
export const MAX_LEN = 199;

/** Normalize to a single line and enforce the brief's 1-199 character window. */
export function validateEntry(raw: string): string {
  const text = raw.replace(/\r?\n/g, " ").trim();
  if (text.length < MIN_LEN) throw new Error("entry rejected: too short");
  if (text.length > MAX_LEN) throw new Error("entry rejected: too long");
  return text;
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

assert: {
  if (sentence !== sentence.trimEnd() || /\s$/.test(sentence)) {
    throw new Error("entry rejected: trailing whitespace");
  }
  if (sentence.length < MIN_LEN || sentence.length > MAX_LEN) {
    throw new Error(`entry rejected: ${sentence.length} chars`);
  }
}

const text = validateEntry(sentence);

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${text}\n`, "utf8");

console.log(`wrote ${text.length} chars to ${outputPath}`);
