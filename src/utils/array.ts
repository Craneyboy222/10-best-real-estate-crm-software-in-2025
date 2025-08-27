export function removeDuplicates<T>(array: T[]): T[] {
  try {
    return Array.from(new Set(array));
  } catch (error) {
    console.error('Error removing duplicates from array:', error);
    return [];
  }
}

export function flattenArray<T>(arrays: T[][]): T[] {
  try {
    return arrays.reduce((acc, val) => acc.concat(val), []);
  } catch (error) {
    console.error('Error flattening array:', error);
    return [];
  }
}