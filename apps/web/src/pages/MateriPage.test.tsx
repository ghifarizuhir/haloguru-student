import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MateriPage } from "./MateriPage";

vi.mock("../hooks/useQueries", () => ({
  useMateriDetail: vi.fn(),
}));

import { useMateriDetail } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderMateri(id = "m1") {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={[`/materi/${id}`]}>
        <Routes>
          <Route path="/materi/:id" element={<MateriPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("MateriPage", () => {
  it("shows bab title and bahan list", () => {
    (useMateriDetail as any).mockReturnValue({
      data: {
        materi: { id: "m1", bab: "Fluida Statis", mapel: "Fisika", fase: "Fase F" },
        bahan: [{ id: "b1", judul: "Tekanan", urutan: 1 }],
      },
      isLoading: false,
    });
    renderMateri();
    expect(screen.getByText("Fluida Statis")).toBeInTheDocument();
    expect(screen.getByText("Tekanan")).toBeInTheDocument();
    expect(screen.getByText(/Kerjakan Asesmen/)).toBeInTheDocument();
  });

  it("shows empty state when no bahan", () => {
    (useMateriDetail as any).mockReturnValue({
      data: { materi: { id: "m1", bab: "X", mapel: "Fisika", fase: "Fase F" }, bahan: [] },
      isLoading: false,
    });
    renderMateri();
    expect(screen.getByText(/Belum ada bahan ajar/)).toBeInTheDocument();
  });
});
