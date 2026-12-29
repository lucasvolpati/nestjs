import { z } from 'zod';

export const createOrderSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1),
  price: z.coerce.number().positive(),
});

export type CreateOrder = z.infer<typeof createOrderSchema>;

export const updateOrderSchema = createOrderSchema.partial();

export type UpdateOrder = z.infer<typeof updateOrderSchema>;

export const orderIdSchema = z.coerce.number().int().positive();
