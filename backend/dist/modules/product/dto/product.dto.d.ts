export declare class CreateProductDto {
    name: string;
    description?: string;
    price: number;
    salePrice?: number;
    costPrice?: number;
    sku?: string;
    stockQuantity?: number;
    lowStockThreshold?: number;
    brand?: string;
    model?: string;
    color?: string;
    storage?: string;
    ram?: string;
    imageUrl?: string;
    gallery?: string[];
    specifications?: Record<string, any>;
    categoryId?: number;
    isActive?: boolean;
    isFeatured?: boolean;
    metaTitle?: string;
    metaDescription?: string;
}
export declare class UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    salePrice?: number;
    costPrice?: number;
    sku?: string;
    stockQuantity?: number;
    lowStockThreshold?: number;
    brand?: string;
    model?: string;
    color?: string;
    storage?: string;
    ram?: string;
    imageUrl?: string;
    gallery?: string[];
    specifications?: Record<string, any>;
    categoryId?: number;
    isActive?: boolean;
    isFeatured?: boolean;
    metaTitle?: string;
    metaDescription?: string;
}
export declare class QueryProductDto {
    page?: number;
    limit?: number;
    search?: string;
    categoryId?: number;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    isActive?: boolean;
    isFeatured?: boolean;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}
