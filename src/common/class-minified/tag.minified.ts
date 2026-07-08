import { IsInt, IsString } from 'class-validator';

export default class TagMinified {
  @IsInt() id!: number;
  @IsString() name!: string;
  @IsString() slug!: string;
}
