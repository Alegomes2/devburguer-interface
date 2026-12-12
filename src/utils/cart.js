// Funções puras do carrinho, extraídas de `src/hooks/CartContext.jsx`.
//
// A lógica é exatamente a mesma do `CartProvider`, mas sem React e sem
// `localStorage`, para permitir testes unitários. O `CartProvider` importa
// estas funções — o comportamento em produção não muda.
//
// Convenções (iguais às do `CartContext`):
// - cada item do carrinho é `{ ...product, quantity }`;
// - `price` está em centavos (ver `formatPrice.js`, que divide por 100);
// - nenhuma função muta o array recebido: todas devolvem um novo array.

export function addProductToCart(cartProducts, product) {
  const cartIndex = cartProducts.findIndex((prd) => prd.id === product.id);

  if (cartIndex >= 0) {
    // Produto já existe: aumenta a quantidade sem alterar o estado original
    return cartProducts.map((prd) =>
      prd.id === product.id ? { ...prd, quantity: prd.quantity + 1 } : prd,
    );
  }

  // Produto novo: adiciona com quantidade inicial igual a 1
  return [...cartProducts, { ...product, quantity: 1 }];
}

export function incrementProductQuantity(cartProducts, productId) {
  return cartProducts.map((prd) =>
    prd.id === productId ? { ...prd, quantity: prd.quantity + 1 } : prd,
  );
}

export function decrementProductQuantity(cartProducts, productId) {
  const product = cartProducts.find((prd) => prd.id === productId);

  if (!product) return cartProducts;

  if (product.quantity > 1) {
    return cartProducts.map((prd) =>
      prd.id === productId ? { ...prd, quantity: prd.quantity - 1 } : prd,
    );
  }

  // Quantidade 1: decrementar remove o produto do carrinho
  return cartProducts.filter((prd) => prd.id !== productId);
}

export function removeProductFromCart(cartProducts, productId) {
  return cartProducts.filter((prd) => prd.id !== productId);
}

export function getCartSubtotal(cartProducts) {
  return cartProducts.reduce(
    (total, prd) => total + prd.price * prd.quantity,
    0,
  );
}

// `deliveryFee` é a taxa de entrega em centavos. O valor é parâmetro (e não
// uma constante) porque quem define a taxa é o resumo do pedido: hoje são
// 500 centavos (R$ 5,00), em `src/components/CartResume/index.jsx`.
export function getCartTotal(cartProducts, deliveryFee = 0) {
  return getCartSubtotal(cartProducts) + deliveryFee;
}

export function getCartItemsCount(cartProducts) {
  return cartProducts.reduce((total, prd) => total + prd.quantity, 0);
}
