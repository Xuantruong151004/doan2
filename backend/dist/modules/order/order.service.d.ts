import { Repository } from 'typeorm';
import { Order } from '../../entities/order.entity';
import { OrderItem } from '../../entities/order-item.entity';
import { Product } from '../../entities/product.entity';
import { User } from '../../entities/user.entity';
import { CreateOrderDto, UpdateOrderStatusDto, QueryOrderDto } from './dto/order.dto';
export declare class OrderService {
    private orderRepository;
    private orderItemRepository;
    private productRepository;
    private userRepository;
    constructor(orderRepository: Repository<Order>, orderItemRepository: Repository<OrderItem>, productRepository: Repository<Product>, userRepository: Repository<User>);
    create(userId: number, createOrderDto: CreateOrderDto): Promise<Order>;
    findAll(query: QueryOrderDto): Promise<{
        data: Order[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findByUser(userId: number): Promise<Order[]>;
    findOne(id: number): Promise<Order>;
    updateStatus(id: number, updateDto: UpdateOrderStatusDto): Promise<Order>;
    cancelOrder(id: number, userId?: number): Promise<Order>;
    private generateOrderCode;
}
