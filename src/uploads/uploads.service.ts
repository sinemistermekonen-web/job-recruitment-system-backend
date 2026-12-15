import {
  Injectable,
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';

import { mkdir, writeFile } from 'fs/promises';
import { join, extname } from 'path';
import { randomUUID } from 'crypto';
import sharp from 'sharp';
import { promises as fs } from 'fs';
import * as path from 'path';

@Injectable()
export class UploadsService {
  private readonly uploadPath = join(process.cwd(), 'uploads');

  // Save an applicant's CV
  async saveCv(file: Express.Multer.File, userId: string) {
    if (!file) {
      throw new BadRequestException('CV file is required');
    }

   let extension: string;

if (file.mimetype === 'application/pdf') {
  extension = '.pdf';
} else if (
  file.mimetype ===
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
) {
  extension = '.docx';
} else {
  throw new BadRequestException(
    'Only PDF and DOCX files are allowed',
  );
}
    const directory = join(this.uploadPath, 'cvs');
    await mkdir(directory, { recursive: true });

    const filename = `${userId}-${randomUUID()}${extension}`;

    await writeFile(join(directory, filename), file.buffer);

    return {
      message: 'CV uploaded successfully',
      filename,
    };
  }
  async readCv(filename: string, userId: string) {
  // 1. Prevent someone from using a path outside the CV folder
  if (!filename || path.basename(filename) !== filename) {
    throw new BadRequestException('Invalid CV filename');
  }

  // 2. Verify that this CV belongs to the requesting user
  if (!filename.startsWith(`${userId}-`)) {
    throw new ForbiddenException(
      'You are not allowed to access this CV',
    );
  }

  // 3. Get the file extension
  const extension = path.extname(filename).toLowerCase();

  // 4. Determine the file MIME type
  let mimetype: string;

  if (extension === '.pdf') {
    mimetype = 'application/pdf';
  } else if (extension === '.docx') {
    mimetype =
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  } else {
    throw new BadRequestException('Unsupported CV file type');
  }

  // 5. Locate the saved CV
  const filePath = path.join(
    process.cwd(),
    'uploads',
    'cvs',
    filename,
  );

  // 6. Read the actual file
  let buffer: Buffer;

  try {
    buffer = await fs.readFile(filePath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      throw new NotFoundException('CV file not found');
    }

    throw error;
  }

  // 7. Return the information needed by the AI service
  return {
    buffer,
    mimetype,
    size: buffer.length,
  };
}

  // Resize and save a profile picture as WebP
  async saveProfilePicture(
    file: Express.Multer.File,
    userId: string,
  ) {
    if (!file) {
      throw new BadRequestException('Profile picture is required');
    }

    const directory = join(this.uploadPath, 'profile-pictures');
    await mkdir(directory, { recursive: true });

    const filename = `${userId}-${randomUUID()}.webp`;

    await sharp(file.buffer)
      .rotate()
      .resize(500, 500, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toFile(join(directory, filename));

    return {
      message: 'Profile picture uploaded successfully',
      filename,
    };
  }
}