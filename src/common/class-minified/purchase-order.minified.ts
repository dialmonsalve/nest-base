import { IsString } from 'class-validator';

export default class PurchaseOrderMinified {
  @IsString() id!: number;
  @IsString() name!: string;
  @IsString() contactName!: string | null;
  @IsString() phone!: string | null;
}
