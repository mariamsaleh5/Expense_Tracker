import { z } from "zod";

export const expenseSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters"),

  amount: z
    .number()
    .positive("Amount must be greater than zero"),

  category: z
    .string()
    .min(2, "Category is required"),

  expense_date: z
    .string()
    .min(1, "Expense date is required"),
});