
import type { Transaction } from "../types/finance.type";

export interface FinancialSummary {
  income: number;
  expenses: number;
  balance: number;
}

export function calculateFinancialSummary(
  transactions: Transaction[]
): FinancialSummary {
  const totals = transactions.reduce(
    (acc, transaction) => {
      if (transaction.category === "Receita") {
        acc.income += transaction.amount;
      } else {
        acc.expenses += transaction.amount;
      }

      return acc;
    },
    { income: 0, expenses: 0 }
  );

  return {
    income: totals.income,
    expenses: totals.expenses,
    balance: totals.income - totals.expenses,
  };
}
