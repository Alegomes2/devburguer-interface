import { useContext, createContext, useState, useEffect } from "react";
import {
  addProductToCart,
  decrementProductQuantity,
  incrementProductQuantity,
  removeProductFromCart,
} from "../utils/cart";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartProducts, setCartProducts] = useState([]);

  // Salva os produtos do carrinho no navegador
  const updateLocalStorage = (products) => {
    localStorage.setItem("devburguer:cartInfo", JSON.stringify(products));
  };

  // Adiciona um produto ao carrinho
  const putProductInCart = (product) => {
    const newProductInCart = addProductToCart(cartProducts, product);

    setCartProducts(newProductInCart);
    updateLocalStorage(newProductInCart);
  };

  // Limpa todos os produtos do carrinho
  const clearCart = () => {
    setCartProducts([]);
    updateLocalStorage([]);
  };

  // Exclui completamente um produto do carrinho
  const deleteProduct = (productId) => {
    const newCart = removeProductFromCart(cartProducts, productId);

    setCartProducts(newCart);
    updateLocalStorage(newCart);
  };

  // Aumenta a quantidade de um produto
  const addProduct = (productId) => {
    const newCart = incrementProductQuantity(cartProducts, productId);

    setCartProducts(newCart);
    updateLocalStorage(newCart);
  };

  // Diminui a quantidade de um produto
  const removeProduct = (productId) => {
    const newCart = decrementProductQuantity(cartProducts, productId);

    // Produto inexistente: o carrinho não muda (mesma referência)
    if (newCart === cartProducts) return;

    setCartProducts(newCart);
    updateLocalStorage(newCart);
  };

  // Recupera o carrinho salvo quando a aplicação inicia
  useEffect(() => {
    const clientCartData = localStorage.getItem("devburguer:cartInfo");

    if (clientCartData) {
      try {
        const savedProducts = JSON.parse(clientCartData);

        if (Array.isArray(savedProducts)) {
          setCartProducts(savedProducts);
        }
      } catch (error) {
        console.error("Erro ao recuperar o carrinho:", error);
        localStorage.removeItem("devburguer:cartInfo");
      }
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartProducts,
        putProductInCart,
        clearCart,
        deleteProduct,
        addProduct,
        removeProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart deve ser utilizado dentro do CartProvider");
  }

  return context;
};
