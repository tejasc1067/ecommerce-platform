'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { orderService } from '../../services/orderService';
import { paymentService } from '../../services/paymentService';

export default function CheckoutPage() {
    const [shippingAddress, setShippingAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('CREDIT_CARD');
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [orderId, setOrderId] = useState<number | null>(null);
    const [orderNumber, setOrderNumber] = useState('');
    const [paymentResult, setPaymentResult] = useState<{ status: string; transactionId: string } | null>(null);
    const [error, setError] = useState('');
    const { isAuthenticated, loading: authLoading } = useAuth();
    const { cart, refreshCart } = useCart();
    const router = useRouter();

    useEffect(() => {
        if (!authLoading && !isAuthenticated) router.push('/login');
    }, [authLoading, isAuthenticated, router]);

    const handlePlaceOrder = async () => {
        if (!shippingAddress.trim()) {
            setError('Please enter a shipping address');
            return;
        }
        setError('');
        setLoading(true);
        try {
            const order = await orderService.createOrder(shippingAddress);
            setOrderId(order.id);
            setOrderNumber(order.orderNumber);
            setStep(2);
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            setError(error.response?.data?.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    const handlePayment = async () => {
        if (!orderId) return;
        setError('');
        setLoading(true);
        try {
            const result = await paymentService.processPayment(orderId, paymentMethod);
            setPaymentResult({ status: result.status, transactionId: result.transactionId });
            setStep(3);
            await refreshCart();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            setError(error.response?.data?.message || 'Payment failed');
        } finally {
            setLoading(false);
        }
    };

    if (!cart || cart.items.length === 0) {
        if (step < 3) {
            return (
                <div className="text-center py-20 animate-fadeIn">
                    <p className="text-gray-400 text-lg">Your cart is empty</p>
                    <button onClick={() => router.push('/')} className="mt-4 text-violet-400 hover:text-violet-300">
                        Browse Products
                    </button>
                </div>
            );
        }
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-12 animate-fadeIn">
            {/* Steps indicator */}
            <div className="flex items-center justify-center mb-10 space-x-4">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= s ? 'bg-violet-600 text-white' : 'bg-gray-800 text-gray-500'
                            }`}>
                            {s}
                        </div>
                        {s < 3 && <div className={`w-16 h-0.5 ${step > s ? 'bg-violet-600' : 'bg-gray-800'}`} />}
                    </div>
                ))}
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm">
                    {error}
                </div>
            )}

            {/* Step 1: Shipping */}
            {step === 1 && (
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Shipping Address</h2>
                    <textarea
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        rows={4}
                        required
                        className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                        placeholder="Enter your full shipping address..."
                    />
                    <div className="mt-6 p-4 bg-gray-900/50 rounded-xl">
                        <div className="flex justify-between text-gray-400">
                            <span>Order Total:</span>
                            <span className="text-white font-bold text-xl">${cart?.totalAmount.toFixed(2)}</span>
                        </div>
                    </div>
                    <button
                        onClick={handlePlaceOrder}
                        disabled={loading}
                        className="w-full mt-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-3 rounded-xl font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all disabled:opacity-50"
                    >
                        {loading ? 'Placing Order...' : 'Place Order'}
                    </button>
                </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-white mb-2">Payment</h2>
                    <p className="text-gray-400 mb-6">Order: {orderNumber}</p>

                    <div className="space-y-3">
                        {['CREDIT_CARD', 'DEBIT_CARD', 'UPI', 'NET_BANKING'].map((method) => (
                            <label
                                key={method}
                                className={`flex items-center p-4 rounded-xl border cursor-pointer transition-colors ${paymentMethod === method
                                    ? 'border-violet-500 bg-violet-500/10'
                                    : 'border-gray-700 bg-gray-900/50 hover:border-gray-600'
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="payment"
                                    value={method}
                                    checked={paymentMethod === method}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="hidden"
                                />
                                <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${paymentMethod === method ? 'border-violet-500' : 'border-gray-600'
                                    }`}>
                                    {paymentMethod === method && <div className="w-2 h-2 rounded-full bg-violet-500" />}
                                </div>
                                <span className="text-white">{method.replace('_', ' ')}</span>
                            </label>
                        ))}
                    </div>

                    <button
                        onClick={handlePayment}
                        disabled={loading}
                        className="w-full mt-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-3 rounded-xl font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all disabled:opacity-50"
                    >
                        {loading ? 'Processing...' : 'Pay Now'}
                    </button>
                </div>
            )}

            {/* Step 3: Result */}
            {step === 3 && paymentResult && (
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-8 text-center">
                    {paymentResult.status === 'SUCCESS' ? (
                        <>
                            <div className="text-6xl mb-4">🎉</div>
                            <h2 className="text-2xl font-bold text-emerald-400">Payment Successful!</h2>
                            <p className="text-gray-400 mt-2">Order #{orderNumber}</p>
                            <p className="text-gray-500 text-sm mt-1">Transaction: {paymentResult.transactionId}</p>
                        </>
                    ) : (
                        <>
                            <div className="text-6xl mb-4">😔</div>
                            <h2 className="text-2xl font-bold text-red-400">Payment Failed</h2>
                            <p className="text-gray-400 mt-2">Don&apos;t worry, your order has been saved.</p>
                            <p className="text-gray-500 text-sm mt-1">Transaction: {paymentResult.transactionId}</p>
                        </>
                    )}
                    <button
                        onClick={() => router.push('/orders')}
                        className="mt-8 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-8 py-3 rounded-xl font-medium hover:from-violet-500 hover:to-fuchsia-500 transition-all"
                    >
                        View Orders
                    </button>
                </div>
            )}
        </div>
    );
}
