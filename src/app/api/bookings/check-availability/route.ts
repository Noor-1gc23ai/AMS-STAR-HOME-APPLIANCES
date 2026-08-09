import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { ok, serverError, badRequest } from "@/lib/api-auth";
import { TIME_SLOTS } from "@/lib/validations/booking";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const dateStr = searchParams.get("date");
    const applianceType = searchParams.get("applianceType");

    if (!dateStr) return badRequest("Date is required");

    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return badRequest("Invalid date");

    // Don't allow past dates
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) return badRequest("Cannot book for past dates");

    // Find active mechanics skilled for the appliance type
    const where: Record<string, unknown> = { isActive: true };
    if (applianceType) where.skills = { has: applianceType };

    const mechanics = await db.mechanic.findMany({ where });

    if (mechanics.length === 0) {
      return ok({ availableSlots: [], message: "No mechanics available" });
    }

    // Find all booked/blocked slots on this date
    const bookedSlots = await db.mechanicSlot.findMany({
      where: {
        date: date,
        OR: [{ isBooked: true }, { isBlocked: true }],
      },
      select: { mechanicId: true, startTime: true, endTime: true },
    });

    // Also check bookings table for confirmed bookings on this date
    const confirmedBookings = await db.booking.findMany({
      where: {
        preferredDate: {
          gte: new Date(dateStr + "T00:00:00.000Z"),
          lt: new Date(dateStr + "T23:59:59.999Z"),
        },
        status: { in: ["CONFIRMED", "ASSIGNED", "EN_ROUTE", "IN_PROGRESS"] },
      },
      select: { mechanicId: true, preferredSlot: true },
    });

    // Build availability map: slot → available mechanic count
    const slotAvailability: Record<string, number> = {};
    for (const slot of TIME_SLOTS) {
      const [start] = slot.split("-");
      const bookedMechanicIds = new Set([
        ...bookedSlots.filter((s: any) => s.startTime === start).map((s: any) => s.mechanicId),
        ...confirmedBookings.filter((b: any) => b.preferredSlot === slot && b.mechanicId).map((b: any) => b.mechanicId!),
      ]);
      slotAvailability[slot] = mechanics.filter((m: any) => !bookedMechanicIds.has(m.id)).length;
    }

    const availableSlots = TIME_SLOTS.map((slot) => ({
      slot,
      available: slotAvailability[slot] > 0,
      mechanicCount: slotAvailability[slot],
    }));

    return ok({ availableSlots, date: dateStr });
  } catch (err) {
    console.error("[GET /api/bookings/check-availability]", err);
    return serverError(err);
  }
}
