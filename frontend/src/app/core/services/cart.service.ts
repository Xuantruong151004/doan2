import { Injectable, signal, computed, effect, Injector, runInInjectionContext } from '@angular/core';
import { Product, CartItem } from '../models';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root',
})
export class CartService {
    private items = signal<CartItem[]>([]);

    cartItems = computed(() => this.items());
    itemCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
    subtotal = computed(() =>
        this.items().reduce((sum, item) => {
            const price = item.product.salePrice || item.product.price;
            return sum + (price * item.quantity);
        }, 0)
    );

    // Buy Now feature - separate from cart
    private buyNowItem = signal<CartItem | null>(null);
    buyNowMode = computed(() => this.buyNowItem() !== null);
    getBuyNowItem = computed(() => this.buyNowItem());

    buyNowSubtotal = computed(() => {
        const item = this.buyNowItem();
        if (!item) return 0;
        const price = item.product.salePrice || item.product.price;
        return price * item.quantity;
    });

    constructor(
        private authService: AuthService,
        private injector: Injector,
    ) {
        // Load cart when auth state changes
        runInInjectionContext(this.injector, () => {
            effect(() => {
                const isLoggedIn = this.authService.isLoggedIn();
                if (isLoggedIn) {
                    this.loadFromStorage();
                } else {
                    this.items.set([]);
                }
            }, { allowSignalWrites: true });
        });

        // Auto-save to localStorage when cart changes
        runInInjectionContext(this.injector, () => {
            effect(() => {
                const currentItems = this.items();
                const storageKey = this.getStorageKey();
                if (storageKey && currentItems.length >= 0) {
                    localStorage.setItem(storageKey, JSON.stringify(currentItems));
                }
            });
        });
    }

    private getStorageKey(): string {
        const user = this.authService.user();
        return user ? `cart_${user.id}` : '';
    }

    private loadFromStorage(): void {
        const storageKey = this.getStorageKey();
        if (!storageKey) {
            this.items.set([]);
            return;
        }

        const stored = localStorage.getItem(storageKey);
        if (stored) {
            try {
                this.items.set(JSON.parse(stored));
            } catch {
                this.items.set([]);
            }
        } else {
            this.items.set([]);
        }
    }

    addToCart(product: Product, quantity: number = 1): boolean {
        // Check if user is logged in
        if (!this.authService.isLoggedIn()) {
            return false;
        }

        const currentItems = this.items();
        const existingIndex = currentItems.findIndex(item => item.product.id === product.id);

        if (existingIndex > -1) {
            const updated = [...currentItems];
            updated[existingIndex] = {
                ...updated[existingIndex],
                quantity: updated[existingIndex].quantity + quantity,
            };
            this.items.set(updated);
        } else {
            this.items.set([...currentItems, { product, quantity }]);
        }
        return true;
    }

    updateQuantity(productId: number, quantity: number): void {
        if (quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }

        const updated = this.items().map(item =>
            item.product.id === productId ? { ...item, quantity } : item
        );
        this.items.set(updated);
    }

    removeFromCart(productId: number): void {
        this.items.set(this.items().filter(item => item.product.id !== productId));
    }

    clearCart(): void {
        this.items.set([]);
    }

    isInCart(productId: number): boolean {
        return this.items().some(item => item.product.id === productId);
    }

    getItemQuantity(productId: number): number {
        const item = this.items().find(item => item.product.id === productId);
        return item?.quantity || 0;
    }

    isLoggedIn(): boolean {
        return this.authService.isLoggedIn();
    }

    // Buy Now methods
    setBuyNowItem(product: Product, quantity: number = 1): boolean {
        if (!this.authService.isLoggedIn()) {
            return false;
        }
        this.buyNowItem.set({ product, quantity });
        return true;
    }

    clearBuyNowItem(): void {
        this.buyNowItem.set(null);
    }
}
