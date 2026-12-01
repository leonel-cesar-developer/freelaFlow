
import { describe, expect, it } from "vitest";

import { calculateFinancialSummary } from "./calculateFinancialSummary";

import type { Transaction } from "../types/finance.type";

describe("calculateFinancialSummary", () => {
  it("deve calcular receitas, despesas e balanço", () => {
    const transactions: Transaction[] = [
      {
        id: "1",
        date: "2025-06-01",
        description: "Projeto Web",
        category: "Receita",
        amount: 1000,
      },
      {
        id: "2",
        date: "2025-06-02",
        description: "Licença de software",
        category: "Despesa",
        amount: 200,
      },
    ];

    expect(calculateFinancialSummary(transactions)).toEqual({
      income: 1000,
      expenses: 200,
      balance: 800,
    });
  });

  it("deve devolver valores zero sem transações", () => {
    expect(calculateFinancialSummary([])).toEqual({
      income: 0,
      expenses: 0,
      balance: 0,
    });
  });

  it("deve calcular um balanço negativo", () => {
    const transactions: Transaction[] = [
      {
        id: "1",
        date: "2025-06-01",
        description: "Serviço",
        category: "Receita",
        amount: 300,
      },
      {
        id: "2",
        date: "2025-06-02",
        description: "Equipamento",
        category: "Despesa",
        amount: 500,
      },
    ];

    expect(calculateFinancialSummary(transactions)).toEqual({
      income: 300,
      expenses: 500,
      balance: -200,
    });
  });
});
