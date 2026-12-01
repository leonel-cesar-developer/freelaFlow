export type TransactionCategory = "Receita" | "Despesa";

export type TransactionFilterCategory =
  | TransactionCategory
  | "Todas";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: TransactionCategory;
  amount: number;
}

export interface TransactionFilters {
  start: string;
  end: string;
  category: TransactionFilterCategory;
}