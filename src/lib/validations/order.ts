import { z } from "zod";

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1, "Cart cannot be empty"),
  addressId: z.string().optional(),
  street: z.string().optional(),
  area: z.string().optional(),
  city: z.string().optional(),
  pincode: z.string().optional(),
  landmark: z.string().optional(),
  paymentMethod: z.enum(["CASH", "UPI"]),
  notes: z.string().max(500).optional(),
});

export const addToCartSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().default(1),
});

export const updateCartSchema = z.object({
  quantity: z.number().int().positive(),
});

export const createOfferSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().optional(),
  type: z.enum(["PERCENTAGE", "FLAT", "BOGO", "FLASH_SALE", "SEASONAL", "FESTIVAL"]),
  discountValue: z.number().positive(),
  minOrderValue: z.number().positive().optional(),
  maxDiscount: z.number().positive().optional(),
  startDate: z.string(),
  endDate: z.string(),
  badge: z.string().max(50).optional(),
  bannerImage: z.string().url().optional(),
  productIds: z.array(z.string()).optional(),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type CreateOfferInput = z.infer<typeof createOfferSchema>;
