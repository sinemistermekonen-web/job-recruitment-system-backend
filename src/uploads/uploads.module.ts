import { Module } from '@nestjs/common';
import { UploadsController } from './uploads.controller';
import { UploadsService } from './uploads.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@Module({
  controllers: [UploadsController],
  providers: [UploadsService, JwtAuthGuard, RolesGuard],
   exports: [UploadsService]
})
export class UploadsModule {}