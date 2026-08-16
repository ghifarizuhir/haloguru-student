import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppShell } from "./AppShell";

describe("AppShell", () => {
  it("renders children and bottom nav items", () => {
    render(
      <MemoryRouter>
        <AppShell>
          <div>Konten halaman</div>
        </AppShell>
      </MemoryRouter>,
    );
    expect(screen.getByText("Konten halaman")).toBeInTheDocument();
    expect(screen.getByText("Beranda")).toBeInTheDocument();
    expect(screen.getByText("Sobat")).toBeInTheDocument();
    expect(screen.getByText("Mastery")).toBeInTheDocument();
    expect(screen.getByText("Profil")).toBeInTheDocument();
  });
});
