import { IsNumber, IsString } from 'class-validator';

export default class BrandMinified {
  @IsNumber() id!: number;
  @IsString() name!: string;
}
