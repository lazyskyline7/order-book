
export const formatNumber = (value: number, options?: Intl.NumberFormatOptions) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    // For non-finite numbers, fall back to built-in string conversion
    return String(value);
  }

  return new Intl.NumberFormat('en-US', options).format(
    value
  );
};
