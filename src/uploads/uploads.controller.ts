import { ApiBearerAuth , ApiConsumes, ApiBody } from '@nestjs/swagger';
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  Request,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadsService } from './uploads.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user.role.enum';


@ApiBearerAuth()
@Controller('uploads')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  @Post('cv')
  @Roles(UserRole.APPLICANT)
  @ApiConsumes('multipart/form-data')
@ApiBody({
  schema: {
    type: 'object',
    properties: {
      cv: {
        type: 'string',
        format: 'binary',
      },
    },
    required: ['cv'],
  },
})
  @UseInterceptors(
    FileInterceptor('cv', {
      limits: {
        fileSize: 5 * 1024 * 1024,
      },
    }),
  )
  uploadCv(
    @UploadedFile() file: Express.Multer.File,
    @Request() req: any,
  ) {
    if (!file) {
      throw new BadRequestException('Please upload a CV');
    }

    return this.uploadsService.saveCv(
      file,
      req.user.userId,
    );
  }
}
