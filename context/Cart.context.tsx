import { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/types/product.type";

type CartItem = Product & { quantity: number };

type CartType = {
  cart: CartItem[];
  addToCart: (product: Product, delta?: number) => void;
  removeFromCart: (id: number) => void;
};

const CartContext = createContext<CartType | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, delta: number = 1) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        const newQuantity = exists.quantity + delta;
        if (newQuantity <= 0) {
          // Remove item if quantity <= 0
          return prev.filter((p) => p.id !== product.id);
        }
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: newQuantity } : p
        );
      } else {
        // Only add if delta > 0
        if (delta <= 0) return prev;
        return [...prev, { ...product, quantity: delta }];
      }
    });
  };

  const removeFromCart = (id: number) =>
    setCart((prev) => prev.filter((p) => p.id !== id));

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext)!;
