import { Transform, TransformFnParams } from 'class-transformer';
import { IsArray, IsEnum, ValidationOptions } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

/**
 * Decorator that transforms CSV to Array, validates that it is an array and an enum,
 * and dynamically injects the valid values ​​into the error message.
 */
export function IsEnumArray<TEnum extends Record<string, string>>(
  enumType: TEnum,
  validationOptions?: ValidationOptions
) {
  return function (target: any, propertyName: string) {
    const validTypes = Object.values(enumType).join(', ');
    Transform(({ value }: TransformFnParams) => {
      if (value == null) return [];
      if (Array.isArray(value)) return value;
      return String(value)
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean);
    })(target, propertyName);
    IsArray()(target, propertyName);
    IsEnum(enumType, {
      each: true,
      message: i18nValidationMessage('common.INVALID_ENUM_ARRAY', {
        args: { validTypes },
      }),
      ...validationOptions,
    })(target, propertyName);
  };
}
