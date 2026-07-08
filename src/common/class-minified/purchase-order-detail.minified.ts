import { Type } from 'class-transformer';
import { IsInt, IsOptional, ValidateNested } from 'class-validator';

import ProductMinified from './product.minified';

export default class PurchaseOrderDetailMinified {
  @IsInt() id!: number;
  @IsInt() quantity!: number;
  @IsOptional()
  @ValidateNested()
  @Type(() => ProductMinified)
  product!: ProductMinified | null;
}
