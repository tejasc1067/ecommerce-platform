'use client';

import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ReactNode } from 'react';

export default function ClientProviders({ children }: { children: ReactNode }) {
    return (
        <AuthProvider>
            <CartProvider>
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
            </CartProvider>
        </AuthProvider>
    );
}
