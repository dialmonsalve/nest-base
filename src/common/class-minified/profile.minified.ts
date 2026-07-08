import { IsString } from 'class-validator';

export default class ProfileMinified {
  @IsString() name!: string;
  @IsString() lastName!: string;
}
