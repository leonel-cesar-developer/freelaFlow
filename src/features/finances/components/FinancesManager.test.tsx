import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { FinancesManager } from "./FinancesManager";

vi.mock("./FinanceCharts", () => ({
  FinanceCharts: () => (
    <div data-testid="finance-charts">Gráficos simulados</div>
  ),
}));

vi.mock("@/app/components/dashboardRelatorio/Relatorio", () => ({
  default: () => <div data-testid="finance-report">Relatório simulado</div>,
}));

afterEach(() => {
  cleanup();
});

/*  describe("FinancesManager", () => {
  it("deve renderizar a página de Finanças", () => {
    render(<FinancesManager />);

    expect(
      screen.getByRole("heading", {
        name: "Finanças",
      }),
    ).toBeTruthy();

    expect(screen.getByLabelText("Categoria")).toBeTruthy();

    expect(screen.getByText("Projeto Site")).toBeTruthy();

    expect(screen.getByTestId("finance-charts")).toBeTruthy();

    expect(screen.getByTestId("finance-report")).toBeTruthy();
  });
});  */

describe("FinancesManager", () => {
  // TESTE 1: Renderização inicial
  it("deve renderizar a página de Finanças", () => {
    render(<FinancesManager />);

    expect(
      screen.getByRole("heading", {
        name: "Finanças",
      }),
    ).toBeTruthy();

    expect(screen.getByLabelText("Categoria")).toBeTruthy();

    expect(screen.getByText("Projeto Site")).toBeTruthy();

    expect(screen.getByTestId("finance-charts")).toBeTruthy();

    expect(screen.getByTestId("finance-report")).toBeTruthy();
  });

  // TESTE 2: Filtrar receitas
  it("deve apresentar apenas receitas", () => {
    render(<FinancesManager />);

    fireEvent.change(screen.getByLabelText("Categoria"), {
      target: { value: "Receita" },
    });

    expect(screen.getByText("Projeto Site")).toBeTruthy();
    expect(screen.getByText("App Mobile")).toBeTruthy();

    expect(screen.queryByText("Licença Figma")).toBeNull();
    expect(screen.queryByText("Compra de domínio")).toBeNull();
  });

  // TESTE 3: Filtrar despesas
  it("deve apresentar apenas despesas", () => {
    render(<FinancesManager />);

    fireEvent.change(screen.getByLabelText("Categoria"), {
      target: { value: "Despesa" },
    });

    expect(screen.getByText("Licença Figma")).toBeTruthy();
    expect(screen.getByText("Compra de domínio")).toBeTruthy();

    expect(screen.queryByText("Projeto Site")).toBeNull();
    expect(screen.queryByText("App Mobile")).toBeNull();
  });

  // TESTE 4: Validar intervalo de datas
  it("deve apresentar um erro para datas inválidas", () => {
    render(<FinancesManager />);

    fireEvent.change(screen.getByLabelText("Início"), {
      target: { value: "2025-07-01" },
    });

    fireEvent.change(screen.getByLabelText("Fim"), {
      target: { value: "2025-06-01" },
    });

    expect(screen.getByRole("alert").textContent).toContain(
      "A data inicial não pode ser posterior à data final.",
    );

    expect(screen.queryByText("Projeto Site")).toBeNull();
  });
});
