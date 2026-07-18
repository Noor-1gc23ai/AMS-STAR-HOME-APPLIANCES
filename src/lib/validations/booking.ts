import { z } from "zod";

export const TIME_SLOTS = [
  "08:00-10:00",
  "10:00-12:00",
  "12:00-14:00",
  "14:00-16:00",
  "16:00-18:00",
];

export const ISSUE_CATEGORIES: Record<string, string[]> = {
  REFRIGERATOR: [
    "Not cooling",
    "Making noise",
    "Ice maker issue",
    "Water dispenser problem",
    "Door seal broken",
    "Compressor issue",
    "Thermostat problem",
    "Electrical fault",
    "Other",
  ],
  WASHING_MACHINE: [
    "Not spinning",
    "Not draining",
    "Making noise",
    "Door/lid not closing",
    "Not starting",
    "Water leaking",
    "Drum issue",
    "Error code display",
    "Other",
  ],
  MICROWAVE_OVEN: [
    "Not heating",
    "Sparking",
    "Turntable not rotating",
    "Door problem",
    "Control panel issue",
    "Making noise",
    "Display not working",
    "Other",
  ],
};

export const createBookingSchema = z.object({
  applianceType: z.enum(["REFRIGERATOR", "WASHING_MACHINE", "MICROWAVE_OVEN"]),
  issueCategory: z.string().min(1, "Please select at least one issue"),
  issueDescription: z.string().max(1000).optional(),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  preferredSlot: z.enum(TIME_SLOTS as [string, ...string[]]),
  addressId: z.string().optional(),
  // Inline address (the booking form always collects this fresh; addressId
  // above is reserved for a future "book to a saved address" flow)
  street: z.string().min(2, "Street / house number is required"),
  area: z.string().min(2, "Area is required"),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  landmark: z.string().optional(),
  paymentMethod: z.enum(["CASH", "UPI"]).optional(),
  notes: z.string().max(500).optional(),
});

export const updateBookingSchema = z.object({
  mechanicId: z.string().optional(),
  confirmedDate: z.string().optional(),
  confirmedSlot: z.string().optional(),
  status: z
    .enum([
      "PENDING",
      "CONFIRMED",
      "ASSIGNED",
      "EN_ROUTE",
      "IN_PROGRESS",
      "COMPLETED",
      "CANCELLED",
      "RESCHEDULED",
      "AWAITING_CUSTOMER",
    ])
    .optional(),
  adminNotes: z.string().optional(),
  cancelReason: z.string().optional(),
  alternateSlots: z
    .array(z.object({ date: z.string(), slot: z.string() }))
    .optional(),
  totalAmount: z.number().optional(),
  paymentStatus: z.enum(["PENDING", "PAID", "REFUNDED", "FAILED"]).optional(),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type UpdateBookingInput = z.infer<typeof updateBookingSchema>;
