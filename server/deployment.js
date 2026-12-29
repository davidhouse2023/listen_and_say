import path from "node:path";
import { fileURLToPath } from "node:url";

export const PROJECT_ROOT = fileURLToPath(new URL("../", import.meta.url));
export const DATA_DIR = path.resolve(PROJECT_ROOT, process.env.DATA_DIR || "data");
export const PRODUCTION = process.env.NODE_ENV === "production";
const configuredOrigin = process.env.PUBLIC_ORIGIN || process.env.RENDER_EXTERNAL_URL || "";
export const PUBLIC_ORIGIN = configuredOrigin ? new URL(configuredOrigin).origin : "";
if (PRODUCTION && (!PUBLIC_ORIGIN || !PUBLIC_ORIGIN.startsWith("https://"))) {
  throw new Error("Production requires an HTTPS PUBLIC_ORIGIN or RENDER_EXTERNAL_URL");
}
if (PRODUCTION && process.env.ALLOW_GUEST_PRACTICE === "1") {
  throw new Error("ALLOW_GUEST_PRACTICE must not be enabled in production");
}
