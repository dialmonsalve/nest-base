import { IsOptional, } from 'class-validator';
import { IsStrictBoolean } from '@cDecorators/is-strict-boolean.decorator';

export class IsActiveQueryDto {
  @IsOptional()
  @IsStrictBoolean()
  isActive?: boolean;
}