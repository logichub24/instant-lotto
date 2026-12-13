export const latestDraw = {
  "round": 1254,
  "date": "2026.12.12",
  "numbers": [
    24,
    33,
    36,
    39,
    41,
    43
  ],
  "bonus": 23,
  "source": "https://www.dhlottery.co.kr/lt645/result?ltEpsd=1254"
};

export function compareNumbers(numbers, draw = latestDraw) {
  const matches = numbers.filter(number => draw.numbers.includes(number));
  return { count: matches.length, bonus: numbers.includes(draw.bonus), matches };
}
