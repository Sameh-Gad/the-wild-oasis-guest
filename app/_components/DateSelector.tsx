"use client";

import type { CabinDetails, Settings } from "@/app/_lib/data-service";
import {
    differenceInCalendarDays,
    isAfter,
    isSameDay,
    startOfToday,
} from "date-fns";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/style.css";
import { formatCount, formatPrice } from "../_lib/format";
import { isAlreadyBooked } from "../_lib/reservation-utils";
import { useReservation } from "./ReservationContext";

type Props = {
  settings: Settings;
  bookedDates: Date[];
  cabin: CabinDetails;
};

export function DateSelector({ settings, bookedDates, cabin }: Props) {
  const { range, setRange, resetRange } = useReservation();
  const today = startOfToday();
  const displayRange = isAlreadyBooked(range, bookedDates) ? undefined : range;
  const numNights =
    displayRange?.from && displayRange.to
      ? differenceInCalendarDays(displayRange.to, displayRange.from)
      : undefined;
  const pricePerNight = cabin.regularPrice - cabin.discount;

  function handleSelect(nextRange: DateRange | undefined) {
    setRange(isAlreadyBooked(nextRange, bookedDates) ? undefined : nextRange);
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-editorial text-2xl text-[var(--color-forest)]">
          Choose your dates
        </h3>
        <p className="mt-1 text-sm leading-6 text-[var(--color-ink)]/65">
          Select your check-in and check-out dates.
        </p>
      </div>

      <div className="overflow-x-auto rounded-[6px] bg-white py-2">
        <DayPicker
          mode="range"
          selected={displayRange}
          onSelect={handleSelect}
          min={settings.minBookingLength}
          max={settings.maxBookingLength}
          startMonth={new Date()}
          endMonth={new Date(new Date().getFullYear() + 5, 11)}
          captionLayout="dropdown"
          numberOfMonths={1}
          excludeDisabled
          disabled={(curDate) =>
            !isAfter(curDate, today) ||
            bookedDates.some((date) => isSameDay(date, curDate))
          }
          className="reservation-calendar mx-auto"
        />
      </div>

      <div className="rounded-[6px] bg-[var(--color-ivory)] p-4 text-[var(--color-ink)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">
              <span className="text-[var(--color-forest)]">
                {formatPrice(pricePerNight)}
              </span>{" "}
              per night
              {cabin.discount > 0 && (
                <span className="ml-2 text-xs font-normal text-[var(--color-stone)] line-through">
                  {formatPrice(cabin.regularPrice)}
                </span>
              )}
            </p>
            {numNights !== undefined && numNights > 0 && (
              <p className="mt-2 text-sm text-[var(--color-ink)]/70">
                {formatCount(numNights, "night")} · Total{" "}
                <span className="font-semibold text-[var(--color-forest)]">
                  {formatPrice(numNights * pricePerNight)}
                </span>
              </p>
            )}
          </div>
          {range?.from && (
            <button
              type="button"
              onClick={resetRange}
              className="min-h-10 rounded-[4px] border border-[var(--color-sand)] bg-white px-4 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-olive)] hover:bg-[var(--color-forest)] hover:text-white"
            >
              Clear dates
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
