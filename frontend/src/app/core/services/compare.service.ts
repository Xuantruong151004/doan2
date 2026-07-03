import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { Product } from '../models';

export interface CompareResult {
    products: any[];
    comparisonTable: { specName: string; values: { productId: number; value: any }[] }[];
    commonSpecs: string[];
}

@Injectable({ providedIn: 'root' })
export class CompareService {
    private readonly apiUrl = `${environment.apiUrl}/compare`;
    private _compareList = signal<Product[]>([]);

    compareList = computed(() => this._compareList());
    count = computed(() => this._compareList().length);

    addToCompare(product: Product): boolean {
        const list = this._compareList();
        if (list.length >= 4) return false; // max 4
        if (list.some(p => p.id === product.id)) return false; // đã có
        this._compareList.update(l => [...l, product]);
        return true;
    }

    removeFromCompare(productId: number): void {
        this._compareList.update(l => l.filter(p => p.id !== productId));
    }

    isInCompare(productId: number): boolean {
        return this._compareList().some(p => p.id === productId);
    }

    clearCompare(): void {
        this._compareList.set([]);
    }

    getComparison(productIds: number[]): Observable<CompareResult> {
        return this.http.post<CompareResult>(this.apiUrl, { productIds });
    }

    constructor(private http: HttpClient) {}
}
