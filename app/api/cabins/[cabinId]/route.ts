import {
    getBookedDatesByCabinId,
    getCabin,
} from "@/app/_lib/data-service";

function isNextNotFoundError(error: unknown): boolean {
  return (
    error instanceof Error &&
    "digest" in error &&
    error.digest === "NEXT_HTTP_ERROR_FALLBACK;404"
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ cabinId: string }> },
) {
  const { cabinId } = await params;

  const numericId = Number(cabinId);

  if (!Number.isSafeInteger(numericId) || numericId <= 0) {
    return Response.json(
      { message: "Invalid cabin ID" },
      { status: 400 },
    );
  }

  try {
    const [cabin, bookedDates] = await Promise.all([
      getCabin(numericId),
      getBookedDatesByCabinId(numericId),
    ]);

    return Response.json({ cabin, bookedDates });
  } catch (error) {
    if (isNextNotFoundError(error)) {
      return Response.json(
        { message: "Cabin not found" },
        { status: 404 },
      );
    }

    console.error("Failed to load cabin data:", error);

    return Response.json(
      { message: "Failed to load cabin data" },
      { status: 500 },
    );
  }
}
