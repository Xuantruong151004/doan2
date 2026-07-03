/**
 * NOTIFICATION SERVICE - Quản lý thông báo real-time
 * Chức năng: Kết nối WebSocket, nhận thông báo real-time, quản lý danh sách, đánh dấu đã đọc
 */
import { Injectable, signal, computed, effect, Injector, runInInjectionContext, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';
import { io, Socket } from 'socket.io-client';

import { environment } from '@environments/environment';
import { AuthService } from './auth.service';

export interface NotificationItem {
    id: number;
    userId: number;
    userType: string;
    type: string;
    title: string;
    message: string;
    data?: Record<string, any>;
    isRead: boolean;
    readAt?: Date;
    createdAt: Date;
}

export interface NotificationResponse {
    data: NotificationItem[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

@Injectable({
    providedIn: 'root',
})
export class NotificationService implements OnDestroy {
    private readonly apiUrl = `${environment.apiUrl}/notifications`;
    private socket: Socket | null = null;

    // State
    private notifications = signal<NotificationItem[]>([]);
    private _unreadCount = signal<number>(0);

    // Public computed
    items = computed(() => this.notifications());
    unreadCount = computed(() => this._unreadCount());
    hasUnread = computed(() => this._unreadCount() > 0);

    constructor(
        private http: HttpClient,
        private authService: AuthService,
        private injector: Injector,
    ) {
        runInInjectionContext(this.injector, () => {
            effect(() => {
                if (this.authService.isLoggedIn()) {
                    this.connect();
                    this.loadUnreadCount();
                    this.loadNotifications();
                } else {
                    this.disconnect();
                    this.notifications.set([]);
                    this._unreadCount.set(0);
                }
            }, { allowSignalWrites: true });
        });
    }

    ngOnDestroy(): void {
        this.disconnect();
    }

    /** Kết nối WebSocket */
    private connect(): void {
        if (this.socket?.connected) return;

        const baseUrl = environment.apiUrl.replace('/api', '');
        this.socket = io(`${baseUrl}/notifications`, {
            transports: ['websocket', 'polling'],
        });

        this.socket.on('connect', () => {
            const user = this.authService.user();
            if (user) {
                this.socket!.emit('joinRoom', {
                    userId: user.id,
                    userType: 'customer',
                });
            }
        });

        // Nhận thông báo real-time
        this.socket.on('notification', (data: any) => {
            const notification: NotificationItem = {
                id: data.id,
                userId: data.userId,
                userType: data.userType || 'customer',
                type: data.type,
                title: data.title,
                message: data.message,
                data: data.data,
                isRead: false,
                createdAt: new Date(data.createdAt),
            };

            // Thêm vào đầu danh sách
            this.notifications.update(list => [notification, ...list]);
            this._unreadCount.update(c => c + 1);
        });
    }

    /** Ngắt kết nối WebSocket */
    private disconnect(): void {
        if (this.socket) {
            const user = this.authService.user();
            if (user) {
                this.socket.emit('leaveRoom', {
                    userId: user.id,
                    userType: 'customer',
                });
            }
            this.socket.disconnect();
            this.socket = null;
        }
    }

    /** Lấy danh sách thông báo */
    loadNotifications(page: number = 1, limit: number = 20): void {
        this.http.get<NotificationResponse>(`${this.apiUrl}?page=${page}&limit=${limit}`).pipe(
            catchError(() => of({ data: [], meta: { total: 0, page: 1, limit: 20, totalPages: 1 } }))
        ).subscribe(res => {
            if (page === 1) {
                this.notifications.set(res.data);
            } else {
                this.notifications.update(list => [...list, ...res.data]);
            }
        });
    }

    /** Lấy số thông báo chưa đọc */
    private loadUnreadCount(): void {
        this.http.get<{ count: number }>(`${this.apiUrl}/unread-count`).pipe(
            catchError(() => of({ count: 0 }))
        ).subscribe(res => {
            this._unreadCount.set(res.count);
        });
    }

    /** Đánh dấu 1 thông báo đã đọc */
    markAsRead(id: number): Observable<NotificationItem> {
        return this.http.patch<NotificationItem>(`${this.apiUrl}/${id}/read`, {}).pipe(
            tap(() => {
                this.notifications.update(list =>
                    list.map(n => n.id === id ? { ...n, isRead: true, readAt: new Date() } : n)
                );
                this._unreadCount.update(c => Math.max(0, c - 1));
            })
        );
    }

    /** Đánh dấu tất cả đã đọc */
    markAllAsRead(): Observable<void> {
        return this.http.patch<void>(`${this.apiUrl}/read-all`, {}).pipe(
            tap(() => {
                this.notifications.update(list =>
                    list.map(n => ({ ...n, isRead: true, readAt: new Date() }))
                );
                this._unreadCount.set(0);
            })
        );
    }
}
