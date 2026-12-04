import test from 'node:test';
import assert from 'node:assert';
import { average } from '../src/gpa.js';

test('считает средний балл', () => assert.strictEqual(average([90, 80, 70]), 80));
test('округляет до сотых', () => assert.strictEqual(average([90, 85, 77]), 84));
test('пустой список — ошибка', () => assert.throws(() => average([])));
test('оценка вне диапазона — ошибка', () => assert.throws(() => average([101])));
