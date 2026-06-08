export enum IconType {
  dorm = 'dorm',
  home = 'home',
  apartment = 'apartment',
  custom = 'custom',
}

export interface Location {
  id: string;
  name: string;
  iconType: IconType;
}

export type ItemFrequency = 'daily' | 'weekly';
export type ItemUnit = 'ml' | 'g' | 'pcs' | 'bottle';

export interface Item {
  id: string;
  name: string;
  locationId: string;
  imageUrl: string;
  totalVolume: number;
  unit: ItemUnit;
  dailyConsumption: number;
  frequency: ItemFrequency;
  openedDate: string;
  expirationDate: string;
  price: number;
  isWishlist: boolean;
}

export function calculateRemainingPercent(item: Item): number {
  const openedTime = Date.parse(item.openedDate);
  if (Number.isNaN(openedTime) || item.dailyConsumption <= 0 || item.totalVolume <= 0) {
    return 0;
  }

  const elapsedDays = Math.floor((Date.now() - openedTime) / (1000 * 60 * 60 * 24));
  const consumed = elapsedDays * item.dailyConsumption;
  const remaining = item.totalVolume - consumed;
  const percent = (remaining / item.totalVolume) * 100;

  if (percent <= 0) {
    return 0;
  }
  if (percent >= 100) {
    return 100;
  }

  return percent;
}
