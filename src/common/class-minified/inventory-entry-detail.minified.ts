
import { IsInt, IsString } from 'class-validator';
import  ProductMinified  from './product.minified';

export default class InventoryEntryDetailMinified {
  @IsString() id!: number;
  product!: ProductMinified | null;
  @IsInt()
  receivedQuantity!: number;
  @IsInt()
  purchaseOrderDetailId!: number | null;
}