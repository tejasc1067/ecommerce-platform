'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import { productService } from '../../../services/productService';
import { Product, Category } from '../../../types';

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);
    const [form, setForm] = useState({ name: '', description: '', price: '', stockQuantity: '', imageUrl: '', sku: '', categoryId: '' });
    const [error, setError] = useState('');
    const { isAuthenticated, isAdmin, loading: authLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (authLoading) return;
        if (!isAuthenticated || !isAdmin) { router.push('/'); return; }
        fetchData();
    }, [authLoading, isAuthenticated, isAdmin, router]);

    const fetchData = async () => {
        try {
            const [prodData, catData] = await Promise.all([productService.getProducts(0, 100), productService.getCategories()]);
            setProducts(prodData.content);
            setCategories(catData);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    const resetForm = () => { setForm({ name: '', description: '', price: '', stockQuantity: '', imageUrl: '', sku: '', categoryId: '' }); setEditId(null); setShowForm(false); setError(''); };

    const handleEdit = (p: Product) => {
        setForm({ name: p.name, description: p.description, price: p.price.toString(), stockQuantity: p.stockQuantity.toString(), imageUrl: p.imageUrl || '', sku: p.sku, categoryId: p.categoryId.toString() });
        setEditId(p.id); setShowForm(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setError('');
        const data = { name: form.name, description: form.description, price: parseFloat(form.price), stockQuantity: parseInt(form.stockQuantity), imageUrl: form.imageUrl, sku: form.sku, categoryId: parseInt(form.categoryId) };
        try {
            if (editId) await productService.updateProduct(editId, data);
            else await productService.createProduct(data);
            resetForm(); fetchData();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            setError(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure?')) return;
        try { await productService.deleteProduct(id); fetchData(); }
        catch (e) { console.error(e); }
    };

    if (loading) return <div className="max-w-6xl mx-auto px-4 py-12"><div className="h-8 w-48 skeleton mb-8" /><div className="h-96 skeleton rounded-xl" /></div>;

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-white">Product Management</h1>
                <button onClick={() => { resetForm(); setShowForm(!showForm); }} className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-5 py-2 rounded-xl font-medium hover:from-violet-500 hover:to-fuchsia-500 transition-all">
                    {showForm ? 'Cancel' : '+ Add Product'}
                </button>
            </div>

            {showForm && (
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">{editId ? 'Edit Product' : 'New Product'}</h2>
                    {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl mb-4 text-sm">{error}</div>}
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Product Name" className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                        <input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} required placeholder="SKU" className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                        <input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required placeholder="Price" className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                        <input type="number" value={form.stockQuantity} onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })} required placeholder="Stock Qty" className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                        <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="Image URL" className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                        <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} required className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500">
                            <option value="">Select Category</option>
                            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={3} className="md:col-span-2 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 resize-none" />
                        <div className="md:col-span-2">
                            <button type="submit" className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-6 py-2 rounded-xl font-medium hover:from-violet-500 hover:to-fuchsia-500 transition-all">
                                {editId ? 'Update' : 'Create'} Product
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden">
                <table className="w-full">
                    <thead><tr className="border-b border-gray-700 text-gray-400 text-sm">
                        <th className="text-left p-4">Product</th><th className="text-left p-4">SKU</th><th className="text-left p-4">Price</th><th className="text-left p-4">Stock</th><th className="text-left p-4">Actions</th>
                    </tr></thead>
                    <tbody className="divide-y divide-gray-700/50">
                        {products.map((p) => (
                            <tr key={p.id} className="hover:bg-gray-700/20">
                                <td className="p-4"><div className="flex items-center gap-3"><img src={p.imageUrl || '/placeholder.png'} className="w-10 h-10 rounded-lg object-cover" alt="" /><div><p className="text-white font-medium text-sm">{p.name}</p><p className="text-gray-500 text-xs">{p.categoryName}</p></div></div></td>
                                <td className="p-4 text-gray-400 text-sm">{p.sku}</td>
                                <td className="p-4 text-white font-medium">${p.price.toFixed(2)}</td>
                                <td className="p-4"><span className={`text-sm ${p.stockQuantity > 10 ? 'text-emerald-400' : p.stockQuantity > 0 ? 'text-yellow-400' : 'text-red-400'}`}>{p.stockQuantity}</span></td>
                                <td className="p-4"><div className="flex gap-2">
                                    <button onClick={() => handleEdit(p)} className="text-violet-400 hover:text-violet-300 text-sm">Edit</button>
                                    <button onClick={() => handleDelete(p.id)} className="text-red-400 hover:text-red-300 text-sm">Delete</button>
                                </div></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
