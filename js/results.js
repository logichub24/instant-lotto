export const latestDraw = {
  "round": 1256,
  "date": "2026.12.26",
  "numbers": [
    9,
    10,
    15,
    21,
    23,
    40
  ],
  "bonus": 28,
  "source": "https://www.dhlottery.co.kr/lt645/result?ltEpsd=1256"
};

export function compareNumbers(numbers, draw = latestDraw) {
  const matches = numbers.filter(number => draw.numbers.includes(number));
  return { count: matches.length, bonus: numbers.includes(draw.bonus), matches };
}
