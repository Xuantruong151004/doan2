import { ProductService } from './product.service';
import { CreateProductDto, UpdateProductDto, QueryProductDto } from './dto/product.dto';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    findAll(query: QueryProductDto): Promise<{
        data: import("../../entities").Product[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getFeatured(limit?: number): Promise<import("../../entities").Product[]>;
    findOne(id: number): Promise<import("../../entities").Product>;
    findBySlug(slug: string): Promise<import("../../entities").Product>;
    create(createProductDto: CreateProductDto): Promise<import("../../entities").Product>;
    update(id: number, updateProductDto: UpdateProductDto): Promise<import("../../entities").Product>;
    remove(id: number): Promise<void>;
    updateStock(id: number, quantity: number): Promise<import("../../entities").Product>;
}
