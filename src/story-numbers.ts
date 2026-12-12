export function formatStoryNumber(value: number, decimals: number): string {
  return value.toLocaleString("en-GB", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  });
}
