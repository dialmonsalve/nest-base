import { Type } from 'class-transformer';
import { IsOptional, IsPositive, Min, IsInt } from 'class-validator';

export class BasePaginateDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  page?: number = 1;

  @IsOptional()
  @IsInt()
  @IsPositive()
  @Type(() => Number)
  limit?: number = 10;
}
