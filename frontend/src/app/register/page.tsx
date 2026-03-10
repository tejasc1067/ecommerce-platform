'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

export default function RegisterPage() {
    const [form, setForm] = useState({
        email: '', password: '', firstName: '', lastName: '', phone: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const data = await authService.register(form);
            login(
                { email: data.email, firstName: data.firstName, lastName: data.lastName, role: data.role },
                data.accessToken
            );
            router.push('/');
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            setError(error.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const updateForm = (field: string, value: string) => {
        setForm({ ...form, [field]: value });
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 animate-fadeIn">
            <div className="w-full max-w-md">
                <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-2xl p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white">Create Account</h1>
                        <p className="text-gray-400 mt-2">Join EcomStore today</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-gray-400 text-sm font-medium block mb-1">First Name</label>
                                <input
                                    type="text"
                                    value={form.firstName}
                                    onChange={(e) => updateForm('firstName', e.target.value)}
                                    required
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                                    placeholder="John"
                                />
                            </div>
                            <div>
                                <label className="text-gray-400 text-sm font-medium block mb-1">Last Name</label>
                                <input
                                    type="text"
                                    value={form.lastName}
                                    onChange={(e) => updateForm('lastName', e.target.value)}
                                    required
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                                    placeholder="Doe"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-gray-400 text-sm font-medium block mb-1">Email</label>
                            <input
                                type="email"
                                value={form.email}
                                onChange={(e) => updateForm('email', e.target.value)}
                                required
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div>
                            <label className="text-gray-400 text-sm font-medium block mb-1">Password</label>
                            <input
                                type="password"
                                value={form.password}
                                onChange={(e) => updateForm('password', e.target.value)}
                                required
                                minLength={6}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                                placeholder="Min 6 characters"
                            />
                        </div>
                        <div>
                            <label className="text-gray-400 text-sm font-medium block mb-1">Phone (Optional)</label>
                            <input
                                type="tel"
                                value={form.phone}
                                onChange={(e) => updateForm('phone', e.target.value)}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                                placeholder="+91-XXXXXXXXXX"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-3 rounded-xl font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all disabled:opacity-50 shadow-lg shadow-violet-500/25"
                        >
                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <p className="text-gray-400 text-sm">
                            Already have an account?{' '}
                            <Link href="/login" className="text-violet-400 hover:text-violet-300 font-medium">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
