"use client";
import React, { createContext, useContext, useState, useCallback } from "react";
import { Product } from "@/lib/products";

interface CartItem {
    product: Product;
    quantity: number;
    variant?: string;
}

interface CartContextType {
    items: CartItem[];
    isOpen: boolean;
    addToCart: (product: Product, quantity?: number, variant?: string) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    totalItems: number;
    subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const addToCart = useCallback((product: Product, quantity = 1, variant?: string) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.product.id === product.id && i.variant === variant);
            if (existing) {
                return prev.map((i) =>
                    i.product.id === product.id && i.variant === variant
                        ? { ...i, quantity: i.quantity + quantity }
                        : i
                );
            }
            return [...prev, { product, quantity, variant }];
        });
        setIsOpen(true);
    }, []);

    const removeFromCart = useCallback((productId: string) => {
        setItems((prev) => prev.filter((i) => i.product.id !== productId));
    }, []);

    const updateQuantity = useCallback((productId: string, quantity: number) => {
        if (quantity <= 0) {
            setItems((prev) => prev.filter((i) => i.product.id !== productId));
        } else {
            setItems((prev) =>
                prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
            );
        }
    }, []);

    const clearCart = useCallback(() => setItems([]), []);
    const openCart = useCallback(() => setIsOpen(true), []);
    const closeCart = useCallback(() => setIsOpen(false), []);

    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

    return (
        <CartContext.Provider value={{
            items, isOpen, addToCart, removeFromCart, updateQuantity,
            clearCart, openCart, closeCart, totalItems, subtotal,
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used within CartProvider");
    return ctx;
}
