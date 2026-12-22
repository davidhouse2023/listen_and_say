export function hintFromModel(model) {
  const m = model.trim();
  if (m.length <= 48) return m;
  if (/, please\.?$/.test(m)) return m.replace(/^(.{0,40}?).*, please\.?$/i, "$1…, please.").slice(0, 60);
  return `${m.slice(0, 36)}…`;
}

export function parseScenesMd(text, { cat, level, META }) {
  const scenes = [];
  const blocks = text.split(/(?=^\d+\.\s+)/m).filter((b) => /^\d+\.\s+/.test(b));

  for (const block of blocks) {
    const titleMatch = block.match(/^(\d+)\.\s+(.+?)\s*$/m);
    if (!titleMatch) continue;
    const titleZh = titleMatch[2].trim();

    const placeLine = block.match(/^地点[：:]\s*(.+?)(?:\s*[｜|]\s*角色[：:]\s*(.+))?$/m);
    const placeZh = placeLine?.[1]?.replace(/\s*[｜|].*$/, "").trim() || "";
    const roleLine = placeLine?.[2] || block.match(/角色[：:]\s*(.+)$/m)?.[1] || "";
    const nameMatch =
      roleLine.match(/(?:Officer|Dr\.|Mr\.|Ms\.|Mrs\.|Miss)\s*(\w+)\s*[（(]([^）)]+)/) ||
      roleLine.match(/(\w+)\s*[（(]([^）)]+)/);
    const name = nameMatch?.[1] || "Staff";
    const roleZhFromLine = nameMatch?.[2]?.trim() || "";

    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const startIdx = lines.findIndex((l) => /^[A-Za-z]+:\s/.test(l));
    const dialogue = lines.slice(startIdx >= 0 ? startIdx : 0);

    const turns = [];
    let i = 0;
    while (i < dialogue.length) {
      const speaker = dialogue[i].match(/^([A-Za-z]+):\s*(.+)$/);
      if (!speaker) {
        i += 1;
        continue;
      }
      const who = speaker[1];
      const en = speaker[2].trim();
      i += 1;
      let zh = "";
      if (i < dialogue.length && !/^[A-Za-z]+:\s/.test(dialogue[i])) {
        zh = dialogue[i];
        i += 1;
      }
      if (who.toLowerCase() === "you") continue;
      const nextYou = dialogue[i]?.match(/^You:\s*(.+)$/i);
      if (!nextYou) continue;
      const model = nextYou[1].trim();
      i += 1;
      let modelZh = "";
      if (i < dialogue.length && !/^[A-Za-z]+:\s/.test(dialogue[i])) {
        modelZh = dialogue[i];
        i += 1;
      }
      turns.push({
        q: en,
        zh,
        model,
        modelZh,
        hint: hintFromModel(model),
        keywords: [],
      });
    }

    const meta = META[titleZh];
    if (!meta) throw new Error(`Missing META for 「${titleZh}」`);
    const lastNpc = [...block.matchAll(/^([A-Za-z]+):\s*(.+)$/gm)].filter(([_, w]) => w.toLowerCase() !== "you");
    const byeLine = lastNpc.length ? lastNpc[lastNpc.length - 1][2].trim() : "Thanks for coming.";

    const opening = turns[0];
    scenes.push({
      scripted: true,
      arc: "script",
      cat,
      level,
      look: meta.look,
      voice: meta.voice,
      ...(meta.voiceName ? { voiceName: meta.voiceName } : {}),
      trait: meta.trait,
      prop: meta.prop ?? "",
      title: meta.title,
      titleZh,
      place: meta.place,
      placeZh,
      name,
      role: meta.role,
      roleZh: meta.roleZh || roleZhFromLine,
      goalZh: meta.goalZh,
      bio: meta.bio,
      aside: meta.aside,
      bye: byeLine,
      opening: opening.q,
      openingZh: opening.zh,
      model0: opening.model,
      hint0: opening.hint,
      vocab: meta.vocab,
      turns,
    });
  }

  return scenes;
}

export function emitJsPretty(scenes, banner) {
  const lines = [`/** ${banner} */`, "export const scenes = ["];
  const keys = [
    "scripted",
    "arc",
    "cat",
    "level",
    "look",
    "voice",
    "voiceName",
    "trait",
    "prop",
    "title",
    "titleZh",
    "place",
    "placeZh",
    "name",
    "role",
    "roleZh",
    "goalZh",
    "bio",
    "aside",
    "bye",
    "opening",
    "openingZh",
    "model0",
    "hint0",
    "vocab",
    "turns",
  ];
  for (const scene of scenes) {
    lines.push("  {");
    for (const key of keys) {
      if (scene[key] === undefined) continue;
      lines.push(`    ${key}: ${JSON.stringify(scene[key], null, 2).split("\n").join("\n    ")},`);
    }
    lines.push("  },");
  }
  lines.push("];", "");
  return lines.join("\n");
}

import { readFileSync, writeFileSync } from "fs";

export function compileCatalog({ mdPath, outPath, banner, cat, level, META, expectedCount = 10 }) {
  const md = readFileSync(mdPath, "utf8");
  const scenes = parseScenesMd(md, { cat, level, META });
  if (scenes.length !== expectedCount) {
    throw new Error(`Expected ${expectedCount} scenes, got ${scenes.length}`);
  }
  for (const s of scenes) {
    if (s.turns.length < 4) throw new Error(`${s.titleZh}: only ${s.turns.length} turns`);
  }
  writeFileSync(outPath, emitJsPretty(scenes, banner), "utf8");
  return scenes.length;
}