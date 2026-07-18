import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest, generateBookingNumber } from "@/lib/api-auth";
import { createBookingSchema } from "@/lib/validations/booking";
import { notifyBookingConfirmed } from "@/lib/whatsapp";
import { format } from "date-fns";

export async function GET(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = parseInt(searchParams.get("limit") ?? "20");
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};
    if (user.role === "CUSTOMER") where.customerId = user.userId;
    if (status) where.status = status;

    const [bookings, total] = await Promise.all([
      db.booking.findMany({
        where,
        include: {
          customer: { select: { id: true, name: true, email: true, phone: true } },
          mechanic: { select: { id: true, name: true, phone: true, photo: true } },
          address: true,
          statusHistory: { orderBy: { createdAt: "desc" }, take: 5 },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      db.booking.count({ where }),
    ]);

    return ok({ bookings, total, page, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error("[GET /api/bookings]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const body = await req.json();
    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const data = parsed.data;

    // Resolve or create address (and verify ownership)
    let addressId: string | undefined = data.addressId;
    if (addressId) {
      const addr = await db.address.findUnique({ where: { id: addressId } });
      if (!addr || addr.userId !== user.userId) {
        return badRequest("Invalid service address");
      }
    } else if (data.street) {
      const addr = await db.address.create({
        data: {
          userId: user.userId,
          street: data.street,
          area: data.area ?? "",
          pincode: data.pincode ?? "",
          landmark: data.landmark,
          label: "Service Address",
        },
      });
      addressId = addr.id;
    }

    const booking = await db.booking.create({
      data: {
        bookingNumber: generateBookingNumber(),
        customerId: user.userId,
        applianceType: data.applianceType,
        issueCategory: data.issueCategory,
        issueDescription: data.issueDescription,
        preferredDate: new Date(data.preferredDate),
        preferredSlot: data.preferredSlot,
        addressId,
        paymentMethod: data.paymentMethod,
        notes: data.notes,
        status: "PENDING",
      },
      include: {
        customer: { select: { id: true, name: true, email: true, phone: true } },
        address: true,
      },
    });

    // Create status history entry
    await db.bookingStatusHistory.create({
      data: { bookingId: booking.id, status: "PENDING", note: "Booking created" },
    });

    // Send WhatsApp notifications (non-blocking)
    if (booking.customer.phone) {
      notifyBookingConfirmed({
        customerPhone: booking.customer.phone,
        customerName: booking.customer.name,
        bookingNumber: booking.bookingNumber,
        applianceType: data.applianceType.replace(/_/g, " "),
        date: format(new Date(data.preferredDate), "dd MMM yyyy"),
        slot: data.preferredSlot,
      }).catch(console.error);
    }

    // Create in-app notification
    await db.notification.create({
      data: {
        userId: user.userId,
        title: "Booking Received",
        message: `Your booking #${booking.bookingNumber} has been received. We will confirm shortly.`,
        type: "BOOKING",
        link: `/dashboard/bookings`,
      },
    });

    return ok(booking, 201);
  } catch (err) {
    console.error("[POST /api/bookings]", err);
    return serverError(err);
  }
}
