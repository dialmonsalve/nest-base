import {
  IsEmail,
  IsString,
  MinLength,
  ValidateNested,
  Matches,
  IsDefined,
  IsNotEmptyObject,
  IsBoolean,
  IsOptional,
  IsArray,
  IsInt,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateProfileDto } from '../../profile/dto/create-profile.dto';

import { i18nValidationMessage } from 'nestjs-i18n';

export class CreateUserDto {
  @IsString({ message: i18nValidationMessage('user.USERNAME_STRING') })
  @MinLength(3, {
    message: i18nValidationMessage('user.USERNAME_LONGER'),
  })
  @Matches(/^\S+$/, {
    message: i18nValidationMessage('user.USERNAME_NON_WHITE_SPACE'),
  })
  username!: string;

  @IsEmail({}, { message: i18nValidationMessage('user.EMAIL') })
  email!: string;

  @IsString({ message: i18nValidationMessage('user.PASSWORD_STRING') })
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @Matches(
    /^(?=(?:.*[a-zA-Z]){3,})(?=(?:.*\d){3,})(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).*$/,
    {
      message: i18nValidationMessage('user.PASSWORD_WEAK'),
    }
  )
  password!: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsDefined({ message: i18nValidationMessage('user.PROFILE_REQUIRED') })
  @IsNotEmptyObject(
    {},
    { message: i18nValidationMessage('user.PROFILE_EMPTY') }
  )
  @ValidateNested()
  @Type(() => CreateProfileDto)
  profile!: CreateProfileDto;

  @IsOptional()
  @IsArray({ message: i18nValidationMessage('user.PERMISSIONS_ARRAY') })
  @IsInt({ each: true, message: i18nValidationMessage('user.PERMISSIONS_INT') })
  permissions?: number[];
}
