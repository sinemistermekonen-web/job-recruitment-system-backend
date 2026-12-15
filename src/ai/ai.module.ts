
import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { JobListingsModule } from '../job-listings/job-listings.module';

@Module({
  imports: [JobListingsModule],
  providers: [AiService],
  controllers: [AiController],
})
export class AiModule {}
