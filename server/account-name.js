const ACCOUNT_CHAR = /^[\p{Script=Han}\p{Script=Latin}\p{N}_]$/u;

export function normalizeAccountName(raw) {
  const username = String(raw ?? "").trim().toLowerCase();
  const chars = [...username];
  if (chars.length < 3 || chars.length > 24) {
    return { ok: false, message: "账号名需为 3–24 个字符。" };
  }
  if (chars.some((char) => !ACCOUNT_CHAR.test(char))) {
    return { ok: false, message: "账号名可使用中文、英文、数字和下划线，不含空格。" };
  }
  return { ok: true, username };
}
