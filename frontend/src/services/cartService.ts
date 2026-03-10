import api from './api';
import { ApiResponse, Cart } from '../types';

export const cartService = {
    async getCart(): Promise<Cart> {
        const response = await api.get<ApiResponse<Cart>>('/api/cart');
        return response.data.data;
    },

    async addItem(productId: number, quantity: number): Promise<Cart> {
        const response = await api.post<ApiResponse<Cart>>('/api/cart/items', {
            productId,
            quantity,
        });
        return response.data.data;
    },

    async updateItemQuantity(productId: number, quantity: number): Promise<Cart> {
        const response = await api.put<ApiResponse<Cart>>(
            `/api/cart/items/${productId}?quantity=${quantity}`
        );
        return response.data.data;
    },

    async removeItem(productId: number): Promise<Cart> {
        const response = await api.delete<ApiResponse<Cart>>(`/api/cart/items/${productId}`);
        return response.data.data;
    },

    async clearCart(): Promise<void> {
        await api.delete('/api/cart');
    },
};
