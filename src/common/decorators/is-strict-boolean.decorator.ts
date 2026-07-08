import { Transform } from 'class-transformer';
import { IsBoolean, ValidationOptions } from 'class-validator';

export function IsStrictBoolean(validationOptions?: ValidationOptions) {
  return function (target: Object, propertyKey: string | symbol) {
    Transform(({ value }) => {
      if (typeof value === 'boolean') return value;
      if (value === 'true') return true;
      if (value === 'false') return false;

      return value;
    })(target, propertyKey);

    IsBoolean(validationOptions)(target, propertyKey);
  };
}
