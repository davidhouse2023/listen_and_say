const STYLES = {
  bun: "bun",
  bob: "bob",
  crop: "crop",
  curly: "curly",
  cap: "cap",
  waves: "waves",
  buzz: "buzz",
  pony: "pony",
  locs: "locs",
  hijab: "hijab",
  side: "side",
  long: "long",
};

const SKINS = ["#f3d2b5", "#e8b892", "#d59a72", "#c4845a", "#8d5a3c", "#f6deC8".toLowerCase(), "#efc2a4"];
const HAIRS = ["#2a2118", "#4a3428", "#1c1a17", "#6b4228", "#8a5a32", "#d8a15a", "#3d3a55", "#20261f"];
const SHIRTS = ["#f4efe6", "#243126", "#7a1f1a", "#2c6e6a", "#3d5a80", "#6b4c7a", "#b86b2a", "#1f3a4d", "#8f3d4b", "#efe7d6"];
const INKS = ["#1c1915", "#2a2420"];

function hash(str) {
  let h = 2166136261;
  for (const ch of String(str)) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return h >>> 0;
}

function pick(list, n) {
  return list[n % list.length];
}

function hair(style, color) {
  if (style === "hijab") {
    return `<path d="M48 118c8-62 116-70 132-8 8 28 6 70-10 92H62c-18-22-22-58-14-84z" fill="${color}"/>
      <path d="M70 86c18-28 70-32 92-4" fill="none" stroke="#f4efe6" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (style === "buzz") {
    return `<path d="M62 96c6-36 92-46 108-6 4 18 2 28-4 36-18-20-80-24-104-8 0-8 0-16 0-22z" fill="${color}"/>`;
  }
  if (style === "bob") {
    return `<path d="M54 112c4-58 112-66 124 2 6 40-8 78-28 90H78c-22-12-32-52-24-92z" fill="${color}"/>`;
  }
  if (style === "bun") {
    return `<circle cx="148" cy="62" r="18" fill="${color}"/>
      <path d="M60 108c6-50 100-58 112 0 4 22-2 40-16 52H74c-12-12-18-32-14-52z" fill="${color}"/>`;
  }
  if (style === "pony") {
    return `<path d="M58 110c8-52 104-60 116 2 2 18-6 36-18 48H76c-14-14-22-32-18-50z" fill="${color}"/>`;
  }
  if (style === "curly") {
    return `<g fill="${color}">
      <circle cx="70" cy="100" r="18"/><circle cx="92" cy="74" r="20"/><circle cx="120" cy="66" r="20"/>
      <circle cx="148" cy="78" r="18"/><circle cx="160" cy="108" r="18"/><circle cx="64" cy="128" r="14"/>
      <circle cx="166" cy="132" r="14"/>
    </g>`;
  }
  if (style === "locs") {
    return `<g fill="${color}">
      <path d="M58 108c-8 34-4 72 4 96h10c-6-30-8-66-2-96z"/>
      <path d="M74 96c-4 38 0 78 6 104h9c-4-32-6-70-2-104z"/>
      <path d="M146 96c2 36 4 74 2 104h9c-2-34-6-72-4-104z"/>
      <path d="M164 108c6 32 8 68 2 96h10c-4-32-8-66-6-96z"/>
    </g>`;
  }
  if (style === "waves") {
    return `<path d="M52 120c10-62 120-70 130 4 4 28-8 62-22 86-20-28-28-18-48-18s-30-8-50 16C62 176 48 150 52 120z" fill="${color}"/>`;
  }
  if (style === "long") {
    return `<path d="M56 112c8-56 108-64 120 4 8 46 4 100-8 132H68c-14-34-22-86-12-136z" fill="${color}"/>`;
  }
  if (style === "crop") {
    return `<path d="M64 104c8-40 90-46 104-2-2 16-10 28-22 32-16-16-62-18-82-4 0-10 0-18 0-26z" fill="${color}"/>`;
  }
  if (style === "side") {
    return `<path d="M58 112c6-52 70-70 122-8 2 20-20 28-36 24 4-22-40-32-70-16-6 8-12 16-16 0z" fill="${color}"/>`;
  }
  if (style === "cap") {
    return "";
  }
  return "";
}

function frontHair(style, color) {
  if (style === "cap") {
    return `<path d="M74 84c8-28 76-32 94 4 2 8-6 12-16 12H90c-12 0-18-4-16-16z" fill="${color}"/>
      <path d="M66 94h108l-16 10H80z" fill="${color}"/>`;
  }
  if (style === "crop" || style === "buzz" || style === "side") {
    return `<path d="M76 98c14-26 70-28 86 2-12 6-64 8-86-2z" fill="${color}"/>`;
  }
  if (style === "bun") {
    return `<circle cx="152" cy="56" r="15" fill="${color}"/>`;
  }
  if (style === "pony") {
    return `<path d="M158 90c24 8 28 36 12 58" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"/>`;
  }
  return "";
}

