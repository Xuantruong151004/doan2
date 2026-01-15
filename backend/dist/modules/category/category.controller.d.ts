import { CategoryService } from './category.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
export declare class CategoryController {
    private readonly categoryService;
    constructor(categoryService: CategoryService);
    findAll(): Promise<import("../../entities").Category[]>;
    findAllWithHierarchy(): Promise<import("../../entities").Category[]>;
    findOne(id: number): Promise<import("../../entities").Category>;
    create(createCategoryDto: CreateCategoryDto): Promise<import("../../entities").Category>;
    update(id: number, updateCategoryDto: UpdateCategoryDto): Promise<import("../../entities").Category>;
    remove(id: number): Promise<void>;
}
