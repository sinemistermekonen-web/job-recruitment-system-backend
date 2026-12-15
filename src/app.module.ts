
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { JobListingsModule } from './job-listings/job-listings.module';
import { ApplicationsModule } from './applications/applications.module';
import { MailModule } from './mail/mail.module';
import { UploadsModule } from './uploads/uploads.module';
import { EmailQueueModule } from './email-queue/email-queue.module';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        // Application
        PORT: Joi.number().default(3000),

        // Authentication
        JWT_SECRET: Joi.string().min(32).required(),
        JWT_EXPIRES_IN: Joi.string().default('15m'),

        // Email
        MAIL_HOST: Joi.string().required(),
        MAIL_PORT: Joi.number().default(587),
        MAIL_USER: Joi.string().required(),
        MAIL_PASSWORD: Joi.string().required(),
        MAIL_FROM: Joi.string().optional(),

        // Redis
        REDIS_HOST: Joi.string().required(),
        REDIS_PORT: Joi.number().default(6379),
        REDIS_USERNAME: Joi.string().allow('').optional(),
        REDIS_PASSWORD: Joi.string().required(),

        // OpenAI
        OPENAI_API_KEY: Joi.string().required(),
        OPENAI_MODEL: Joi.string().required(),
      }),
    }),

    AuthModule,
    UsersModule,
    JobListingsModule,
    ApplicationsModule,
    MailModule,
    UploadsModule,
    EmailQueueModule,
    AiModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
