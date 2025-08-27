export function capitalizeFirstLetter(str: string): string {
  try {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  } catch (error) {
    console.error('Error capitalizing string:', error);
    return '';
  }
}

export function truncateString(str: string, num: number): string {
  try {
    if (str.length <= num) return str;
    return str.slice(0, num) + '...';
  } catch (error) {
    console.error('Error truncating string:', error);
    return '';
  }
}