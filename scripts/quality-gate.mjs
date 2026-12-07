// Quality Gate: тесты без падений, покрытие строк >= порога, ESLint без замечаний.
// Использование: node scripts/quality-gate.mjs [минимальное_покрытие_в_%]
import { readFileSync } from 'node:fs';

const MIN_COVERAGE = Number(process.argv[2] ?? 80);

function tests() {
  // Node junit-репортёр не пишет счётчики в <testsuites>: считаем <testcase> и <failure>/<error>
  const xml = readFileSync('reports/junit.xml', 'utf8');
  const total = (xml.match(/<testcase\b/g) ?? []).length;
  const bad = (xml.match(/<(failure|error)\b/g) ?? []).length;
  return { total, bad };
}

function coverage() {
  let found = 0;
  let hit = 0;
  for (const line of readFileSync('reports/lcov.info', 'utf8').split('\n')) {
    if (line.startsWith('LF:')) found += Number(line.slice(3));
    if (line.startsWith('LH:')) hit += Number(line.slice(3));
  }
  return found === 0 ? 0 : (hit / found) * 100;
}

function lintProblems() {
  const files = JSON.parse(readFileSync('reports/eslint.json', 'utf8'));
  return files.reduce((n, f) => n + f.errorCount + f.warningCount, 0);
}

const t = tests();
const cov = coverage();
const lint = lintProblems();
const checks = [
  [`Тесты: ${t.total - t.bad}/${t.total} пройдено, упавших 0`, t.bad === 0 && t.total > 0],
  [`Покрытие строк ${cov.toFixed(1)}% (порог ${MIN_COVERAGE}%)`, cov >= MIN_COVERAGE],
  [`Замечаний ESLint: ${lint} (допустимо 0)`, lint === 0],
];
for (const [text, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'}  ${text}`);
const passed = checks.every(([, ok]) => ok);
console.log('Quality Gate:', passed ? 'PASSED' : 'FAILED');
process.exit(passed ? 0 : 1);
