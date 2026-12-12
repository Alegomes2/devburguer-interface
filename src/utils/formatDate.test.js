import { describe, expect, it } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("formata dia, mês abreviado e hora em pt-BR", () => {
    // Construída com componentes locais para não depender de fuso horário
    const formatted = formatDate(new Date(2026, 9, 28, 14, 30));

    expect(formatted).toContain("28");
    expect(formatted).toContain("out");
    expect(formatted).toContain("14:30");
  });
});
