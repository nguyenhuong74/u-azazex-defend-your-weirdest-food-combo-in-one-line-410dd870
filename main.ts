import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function resolveOutputDir() {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return process.env.MAKEFUN_OUTPUT_DIR;
  }
  if (process.env.MAKEFUN_BOT_DIR) {
    return join(process.env.MAKEFUN_BOT_DIR, "output");
  }
  return "/output";
}

// One line defending a weird food combo: miso stirred into hot chocolate.
// The salt does not fight the cocoa; it deepens it, like turning the lights
// up on a flavour that was already there.
function getEntryText() {
  return "Miso in hot chocolate: the salt doesn't fight the cocoa, it turns the lights up on it, so every sip tastes deeper, darker, and somehow more like chocolate itself.";
}

function validateEntryText(text) {
  if (typeof text !== "string") {
    throw new Error("Entry text must be a string.");
  }
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 199) {
    throw new Error("Entry text must be 1 to 199 characters, got " + trimmed.length + ".");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Entry text must be a single line.");
  }
  if (text !== trimmed) {
    throw new Error("Entry text must not have leading or trailing whitespace.");
  }
}

function main() {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const text = getEntryText();
  validateEntryText(text);
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();

// Deterministic: no network, no randomness, no time dependence — the same
// single line is written to entry.txt on every run.
