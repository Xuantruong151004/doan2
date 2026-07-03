import { IsArray, IsNumber, ArrayMinSize, ArrayMaxSize } from 'class-validator';

export class CompareProductsDto {
    @IsArray()
    @IsNumber({}, { each: true })
    @ArrayMinSize(2)
    @ArrayMaxSize(4)
    productIds: number[];
}
