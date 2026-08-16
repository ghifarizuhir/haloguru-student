import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Beranda } from "./Beranda";

vi.mock("../hooks/useQueries", () => ({
  useMateri: vi.fn(),
  useMapelList: vi.fn(),
  useFaseList: vi.fn(),
}));

import { useMateri, useMapelList, useFaseList } from "../hooks/useQueries";

const MATERI = [
  { id: "m1", slug: "s1", mapel: "Fisika", fase: "Fase F", bab: "Fluida Statis", urutan: 1 },
  { id: "m2", slug: "s2", mapel: "Fisika", fase: "Fase F", bab: "Vektor", urutan: 2 },
];

function renderBeranda() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <Beranda />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

beforeEach(() => vi.clearAllMocks());

describe("Beranda", () => {
  it("shows materi rows", () => {
    (useMateri as any).mockReturnValue({ data: MATERI, isLoading: false });
    (useMapelList as any).mockReturnValue(["Fisika", "Matematika"]);
    (useFaseList as any).mockReturnValue(["Fase F"]);
    renderBeranda();
    expect(screen.getByText("Fluida Statis")).toBeInTheDocument();
    expect(screen.getByText("Fisika")).toBeInTheDocument();
  });

  it("switches mapel filter via picker", () => {
    (useMateri as any).mockReturnValue({ data: MATERI, isLoading: false });
    (useMapelList as any).mockReturnValue(["Fisika", "Matematika"]);
    (useFaseList as any).mockReturnValue(["Fase F"]);
    renderBeranda();
    fireEvent.click(screen.getByText("Matematika"));
    expect(useMateri).toHaveBeenCalledWith("Matematika");
  });
});
