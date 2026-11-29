import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class ElectricityService {
  private readonly serviceChargeMap: Record<string, number> = {
    residential: 40,
    business: 90,
  };

  getServiceCharge(type: string): number {
    const normalizedType = type.trim().toLowerCase();

    if (!(normalizedType in this.serviceChargeMap)) {
      throw new BadRequestException(
        `type "${type}" ไม่ถูกต้อง รองรับเฉพาะ: ${Object.keys(this.serviceChargeMap).join(', ')}`,
      );
    }

    return this.serviceChargeMap[normalizedType];
  }

  calculateEnergyCharge(units: number): number {
    const firstTierUnits = Math.min(units, 150);
    const secondTierUnits = Math.max(0, units - 150);
    return firstTierUnits * 3 + secondTierUnits * 4;
  }

  calculateElectricity(units: number, type: string) {
    const normalizedType = type.trim().toLowerCase();
    const energyCharge = this.calculateEnergyCharge(units);
    const serviceCharge = this.getServiceCharge(normalizedType);
    const total = energyCharge + serviceCharge;

    return {
      units,
      type: normalizedType,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}