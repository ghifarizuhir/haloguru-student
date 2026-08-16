import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AsesmenPage } from "./AsesmenPage";

const { mutateAsync } = vi.hoisted(() => ({
  mutateAsync: vi.fn().mockResolvedValue({ submission_id: "t1", score: 1, max_score: 1 }),
}));

vi.mock("../hooks/useQueries", () => ({
  useAsesmen: vi.fn(),
  useSubmitAsesmen: vi.fn(() => ({
    mutateAsync,
    isPending: false,
    error: null,
  })),
}));

import { useAsesmen, useSubmitAsesmen } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderAsesmen() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={["/asesmen/m1"]}>
        <Routes>
          <Route path="/asesmen/:materiId" element={<AsesmenPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

const QUESTIONS = {
  topik: "Fluida",
  questions: [
    { question_number: 1, jenis_soal: "pilihan_ganda", question_text: "P = ?", options: { A: "ρgh", B: "ρh" } },
  ],
};

describe("AsesmenPage", () => {
  it("renders questions and submits answers", async () => {
    (useAsesmen as any).mockReturnValue({ data: QUESTIONS, isLoading: false, error: null });
    renderAsesmen();
    expect(screen.getByText("P = ?")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /ρgh/ }));
    fireEvent.click(screen.getByRole("button", { name: /Kumpulkan/ }));
    await waitFor(() => expect(screen.getByText(/Nilai kamu/)).toBeInTheDocument());
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText(/dari 1/)).toBeInTheDocument();
    const { mutateAsync } = useSubmitAsesmen("m1") as any;
    expect(mutateAsync).toHaveBeenCalledWith({ "1": "A" });
  });

  it("supports PGK multi-select and submits array payload", async () => {
    (useAsesmen as any).mockReturnValue({
      data: {
        topik: "F",
        questions: [
          { question_number: 1, jenis_soal: "pilihan_ganda_kompleks", question_text: "Pernyataan BENAR?", options: { A: "x", B: "y", C: "z" } },
        ],
      },
      isLoading: false,
      error: null,
    });
    renderAsesmen();
    fireEvent.click(screen.getByRole("button", { name: /x/ }));
    fireEvent.click(screen.getByRole("button", { name: /z/ }));
    fireEvent.click(screen.getByRole("button", { name: /Kumpulkan/ }));
    await waitFor(() => expect(screen.getByText(/Nilai kamu/)).toBeInTheDocument());
    expect(mutateAsync).toHaveBeenCalledWith({ "1": ["A", "C"] });
  });

  it("shows 409 already-taken message", () => {
    (useAsesmen as any).mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error("Asesmen sudah dikerjakan."),
    });
    renderAsesmen();
    expect(screen.getByText(/Asesmen sudah dikerjakan/)).toBeInTheDocument();
  });
});
