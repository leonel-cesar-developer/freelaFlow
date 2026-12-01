import type { FinancialSummary } from "../lib/calculateFinancialSummary";

interface FinancesSummaryProps {
  summary: FinancialSummary;
}

const formatter = new Intl.NumberFormat("pt-PT", {
  style: "currency",
  currency: "EUR",
});

export function FinancesSummary({ summary }: FinancesSummaryProps) {
  const cards = [
    {
      label: "Receita Total",
      value: summary.income,
      color: "text-green-600",
    },
    {
      label: "Despesas",
      value: summary.expenses,
      color: "text-red-600",
    },
    {
      label: "Balanço",
      value: summary.balance,
      color: "text-blue-600",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {cards.map((card) => (
        <div key={card.label} className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-sm text-gray-500">{card.label}</h3>
          <p className={`mt-2 text-2xl font-bold ${card.color}`}>
            {formatter.format(card.value)}
          </p>
        </div>
      ))}
    </div>
  );
}
