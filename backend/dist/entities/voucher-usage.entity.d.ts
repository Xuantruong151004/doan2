import { Voucher } from './voucher.entity';
import { User } from './user.entity';
import { Order } from './order.entity';
export declare class VoucherUsage {
    id: number;
    voucherId: number;
    voucher: Voucher;
    userId: number;
    user: User;
    orderId: number;
    order: Order;
    discountAmount: number;
    usedAt: Date;
}
