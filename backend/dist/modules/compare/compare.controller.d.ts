import { CompareService } from './compare.service';
import { CompareProductsDto } from './dto/compare.dto';
export declare class CompareController {
    private readonly compareService;
    constructor(compareService: CompareService);
    compareProducts(dto: CompareProductsDto): Promise<{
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
