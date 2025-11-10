
export const formatNumber = (value: number) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    // For non-finite numbers, fall back to built-in string conversion
    return String(value);
  }

  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(
    value
  );
};
