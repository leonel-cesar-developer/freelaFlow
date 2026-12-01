import type {
  Transaction,
  TransactionFilters,
} from "../types/finance.type";

export function filterTransactions(
  transactions: Transaction[],
  filters: TransactionFilters
): Transaction[] {
  return transactions.filter((transaction) => {
    const matchesDate =
      transaction.date >= filters.start &&
      transaction.date <= filters.end;

    const matchesCategory =
      filters.category === "Todas" ||
      transaction.category === filters.category;

    return matchesDate && matchesCategory;
  });
}
