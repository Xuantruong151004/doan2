import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, of } from 'rxjs';
import { environment } from '@environments/environment';
import { WishlistItem } from '../models';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class WishlistService {
    private readonly apiUrl = `${environment.apiUrl}/wishlist`;
    private _items = signal<WishlistItem[]>([]);
    private _wishlistIds = signal<Set<number>>(new Set());

    items = computed(() => this._items());
    count = computed(() => this._items().length);

    constructor(private http: HttpClient, private authService: AuthService) {
        if (this.authService.isLoggedIn()) {
            this.loadWishlist();
        }
    }

    loadWishlist(): void {
        if (!this.authService.isLoggedIn()) return;
        // Backend trả về { data: [...], meta: {...} }
        this.http.get<{ data: WishlistItem[]; meta?: any }>(
            `${this.apiUrl}?limit=100`
        ).pipe(
            catchError(() => of({ data: [] }))
        ).subscribe(res => {
            const items = res.data || [];
            this._items.set(items);
            this._wishlistIds.set(new Set(items.map((w: WishlistItem) => w.product?.id).filter(Boolean)));
        });
    }

    isInWishlist(productId: number): boolean {
        return this._wishlistIds().has(productId);
    }

    // Backend: POST /wishlist/:productId/toggle
    toggle(productId: number): Observable<{ isInWishlist: boolean; message: string }> {
        return this.http.post<{ isInWishlist: boolean; message: string }>(
            `${this.apiUrl}/${productId}/toggle`, {}
        ).pipe(
            tap(res => {
                if (res.isInWishlist) {
                    this._wishlistIds.update(s => new Set([...s, productId]));
                } else {
                    this._wishlistIds.update(s => { const n = new Set(s); n.delete(productId); return n; });
                }
                // Reload để cập nhật danh sách đầy đủ
                this.loadWishlist();
            }),
            catchError(err => {
                console.error('Toggle wishlist error:', err);
                return of({ isInWishlist: false, message: 'Lỗi' });
            })
        );
    }

    // Backend: DELETE /wishlist/:productId
    remove(productId: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${productId}`).pipe(
            tap(() => {
                this._items.update(list => list.filter(w => w.product?.id !== productId));
                this._wishlistIds.update(s => { const n = new Set(s); n.delete(productId); return n; });
            }),
            catchError(err => {
                console.error('Remove wishlist error:', err);
                return of(null);
            })
        );
    }
}
