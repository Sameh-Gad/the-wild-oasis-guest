import "server-only";

import { eachDayOfInterval, parseISO, subDays } from "date-fns";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { cache } from "react";
import { todayIso } from "./format";
import { supabase } from "./supabase";

export type Cabin = {
  id: number;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  image: string;
};

export type CabinDetails = Cabin & {
  description: string;
};

export type Settings = {
  id: number;
  minBookingLength: number;
  maxBookingLength: number;
  maxGuestsPerBooking: number;
  breakfastPrice: number;
};

export type Guest = {
  id: number;
  email: string;
  fullName: string;
  nationality: string | null;
  nationalID: string | null;
  countryFlag: string | null;
};

export type Booking = {
  id: number;
  created_at: string;
  startDate: string;
  endDate: string;
  numNights: number;
  numGuests: number;
  totalPrice: number;
  guestId: number;
  cabinId: number;
  status: string;
  cabins: { name: string; image: string } | null;
};

export type BookingDetails = Pick<
  Booking,
  "id" | "guestId" | "cabinId" | "numGuests" | "startDate"
> & {
  observations: string | null;
};

type NewBooking = Pick<
  Booking,
  | "startDate"
  | "endDate"
  | "numNights"
  | "numGuests"
  | "totalPrice"
  | "guestId"
  | "cabinId"
> & {
  observations: string;
  cabinPrice: number;
};


export async function getCabins(): Promise<Cabin[]> {
  const { data, error } = await supabase
    .from("cabins")
    .select("id, name, maxCapacity, regularPrice, discount, image")
    .order("name")
    .overrideTypes<Cabin[], { merge: false }>();

  if (error) {
    throw new Error(`Cabins could not be loaded: ${error.message}`);
  }

  return data;
}

export const getCabin = cache(
  async (id: number | string): Promise<CabinDetails> => {
    const cabinId = Number(id);

     if (!Number.isSafeInteger(cabinId) || cabinId <= 0) {
         notFound();
         }

    const { data, error } = await supabase
  .from("cabins")
  .select(
    "id, name, maxCapacity, regularPrice, discount, image, description",
  )
  .eq("id", cabinId)
  .single()
  .overrideTypes<CabinDetails, { merge: false }>();

  if (error) {
  if (error.code === "PGRST116") {
    notFound();
  }

  throw new Error(`Cabin could not be loaded: ${error.message}`);
}

    return data;
  },
);

export async function getCabinCount(): Promise<number> {
  "use cache";
  cacheLife("days");

  const { count, error } = await supabase
    .from("cabins")
    .select("id", { count: "exact", head: true });

  if (error) {
    throw new Error(`Cabins could not be loaded: ${error.message}`);
  }

  return count ?? 0;
}

export async function getSettings(): Promise<Settings> {
  // No cache: booking decisions must use current staff settings.

  const { data, error } = await supabase
    .from("settings")
    .select(
      "id, minBookingLength, maxBookingLength, maxGuestsPerBooking, breakfastPrice",
    )
    .single()
    .overrideTypes<Settings, { merge: false }>();

  if (error) {
    throw new Error(`Settings could not be loaded: ${error.message}`);
  }

  return data;
}

// Statuses that block a cabin. Must match the database exclusion constraint.
const ACTIVE_BOOKING_STATUSES = ["unconfirmed", "confirmed", "checked-in"];

export class BookingOverlapError extends Error {
  constructor() {
    super("Those dates are no longer available.");
    this.name = "BookingOverlapError";
  }
}

export async function getBookedDatesByCabinId(
  cabinId: number,
): Promise<Date[]> {
  const today = todayIso();
  const { data, error } = await supabase
    .from("bookings")
    .select("startDate, endDate")
    .eq("cabinId", cabinId)
    .in("status", ACTIVE_BOOKING_STATUSES)
    .gte("endDate", today)
    .overrideTypes<
      Array<{ startDate: string; endDate: string }>,
      { merge: false }
    >();

  if (error) {
    throw new Error(`Bookings could not be loaded: ${error.message}`);
  }

  return data.flatMap((booking) => {
    const start = parseISO(booking.startDate);
    const end = subDays(parseISO(booking.endDate), 1);

    if (end < start) {
      return [];
    }

    return eachDayOfInterval({ start, end });
  });
}