function extra(kind, accent) {
  if (kind === "glasses") {
    return `<g fill="none" stroke="#1c1915" stroke-width="3">
      <circle cx="92" cy="112" r="12"/><circle cx="128" cy="112" r="12"/>
      <path d="M104 112h12" />
    </g>`;
  }
  if (kind === "apron") {
    return `<path d="M78 188h64l8 52H70z" fill="${accent}" opacity="0.9"/>
      <path d="M96 188c6 16 22 16 28 0" fill="none" stroke="#f4efe6" stroke-width="3"/>`;
  }
  if (kind === "headset") {
    return `<path d="M70 108c0-28 22-46 40-46s40 18 40 46" fill="none" stroke="#1c1915" stroke-width="5"/>
      <rect x="60" y="104" width="12" height="22" rx="4" fill="#1c1915"/>
      <rect x="148" y="104" width="12" height="22" rx="4" fill="#1c1915"/>`;
  }
  if (kind === "scarf") {
    return `<path d="M74 168c20 14 52 14 72 0l6 18c-24 16-60 16-84 0z" fill="${accent}"/>`;
  }
  if (kind === "tie") {
    return `<path d="M110 176l10 8-10 36-10-36z" fill="${accent}"/>`;
  }
  if (kind === "coat") {
    return `<path d="M62 200c16-16 80-16 96 0v52H62z" fill="${accent}" opacity="0.35"/>`;
  }
  return "";
}

/** 所有学习者共用的默认头像（未上传自定义图时） */
export function defaultLearnerAvatarSVG() {
  return `<svg class="portrait portrait-default" viewBox="0 0 80 80" role="img" aria-hidden="true">
    <circle cx="40" cy="40" r="38" fill="#e7dcc8"/>
    <circle cx="40" cy="34" r="14" fill="#d59a72"/>
    <path d="M18 72c4-16 20-24 22-24s18 8 22 24" fill="#c4845a"/>
    <circle cx="40" cy="40" r="37" fill="none" stroke="rgba(29,25,21,0.12)" stroke-width="1"/>
  </svg>`;
}

export function portraitSVG(scene, speaking) {
  const n = hash(`${scene.id || ""}:${scene.name || ""}`);
  const style = STYLES[scene.look] || "bob";
  const skin = pick(SKINS, n);
  const hairColor = scene.look === "hijab" ? pick(["#7a1f1a", "#243126", "#1f3a4d", "#6b4c7a", "#2c6e6a"], n >> 3) : pick(HAIRS, n >> 3);
  const shirt = pick(SHIRTS, n >> 5);
  const accent = pick(["#c23b22", "#d7b56d", "#2c6e6a", "#3d5a80", "#6b4c7a"], n >> 7);
  const blush = (n >> 9) % 2 === 0;
  const prop = extra(scene.prop || "", accent);
  const mouth = speaking
    ? `<ellipse class="mouth" cx="110" cy="132" rx="8" ry="5" fill="#7a3b42"/>`
    : `<path class="mouth" d="M98 130c6 8 18 8 24 0" fill="none" stroke="#7a3b42" stroke-width="3" stroke-linecap="round"/>`;
  return `<svg class="portrait" viewBox="0 0 220 260" role="img" aria-label="${scene.name}">
    <circle cx="110" cy="118" r="86" fill="${shirt}" opacity="0.18"/>
    <path d="M46 214c18-36 110-36 128 0v46H46z" fill="${shirt}"/>
    <path d="M78 196c10 20 54 20 64 0" fill="${skin}"/>
    ${hair(style, hairColor)}
    <circle cx="110" cy="112" r="48" fill="${skin}"/>
    <circle cx="64" cy="116" r="8" fill="${skin}"/>
    <circle cx="156" cy="116" r="8" fill="${skin}"/>
    ${frontHair(style, hairColor)}
    <circle cx="94" cy="112" r="3.2" fill="${INKS[0]}"/>
    <circle cx="126" cy="112" r="3.2" fill="${INKS[0]}"/>
    <path d="M86 104c6-4 12-4 16 0M118 104c6-4 12-4 16 0" fill="none" stroke="${INKS[0]}" stroke-width="2" stroke-linecap="round"/>
    ${blush ? `<ellipse cx="82" cy="124" rx="7" ry="4" fill="#e39a8c" opacity="0.55"/><ellipse cx="138" cy="124" rx="7" ry="4" fill="#e39a8c" opacity="0.55"/>` : ""}
    ${mouth}
    ${prop}
  </svg>`;
}
