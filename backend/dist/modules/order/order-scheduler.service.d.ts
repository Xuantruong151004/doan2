import { Repository } from 'typeorm';
import { Order } from '../../entities/order.entity';
export declare class OrderSchedulerService {
    private orderRepository;
    private readonly logger;
    constructor(orderRepository: Repository<Order>);
    handleOrderStatusProgression(): Promise<void>;
    progressAllOrdersNow(): Promise<{
        message: string;
    }>;
}
