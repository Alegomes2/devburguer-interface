import { describe, expect, it } from "vitest";
import {
  addProductToCart,
  decrementProductQuantity,
  getCartItemsCount,
  getCartSubtotal,
  getCartTotal,
  incrementProductQuantity,
  removeProductFromCart,
} from "./cart";

const burger = { id: 1, name: "X-Burguer", price: 2590 };
const fries = { id: 2, name: "Batata Frita", price: 1290 };

describe("carrinho", () => {
  it("adiciona um produto novo com quantidade 1 e não muta o carrinho original", () => {
    const cart = [];
    const next = addProductToCart(cart, burger);

    expect(next).toEqual([{ ...burger, quantity: 1 }]);
    expect(next).not.toBe(cart);
    expect(cart).toEqual([]);
  });

  it("incrementa a quantidade quando o produto já está no carrinho, sem duplicar", () => {
    const cart = [{ ...burger, quantity: 1 }];
    const next = addProductToCart(cart, burger);

    expect(next).toHaveLength(1);
    expect(next[0].quantity).toBe(2);
    expect(cart[0].quantity).toBe(1);
    expect(next[0]).not.toBe(cart[0]);
  });

  it("decrementa a quantidade e remove o produto quando a quantidade é 1", () => {
    const cart = [
      { ...burger, quantity: 2 },
      { ...fries, quantity: 1 },
    ];

    const decremented = decrementProductQuantity(cart, burger.id);
    expect(decremented).toEqual([
      { ...burger, quantity: 1 },
      { ...fries, quantity: 1 },
    ]);

    // Decrementar com quantidade 1 remove o produto; o outro fica intacto
    const removed = decrementProductQuantity(decremented, fries.id);
    expect(removed).toEqual([{ ...burger, quantity: 1 }]);

    // Produto inexistente: devolve o carrinho sem alteração
    expect(decrementProductQuantity(cart, 999)).toBe(cart);
  });

  it("incrementa e remove apenas o produto com o id informado", () => {
    const cart = [
      { ...burger, quantity: 1 },
      { ...fries, quantity: 1 },
    ];

    expect(incrementProductQuantity(cart, fries.id)).toEqual([
      { ...burger, quantity: 1 },
      { ...fries, quantity: 2 },
    ]);
    expect(removeProductFromCart(cart, burger.id)).toEqual([
      { ...fries, quantity: 1 },
    ]);
    expect(removeProductFromCart(cart, 999)).toEqual(cart);
  });

  it("calcula subtotal, total com taxa de entrega e quantidade de itens", () => {
    const cart = [
      { ...burger, quantity: 2 },
      { ...fries, quantity: 1 },
    ];

    // Preços em centavos: 2 x 2590 + 1 x 1290 = 6470
    // Taxa de entrega real do app: 500 centavos (R$ 5,00),
    // definida em `src/components/CartResume/index.jsx`.
    const deliveryTax = 500;

    expect(getCartSubtotal(cart)).toBe(6470);
    expect(getCartTotal(cart)).toBe(6470);
    expect(getCartTotal(cart, deliveryTax)).toBe(6970);
    expect(getCartItemsCount(cart)).toBe(3);

    expect(getCartSubtotal([])).toBe(0);
    expect(getCartTotal([], deliveryTax)).toBe(500);
    expect(getCartItemsCount([])).toBe(0);
  });
});
