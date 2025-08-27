/* Address utilities */

export const validatePostalCode = (postalCode: string, countryCode: string): boolean => {
  const postalCodeRegexes: Record<string, RegExp> = {
    'US': /^\d{5}(-\d{4})?$/,
    'CA': /^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/
  };
  const regex = postalCodeRegexes[countryCode];
  return regex ? regex.test(postalCode) : false;
};

export const formatAddress = (address: { street: string, city: string, state: string, postalCode: string }): string => {
  return `${address.street}, ${address.city}, ${address.state} ${address.postalCode}`;
};