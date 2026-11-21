export const latestDraw = {
  "round": 1251,
  "date": "2026.11.21",
  "numbers": [
    14,
    18,
    19,
    29,
    40,
    45
  ],
  "bonus": 1,
  "source": "https://www.dhlottery.co.kr/lt645/result?ltEpsd=1251"
};

export function compareNumbers(numbers, draw = latestDraw) {
  const matches = numbers.filter(number => draw.numbers.includes(number));
  return { count: matches.length, bonus: numbers.includes(draw.bonus), matches };
}
