import { IsNumber, IsString } from 'class-validator';

export default class CategoryMinified {
  @IsNumber() id!: number;
  @IsString() name!: string;
}