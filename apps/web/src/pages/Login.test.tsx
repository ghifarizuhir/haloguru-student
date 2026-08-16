import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Login } from "./Login";

vi.mock("../lib/supabase", () => ({
  supabase: {
    auth: {
      signInWithPassword: vi.fn().mockResolvedValue({ error: null }),
      signInWithOAuth: vi.fn().mockResolvedValue({ error: null }),
    },
  },
}));

describe("Login", () => {
  it("renders email + password form and Google button", () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>,
    );
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Kata sandi/)).toBeInTheDocument();
    expect(screen.getByText(/Masuk dengan Google/)).toBeInTheDocument();
  });

  it("submits credentials", async () => {
    const { supabase } = await import("../lib/supabase");
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: "dina@mail.com" } });
    fireEvent.change(screen.getByLabelText(/Kata sandi/), { target: { value: "rahasia" } });
    fireEvent.click(screen.getByRole("button", { name: "Masuk" }));
    expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
      email: "dina@mail.com",
      password: "rahasia",
    });
  });

  it("shows error when sign-in fails", async () => {
    const { supabase } = await import("../lib/supabase");
    (supabase.auth.signInWithPassword as any).mockResolvedValueOnce({ error: { message: "Invalid login credentials" } });
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: "x@y.com" } });
    fireEvent.change(screen.getByLabelText(/Kata sandi/), { target: { value: "z" } });
    fireEvent.click(screen.getByRole("button", { name: "Masuk" }));
    expect(await screen.findByText("Invalid login credentials")).toBeInTheDocument();
  });
});
