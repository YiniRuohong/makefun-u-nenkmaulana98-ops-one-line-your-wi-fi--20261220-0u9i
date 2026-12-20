import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { argv } from "node:process";
import { pathToFileURL } from "node:url";
import { sentence } from "./sentence.ts";

export const MIN_LEN = 1;
export const MAX_LEN = 199;

/** Reject anything that is not one clean line of 1-199 characters. */
export function validateEntry(raw: string): string {
  if (raw.length === 0) throw new Error("entry rejected: empty");
  if (raw !== raw.trim()) throw new Error("entry rejected: surrounding whitespace");
  if (/[\r\n]/.test(raw)) throw new Error("entry rejected: not a single line");
  if (raw.length < MIN_LEN) throw new Error("entry rejected: too short");
  if (raw.length > MAX_LEN) throw new Error("entry rejected: too long");
  return raw;
}

export async function writeEntry(outputPath: string, raw: string): Promise<string> {
  const text = validateEntry(raw);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${text}\n`, "utf8");
  return text;
}

export async function run(): Promise<void> {
  const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const text = await writeEntry(outputPath, sentence);
  console.log(`length: ${text.length} -> ${outputPath}`);
  console.log(`text: ${text}`);
}

const isEntryPoint = argv[1] !== undefined && import.meta.url === pathToFileURL(argv[1]).href;

if (isEntryPoint) {
  await run();
}
