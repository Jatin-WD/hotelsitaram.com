import { z } from "zod";

export const setupSchema = z.object({
  adminEmail: z.string().trim().email().max(160),
  adminPassword: z.string().min(12).max(200),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(5).max(40),
  address: z.string().trim().min(5).max(300),
  currency: z.enum(["INR", "USD", "EUR"]),
  timezone: z.string().trim().min(1).max(80),
  doubleRooms: z.coerce.number().int().min(0).max(500),
  tripleRooms: z.coerce.number().int().min(0).max(500),
  familyRooms: z.coerce.number().int().min(0).max(500),
}).refine((value) => value.doubleRooms + value.tripleRooms + value.familyRooms > 0, { message: "Add at least one room to continue.", path: ["doubleRooms"] });

export type SetupInput = z.infer<typeof setupSchema>;
