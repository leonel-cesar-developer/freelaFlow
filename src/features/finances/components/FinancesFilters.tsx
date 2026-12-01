
"use client";

import type {
  TransactionFilterCategory,
  TransactionFilters,
} from "../../finances/types/finance.type";

interface FinancesFiltersProps {
  filters: TransactionFilters;
  onChange: (filters: TransactionFilters) => void;
}

function isFilterCategory(
  value: string
): value is TransactionFilterCategory {
  return (
    value === "Todas" ||
    value === "Receita" ||
    value === "Despesa"
  );
}

export function FinancesFilters({
  filters,
  onChange,
}: FinancesFiltersProps): import("react").JSX.Element {
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      <div>
        <label htmlFor="finance-start" className="block text-sm">
          Início
        </label>
        <input
          id="finance-start"
          type="date"
          value={filters.start}
          onChange={(event) =>
            onChange({
              ...filters,
              start: event.target.value,
            })
          }
          className="mt-1 w-full rounded-md border p-2"
        />
      </div>

      <div>
        <label htmlFor="finance-end" className="block text-sm">
          Fim
        </label>
        <input
          id="finance-end"
          type="date"
          value={filters.end}
          onChange={(event) =>
            onChange({
              ...filters,
              end: event.target.value,
            })
          }
          className="mt-1 w-full rounded-md border p-2"
        />
      </div>

      <div>
        <label htmlFor="finance-category" className="block text-sm">
          Categoria
        </label>
        <select
          id="finance-category"
          value={filters.category}
          onChange={(event) => {
            const category = event.target.value;

            if (!isFilterCategory(category)) return;

            onChange({ ...filters, category });
          }}
          className="mt-1 w-full rounded-md border p-2"
        >
          <option value="Todas">Todas</option>
          <option value="Receita">Receita</option>
          <option value="Despesa">Despesa</option>
        </select>
      </div>
    </div>
  );
}
