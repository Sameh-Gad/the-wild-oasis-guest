import type { DateRange } from "react-day-picker";

export function isAlreadyBooked(
  range: DateRange | undefined,
  datesArr: Date[],
): boolean {
  const { from, to } = range ?? {};

  if (!from || !to) {
    return false;
  }

  return datesArr.some(
    (date) => date.getTime() >= from.getTime() && date.getTime() < to.getTime(),
  );
}
