import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ClientProviders from './ClientProviders';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'EcomStore — Premium E-Commerce Platform',
  description: 'A production-quality e-commerce platform built with Spring Boot and Next.js. Browse electronics, clothing, books, and home decor.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-950 text-white min-h-screen flex flex-col`}>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
