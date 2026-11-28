export const latestDraw = {
  "round": 1252,
  "date": "2026.11.28",
  "numbers": [
    9,
    19,
    23,
    28,
    33,
    44
  ],
  "bonus": 43,
  "source": "https://www.dhlottery.co.kr/lt645/result?ltEpsd=1252"
};

export function compareNumbers(numbers, draw = latestDraw) {
  const matches = numbers.filter(number => draw.numbers.includes(number));
  return { count: matches.length, bonus: numbers.includes(draw.bonus), matches };
}