export async function getGuest(email: string): Promise<Guest | null> {
  const { data, error } = await supabase
    .from("guests")
    .select("id, email, fullName, nationality, nationalID, countryFlag")
    .eq("email", email)
    .maybeSingle()
    .overrideTypes<Guest, { merge: false }>();

  if (error) {
    throw new Error(`Guest could not be loaded: ${error.message}`);
  }

  return data;
}

export async function createGuest(newGuest: {
  email: string;
  fullName: string;
}): Promise<Guest> {
  const { data, error } = await supabase
    .from("guests")
    .insert([newGuest])
    .select("id, email, fullName, nationality, nationalID, countryFlag")
    .single()
    .overrideTypes<Guest, { merge: false }>();

  if (error) {
    throw new Error(`Guest could not be created: ${error.message}`);
  }

  return data;
}

export async function updateGuest(
  id: number,
  updatedFields: { nationality: string; countryFlag: string },
): Promise<void> {
  const { error } = await supabase
    .from("guests")
    .update(updatedFields)
    .eq("id", id);

  if (error) {
    throw new Error(`Guest could not be updated: ${error.message}`);
  }
}

export async function getBookings(guestId: number): Promise<Booking[]> {
  const { data, error } = await supabase
    .from("bookings")
    .select(
      "id, created_at, startDate, endDate, numNights, numGuests, totalPrice, guestId, cabinId, status, cabins(name, image)",
    )
    .eq("guestId", guestId)
    .order("startDate")
    .overrideTypes<Booking[], { merge: false }>();

  if (error) {
    throw new Error(`Bookings could not be loaded: ${error.message}`);
  }

  return data;
}

export async function getBooking(id: number): Promise<BookingDetails> {
  if (!Number.isSafeInteger(id) || id <= 0) {
    notFound();
  }

  const { data, error } = await supabase
    .from("bookings")
    .select("id, guestId, cabinId, numGuests, startDate, observations")
    .eq("id", id)
    .single()
    .overrideTypes<BookingDetails, { merge: false }>();

  if (error) {
    if (error.code === "PGRST116") {
      notFound();
    }

    throw new Error(`Booking could not be loaded: ${error.message}`);
  }

  return data;
}

export async function updateBooking(
  id: number,
  guestId: number,
  updatedFields: { numGuests: number; observations: string },
): Promise<void> {
  const { data, error } = await supabase
    .from("bookings")
    .update(updatedFields)
    .eq("id", id)
    .eq("guestId", guestId)
    .select("id")
    .maybeSingle()
    .overrideTypes<{ id: number }, { merge: false }>();

  if (error) {
    throw new Error(`Booking could not be updated: ${error.message}`);
  }

  if (!data) {
    throw new Error("Booking not found or not owned by this guest");
  }
}

export async function createBooking(newBooking: NewBooking): Promise<void> {
  const { error } = await supabase.from("bookings").insert([
    {
      ...newBooking,
      // Columns the staff dashboard relies on: set them explicitly instead of
      // depending on database defaults.
      status: "unconfirmed",
      hasBreakfast: false,
      isPaid: false,
      extrasPrice: 0,
    },
  ]);

  if (error) {
    // 23P01 = exclusion_violation: another active booking overlaps these dates.
    if (error.code === "23P01") {
      throw new BookingOverlapError();
    }
    throw new Error(`Booking could not be created: ${error.message}`);
  }
}

export async function deleteBooking(id: number ,  guestId: number,): Promise<void> {
  const { error } = await supabase.from("bookings").delete().eq("id", id).eq("guestId", guestId);

  if (error) {
    throw new Error(`Booking could not be deleted: ${error.message}`);
  }
}
