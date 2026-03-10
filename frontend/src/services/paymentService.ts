import api from './api';
import { ApiResponse, Payment } from '../types';

export const paymentService = {
    async processPayment(orderId: number, method: string): Promise<Payment> {
        const response = await api.post<ApiResponse<Payment>>('/api/payments', {
            orderId,
            method,
        });
        return response.data.data;
    },

    async getPaymentByOrderId(orderId: number): Promise<Payment> {
        const response = await api.get<ApiResponse<Payment>>(`/api/payments/order/${orderId}`);
        return response.data.data;
    },
};
