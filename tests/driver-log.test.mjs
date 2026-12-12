import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SCRIPT = join(process.cwd(), "scripts", "driver-log.js");

function run(args, cwd) {
  try {
    const output = execFileSync(process.execPath, [SCRIPT, ...args], { cwd, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
    return { code: 0, output };
  } catch (err) {
    return { code: err.statusCode ?? 1, output: String(err.stdout || err.stderr || err.message) };
  }
}

function rejectTest(name, args, expectedMessage) {
  test(name, (t) => {
    const dir = mkdtempSync(join(tmpdir(), "driver-log-test-"));
    try {
      const result = run(args, dir);
      assert.strictEqual(result.code, 1);
      assert.match(result.output, new RegExp(expectedMessage));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}

test("add-mileage records a trip and summary counts it", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "driver-log-test-"));
  try {
    run(["add-mileage", "2026-01-03", "48", "DoorDash dinner shift"], dir);
    const out = run(["summary", "2026-01"], dir).output;
    assert.match(out, /Total miles: 48/);
    assert.match(out, /Business mileage entries: 1/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("add-expense records a cost and summary totals it", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "driver-log-test-"));
  try {
    run(["add-expense", "2026-01-03", "12", "mount", "Phone mount"], dir);
    run(["add-expense", "2026-01-10", "28", "bag", "Insulated bag"], dir);
    const out = run(["summary", "2026-01"], dir).output;
    assert.match(out, /Total expenses: \$40\.00/);
    assert.match(out, /Expense entries: 2/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("summary without a month shows all time", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "driver-log-test-"));
  try {
    run(["add-mileage", "2026-01-03", "48", "shift"], dir);
    run(["add-mileage", "2026-02-04", "20", "shift"], dir);
    const out = run(["summary"], dir).output;
    assert.match(out, /all time/);
    assert.match(out, /Total miles: 68/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("summary filters by month", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "driver-log-test-"));
  try {
    run(["add-mileage", "2026-01-03", "48", "shift"], dir);
    run(["add-mileage", "2026-02-04", "20", "shift"], dir);
    const out = run(["summary", "2026-02"], dir).output;
    assert.match(out, /Total miles: 20/);
    assert.match(out, /Business mileage entries: 1/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

rejectTest("rejects invalid date format", ["add-mileage", "01-03-2026", "48", "shift"], "Date must be");
rejectTest("rejects negative miles", ["add-mileage", "2026-01-03", "-5", "shift"], "non-negative");
rejectTest("rejects missing purpose", ["add-mileage", "2026-01-03", "48", ""], "Purpose is required");
rejectTest("rejects invalid expense amount", ["add-expense", "2026-01-03", "abc", "fuel", "gas"], "non-negative");
rejectTest("rejects missing expense category", ["add-expense", "2026-01-03", "12", ""], "Category is required");

test("prints usage and exits 1 when no command given", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "driver-log-test-"));
  try {
    const result = run([], dir);
    assert.strictEqual(result.code, 1);
    assert.match(result.output, /Usage:/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
