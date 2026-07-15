import type { TransactionType } from "@/lib/transactions";

export const categories: Record<TransactionType, string[]> = {
  expense: ["Food", "Transportation", "Bills", "Shopping", "Health", "Entertainment", "Others"],
  income: ["Salary", "Allowance", "Business", "Gift", "Others"],
};
