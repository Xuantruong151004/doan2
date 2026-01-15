import { Order } from './order.entity';
import { Product } from './product.entity';
export declare class OrderItem {
    id: number;
    orderId: number;
    order: Order;
    productId: number;
    product: Product;
    productName: string;
    productSku: string;
    productImage: string;
    unitPrice: number;
    quantity: number;
    subtotal: number;
    createdAt: Date;
}
