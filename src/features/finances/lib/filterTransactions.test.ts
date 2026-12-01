
import { describe, expect, it } from "vitest";

import { filterTransactions } from "./filterTransactions";
import { MOCK_TRANSACTIONS } from "../data/mockTransactions";

describe("filterTransactions", () => {
  const defaultFilters: Parameters<typeof filterTransactions>[1] = {
    start: "2025-06-01",
    end: "2025-06-30",
    category: "Todas",
  };

  it("deve devolver todas as transações do período", () => {
    const result = filterTransactions(
      MOCK_TRANSACTIONS,
      defaultFilters
    );

    expect(result).toHaveLength(5);
  });

  it("deve filtrar apenas receitas", () => {
    const result = filterTransactions(
      MOCK_TRANSACTIONS,
      {
        ...defaultFilters,
        category: "Receita",
      }
    );

    expect(result).toHaveLength(2);
    expect(
      result.every((tx) => tx.category === "Receita")
    ).toBe(true);
  });

  it("deve filtrar apenas despesas", () => {
    const result = filterTransactions(
      MOCK_TRANSACTIONS,
      {
        ...defaultFilters,
        category: "Despesa",
      }
    );

    expect(result).toHaveLength(3);
  });

  it("deve filtrar transações por intervalo de datas", () => {
    const result = filterTransactions(
      MOCK_TRANSACTIONS,
      {
        start: "2025-06-02",
        end: "2025-06-05",
        category: "Todas",
      }
    );

    expect(result).toHaveLength(2);
    expect(result.map((tx) => tx.id)).toEqual(["2", "3"]);
  });

  it("deve devolver uma lista vazia quando não existem resultados", () => {
    const result = filterTransactions(
      MOCK_TRANSACTIONS,
      {
        start: "2026-01-01",
        end: "2026-01-31",
        category: "Todas",
      }
    );

    expect(result).toEqual([]);
  });

  it("não deve modificar o array original", () => {
    const original = [...MOCK_TRANSACTIONS];

    filterTransactions(MOCK_TRANSACTIONS, defaultFilters);

    expect(MOCK_TRANSACTIONS).toEqual(original);
  });
});
