'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Cart } from '../types';
import { cartService } from '../services/cartService';
import { useAuth } from './AuthContext';

interface CartContextType {
    cart: Cart | null;
    loading: boolean;
    refreshCart: () => Promise<void>;
    addToCart: (productId: number, quantity: number) => Promise<void>;
    updateQuantity: (productId: number, quantity: number) => Promise<void>;
    removeFromCart: (productId: number) => Promise<void>;
    clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType>({
    cart: null,
    loading: false,
    refreshCart: async () => { },
    addToCart: async () => { },
    updateQuantity: async () => { },
    removeFromCart: async () => { },
    clearCart: async () => { },
});

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<Cart | null>(null);
    const [loading, setLoading] = useState(false);
    const { isAuthenticated } = useAuth();

    const refreshCart = useCallback(async () => {
        if (!isAuthenticated) {
            setCart(null);
            return;
        }
        try {
            setLoading(true);
            const data = await cartService.getCart();
            setCart(data);
        } catch {
            setCart(null);
        } finally {
            setLoading(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        refreshCart();
    }, [refreshCart]);

    const addToCart = async (productId: number, quantity: number) => {
        const data = await cartService.addItem(productId, quantity);
        setCart(data);
    };

    const updateQuantity = async (productId: number, quantity: number) => {
        const data = await cartService.updateItemQuantity(productId, quantity);
        setCart(data);
    };

    const removeFromCart = async (productId: number) => {
        const data = await cartService.removeItem(productId);
        setCart(data);
    };

    const clearCartItems = async () => {
        await cartService.clearCart();
        setCart(null);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                loading,
                refreshCart,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart: clearCartItems,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
