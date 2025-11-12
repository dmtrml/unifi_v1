export const formatCurrency = (
  value: number,
  currency = 'USD',
  locale = 'en-US',
  options?: Intl.NumberFormatOptions,
) =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
    ...options,
  }).format(value);

export const formatDate = (isoDate: string, locale = 'en-US') =>
  new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
  }).format(new Date(isoDate));
