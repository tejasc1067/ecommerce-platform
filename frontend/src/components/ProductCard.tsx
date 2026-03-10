'use client';

import Link from 'next/link';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/products/${product.id}`} className="group">
            <div className="bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-violet-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1">
                <div className="aspect-square bg-gray-700/30 overflow-hidden">
                    <img
                        src={product.imageUrl || '/placeholder.png'}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </div>
                <div className="p-4">
                    <span className="text-xs text-violet-400 font-medium uppercase tracking-wider">
                        {product.categoryName}
                    </span>
                    <h3 className="text-white font-semibold mt-1 group-hover:text-violet-300 transition-colors line-clamp-1">
                        {product.name}
                    </h3>
                    <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                        {product.description}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                        <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                            ${product.price.toFixed(2)}
                        </span>
                        {product.stockQuantity > 0 ? (
                            <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                                In Stock
                            </span>
                        ) : (
                            <span className="text-xs text-red-400 bg-red-400/10 px-2 py-1 rounded-full">
                                Out of Stock
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}
