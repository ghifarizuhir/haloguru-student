import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MasteryPage } from "./MasteryPage";

vi.mock("../hooks/useQueries", () => ({
  useMastery: vi.fn(),
}));

import { useMastery } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderMastery() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <MasteryPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("MasteryPage", () => {
  it("renders band rows with trend", () => {
    (useMastery as any).mockReturnValue({
      data: [
        {
          materi_id: "m1",
          persen_benar: 90,
          band: "kuat",
          trend: "naik",
          attempts: 1,
        },
        {
          materi_id: "m2",
          persen_benar: 50,
          band: "perlu_didalami",
          trend: "stuck",
          attempts: 1,
        },
      ],
      isLoading: false,
    });
    renderMastery();
    expect(screen.getByText("Kuat")).toBeInTheDocument();
    expect(screen.getByText("Perlu didalami")).toBeInTheDocument();
    expect(screen.getByText("90%")).toBeInTheDocument();
  });

  it("shows empty state", () => {
    (useMastery as any).mockReturnValue({ data: [], isLoading: false });
    renderMastery();
    expect(screen.getByText(/Belum ada data mastery/)).toBeInTheDocument();
  });
});
