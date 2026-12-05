export const latestDraw = {
  "round": 1253,
  "date": "2026.12.05",
  "numbers": [
    6,
    12,
    16,
    20,
    32,
    41
  ],
  "bonus": 18,
  "source": "https://www.dhlottery.co.kr/lt645/result?ltEpsd=1253"
};

export function compareNumbers(numbers, draw = latestDraw) {
  const matches = numbers.filter(number => draw.numbers.includes(number));
  return { count: matches.length, bonus: numbers.includes(draw.bonus), matches };
}
