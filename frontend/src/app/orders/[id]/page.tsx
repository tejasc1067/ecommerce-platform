'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import { orderService } from '../../../services/orderService';
import { Order } from '../../../types';

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated, loading: authLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (authLoading) return;
        if (!isAuthenticated) { router.push('/login'); return; }
        const fetchOrder = async () => {
            try { const data = await orderService.getOrderById(Number(id)); setOrder(data); }
            catch (e) { console.error(e); }
            finally { setLoading(false); }
        };
        fetchOrder();
    }, [id, authLoading, isAuthenticated, router]);

    const getStatusColor = (s: string) => {
        const c: Record<string, string> = { PENDING: 'text-yellow-400 bg-yellow-400/10', CONFIRMED: 'text-emerald-400 bg-emerald-400/10', SHIPPED: 'text-blue-400 bg-blue-400/10', DELIVERED: 'text-violet-400 bg-violet-400/10', CANCELLED: 'text-red-400 bg-red-400/10' };
        return c[s] || 'text-gray-400 bg-gray-400/10';
    };

    if (loading) return <div className="max-w-4xl mx-auto px-4 py-12"><div className="h-8 w-48 skeleton mb-8" /><div className="h-64 skeleton rounded-xl" /></div>;
    if (!order) return <div className="text-center py-20"><p className="text-gray-400 text-lg">Order not found</p></div>;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">{order.orderNumber}</h1>
                    <p className="text-gray-400 mt-1">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>{order.status}</span>
            </div>
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 mb-6">
                <h3 className="text-gray-400 text-sm font-medium mb-2">Shipping Address</h3>
                <p className="text-white">{order.shippingAddress}</p>
            </div>
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-gray-700"><h3 className="text-white font-semibold">Items</h3></div>
                <div className="divide-y divide-gray-700">
                    {order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-4">
                            <img src={item.productImageUrl || '/placeholder.png'} alt={item.productName} className="w-16 h-16 object-cover rounded-lg" />
                            <div className="flex-1">
                                <p className="text-white font-medium">{item.productName}</p>
                                <p className="text-gray-400 text-sm">${item.priceAtPurchase.toFixed(2)} × {item.quantity}</p>
                            </div>
                            <p className="text-white font-semibold">${item.subtotal.toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <div className="p-6 border-t border-gray-700 flex justify-between items-center">
                    <span className="text-white text-lg font-bold">Total</span>
                    <span className="text-2xl font-extrabold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">${order.totalAmount.toFixed(2)}</span>
                </div>
            </div>
            <button onClick={() => router.push('/orders')} className="mt-6 text-violet-400 hover:text-violet-300 font-medium text-sm">← Back to Orders</button>
        </div>
    );
}
