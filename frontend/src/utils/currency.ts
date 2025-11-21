export function formatPenceToGBP(valueInPence: number): string {
  const pounds = valueInPence / 100;
  return pounds.toLocaleString('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}


