// src/features/cashMovements/types/forms.ts (o dentro del mismo archivo)
export interface CashMovementFormValues {
  amount: number;
  categoryId: number;
  subcategoryId: number | null;
  date: string;
  description: string;
  invoiced: boolean;
  employeeId: number | null;
}