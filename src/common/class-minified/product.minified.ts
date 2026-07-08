import { IsInt, IsString } from 'class-validator';

export default class ProductMinified {
  @IsInt() id!: number;
  @IsString() name!: string;
  @IsString() slug!: string;
}
