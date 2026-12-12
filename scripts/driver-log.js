// driver-log.js — local-first mileage and expense logger for delivery drivers
// Education tool from Asdale Dynamics, LLC. Stores data in ./driver-data/log.json.
// No network, no accounts, no personal data collection.

const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(process.cwd(), "driver-data");
const DATA_FILE = path.join(DATA_DIR, "log.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readLog() {
  ensureDataDir();
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.mileage) || !Array.isArray(parsed.expenses)) {
      return { mileage: [], expenses: [] };
    }
    return parsed;
  } catch (err) {
    if (err.code === "ENOENT") {
      return { mileage: [], expenses: [] };
    }
    throw err;
  }
}

function writeLog(log) {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(log, null, 2) + "\n", "utf8");
}

function isYYYYMMDD(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date);
}

function monthOf(date) {
  return date.slice(0, 7); // "YYYY-MM"
}

function addMileage(date, miles, purpose) {
  if (!isYYYYMMDD(date)) {
    throw new Error("Date must be YYYY-MM-DD (example: 2026-01-03)");
  }
  const m = Number(miles);
  if (!Number.isFinite(m) || m < 0) {
    throw new Error("Miles must be a non-negative number");
  }
  if (!purpose || purpose.trim().length === 0) {
    throw new Error("Purpose is required");
  }
  const log = readLog();
  log.mileage.push({ date, miles: m, purpose: purpose.trim() });
  writeLog(log);
  return { mileage: log.mileage.length, last: { date, miles: m, purpose: purpose.trim() } };
}

function addExpense(date, amount, category, note) {
  if (!isYYYYMMDD(date)) {
    throw new Error("Date must be YYYY-MM-DD (example: 2026-01-03)");
  }
  const a = Number(amount);
  if (!Number.isFinite(a) || a < 0) {
    throw new Error("Amount must be a non-negative number");
  }
  if (!category || category.trim().length === 0) {
    throw new Error("Category is required");
  }
  const log = readLog();
  log.expenses.push({ date, amount: a, category: category.trim(), note: (note || "").trim() });
  writeLog(log);
  return { expenses: log.expenses.length, last: { date, amount: a, category: category.trim(), note: (note || "").trim() } };
}

function summary(month) {
  const log = readLog();
  const miles = log.mileage
    .filter((e) => !month || monthOf(e.date) === month)
    .reduce((sum, e) => sum + e.miles, 0);
  const expenses = log.expenses
    .filter((e) => !month || monthOf(e.date) === month)
    .reduce((sum, e) => sum + e.amount, 0);
  const expenseCount = log.expenses.filter((e) => !month || monthOf(e.date) === month).length;
  const mileageCount = log.mileage.filter((e) => !month || monthOf(e.date) === month).length;
  return { month: month || "all time", miles, expenses, mileageCount, expenseCount };
}

function printUsage() {
  console.log("Usage:");
  console.log("  node scripts/driver-log.js add-mileage <YYYY-MM-DD> <miles> <purpose>");
  console.log("  node scripts/driver-log.js add-expense <YYYY-MM-DD> <amount> <category> <note>");
  console.log("  node scripts/driver-log.js summary [YYYY-MM]");
  console.log("");
  console.log("Data is stored locally in driver-data/log.json. No network, no accounts.");
}

const command = process.argv[2];

try {
  if (command === "add-mileage") {
    const result = addMileage(process.argv[3], process.argv[4], process.argv.slice(5).join(" "));
    console.log(`Added mileage: ${result.last.miles} miles on ${result.last.date} — ${result.last.purpose}`);
  } else if (command === "add-expense") {
    const result = addExpense(process.argv[3], process.argv[4], process.argv[5], process.argv.slice(6).join(" "));
    console.log(`Added expense: $${result.last.amount.toFixed(2)} — ${result.last.category} on ${result.last.date}`);
  } else if (command === "summary") {
    const s = summary(process.argv[3]);
    console.log(`Summary for ${s.month}:`);
    console.log(`  Business mileage entries: ${s.mileageCount}`);
    console.log(`  Total miles: ${s.miles}`);
    console.log(`  Expense entries: ${s.expenseCount}`);
    console.log(`  Total expenses: $${s.expenses.toFixed(2)}`);
  } else {
    printUsage();
    process.exitCode = 1;
  }
} catch (err) {
  console.error("Error:", err.message);
  process.exitCode = 1;
}
