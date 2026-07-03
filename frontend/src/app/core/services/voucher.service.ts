/**
 * VOUCHER SERVICE - Quản lý mã giảm giá
 * Chức năng: Validate voucher, lấy danh sách khả dụng, Admin CRUD voucher
 */
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@environments/environment';
import { Voucher, VoucherValidation, ApiResponse } from '../models';

@Injectable({
    providedIn: 'root',
})
export class VoucherService {
    private readonly apiUrl = `${environment.apiUrl}/vouchers`;

    constructor(private http: HttpClient) { }

    // ==================== USER APIs ====================

    /** Lấy danh sách voucher khả dụng cho user */
    getAvailableVouchers(): Observable<Voucher[]> {
        return this.http.get<Voucher[]>(`${this.apiUrl}/available`);
    }

    /** Validate mã voucher và tính discount */
    validateVoucher(code: string, orderAmount: number): Observable<VoucherValidation> {
        return this.http.post<VoucherValidation>(`${this.apiUrl}/validate`, {
            code,
            orderAmount,
        });
    }

    // ==================== ADMIN APIs ====================

    private getAdminHeaders(): HttpHeaders {
        const token = localStorage.getItem('adminToken');
        return new HttpHeaders().set('Authorization', `Bearer ${token}`);
    }

    /** Lấy danh sách voucher (Admin) */
    getAll(query: any = {}): Observable<ApiResponse<Voucher[]>> {
        return this.http.get<ApiResponse<Voucher[]>>(`${this.apiUrl}/admin/list`, {
            params: query,
            headers: this.getAdminHeaders(),
        });
    }

    /** Lấy chi tiết voucher (Admin) */
    getOne(id: number): Observable<Voucher> {
        return this.http.get<Voucher>(`${this.apiUrl}/admin/${id}`, {
            headers: this.getAdminHeaders(),
        });
    }

    /** Tạo voucher mới (Admin) */
    create(data: Partial<Voucher>): Observable<Voucher> {
        return this.http.post<Voucher>(this.apiUrl, data, {
            headers: this.getAdminHeaders(),
        });
    }

    /** Cập nhật voucher (Admin) */
    update(id: number, data: Partial<Voucher>): Observable<Voucher> {
        return this.http.put<Voucher>(`${this.apiUrl}/admin/${id}`, data, {
            headers: this.getAdminHeaders(),
        });
    }

    /** Xóa voucher (Admin) */
    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/admin/${id}`, {
            headers: this.getAdminHeaders(),
        });
    }
}
