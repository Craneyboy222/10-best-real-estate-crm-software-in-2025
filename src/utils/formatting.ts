import { format } from 'date-fns';

export function formatDate(date: Date, dateFormat: string = 'yyyy-MM-dd'): string {
  try {
    return format(date, dateFormat);
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
}

export function formatNumber(value: number, locale: string = 'en-US'): string {
  try {
    return new Intl.NumberFormat(locale).format(value);
  } catch (error) {
    console.error('Error formatting number:', error);
    return '';
  }
}