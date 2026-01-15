import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@environments/environment';
import { Order, OrderItem, ApiResponse } from '../models';

export interface CreateOrderDto {
    items: { productId: number; quantity: number }[];
    paymentMethod?: string;
    shippingName: string;
    shippingPhone: string;
    shippingAddress: string;
    shippingCity?: string;
    shippingDistrict?: string;
    shippingWard?: string;
    discountAmount?: number;
    shippingFee?: number;
    notes?: string;
}

@Injectable({
    providedIn: 'root',
})
export class OrderService {
    private readonly apiUrl = `${environment.apiUrl}/orders`;

    constructor(private http: HttpClient) { }

    createOrder(orderData: CreateOrderDto): Observable<Order> {
        return this.http.post<Order>(this.apiUrl, orderData);
    }

    getMyOrders(): Observable<Order[]> {
        return this.http.get<Order[]>(`${this.apiUrl}/my-orders`);
    }

    getOrder(id: number): Observable<Order> {
        return this.http.get<Order>(`${this.apiUrl}/${id}`);
    }

    cancelOrder(id: number): Observable<Order> {
        return this.http.patch<Order>(`${this.apiUrl}/${id}/cancel`, {});
    }

    // Admin methods
    getAllOrders(query: any = {}): Observable<ApiResponse<Order[]>> {
        return this.http.get<ApiResponse<Order[]>>(this.apiUrl, { params: query });
    }

    updateOrderStatus(id: number, status: string, adminNotes?: string): Observable<Order> {
        return this.http.patch<Order>(`${this.apiUrl}/${id}/status`, { status, adminNotes });
    }

    // Trigger auto-progression based on time rules
    triggerAutoProgress(): Observable<any> {
        return this.http.post(`${this.apiUrl}/trigger-auto-progress`, {});
    }

    // Progress all orders immediately (for testing)
    progressAllNow(): Observable<any> {
        return this.http.post(`${this.apiUrl}/progress-all-now`, {});
    }
}

