'use client';

import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function CartPage() {
    const { cart, loading, updateQuantity, removeFromCart } = useCart();
    const { isAuthenticated, loading: authLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [authLoading, isAuthenticated, router]);

    if (authLoading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="h-8 w-32 skeleton mb-8" />
            </div>
        );
    }

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="h-8 w-32 skeleton mb-8" />
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex gap-4 mb-4 p-4 bg-gray-800/50 rounded-xl">
                        <div className="w-24 h-24 skeleton rounded-lg" />
                        <div className="flex-1 space-y-3">
                            <div className="h-5 w-48 skeleton" />
                            <div className="h-4 w-24 skeleton" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="text-center py-20 animate-fadeIn">
                <div className="text-6xl mb-4">🛒</div>
                <h2 className="text-2xl font-bold text-white">Your cart is empty</h2>
                <p className="text-gray-400 mt-2">Start shopping to add items</p>
                <Link
                    href="/"
                    className="inline-block mt-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-6 py-3 rounded-xl font-medium hover:from-violet-500 hover:to-fuchsia-500 transition-all"
                >
                    Browse Products
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart</h1>

            <div className="space-y-4">
                {cart.items.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center gap-4 bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 hover:border-gray-600/50 transition-colors"
                    >
                        <img
                            src={item.productImageUrl || '/placeholder.png'}
                            alt={item.productName}
                            className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1 min-w-0">
                            <Link href={`/products/${item.productId}`} className="text-white font-medium hover:text-violet-400 transition-colors">
                                {item.productName}
                            </Link>
                            <p className="text-violet-400 font-semibold mt-1">${item.productPrice.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center bg-gray-900 rounded-lg">
                            <button
                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                className="px-3 py-1 text-gray-400 hover:text-white transition-colors"
                            >
                                -
                            </button>
                            <span className="px-3 text-white font-medium">{item.quantity}</span>
                            <button
                                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                className="px-3 py-1 text-gray-400 hover:text-white transition-colors"
                            >
                                +
                            </button>
                        </div>
                        <div className="text-right min-w-[80px]">
                            <p className="text-white font-semibold">${item.subtotal.toFixed(2)}</p>
                        </div>
                        <button
                            onClick={() => removeFromCart(item.productId)}
                            className="text-gray-500 hover:text-red-400 transition-colors p-1"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>

            {/* Total + Checkout */}
            <div className="mt-8 bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-400">Items ({cart.totalItems})</span>
                    <span className="text-white font-semibold">${cart.totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                    <span className="text-gray-400">Shipping</span>
                    <span className="text-emerald-400 font-medium">Free</span>
                </div>
                <div className="flex justify-between items-center pt-4">
                    <span className="text-white text-lg font-bold">Total</span>
                    <span className="text-2xl font-extrabold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                        ${cart.totalAmount.toFixed(2)}
                    </span>
                </div>
                <Link
                    href="/checkout"
                    className="block mt-6 w-full text-center bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-3 rounded-xl font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all shadow-lg shadow-violet-500/25"
                >
                    Proceed to Checkout
                </Link>
            </div>
        </div>
    );
}
