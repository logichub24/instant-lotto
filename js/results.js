export const latestDraw = {
  "round": 1255,
  "date": "2026.12.19",
  "numbers": [
    4,
    14,
    16,
    23,
    31,
    45
  ],
  "bonus": 27,
  "source": "https://www.dhlottery.co.kr/lt645/result?ltEpsd=1255"
};

export function compareNumbers(numbers, draw = latestDraw) {
  const matches = numbers.filter(number => draw.numbers.includes(number));
  return { count: matches.length, bonus: numbers.includes(draw.bonus), matches };
}
