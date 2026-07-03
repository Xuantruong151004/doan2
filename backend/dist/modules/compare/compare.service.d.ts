import { Repository } from 'typeorm';
import { Product } from '../../entities/product.entity';
export declare class CompareService {
    private productRepository;
    constructor(productRepository: Repository<Product>);
    compareProducts(productIds: number[]): Promise<{
        products: {
            id: number;
            name: string;
            slug: string;
            imageUrl: string;
            price: number;
            salePrice: number;
            brand: string;
            model: string;
            color: string;
            storage: string;
            ram: string;
            category: string;
            specifications: Record<string, any>;
            rating: number;
            reviewCount: number;
        }[];
        comparisonTable: {
            specName: string;
            values: {
                productId: number;
                value: any;
            }[];
        }[];
        commonSpecs: string[];
    }>;
}
