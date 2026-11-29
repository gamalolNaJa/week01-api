import { Injectable, BadRequestException } from '@nestjs/common';

export function basefee(numweight: number): number {
  if (numweight <= 1) {
    return 50;
  }

  const extraKg = Math.ceil(numweight - 1);
  return 50 + extraKg * 18;
}

@Injectable()
export class ShippingService {
  private readonly zoneFeeMap: Record<string, number> = {
    bangkok: 0,
    north: 10,
    south: 25,
  };

  getZoneFee(zone: string): number {
    const normalizedZone = zone.trim().toLowerCase();

    if (!(normalizedZone in this.zoneFeeMap)) {
      throw new BadRequestException(
        `zone "${zone}" ไม่ถูกต้อง รองรับเฉพาะ: ${Object.keys(this.zoneFeeMap).join(', ')}`,
      );
    }

    return this.zoneFeeMap[normalizedZone];
  }

  convert(numweight: number, zone: string): number {
    return basefee(numweight) + this.getZoneFee(zone);
  }
}
