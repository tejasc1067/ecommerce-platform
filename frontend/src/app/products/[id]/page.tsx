'use client';

import { useState, useEffect, use } from 'react';
import { Product } from '../../../types';
import { productService } from '../../../services/productService';
import { useAuth } from '../../../context/AuthContext';
import { useCart } from '../../../context/CartContext';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);
    const [message, setMessage] = useState('');
    const { isAuthenticated } = useAuth();
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await productService.getProductById(Number(id));
                setProduct(data);
            } catch (error) {
                console.error('Failed to fetch product:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            window.location.href = '/login';
            return;
        }
        try {
            setAdding(true);
            await addToCart(product!.id, quantity);
            setMessage('Added to cart!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error: unknown) {
            const err = error as { response?: { data?: { message?: string } } };
            setMessage(err.response?.data?.message || 'Failed to add to cart');
        } finally {
            setAdding(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="aspect-square skeleton rounded-2xl" />
                    <div className="space-y-4">
                        <div className="h-6 w-24 skeleton" />
                        <div className="h-10 w-3/4 skeleton" />
                        <div className="h-20 w-full skeleton" />
                        <div className="h-10 w-32 skeleton" />
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="text-center py-20">
                <p className="text-gray-400 text-lg">Product not found</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Product Image */}
                <div className="aspect-square bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700/50">
                    <img
                        src={product.imageUrl || '/placeholder.png'}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Product Info */}
                <div className="flex flex-col justify-center">
                    <span className="text-violet-400 text-sm font-medium uppercase tracking-wider">
                        {product.categoryName}
                    </span>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mt-2">{product.name}</h1>
                    <p className="text-gray-400 mt-4 text-lg leading-relaxed">{product.description}</p>

                    <div className="mt-6">
                        <span className="text-4xl font-extrabold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                            ${product.price.toFixed(2)}
                        </span>
                    </div>

                    <div className="mt-4">
                        {product.stockQuantity > 0 ? (
                            <span className="text-emerald-400 text-sm">
                                ✓ {product.stockQuantity} in stock
                            </span>
                        ) : (
                            <span className="text-red-400 text-sm">✗ Out of stock</span>
                        )}
                    </div>

                    <div className="mt-2 text-gray-500 text-sm">SKU: {product.sku}</div>

                    {product.stockQuantity > 0 && (
                        <div className="mt-8 space-y-4">
                            <div className="flex items-center space-x-4">
                                <label className="text-gray-400 text-sm">Quantity:</label>
                                <div className="flex items-center bg-gray-800 rounded-lg">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="px-3 py-2 text-gray-400 hover:text-white transition-colors"
                                    >
                                        -
                                    </button>
                                    <span className="px-4 text-white font-medium">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                                        className="px-3 py-2 text-gray-400 hover:text-white transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={adding}
                                className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-3 rounded-xl font-semibold text-lg hover:from-violet-500 hover:to-fuchsia-500 transition-all disabled:opacity-50 shadow-lg shadow-violet-500/25"
                            >
                                {adding ? 'Adding...' : 'Add to Cart'}
                            </button>

                            {message && (
                                <p className={`text-center text-sm ${message.includes('Added') ? 'text-emerald-400' : 'text-red-400'}`}>
                                    {message}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
