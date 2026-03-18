"use client";

import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import { Product, CartItem } from "@/types";

interface CartContextValue {
  items: CartItem[];
  total: number;
  itemCount: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "cart_items_v1";

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to parse cart storage", error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save cart to localStorage whenever items change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isLoaded]);

  const addToCart = (product: Product, quantity: number = 1) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.product._id === product._id);
      if (exists) {
        const newQuantity = exists.quantity + quantity;
        if (product.stock && newQuantity > product.stock) return prev;
        return prev.map((i) =>
          i.product._id === product._id ? { ...i, quantity: newQuantity } : i
        );
      }
      if (product.stock && quantity > product.stock) return prev;
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product._id !== productId));
  };

  const increment = (productId: string) => {
    setItems((prev) => prev.map((i) => (i.product._id === productId ? { ...i, quantity: i.quantity + 1 } : i)));
  };

  const decrement = (productId: string) => {
    setItems((prev) =>
      prev
        .map((i) => (i.product._id === productId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const clear = () => {
    setItems([]);
  };

  const total = useMemo(() => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0), [items]);
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);

  const value = useMemo(() => ({ 
    items, 
    total, 
    itemCount,
    addToCart, 
    removeFromCart, 
    increment, 
    decrement, 
    clear 
  }), [items, total, itemCount]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
