import { IntersectionType } from '@nestjs/mapped-types';

import { BasePaginateDto } from '@cPaginate/base-paginate.dto';
import { BaseQueryDto } from '@cDto/base-query.dto';
import { OrderUserSortDto } from './order-user-sort.dto';

export class PaginateUserDto extends IntersectionType(
  BasePaginateDto,
  BaseQueryDto,
  OrderUserSortDto
) {}