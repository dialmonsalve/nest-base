import { Global, Module } from '@nestjs/common';
import { PrismaService } from './database/prisma.service';
import { PaginateModule } from './paginate/paginate.module';
import { EncryptionService } from './services/encryption.service';
import { IdGeneratorService } from './services/id-generator.service';
import { CryptoService } from './services/crypto.service';

@Global()
@Module({
  providers: [
    CryptoService,
    EncryptionService,
    IdGeneratorService,
    PrismaService,
  ],
  exports: [
    CryptoService,
    EncryptionService,
    IdGeneratorService,
    PrismaService,
  ],
  imports: [PaginateModule],
})
export class PrismaModule {}
