import { Type } from 'class-transformer';

import  ProductMinified  from './product.minified';
import  SerialMinified  from './serial.minified.minified';

export default class InventoryItemWithSerialMinified {
  @Type(() => ProductMinified)
  product!: ProductMinified;
  @Type(() => SerialMinified)
  serials!: SerialMinified[];
}
