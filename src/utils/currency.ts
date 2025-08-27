export function formatCurrency(value: number, currency: string = 'USD', locale: string = 'en-US'): string {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
  } catch (error) {
    console.error('Error formatting currency:', error);
    return '';
  }
}