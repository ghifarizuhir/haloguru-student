import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ProfilPage } from "./ProfilPage";

vi.mock("../hooks/useQueries", () => ({
  useProfile: vi.fn(),
  useUpdateProfile: vi.fn(() => ({
    mutateAsync: vi.fn().mockResolvedValue({ nama: "Budi", avatar_url: null }),
    isPending: false,
  })),
}));

vi.mock("../lib/supabase", () => ({
  supabase: { auth: { signOut: vi.fn().mockResolvedValue({ error: null }) } },
}));

import { useProfile } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderProfil() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={["/profil"]}>
        <Routes>
          <Route path="/profil" element={<ProfilPage />} />
          <Route path="/login" element={<div>Masuk dulu, yuk!</div>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("ProfilPage", () => {
  it("shows nama and updates it", async () => {
    (useProfile as any).mockReturnValue({
      data: { nama: "Dina", avatar_url: null },
      isLoading: false,
    });
    renderProfil();
    expect(screen.getByText("Dina")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Nama/), {
      target: { value: "Budi" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Simpan/ }));
    await waitFor(() =>
      expect(screen.getByText(/Profil tersimpan/)).toBeInTheDocument(),
    );
  });

  it("has logout button", () => {
    (useProfile as any).mockReturnValue({
      data: { nama: "Dina", avatar_url: null },
      isLoading: false,
    });
    renderProfil();
    expect(screen.getByRole("button", { name: /Keluar/ })).toBeInTheDocument();
  });

  it("signs out and navigates to login", async () => {
    (useProfile as any).mockReturnValue({
      data: { nama: "Dina", avatar_url: null },
      isLoading: false,
    });
    const { supabase } = await import("../lib/supabase");
    renderProfil();
    fireEvent.click(screen.getByRole("button", { name: /Keluar/ }));
    expect(supabase.auth.signOut).toHaveBeenCalled();
    await waitFor(() =>
      expect(screen.getByText("Masuk dulu, yuk!")).toBeInTheDocument(),
    );
  });
});
