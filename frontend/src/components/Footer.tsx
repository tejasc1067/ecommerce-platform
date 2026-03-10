export default function Footer() {
    return (
        <footer className="bg-gray-900 border-t border-gray-800 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <div className="flex items-center space-x-2 mb-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">E</span>
                            </div>
                            <span className="text-white font-bold text-lg">EcomStore</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            A production-quality e-commerce platform built with Spring Boot & Next.js.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-white font-semibold mb-3">Quick Links</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="/" className="hover:text-violet-400 transition-colors">Products</a></li>
                            <li><a href="/cart" className="hover:text-violet-400 transition-colors">Cart</a></li>
                            <li><a href="/orders" className="hover:text-violet-400 transition-colors">Orders</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-semibold mb-3">Tech Stack</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>Spring Boot 3.2 + Java 17</li>
                            <li>Next.js 14 + TypeScript</li>
                            <li>PostgreSQL + Redis</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-6 text-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} EcomStore. Built as a portfolio project.
                    </p>
                </div>
            </div>
        </footer>
    );
}
