// import { Type } from 'class-transformer';
// import { IsEnum } from 'class-validator';
// import { TransferStatus } from '../database/generated/prisma/enums';

// import  UserMinified  from './user.minified';
// import  WarehouseMinified  from './warehouse.minified';

// export default class TransferMinified {
//   @IsEnum(TransferStatus) status!: TransferStatus;
//   @Type(() => WarehouseMinified)
//   toWarehouse!: WarehouseMinified;
//   @Type(() => WarehouseMinified)
//   fromWarehouse!: WarehouseMinified;
//   @Type(() => UserMinified)
//   rejectedBy!: UserMinified | null;
// }
