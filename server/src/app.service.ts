import { Injectable } from '@nestjs/common';
import { CreateImageDto } from './dto/image.dto';
import { writeFile, readFile } from 'fs/promises';
import { readFileSync } from 'fs';
import { join } from 'path';

@Injectable()
export class AppService {
  async getImage(sessionid: string) {
    const filename = `${sessionid}.jpg`;
    const filePath = join(__dirname, '..', 'files', filename);
    const file = readFileSync(filePath);
    const img = 'data:image/png;base64,' + file.toString('base64'); // преобразуем файл к формату base64
    return { img: img };
  }

  async createImage(createImageDto: CreateImageDto, sessionid: string) {
    const data = createImageDto?.img?.replace('data:image/png;base64,', '');
    const filename = `${sessionid}.jpg`;
    const filePath = join(__dirname, '..', 'files', filename);
    await writeFile(filePath, data, 'base64');
    return filePath;
  }
}
