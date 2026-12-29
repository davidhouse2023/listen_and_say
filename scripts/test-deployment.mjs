import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import { execFileSync } from "node:child_process";
import { isSameOriginRequest, publicFilePath, createRateLimiter, readLimitedJson } from "../server/http-security.js";

const root = fs.realpathSync(new URL("../", import.meta.url));
test("公开资源白名单阻止内部文件、剧本、穿越与编码路径", () => {
  for (const name of ["/", "/index.html", "/js/app.js", "/css/app.css", "/assets/report-chart.svg"]) assert.ok(publicFilePath(root, name));
  for (const name of ["/.env", "/.git/config", "/server.js", "/server/auth.js", "/data/app.sqlite", "/package.json", "/README.md", "/js/catalog/eat.js", "/js/scenarios.js", "/js/%2e%2e/server.js", "/js/%5c..%5cserver.js", "/%ZZ"]) assert.equal(publicFilePath(root, name), null, name);
});
test("HTTPS来源以配置域名为准，跨站请求拒绝", () => {
  const req = (origin, site) => ({ headers: { host: "internal:10000", origin, "sec-fetch-site": site } });
  assert.equal(isSameOriginRequest(req("https://english.example.com"), "https://english.example.com"), true);
  assert.equal(isSameOriginRequest(req("https://evil.example"), "https://english.example.com"), false);
  assert.equal(isSameOriginRequest(req(undefined, "cross-site"), "https://english.example.com"), false);
  assert.equal(isSameOriginRequest({ headers: { host: "localhost:8731", origin: "http://localhost:8731" } }), true);
});
test("限流按key隔离、过期恢复，容量不足不绕过限制", () => {
  const limit = createRateLimiter({ max: 2, windowMs: 1000, maxKeys: 2 });
  assert.equal(limit("a", 0), 0); assert.equal(limit("a", 1), 0);
  assert.equal(limit("a", 2), 1); assert.equal(limit("b", 2), 0);
  assert.equal(limit("c", 3), 1); assert.equal(limit("a", 1000), 0);
});
test("JSON请求限制大小，非法JSON返回400", async () => {
  assert.deepEqual(await readLimitedJson(Readable.from([Buffer.from('{"ok":true}')])), { ok: true });
  await assert.rejects(readLimitedJson(Readable.from([Buffer.from("bad")])), { status: 400 });
  await assert.rejects(readLimitedJson(Readable.from([Buffer.alloc(100)]), 20), { status: 413 });
});
test("数据库和头像使用隔离DATA_DIR，重开数据库数据保留", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "english-deploy-"));
  try {
    execFileSync(process.execPath, ["--input-type=module", "-e", `
      import assert from 'node:assert/strict';
      import { getDb, closeDb, createGuestUser, getUser } from './server/db.js';
      import { avatarDir } from './server/avatars.js';
      const user = createGuestUser();
      assert.equal(getDb().name, process.env.DATA_DIR + '/app.sqlite');
      assert.equal(avatarDir(), process.env.DATA_DIR + '/avatars');
      closeDb(); assert.equal(getUser(user.id).id, user.id); closeDb();
    `], { cwd: root, env: { ...process.env, NODE_ENV: "test", DATA_DIR: dir } });
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
test("生产配置要求HTTPS公开地址，并禁止游客练习绕过", () => {
  const run = (extra) => execFileSync(process.execPath, ["--input-type=module", "-e", "import './server/deployment.js'"], {
    cwd: root, stdio: "pipe", env: { ...process.env, NODE_ENV: "production", PUBLIC_ORIGIN: "", RENDER_EXTERNAL_URL: "", ALLOW_GUEST_PRACTICE: "", ...extra },
  });
  assert.throws(() => run({}));
  assert.throws(() => run({ PUBLIC_ORIGIN: "http://example.com" }));
  assert.throws(() => run({ PUBLIC_ORIGIN: "https://example.com", ALLOW_GUEST_PRACTICE: "1" }));
  run({ RENDER_EXTERNAL_URL: "https://example.onrender.com" });
});
