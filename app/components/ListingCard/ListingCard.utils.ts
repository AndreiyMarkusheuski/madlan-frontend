const currencyFormatter = new Intl.NumberFormat(
    'he-IL',
    {
      style: 'currency',
      currency: 'ILS',
      maximumFractionDigits: 0,
    },
  );
  
  const numberFormatter = new Intl.NumberFormat(
    'he-IL',
    {
      maximumFractionDigits: 1,
    },
  );
  
  export function formatPrice(value: number): string {
    return currencyFormatter.format(value);
  }
  
  export function formatNumber(value: number): string {
    return numberFormatter.format(value);
  }
  
  export function formatFloor(
    floor?: number | null,
  ): string {
    if (floor === null || floor === undefined) {
      return 'לא ידוע';
    }
  
    if (floor === 0) {
      return 'קרקע';
    }
  
    return String(floor);
  }