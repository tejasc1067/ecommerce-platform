import api from './api';
import { ApiResponse, PagedResponse, Product, Category } from '../types';

export const productService = {
    async getProducts(
        page: number = 0,
        size: number = 12,
        search?: string,
        categoryId?: number
    ): Promise<PagedResponse<Product>> {
        const params = new URLSearchParams();
        params.append('page', page.toString());
        params.append('size', size.toString());
        if (search) params.append('search', search);
        if (categoryId) params.append('categoryId', categoryId.toString());

        const response = await api.get<ApiResponse<PagedResponse<Product>>>(
            `/api/products?${params.toString()}`
        );
        return response.data.data;
    },

    async getProductById(id: number): Promise<Product> {
        const response = await api.get<ApiResponse<Product>>(`/api/products/${id}`);
        return response.data.data;
    },

    async createProduct(data: {
        name: string;
        description: string;
        price: number;
        stockQuantity: number;
        imageUrl: string;
        sku: string;
        categoryId: number;
    }): Promise<Product> {
        const response = await api.post<ApiResponse<Product>>('/api/products', data);
        return response.data.data;
    },

    async updateProduct(id: number, data: {
        name: string;
        description: string;
        price: number;
        stockQuantity: number;
        imageUrl: string;
        sku: string;
        categoryId: number;
    }): Promise<Product> {
        const response = await api.put<ApiResponse<Product>>(`/api/products/${id}`, data);
        return response.data.data;
    },

    async deleteProduct(id: number): Promise<void> {
        await api.delete(`/api/products/${id}`);
    },

    async getCategories(): Promise<Category[]> {
        const response = await api.get<ApiResponse<Category[]>>('/api/categories');
        return response.data.data;
    },
};
