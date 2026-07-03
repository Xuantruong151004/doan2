/**
 * PRODUCT SERVICE - Quản lý sản phẩm
 * Chức năng: Lấy danh sách, tìm kiếm, lọc, CRUD cho admin
 */
import { Injectable, signal, computed } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@environments/environment';
import { Product, ApiResponse } from '../models';

// Query params để lọc/tìm kiếm sản phẩm
export interface ProductQuery {
    page?: number;              // Trang hiện tại
    limit?: number;             // Số SP mỗi trang
    search?: string;            // Từ khóa tìm kiếm
    categoryId?: number;        // Lọc theo danh mục
    brand?: string;             // Lọc theo thương hiệu
    minPrice?: number;          // Giá tối thiểu
    maxPrice?: number;          // Giá tối đa
    sortBy?: string;            // Sắp xếp theo trường
    sortOrder?: 'ASC' | 'DESC'; // Thứ tự sắp xếp
}

@Injectable({
    providedIn: 'root',
})
export class ProductService {
    private readonly apiUrl = `${environment.apiUrl}/products`;

    constructor(private http: HttpClient) { }

    getProducts(query: ProductQuery = {}): Observable<ApiResponse<Product[]>> {  // Lấy danh sách SP (có phân trang, lọc)
        let params = new HttpParams();
        Object.entries(query).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                params = params.set(key, value.toString());
            }
        });
        return this.http.get<ApiResponse<Product[]>>(this.apiUrl, { params });
    }

    getProduct(id: number): Observable<Product> {                    // Lấy chi tiết SP theo ID
        return this.http.get<Product>(`${this.apiUrl}/${id}`);
    }

    getProductBySlug(slug: string): Observable<Product> {            // Lấy SP theo slug (URL thân thiện)
        return this.http.get<Product>(`${this.apiUrl}/slug/${slug}`);
    }

    getFeaturedProducts(limit: number = 8): Observable<Product[]> {  // Lấy SP nổi bật
        return this.http.get<Product[]>(`${this.apiUrl}/featured`, {
            params: { limit: limit.toString() },
        });
    }

    // Admin methods
    createProduct(product: Partial<Product>): Observable<Product> {  // Tạo SP mới
        return this.http.post<Product>(this.apiUrl, product);
    }

    updateProduct(id: number, product: Partial<Product>): Observable<Product> {  // Cập nhật SP
        return this.http.patch<Product>(`${this.apiUrl}/${id}`, product);
    }

    deleteProduct(id: number): Observable<void> {                    // Xóa SP
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
