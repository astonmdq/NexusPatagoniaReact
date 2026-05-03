// src/features/cashMovements/schemas/cashMovementSchema.js
import { z } from "zod";

export const cashMovementSchema = z.object({
  amount: z.number().min(0.01, "El monto debe ser mayor a 0"),
  categoryId: z.string().min(1, "La categoría es obligatoria"),
  subcategoryId: z.string().optional(),
  date: z.string().min(1, "La fecha es obligatoria"),
  description: z.string().max(250, "El detalle no puede superar los 250 caracteres"),
  invoiced: z.boolean().default(false),
  employeeId: z.string().optional(),
});