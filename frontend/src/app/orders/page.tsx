'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { orderService } from '../../services/orderService';
import { Order } from '../../types';
import Link from 'next/link';

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const { isAuthenticated, loading: authLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (authLoading) return;
        if (!isAuthenticated) {
            router.push('/login');
            return;
        }
        fetchOrders();
    }, [authLoading, isAuthenticated, page, router]);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const data = await orderService.getOrders(page, 10);
            setOrders(data.content);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            PENDING: 'text-yellow-400 bg-yellow-400/10',
            CONFIRMED: 'text-emerald-400 bg-emerald-400/10',
            SHIPPED: 'text-blue-400 bg-blue-400/10',
            DELIVERED: 'text-violet-400 bg-violet-400/10',
            CANCELLED: 'text-red-400 bg-red-400/10',
        };
        return colors[status] || 'text-gray-400 bg-gray-400/10';
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="h-8 w-32 skeleton mb-8" />
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="h-24 skeleton rounded-xl mb-4" />
                ))}
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            <h1 className="text-3xl font-bold text-white mb-8">Order History</h1>

            {orders.length === 0 ? (
                <div className="text-center py-20">
                    <div className="text-6xl mb-4">📦</div>
                    <h2 className="text-2xl font-bold text-white">No orders yet</h2>
                    <p className="text-gray-400 mt-2">Place your first order!</p>
                    <Link href="/" className="inline-block mt-6 text-violet-400 hover:text-violet-300 font-medium">
                        Browse Products
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <Link
                            key={order.id}
                            href={`/orders/${order.id}`}
                            className="block bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 hover:border-violet-500/50 transition-all"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <p className="text-white font-semibold">{order.orderNumber}</p>
                                    <p className="text-gray-400 text-sm mt-1">
                                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric', month: 'long', day: 'numeric',
                                        })}
                                    </p>
                                    <p className="text-gray-500 text-sm">{order.items.length} item(s)</p>
                                </div>
                                <div className="text-right">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                    <p className="text-white font-bold text-lg mt-2">${order.totalAmount.toFixed(2)}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {totalPages > 1 && (
                <div className="flex justify-center mt-8 space-x-2">
                    <button
                        onClick={() => setPage(Math.max(0, page - 1))}
                        disabled={page === 0}
                        className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-700"
                    >
                        Previous
                    </button>
                    <span className="px-4 py-2 text-gray-400">
                        Page {page + 1} of {totalPages}
                    </span>
                    <button
                        onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                        disabled={page >= totalPages - 1}
                        className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-700"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}
