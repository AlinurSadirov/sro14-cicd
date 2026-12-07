import test from 'node:test';
import assert from 'node:assert';
import { average } from '../src/gpa.js';

test('считает средний балл', () => assert.strictEqual(average([90, 80, 70]), 80));
test('округляет до сотых', () => assert.strictEqual(average([90, 85, 77]), 84));
test('пустой список — ошибка', () => assert.throws(() => average([])));
test('оценка вне диапазона — ошибка', () => assert.throws(() => average([101])));

test('округляет до сотых по-настоящему', () => assert.strictEqual(average([90, 85, 78]), 84.33));
test('границы диапазона 0 и 100 допустимы', () => {
  assert.strictEqual(average([0]), 0);
  assert.strictEqual(average([100, 100]), 100);
});
test('отрицательная оценка — ошибка', () => assert.throws(() => average([-1]), /от 0 до 100/));
test('NaN и Infinity — ошибка', () => {
  assert.throws(() => average([NaN]));
  assert.throws(() => average([Infinity]));
});
test('строка вместо числа — ошибка', () => assert.throws(() => average(['90'])));
test('не массив — ошибка', () => assert.throws(() => average(null), /Нет оценок/));
