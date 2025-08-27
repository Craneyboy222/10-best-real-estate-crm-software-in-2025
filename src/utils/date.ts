import { format, addDays, subDays } from 'date-fns';

export function addDaysToDate(date: Date, days: number): Date {
  try {
    return addDays(date, days);
  } catch (error) {
    console.error('Error adding days to date:', error);
    return new Date();
  }
}

export function subtractDaysFromDate(date: Date, days: number): Date {
  try {
    return subDays(date, days);
  } catch (error) {
    console.error('Error subtracting days from date:', error);
    return new Date();
  }
}