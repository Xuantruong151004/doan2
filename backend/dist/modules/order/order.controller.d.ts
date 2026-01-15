import { OrderService } from './order.service';
import { OrderSchedulerService } from './order-scheduler.service';
import { CreateOrderDto, UpdateOrderStatusDto, QueryOrderDto } from './dto/order.dto';
export declare class OrderController {
    private readonly orderService;
    private readonly orderSchedulerService;
    constructor(orderService: OrderService, orderSchedulerService: OrderSchedulerService);
    create(req: any, createOrderDto: CreateOrderDto): Promise<import("../../entities").Order>;
    getMyOrders(req: any): Promise<import("../../entities").Order[]>;
    findOne(id: number): Promise<import("../../entities").Order>;
    cancelOrder(id: number, req: any): Promise<import("../../entities").Order>;
    findAll(query: QueryOrderDto): Promise<{
        data: import("../../entities").Order[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    updateStatus(id: number, updateDto: UpdateOrderStatusDto): Promise<import("../../entities").Order>;
    triggerAutoProgress(): Promise<void>;
    progressAllNow(): Promise<{
        message: string;
    }>;
}
