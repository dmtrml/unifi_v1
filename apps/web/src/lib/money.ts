const FX_RATES: Record<string, number> = {
  USD: 1,
  ARS: 0.0011,
  BRL: 0.18,
};

export const getFxRate = (currency: string) => FX_RATES[currency] ?? 1;

export const toUsd = (amount: number, currency: string) => amount * getFxRate(currency);

export const localeForCurrency = (currency: string) =>
  currency === 'ARS' ? 'es-AR' : 'en-US';
