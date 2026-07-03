// Product Model
export interface Product {
    id: number;
    name: string;
    slug: string;
    description?: string;
    price: number;
    salePrice?: number;
    costPrice?: number;
    sku?: string;
    stockQuantity: number;
    lowStockThreshold: number;
    brand?: string;
    model?: string;
    color?: string;
    storage?: string;
    ram?: string;
    imageUrl?: string;
    gallery?: string[];
    specifications?: Record<string, any>;
    categoryId?: number;
    category?: Category;
    isActive: boolean;
    isFeatured: boolean;
    metaTitle?: string;
    metaDescription?: string;
    reviews?: Review[];
    createdAt: Date;
    updatedAt: Date;
}

// Category Model
export interface Category {
    id: number;
    name: string;
    description?: string;
    imageUrl?: string;
    parentId?: number;
    parent?: Category;
    children?: Category[];
    isActive: boolean;
    products?: Product[];
    createdAt: Date;
    updatedAt: Date;
}

// User Model
export interface User {
    id: number;
    email: string;
    fullName: string;
    phone?: string;
    avatarUrl?: string;
    address?: string;
    city?: string;
    district?: string;
    ward?: string;
    customerType: 'regular' | 'silver' | 'gold' | 'platinum';
    loyaltyPoints: number;
    totalSpent: number;
    isActive: boolean;
    createdAt: Date;
}

// Order Model
export interface Order {
    id: number;
    orderCode: string;
    userId: number;
    user?: User;
    subtotal: number;
    discountAmount: number;
    shippingFee: number;
    totalAmount: number;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    paidAt?: Date;
    shippingName: string;
    shippingPhone: string;
    shippingAddress: string;
    shippingCity?: string;
    shippingDistrict?: string;
    shippingWard?: string;
    notes?: string;
    orderItems: OrderItem[];
    createdAt: Date;
    updatedAt: Date;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipping' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentMethod = 'cod' | 'bank_transfer' | 'credit_card' | 'e_wallet';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

// Order Item Model
export interface OrderItem {
    id: number;
    orderId: number;
    productId: number;
    product?: Product;
    productName: string;
    productSku?: string;
    productImage?: string;
    unitPrice: number;
    quantity: number;
    subtotal: number;
}

// Review Model
export interface Review {
    id: number;
    productId: number;
    userId: number;
    user?: User;
    orderId?: number;
    rating: number;
    title?: string;
    comment?: string;
    images?: string[];
    isApproved: boolean;
    isVerifiedPurchase: boolean;
    adminResponse?: string;
    respondedAt?: Date;
    createdAt: Date;
}

// Cart Model
export interface CartItem {
    product: Product;
    quantity: number;
}

// Auth Response
export interface AuthResponse {
    message: string;
    user?: User;
    admin?: any;
    accessToken: string;
}

// Voucher Model
export type VoucherType = 'percentage' | 'fixed_amount' | 'free_shipping';

export interface Voucher {
    id: number;
    code: string;
    name: string;
    description?: string;
    type: VoucherType;
    value: number;
    minOrderAmount: number;
    maxDiscountAmount?: number;
    usageLimit: number;
    usedCount: number;
    userUsageLimit: number;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
    applicableCategories?: number[];
    applicableProducts?: number[];
    userRemainingUsage?: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface VoucherValidation {
    valid: boolean;
    voucher: {
        id: number;
        code: string;
        name: string;
        type: VoucherType;
        value: number;
    };
    discountAmount: number;
    message: string;
}

// API Response
export interface ApiResponse<T> {
    data: T;
    meta?: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

// Wishlist Model
export interface WishlistItem {
    id: number;
    product: Product;         // TypeORM relation - luôn có sau khi load
    addedAt: Date;
}

// Payment Transaction Model
export interface PaymentTransaction {
    id: number;
    orderId: number;
    orderCode?: string;
    provider: 'vnpay' | 'momo' | 'bank_transfer' | 'cod';
    amount: number;
    status: 'pending' | 'success' | 'failed' | 'refunded';
    transactionId?: string;
    paymentUrl?: string;
    paidAt?: Date;
    createdAt: Date;
}

// Admin User Model
export interface AdminUser {
    id: number;
    email: string;
    fullName: string;
    roleId?: number;
    role?: Role;
    isActive: boolean;
    lastLoginAt?: Date;
    createdAt: Date;
}

// Role Model
export interface Role {
    id: number;
    name: string;
    description?: string;
    permissions?: Permission[];
    createdAt: Date;
}

// Permission Model
export interface Permission {
    id: number;
    resource: string;
    action: string;
    description?: string;
}

