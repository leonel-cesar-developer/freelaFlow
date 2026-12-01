import type { Transaction } from "../types/finance.type";

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    date: "2025-06-01",
    description: "Projeto Site",
    category: "Receita",
    amount: 2500,
  },
  {
    id: "2",
    date: "2025-06-02",
    description: "Licença Figma",
    category: "Despesa",
    amount: 120,
  },
  {
    id: "3",
    date: "2025-06-05",
    description: "App Mobile",
    category: "Receita",
    amount: 3000,
  },
  {
    id: "4",
    date: "2025-06-07",
    description: "Compra de domínio",
    category: "Despesa",
    amount: 20,
  },
  {
    id: "5",
    date: "2025-06-10",
    description: "Manutenção",
    category: "Despesa",
    amount: 1400,
  },
];
