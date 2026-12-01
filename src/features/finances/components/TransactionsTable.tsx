
import type { Transaction } from "../types/finance.type";

interface TransactionsTableProps {
  transactions: Transaction[];
}

const formatter = new Intl.NumberFormat("pt-PT", {
  style: "currency",
  currency: "EUR",
});

export function TransactionsTable({
  transactions,
}: TransactionsTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg bg-white p-6 shadow">
      <h3 className="mb-4 text-lg font-semibold">
        Transações Recentes
      </h3>

      {transactions.length === 0 ? (
        <p role="status" className="py-6 text-gray-500">
          Nenhuma transação encontrada para os filtros selecionados.
        </p>
      ) : (
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th scope="col" className="p-2 text-left">Data</th>
              <th scope="col" className="p-2 text-left">Descrição</th>
              <th scope="col" className="p-2 text-left">Categoria</th>
              <th scope="col" className="p-2 text-right">Valor</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td className="p-2">{transaction.date}</td>
                <td className="p-2">{transaction.description}</td>
                <td className="p-2">{transaction.category}</td>
                <td
                  className={`p-2 text-right font-semibold ${
                    transaction.category === "Receita"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {formatter.format(transaction.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
