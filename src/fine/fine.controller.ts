import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  getFine(
    @Query('days') days?: string,
    @Query('type') type?: string,
  ) {
    const numDays = Number(days);

    if (
      days === undefined ||
      days.trim() === '' ||
      Number.isNaN(numDays) ||
      !Number.isInteger(numDays) ||
      numDays < 0
    ) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    if (!type || type.trim() === '' || !Number.isNaN(Number(type))) {
      throw new BadRequestException('type ต้องเป็นตัวอักษร');
    }

    return this.fineService.calculateFine(numDays, type);
  }
}