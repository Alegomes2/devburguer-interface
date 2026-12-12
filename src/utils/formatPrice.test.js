import { describe, expect, it } from "vitest";
import { formatPrice } from "./formatPrice";

// O `Intl.NumberFormat` de pt-BR separa "R$" do valor com um espaço
// inquebrável (U+00A0); a normalização abaixo deixa a expectativa legível
// sem depender do tipo exato de espaço.
const normalize = (value) => value.replace(/\s/g, " ");

describe("formatPrice", () => {
  it("formata valores em centavos para reais", () => {
    expect(normalize(formatPrice(2590))).toBe("R$ 25,90");
    expect(normalize(formatPrice(100))).toBe("R$ 1,00");
    expect(normalize(formatPrice(1290))).toBe("R$ 12,90");
  });

  it("formata zero e valores menores que um real", () => {
    expect(normalize(formatPrice(0))).toBe("R$ 0,00");
    expect(normalize(formatPrice(1))).toBe("R$ 0,01");
    expect(normalize(formatPrice(99))).toBe("R$ 0,99");
  });
});
