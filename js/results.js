export const latestDraw = {
  "round": 1250,
  "date": "2026.11.14",
  "numbers": [
    1,
    5,
    18,
    23,
    27,
    28
  ],
  "bonus": 8,
  "source": "https://www.dhlottery.co.kr/lt645/result?ltEpsd=1250"
};

export function compareNumbers(numbers, draw = latestDraw) {
  const matches = numbers.filter(number => draw.numbers.includes(number));
  return { count: matches.length, bonus: numbers.includes(draw.bonus), matches };
}
