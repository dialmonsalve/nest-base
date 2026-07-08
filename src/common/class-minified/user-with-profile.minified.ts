import { Type } from 'class-transformer';
import { IsString } from 'class-validator';

import  ProfileMinified  from './profile.minified';

export default class UserMinifiedWithProfile {
  @IsString() id!: string;
  @IsString() username!: string;
  @IsString() email!: string;
  @Type(() => ProfileMinified)
  profile!: ProfileMinified | null;
}
