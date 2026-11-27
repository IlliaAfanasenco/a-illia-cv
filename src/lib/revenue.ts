export const GERMANY_POPULATION = 84_000_000;

export function grossRevenue(subscribers: number, monthlyPrice: number) {
  const monthly = subscribers * monthlyPrice;
  return { monthly, annual: monthly * 12 };
}
