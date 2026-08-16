import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BahanPage } from "./BahanPage";

vi.mock("../hooks/useQueries", () => ({
  useBahan: vi.fn(),
}));

import { useBahan } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderBahan() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={["/materi/m1/bahan/b1"]}>
        <Routes>
          <Route path="/materi/:id/bahan/:bahanId" element={<BahanPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("BahanPage", () => {
  it("renders markdown content and judul", () => {
    (useBahan as any).mockReturnValue({
      data: { id: "b1", judul: "Efek Fotolistrik", isi: "# Pengantar Fotolistrik\n\nIsi materi.", mapel: "Fisika", fase: "Fase F" },
      isLoading: false,
    });
    renderBahan();
    expect(screen.getByText("Efek Fotolistrik")).toBeInTheDocument();
    expect(screen.getByText("Pengantar Fotolistrik")).toBeInTheDocument();
    expect(screen.getByText("Isi materi.")).toBeInTheDocument();
  });
});
