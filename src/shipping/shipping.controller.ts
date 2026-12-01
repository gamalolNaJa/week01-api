import { Controller, Get, Query, BadRequestException } from '@nestjs/common';

import { ShippingService,basefee} from './shipping.service.js';


@Controller('shipping')

export class  ShippingController {

  constructor(private readonly shippingService: ShippingService) { }
  @Get()
  convert(@Query('weight') weight?: string,
    @Query('zone') zone?: string,
  ) {

    const numweight = Number(weight);



    if (weight === undefined || weight === '' || numweight <= 0 || Number.isNaN(numweight)) {

      throw new BadRequestException('weight ต้องเป็นตัวเลข');
    }
    if ( !zone || zone.trim() === ''|| !Number.isNaN(Number((zone))) ) {
      throw new BadRequestException('zone ต้องเป็นตัวอักษร');
    }
    return { weight : numweight, zone, baseFee: basefee( numweight ),zoneFee: this.shippingService.getZoneFee(zone),total: this.shippingService.convert(numweight, zone) };
  }
}
