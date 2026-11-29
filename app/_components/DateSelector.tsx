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
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="text-lg font-semibold text-slate-100">
          Choose your dates
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Select your check-in and check-out dates.
        </p>
      </div>

      <div className="overflow-x-auto">
        <DayPicker
          mode="range"
          selected={displayRange}
          onSelect={handleSelect}
          min={settings.minBookingLength}
          max={settings.maxBookingLength}
          startMonth={new Date()}
          endMonth={new Date(new Date().getFullYear() + 5, 11)}
          captionLayout="dropdown"
          numberOfMonths={2}
          excludeDisabled
          disabled={(curDate) =>
            !isAfter(curDate, today) ||
            bookedDates.some((date) => isSameDay(date, curDate))
          }
          className="reservation-calendar mx-auto"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100">
        <div>
          <p className="font-semibold">
            <span className="text-amber-300">
              {formatPrice(pricePerNight)}
            </span>{" "}
            per night
            {cabin.discount > 0 && (
              <span className="ml-2 text-sm font-normal text-slate-400 line-through">
                {formatPrice(cabin.regularPrice)}
              </span>
            )}
          </p>
          {numNights !== undefined && numNights > 0 && (
            <p className="mt-1 text-sm text-slate-300">
              {formatCount(numNights, "night")} · Total:{" "}
              <span className="font-semibold text-slate-100">
                {formatPrice(numNights * pricePerNight)}
              </span>
            </p>
          )}
        </div>
        {range?.from && (
          <button
            type="button"
            onClick={resetRange}
            className="rounded-md border border-slate-600 px-3 py-1.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
