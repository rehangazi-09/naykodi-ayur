import { createContext, useContext, useEffect, useMemo, useState } from "react";

/* ================= CONTEXT ================= */

const CartContext = createContext();

/* ================= PROVIDER ================= */

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  /* ================= PERSIST ================= */

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /* ================= ACTIONS ================= */

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);

      if (exists) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty } : item
      )
    );
  };

  /* Alias (keep for safety) */
  const updateQuantity = updateQty;

  const clearCart = () => setCart([]);

  /* ================= DERIVED ================= */

  const totalPrice = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
  }, [cart]);

  const totalItems = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }, [cart]);

  const isInCart = (id) => {
    return cart.some(item => item.id === id);
  };

  const getItemSubtotal = (id) => {
    const item = cart.find(item => item.id === id);
    return item ? item.price * item.qty : 0;
  };

  /* ================= PROVIDER ================= */

  return (
    <CartContext.Provider
      value={{
        cart,

        addToCart,
        removeFromCart,
        updateQty,
        updateQuantity,
        clearCart,

        totalPrice,
        totalItems,
        isInCart,
        getItemSubtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/* ================= HOOK ================= */

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
