import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest, notFound, forbidden } from "@/lib/api-auth";
import { updateBookingSchema } from "@/lib/validations/booking";
import { notifyMechanicAssigned, notifyBookingCompleted } from "@/lib/whatsapp";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { id } = await params;
    const booking = await db.booking.findUnique({
      where: { id },
      include: {
        customer: { select: { id: true, name: true, email: true, phone: true } },
        mechanic: { select: { id: true, name: true, phone: true, photo: true, rating: true } },
        address: true,
        statusHistory: { orderBy: { createdAt: "asc" } },
      },
    });

    if (!booking) return notFound("Booking not found");
    if (user.role === "CUSTOMER" && booking.customerId !== user.userId) return forbidden();

    return ok(booking);
  } catch (err) {
    console.error("[GET /api/bookings/[id]]", err);
    return serverError(err);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { id } = await params;
    const body = await req.json();
    const parsed = updateBookingSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const existing = await db.booking.findUnique({
      where: { id },
      include: { customer: { select: { name: true, phone: true } }, mechanic: true },
    });
    if (!existing) return notFound("Booking not found");

    // Customers can only cancel their own bookings
    if (user.role === "CUSTOMER") {
      if (existing.customerId !== user.userId) return forbidden();
      const { status, cancelReason } = parsed.data;
      if (status && status !== "CANCELLED") return forbidden("Customers can only cancel bookings");
      const booking = await db.booking.update({
        where: { id },
        data: { status, cancelReason },
      });
      if (status === "CANCELLED") {
        await db.bookingStatusHistory.create({ data: { bookingId: id, status: "CANCELLED", note: cancelReason } });
      }
      return ok(booking);
    }

    // Admin can update everything
    const updateData = parsed.data;
    const booking = await db.booking.update({
      where: { id },
      data: {
        ...updateData,
        confirmedDate: updateData.confirmedDate ? new Date(updateData.confirmedDate) : undefined,
        totalAmount: updateData.totalAmount,
      },
      include: {
        customer: { select: { name: true, phone: true } },
        mechanic: { select: { name: true, phone: true } },
      },
    });

    // Track status change
    if (updateData.status && updateData.status !== existing.status) {
      await db.bookingStatusHistory.create({
        data: { bookingId: id, status: updateData.status, note: updateData.adminNotes },
      });

      // Send notifications
      if (updateData.status === "ASSIGNED" && booking.mechanic && booking.customer.phone) {
        notifyMechanicAssigned({
          customerPhone: booking.customer.phone,
          customerName: booking.customer.name,
          bookingNumber: existing.bookingNumber,
          mechanicName: booking.mechanic.name,
          mechanicPhone: booking.mechanic.phone,
        }).catch(console.error);
      }
      if (updateData.status === "COMPLETED" && booking.customer.phone) {
        notifyBookingCompleted({
          customerPhone: booking.customer.phone,
          customerName: booking.customer.name,
          bookingNumber: existing.bookingNumber,
        }).catch(console.error);
      }

      // In-app notification to customer
      await db.notification.create({
        data: {
          userId: existing.customerId,
          title: "Booking Update",
          message: `Your booking #${existing.bookingNumber} status: ${updateData.status.replace(/_/g, " ")}`,
          type: "BOOKING",
          link: `/dashboard/bookings`,
        },
      });
    }

    return ok(booking);
  } catch (err) {
    console.error("[PATCH /api/bookings/[id]]", err);
    return serverError(err);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;
    if (user.role !== "ADMIN") return forbidden();

    const { id } = await params;
    await db.booking.delete({ where: { id } });
    return ok({ message: "Booking deleted" });
  } catch (err) {
    console.error("[DELETE /api/bookings/[id]]", err);
    return serverError(err);
  }
}
