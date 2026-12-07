#!/usr/bin/env bash
# Локальный запуск тех же шагов, что и в .github/workflows/ci-cd.yml
set -u
fail() { echo; echo ">>> Pipeline FAILED на этапе: $1"; exit 1; }
step() { echo; echo "=== $1 ==="; }
rm -rf reports && mkdir reports

step "BUILD: npm ci + проверка статического сайта"
npm ci --silent || fail Build
test -f src/index.html && test -f src/gpa.js && echo "src/index.html и src/gpa.js на месте" || fail Build

step "TEST: node --test + coverage"
npm run --silent test:ci || fail Test

step "ANALYSIS: ESLint"
npm run --silent lint:ci && echo "ESLint: замечаний нет" || fail Analysis

step "QUALITY GATE"
npm run --silent gate || fail "Quality Gate"

step "DEPLOY: на GitHub Pages выполняет workflow (локально пропущен)"
echo ">>> Pipeline PASSED (без Deploy)"
