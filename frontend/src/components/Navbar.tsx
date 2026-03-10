'use client';

import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const { cart } = useCart();
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    const cartCount = cart?.totalItems || 0;

    return (
        <nav className="bg-gray-900/95 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">E</span>
                        </div>
                        <span className="text-white font-bold text-xl group-hover:text-violet-400 transition-colors">
                            EcomStore
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                            Products
                        </Link>

                        {isAuthenticated ? (
                            <>
                                <Link href="/cart" className="relative text-gray-300 hover:text-white transition-colors text-sm font-medium">
                                    Cart
                                    {cartCount > 0 && (
                                        <span className="absolute -top-2 -right-4 bg-violet-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                                <Link href="/orders" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                                    Orders
                                </Link>
                                {isAdmin && (
                                    <Link href="/admin/products" className="text-fuchsia-400 hover:text-fuchsia-300 transition-colors text-sm font-medium">
                                        Admin
                                    </Link>
                                )}
                                <div className="flex items-center space-x-3">
                                    <span className="text-violet-400 text-sm">Hi, {user?.firstName}</span>
                                    <button
                                        onClick={handleLogout}
                                        className="bg-gray-800 text-gray-300 px-3 py-1.5 rounded-lg text-sm hover:bg-gray-700 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link href="/login" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                                    Login
                                </Link>
                                <Link
                                    href="/register"
                                    className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:from-violet-500 hover:to-fuchsia-500 transition-all"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden text-gray-300 hover:text-white"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {menuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile menu */}
                {menuOpen && (
                    <div className="md:hidden py-4 space-y-3 border-t border-gray-800">
                        <Link href="/" className="block text-gray-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>
                            Products
                        </Link>
                        {isAuthenticated ? (
                            <>
                                <Link href="/cart" className="block text-gray-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>
                                    Cart {cartCount > 0 && `(${cartCount})`}
                                </Link>
                                <Link href="/orders" className="block text-gray-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>
                                    Orders
                                </Link>
                                {isAdmin && (
                                    <Link href="/admin/products" className="block text-fuchsia-400 text-sm" onClick={() => setMenuOpen(false)}>
                                        Admin
                                    </Link>
                                )}
                                <button onClick={handleLogout} className="block text-gray-400 text-sm">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="block text-gray-300 text-sm" onClick={() => setMenuOpen(false)}>Login</Link>
                                <Link href="/register" className="block text-violet-400 text-sm" onClick={() => setMenuOpen(false)}>Sign Up</Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}
