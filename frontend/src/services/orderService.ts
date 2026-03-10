import api from './api';
import { ApiResponse, PagedResponse, Order } from '../types';

export const orderService = {
    async createOrder(shippingAddress: string): Promise<Order> {
        const response = await api.post<ApiResponse<Order>>('/api/orders', {
            shippingAddress,
        });
        return response.data.data;
    },

    async getOrders(page: number = 0, size: number = 10): Promise<PagedResponse<Order>> {
        const response = await api.get<ApiResponse<PagedResponse<Order>>>(
            `/api/orders?page=${page}&size=${size}`
        );
        return response.data.data;
    },

    async getOrderById(id: number): Promise<Order> {
        const response = await api.get<ApiResponse<Order>>(`/api/orders/${id}`);
        return response.data.data;
    },
};
