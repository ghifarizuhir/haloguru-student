import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SobatPage } from "./SobatPage";

vi.mock("../hooks/useQueries", () => ({
  usePercakapan: vi.fn(),
  useKirimPesan: vi.fn(() => ({
    mutateAsync: vi
      .fn()
      .mockResolvedValue({ percakapan_id: "pc-1", reply: "Halo! Aku Sobat." }),
    isPending: false,
  })),
}));

import { usePercakapan, useKirimPesan } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderSobat() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const view = render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={["/sobat"]}>
        <SobatPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
  return { ...view, qc };
}

describe("SobatPage", () => {
  it("sends a message and shows the reply", async () => {
    (usePercakapan as any).mockReturnValue({ data: [], isLoading: false });
    renderSobat();
    fireEvent.change(screen.getByPlaceholderText(/Tanya apa saja/), {
      target: { value: "Halo Sobat" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Kirim/ }));
    await waitFor(() =>
      expect(screen.getByText("Halo! Aku Sobat.")).toBeInTheDocument(),
    );
  });

  it("shows existing conversation messages", () => {
    (usePercakapan as any).mockReturnValue({
      data: [
        {
          id: "pc-1",
          pesan: [
            { peran: "siswa", isi: "Apa itu foton?" },
            { peran: "sobat", isi: "Foton adalah partikel cahaya." },
          ],
          token_terpakai: 5,
          dibuat_at: "2026-01-01",
        },
      ],
      isLoading: false,
    });
    renderSobat();
    expect(screen.getByText("Apa itu foton?")).toBeInTheDocument();
    expect(
      screen.getByText("Foton adalah partikel cahaya."),
    ).toBeInTheDocument();
  });

  it("does not duplicate messages after refetch", async () => {
    const mocks = { data: [] as any[] };
    (usePercakapan as any).mockImplementation(() => ({
      data: mocks.data,
      isLoading: false,
    }));
    const { rerender, qc } = renderSobat();
    fireEvent.change(screen.getByPlaceholderText(/Tanya apa saja/), {
      target: { value: "Halo" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Kirim/ }));
    await waitFor(() =>
      expect(screen.getByText("Halo! Aku Sobat.")).toBeInTheDocument(),
    );
    mocks.data = [
      {
        id: "pc-1",
        pesan: [
          { peran: "siswa", isi: "Halo" },
          { peran: "sobat", isi: "Halo! Aku Sobat." },
        ],
        token_terpakai: 1,
        dibuat_at: "2026-01-01",
      },
    ];
    rerender(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={["/sobat"]}>
          <SobatPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    await waitFor(() => {
      expect(screen.getAllByText("Halo")).toHaveLength(1);
      expect(screen.getAllByText("Halo! Aku Sobat.")).toHaveLength(1);
    });
  });
});
