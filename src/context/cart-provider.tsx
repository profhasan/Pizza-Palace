"use client";

import type { CartItem, Pizza, PizzaSize, Topping } from "@/lib/types";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (pizza: Pizza, size: PizzaSize, toppings: Topping[], quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  deliveryAddress: string;
  setDeliveryAddress: (address: string) => void;
  lastAddedItem: CartItem | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [deliveryAddress, setDeliveryAddressState] = useState<string>("");
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<CartItem | null>(null);

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("pizza-palace-cart");
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
      const storedAddress = localStorage.getItem("pizza-palace-address");
      if (storedAddress) {
        setDeliveryAddressState(storedAddress);
      }
    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
    }
    setIsInitialLoad(false);
  }, []);

  useEffect(() => {
    if (!isInitialLoad) {
      try {
        localStorage.setItem("pizza-palace-cart", JSON.stringify(cartItems));
        if (deliveryAddress) {
          localStorage.setItem("pizza-palace-address", deliveryAddress);
        }
      } catch (error) {
        console.error("Failed to save data to localStorage", error);
      }
    }
  }, [cartItems, deliveryAddress, isInitialLoad]);

  const setDeliveryAddress = (address: string) => {
    setDeliveryAddressState(address);
    localStorage.setItem("pizza-palace-address", address);
  };

  const addToCart = (pizza: Pizza, size: PizzaSize, toppings: Topping[], quantity: number) => {
    const toppingIds = toppings.map(t => t.id).sort().join(',');
    const itemId = `${pizza.id}-${size}-${toppingIds}`;
    
    const toppingsPrice = toppings.reduce((sum, topping) => sum + topping.price, 0);
    const itemPrice = (pizza.prices[size] + toppingsPrice);

    let newItem: CartItem;

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === itemId);
      if (existingItem) {
        newItem = { ...existingItem, quantity: existingItem.quantity + quantity, price: (existingItem.quantity + quantity) * (existingItem.price / existingItem.quantity) };
        return prevItems.map(item =>
          item.id === itemId
            ? newItem
            : item
        );
      } else {
        newItem = {
          id: itemId,
          pizza,
          size,
          toppings,
          quantity,
          price: itemPrice * quantity,
        };
        return [...prevItems, newItem];
      }
    });

    // This is a bit of a trick to get around state updates being async
    setTimeout(() => setLastAddedItem(newItem), 0);
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    setCartItems(prevItems =>
      prevItems.map(item => {
        if (item.id === itemId) {
          if (quantity <= 0) {
            return null;
          }
          const unitPrice = item.price / item.quantity;
          return { ...item, quantity, price: unitPrice * quantity };
        }
        return item;
      }).filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
    deliveryAddress,
    setDeliveryAddress,
    lastAddedItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
