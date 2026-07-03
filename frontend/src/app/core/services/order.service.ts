/**
 * ORDER SERVICE - Quản lý đơn hàng
 * Chức năng: Tạo đơn, xem đơn, hủy đơn, admin quản lý trạng thái
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@environments/environment';
import { Order, OrderItem, ApiResponse } from '../models';

// DTO tạo đơn hàng mới
export interface CreateOrderDto {
    items: { productId: number; quantity: number }[];   // Danh sách SP
    paymentMethod?: string;                              // Phương thức thanh toán
    shippingName: string;                                // Tên người nhận
    shippingPhone: string;                               // SĐT
    shippingAddress: string;                             // Địa chỉ
    shippingCity?: string;
    shippingDistrict?: string;
    shippingWard?: string;
    voucherCode?: string;                                // Mã voucher
    discountAmount?: number;                             // Giảm giá
    shippingFee?: number;                                // Phí ship
    notes?: string;                                      // Ghi chú
}

@Injectable({
    providedIn: 'root',
})
export class OrderService {
    private readonly apiUrl = `${environment.apiUrl}/orders`;

    constructor(private http: HttpClient) { }

    createOrder(orderData: CreateOrderDto): Observable<Order> {      // Tạo đơn mới
        return this.http.post<Order>(this.apiUrl, orderData);
    }

    getMyOrders(): Observable<Order[]> {                             // Lấy đơn của user hiện tại
        return this.http.get<Order[]>(`${this.apiUrl}/my-orders`);
    }

    getOrder(id: number): Observable<Order> {                        // Lấy chi tiết đơn
        return this.http.get<Order>(`${this.apiUrl}/${id}`);
    }

    cancelOrder(id: number): Observable<Order> {                     // Hủy đơn
        return this.http.patch<Order>(`${this.apiUrl}/${id}/cancel`, {});
    }

    // Admin methods
    getAllOrders(query: any = {}): Observable<ApiResponse<Order[]>> {  // Lấy tất cả đơn
        return this.http.get<ApiResponse<Order[]>>(this.apiUrl, { params: query });
    }

    updateOrderStatus(id: number, status: string, adminNotes?: string): Observable<Order> {  // Cập nhật trạng thái
        return this.http.patch<Order>(`${this.apiUrl}/${id}/status`, { status, adminNotes });
    }

    triggerAutoProgress(): Observable<any> {                         // Tự động chuyển trạng thái theo thời gian
        return this.http.post(`${this.apiUrl}/trigger-auto-progress`, {});
    }

    progressAllNow(): Observable<any> {                              // Chuyển tất cả ngay (test)
        return this.http.post(`${this.apiUrl}/progress-all-now`, {});
    }
}

