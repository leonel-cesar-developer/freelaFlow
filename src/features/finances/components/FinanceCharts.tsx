"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

import type { FinancialSummary } from "../lib/calculateFinancialSummary";

interface FinanceChartsProps {
  summary: FinancialSummary;
}

const COLORS = ["#22c55e", "#ef4444"];

export function FinanceCharts({ summary }: FinanceChartsProps) {
  const chartData = [
    { name: "Receita", value: summary.income },
    { name: "Despesa", value: summary.expenses },
  ];

  const barData = [
    {
      name: "Resumo",
      Receita: summary.income,
      Despesa: summary.expenses,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div className="h-64 rounded-lg bg-white p-6 shadow">
        <h4 className="mb-2 font-semibold">Distribuição por Categoria</h4>
        <ResponsiveContainer width="100%" height="80%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={80}
              label
            >
              {chartData.map((item, index) => (
                <Cell key={item.name} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="h-64 rounded-lg bg-white p-6 shadow">
        <h4 className="mb-2 font-semibold">Resumo Financeiro</h4>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={barData}>
            <Tooltip />
            <Bar dataKey="Receita" fill="#22c55e" />
            <Bar dataKey="Despesa" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
