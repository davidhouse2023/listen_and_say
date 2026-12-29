import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
import Database from "better-sqlite3";
import { deletePracticeAttemptForUser } from "../server/practice-attempt-db.js";
import { deletePracticeAttempt, ApiError } from "../js/api.js";

test("删除报告只影响当前用户，重复删除和不存在均返回false", () => {
  const db = new Database(":memory:");
  try {
    db.exec("CREATE TABLE practice_attempts (id TEXT PRIMARY KEY, user_id TEXT NOT NULL)");
    const insert = db.prepare("INSERT INTO practice_attempts VALUES (?, ?)");
    insert.run("own", "user-a"); insert.run("other", "user-b");
    assert.equal(deletePracticeAttemptForUser(db, "other", "user-a"), false);
    assert.equal(deletePracticeAttemptForUser(db, "own' OR 1=1 --", "user-a"), false);
    assert.equal(deletePracticeAttemptForUser(db, "own", "user-a"), true);
    assert.equal(deletePracticeAttemptForUser(db, "own", "user-a"), false);
    assert.equal(deletePracticeAttemptForUser(db, "missing", "user-a"), false);
    assert.deepEqual(db.prepare("SELECT * FROM practice_attempts").all(), [{ id: "other", user_id: "user-b" }]);
  } finally { db.close(); }
});

test("前端DELETE带Cookie并编码ID，服务器失败向上传递", async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async (url, options) => {
      assert.equal(url, "/api/me/practice_attempts/test%2Fid");
      assert.equal(options.method, "DELETE");
      assert.equal(options.credentials, "include");
      return new Response(JSON.stringify({ deleted: true }), { status: 200 });
    };
    assert.deepEqual(await deletePracticeAttempt("test/id"), { deleted: true });
    globalThis.fetch = async () => new Response(JSON.stringify({ message: "报告不存在", error: "not_found" }), { status: 404 });
    await assert.rejects(deletePracticeAttempt("missing"), (err) => err instanceof ApiError && err.status === 404);
  } finally { globalThis.fetch = original; }
});

test("删除交互：取消不请求，失败保留，成功保留搜索排序并清除缓存", async () => {
  const source = fs.readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
  const start = source.indexOf("async function removePracticeReport(id)");
  const end = source.indexOf('app.addEventListener("contextmenu"', start);
  assert.ok(start >= 0 && end > start);
  const ui = { practiceReports: [{ id: "one", titleZh: "测试报告" }, { id: "two" }], reportQuery: "测试", reportSort: "asc", reportDeleting: false, reportId: null };
  const talk = { analysisAttemptId: "one" };
  let confirmed = false;
  let failure = null;
  let calls = 0;
  let toast = "";
  const context = vm.createContext({
    ui, talk,
    window: { confirm: () => confirmed },
    closeReportMenu() {}, closePracticeReportDetail() {}, render() {},
    showToast: (text) => { toast = text; },
    deletePracticeAttempt: async () => { calls += 1; if (failure) throw failure; },
  });
  vm.runInContext(source.slice(start, end), context);
  await vm.runInContext('removePracticeReport("one")', context);
  assert.equal(calls, 0);
  confirmed = true; failure = new Error("测试删除失败");
  await vm.runInContext('removePracticeReport("one")', context);
  assert.equal(ui.practiceReports.length, 2);
  assert.equal(ui.reportDeleting, false);
  assert.equal(toast, "测试删除失败");
  failure = null;
  await vm.runInContext('removePracticeReport("one")', context);
  assert.equal(ui.practiceReports.length, 1);
  assert.equal(ui.practiceReports[0].id, "two");
  assert.equal(ui.reportQuery, "测试");
  assert.equal(ui.reportSort, "asc");
  assert.equal(talk.analysisAttemptId, null);
  failure = { status: 404 };
  await vm.runInContext('removePracticeReport("two")', context);
  assert.equal(ui.practiceReports.length, 0);
});
