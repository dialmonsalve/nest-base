import { IsInt, IsString } from 'class-validator';

export default class PermissionMinified {
  @IsInt() id!: number;
  @IsString() module!: string;
  @IsString() action!: string;
}

