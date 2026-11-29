import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class FineService {
  private readonly rateMap: Record<string, number> = {
    general: 5,
    reserve: 20,
    reference: 50,
  };

  getRate(type: string): number {
    const normalizedType = type.trim().toLowerCase();

    if (!(normalizedType in this.rateMap)) {
      throw new BadRequestException(
        `type "${type}" ไม่ถูกต้อง รองรับเฉพาะ: ${Object.keys(this.rateMap).join(', ')}`,
      );
    }

    return this.rateMap[normalizedType];
  }

  calculateFine(days: number, type: string) {
    const normalizedType = type.trim().toLowerCase();
    const rate = this.getRate(normalizedType);
    const chargeableDays = Math.max(0, days - 3);
    const rawTotal = chargeableDays * rate;
    const total = Math.min(rawTotal, 500);

    return {
      days,
      type: normalizedType,
      chargeableDays,
      rate,
      total,
    };
  }
}