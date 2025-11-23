import { Injectable } from '@nestjs/common';
import { join } from 'path';
import { v4 as uuid } from 'uuid';

@Injectable()
export class CdnService {
  save(file?: Express.Multer.File) {
    const filename = `${uuid()}.webp`;
    const url = `/cdn/demo/${filename}`;
    return { url, filename };
  }

  serve(restaurantId: string, image: string) {
    const path = join('storage', 'cdn', 'images', restaurantId, image);
    return { path };
  }
}
