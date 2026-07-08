import { IsInt, IsString } from 'class-validator';

export default class MovementTypeMinified {
  @IsString() code!: string;
  @IsInt() effect!: string;
}
