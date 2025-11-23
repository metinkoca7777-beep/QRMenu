import { Controller, Get, Param, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CdnService } from './cdn.service';

@Controller()
export class CdnController {
  constructor(private readonly service: CdnService) {}

  @Post('upload/image')
  @UseInterceptors(FileInterceptor('file'))
  upload(@UploadedFile() file: Express.Multer.File) {
    return this.service.save(file);
  }

  @Get('cdn/:restaurantId/:image')
  serve(@Param('restaurantId') restaurantId: string, @Param('image') image: string) {
    return this.service.serve(restaurantId, image);
  }
}
