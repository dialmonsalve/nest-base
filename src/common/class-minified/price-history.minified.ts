import { Transform, Type } from 'class-transformer';
import { IsNumber } from 'class-validator';

export default class PriceHistoryMinified {
  @Transform(({ value }) => {
    if (!value) return null;
    return value.toNumber?.() ?? Number(value);
  })
  @Type(() => Number)
  @IsNumber()
  price!: number | null;
}
