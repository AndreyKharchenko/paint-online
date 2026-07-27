import { Body, Controller, Get, HttpException, HttpStatus, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';
import type { CreateImageDto } from './dto/image.dto';

@Controller('api/image')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  async getImage(@Query('id') sessionid: string) {
    try {
      return await this.appService.getImage(sessionid);
    } catch (error) {
      throw new HttpException('Internal Server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post()
  async createImage(@Body() createImageDto: CreateImageDto, @Query('id') sessionid: string) {
    try {
      return await this.appService.createImage(createImageDto, sessionid);
    } catch (error) {
      throw new HttpException('Internal Server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
