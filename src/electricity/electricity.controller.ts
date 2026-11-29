import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  getElectricity(
    @Query('units') units?: string,
    @Query('type') type?: string,
  ) {
    const numUnits = Number(units);

    if (
      units === undefined ||
      units.trim() === '' ||
      Number.isNaN(numUnits) ||
      !Number.isInteger(numUnits) ||
      numUnits < 0
    ) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    if (!type || type.trim() === '' || !Number.isNaN(Number(type))) {
      throw new BadRequestException('type ต้องเป็นตัวอักษร');
    }

    return this.electricityService.calculateElectricity(numUnits, type);
  }
}