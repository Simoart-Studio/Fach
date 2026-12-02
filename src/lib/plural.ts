/** Polska odmiana po liczebniku: 1 zdjęcie, 2 zdjęcia, 5 zdjęć. */
export const plural = (n: number, one: string, few: string, many: string) => {
  if (n === 1) return `${n} ${one}`;
  const d = n % 10, t = n % 100;
  return `${n} ${d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many}`;
};
