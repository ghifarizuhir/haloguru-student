import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge, BAND_TONE } from "./Badge";

describe("Badge", () => {
  it("renders children with default tone", () => {
    render(<Badge>Baru</Badge>);
    expect(screen.getByText("Baru")).toBeInTheDocument();
  });

  it("maps band tones to classes", () => {
    expect(BAND_TONE.kuat).toContain("teal");
    expect(BAND_TONE.cukup).toContain("amber");
    expect(BAND_TONE.perlu_didalami).toContain("accent");
  });
});
