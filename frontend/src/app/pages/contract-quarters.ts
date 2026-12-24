/** Calendar quarters written as 2027-Q1, as the flexi-job and student pages use them. */
export const quarterOf = (date: string): string =>
  `${date.slice(0, 4)}-Q${String(Math.ceil(Number(date.slice(5, 7)) / 3))}`;

/** The quarter `steps` later, or earlier when negative. */
export function shiftQuarter(quarter: string, steps: number): string {
  const index = Number(quarter.slice(0, 4)) * 4 + Number(quarter.slice(6)) - 1 + steps;
  return `${String(Math.floor(index / 4))}-Q${String((index % 4) + 1)}`;
}
