"use server";

import {
  differenceInCalendarDays,
  format,
  isAfter,
  isValid,
  parseISO,
  startOfToday,
} from "date-fns";
import { revalidatePath } from "next/cache";

import { auth, signIn, signOut } from "@/app/_lib/auth";
import {
  BookingOverlapError,
  createBooking,
  deleteBooking,
  getBookedDatesByCabinId,
  getBooking,
  getCabin,
  getSettings,
  updateBooking,
  updateGuest,
} from "@/app/_lib/data-service";
import { getCountryByCode, getFlagUrl } from "@/app/_lib/countries";
import { todayIso } from "@/app/_lib/format";
import { isAlreadyBooked } from "@/app/_lib/reservation-utils";
import { redirect } from "next/navigation";

export type ActionState = {
  error?: string;
  success?: boolean;
};

export type BookingData = {
  cabinId: number;
  startDate: string;
  endDate: string;
};

export async function signInAction() {
  await signIn("google", {
    redirectTo: "/account",
  });
}

export async function signOutAction() {
  await signOut({
    redirectTo: "/",
  });
}

export async function createReservationAction(
  bookingData: BookingData,
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const session = await auth();
  const guestId = session?.user?.guestId;

  if (!guestId) {
    redirect("/login");
  }

  const { cabinId, startDate, endDate } = bookingData;

  const numGuestsValue = formData.get("numGuests");
  const observationsValue = formData.get("observations");

  if (
    typeof numGuestsValue !== "string" ||
    typeof observationsValue !== "string"
  ) {
    return { error: "Please provide valid reservation details." };
  }

  const numGuests = Number(numGuestsValue);
  const observations = observationsValue.trim();

  if (!Number.isSafeInteger(numGuests) || numGuests <= 0) {
    return { error: "Please provide a valid number of guests." };
  }

  if (observations.length > 1000) {
    return { error: "Notes must be 1,000 characters or fewer." };
  }

  if (!Number.isSafeInteger(cabinId) || cabinId <= 0) {
    return { error: "Invalid cabin." };
  }

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(startDate) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(endDate)
  ) {
    return { error: "Please select valid reservation dates." };
  }

  const start = parseISO(startDate);
  const end = parseISO(endDate);

  if (
    !isValid(start) ||
    !isValid(end) ||
    format(start, "yyyy-MM-dd") !== startDate ||
    format(end, "yyyy-MM-dd") !== endDate
  ) {
    return { error: "Please select valid reservation dates." };
  }

  const numNights = differenceInCalendarDays(end, start);

  if (numNights <= 0) {
    return { error: "Check-out must be after check-in." };
  }

  const [cabin, settings, bookedDates] = await Promise.all([
    getCabin(cabinId),
    getSettings(),
    getBookedDatesByCabinId(cabinId),
  ]);

  if (
    numNights < settings.minBookingLength ||
    numNights > settings.maxBookingLength
  ) {
    return {
      error: "The selected stay does not meet the booking length limits.",
    };
  }

  if (
    numGuests > cabin.maxCapacity ||
    numGuests > settings.maxGuestsPerBooking
  ) {
    return { error: "The selected cabin cannot accommodate that many guests." };
  }

  if (!isAfter(start, startOfToday())) {
    return { error: "Check-in must be in the future." };
  }

  if (isAlreadyBooked({ from: start, to: end }, bookedDates)) {
    return {
      error: "Those dates are no longer available. Please choose other dates.",
    };
  }

  const cabinPrice = numNights * (cabin.regularPrice - cabin.discount);

  try {
    await createBooking({
      startDate,
      endDate,
      numNights,
      numGuests,
      cabinPrice,
      totalPrice: cabinPrice,
      guestId,
      cabinId,
      observations,
    });
  } catch (error) {
    if (error instanceof BookingOverlapError) {
      return {
        error:
          "Those dates are no longer available. Please choose other dates.",
      };
    }
    throw error;
  }

  revalidatePath("/account/reservations");
  revalidatePath(`/cabins/${cabinId}`);
  redirect("/cabins/thankyou");
}

export async function deleteReservationAction(
  bookingId: number,
): Promise<ActionState> {
  if (!Number.isSafeInteger(bookingId) || bookingId <= 0) {
    return { error: "Invalid booking ID." };
  }

  const session = await auth();
  const guestId = session?.user?.guestId;

  if (!guestId) {
    return { error: "You must be logged in to delete this booking." };
  }

  const booking = await getBooking(bookingId);

  if (booking.guestId !== guestId) {
    return { error: "You are not allowed to delete this booking." };
  }

  if (booking.startDate.slice(0, 10) <= todayIso()) {
    return { error: "Only future reservations can be deleted." };
  }

  await deleteBooking(bookingId, guestId);
  revalidatePath("/account/reservations");
  return { success: true };
}

export async function updateReservationAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await auth();
  const guestId = session?.user?.guestId;

  if (!guestId) {
    return { error: "You must be logged in to update this reservation." };
  }

  const bookingIdValue = formData.get("bookingId");
  const numGuestsValue = formData.get("numGuests");
  const observationsValue = formData.get("observations");

  if (
    typeof bookingIdValue !== "string" ||
    typeof numGuestsValue !== "string" ||
    typeof observationsValue !== "string"
  ) {
    return { error: "Please provide valid reservation details." };
  }

  const bookingId = Number(bookingIdValue);
  const numGuests = Number(numGuestsValue);

  if (
    !Number.isSafeInteger(bookingId) ||
    bookingId <= 0 ||
    !Number.isSafeInteger(numGuests) ||
    numGuests <= 0
  ) {
    return { error: "Please provide valid reservation details." };
  }

  const observations = observationsValue.trim();

  if (observations.length > 1000) {
    return { error: "Notes must be 1,000 characters or fewer." };
  }

  const booking = await getBooking(bookingId);

  if (booking.guestId !== guestId) {
    return { error: "You are not allowed to update this reservation." };
  }

  if (booking.startDate.slice(0, 10) <= todayIso()) {
    redirect("/account/reservations");
  }

  const [cabin, settings] = await Promise.all([
    getCabin(booking.cabinId),
    getSettings(),
  ]);

  if (
    numGuests > cabin.maxCapacity ||
    numGuests > settings.maxGuestsPerBooking
  ) {
    return {
      error: "The selected cabin cannot accommodate that many guests.",
    };
  }

  await updateBooking(bookingId, guestId, { numGuests, observations });

  revalidatePath("/account/reservations");
  revalidatePath(`/account/reservations/edit/${bookingId}`);
  redirect("/account/reservations");
}

export async function updateGuestAction(
  _previousState: { error?: string; success?: boolean },
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const session = await auth();

  if (!session?.user?.guestId) {
    return { error: "You must be logged in to update your profile." };
  }

  const nationalIDValue = formData.get("nationalID");

  if (typeof nationalIDValue !== "string") {
    return { error: "Please enter a valid national ID." };
  }

  const nationalityCode = formData.get("nationality");
  const country =
    typeof nationalityCode === "string"
      ? getCountryByCode(nationalityCode)
      : undefined;

  if (!country) {
    return { error: "Please select a valid nationality." };
  }

  const nationalID = nationalIDValue.trim();

  if (!/^[a-zA-Z0-9-]{4,25}$/.test(nationalID)) {
    return {
      error: "National ID must be 4 to 25 letters, numbers, or hyphens.",
    };
  }

  await updateGuest(session.user.guestId, {
    nationality: country.name,
    countryFlag: getFlagUrl(country.code),
    nationalID,
  });

  revalidatePath("/account/profile");
  return { success: true };
}
