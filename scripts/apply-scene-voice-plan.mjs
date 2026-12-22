#!/usr/bin/env node
import { readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { SCENE_VOICE_PLAN } from "./scene-voice-plan.mjs";

const scriptsDir = dirname(fileURLToPath(import.meta.url));

for (const [file, voices] of Object.entries(SCENE_VOICE_PLAN)) {
  const path = join(scriptsDir, file);
  let content = readFileSync(path, "utf8");
  let i = 0;
  const next = content.replace(/voice: "[^"]+"/g, (match) => {
    if (i >= voices.length) return match;
    const tag = voices[i++];
    return `voice: "${tag}"`;
  });
  if (i !== voices.length) {
    throw new Error(`${file}: expected ${voices.length} voice fields, replaced ${i}`);
  }
  writeFileSync(path, next, "utf8");
  console.log(`Updated ${file} (${voices.length} scenes)`);
}