"use client";

import { useState } from "react";

import Relatorio from "@/app/components/dashboardRelatorio/Relatorio";

import { MOCK_TRANSACTIONS } from "../data/mockTransactions";
import { filterTransactions } from "../lib/filterTransactions";
import { calculateFinancialSummary } from "../lib/calculateFinancialSummary";
import { TransactionFilters } from "../types/finance.type";

import { FinancesFilters } from "../components/FinancesFilters";
import { FinancesSummary } from "./FinancesSummary";
import { TransactionsTable } from "./TransactionsTable";
import { FinanceCharts } from "../components/FinanceCharts";

export function FinancesManager() {
  const [filters, setFilters] = useState<TransactionFilters>({
    start: "2025-06-01",
    end: "2025-06-30",
    category: "Todas",
  });

  const isInvalidDateRange =
    Boolean(filters.start && filters.end) && filters.start > filters.end;

  const filteredTransactions = isInvalidDateRange
    ? []
    : filterTransactions(MOCK_TRANSACTIONS, filters);

  const summary = calculateFinancialSummary(filteredTransactions);

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <h2 className="text-3xl font-bold text-blue-600">Finanças</h2>

      <FinancesFilters filters={filters} onChange={setFilters} />

      {isInvalidDateRange && (
        <p role="alert" className="text-sm text-red-600">
          A data inicial não pode ser posterior à data final.
        </p>
      )}

      <FinancesSummary summary={summary} />

      <TransactionsTable transactions={filteredTransactions} />

      <FinanceCharts summary={summary} />

      <Relatorio />
    </section>
  );
}
