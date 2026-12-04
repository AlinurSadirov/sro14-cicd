export function average(scores) {
  if (!Array.isArray(scores) || scores.length === 0) throw new Error('Нет оценок');
  if (scores.some(s => !Number.isFinite(s) || s < 0 || s > 100)) throw new Error('Оценка должна быть от 0 до 100');
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length * 100) / 100;
}
