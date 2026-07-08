import { IsString } from 'class-validator';

export default class UserMinified {
  @IsString() id!: string;
  @IsString() username!: string;
  @IsString() email!: string;
}
