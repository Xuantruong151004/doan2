/**
 * CATEGORY SERVICE - Quản lý danh mục sản phẩm
 * Chức năng: Lấy danh sách, cây danh mục, CRUD cho admin
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@environments/environment';
import { Category } from '../models';

@Injectable({
    providedIn: 'root',
})
export class CategoryService {
    private readonly apiUrl = `${environment.apiUrl}/categories`;

    constructor(private http: HttpClient) { }

    getCategories(): Observable<Category[]> {                        // Lấy tất cả danh mục
        return this.http.get<Category[]>(this.apiUrl);
    }

    getCategoriesTree(): Observable<Category[]> {                    // Lấy danh mục dạng cây (có parent-child)
        return this.http.get<Category[]>(`${this.apiUrl}/tree`);
    }

    getCategory(id: number): Observable<Category> {                  // Lấy chi tiết 1 danh mục
        return this.http.get<Category>(`${this.apiUrl}/${id}`);
    }

    // Admin methods
    createCategory(category: Partial<Category>): Observable<Category> {   // Tạo danh mục mới
        return this.http.post<Category>(this.apiUrl, category);
    }

    updateCategory(id: number, category: Partial<Category>): Observable<Category> {  // Cập nhật
        return this.http.patch<Category>(`${this.apiUrl}/${id}`, category);
    }

    deleteCategory(id: number): Observable<void> {                   // Xóa danh mục
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
