import { Product } from './product.entity';
export declare class Category {
    id: number;
    name: string;
    description: string;
    imageUrl: string;
    parentId: number;
    parent: Category;
    children: Category[];
    isActive: boolean;
    products: Product[];
    createdAt: Date;
    updatedAt: Date;
}
