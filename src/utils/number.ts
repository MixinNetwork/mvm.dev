import BigNumber from "bignumber.js";

export const add = (
  a: string | number | BigNumber,
  b: string | number | BigNumber,
) => {
  const ba = BigNumber.isBigNumber(a) ? a : BigNumber(a);
  const bb = BigNumber.isBigNumber(b) ? b : BigNumber(b);
  return ba.plus(bb);
};

export const mul = (
  a: string | number | BigNumber,
  b: string | number | BigNumber,
) => {
  const ba = BigNumber.isBigNumber(a) ? a : BigNumber(a);
  const bb = BigNumber.isBigNumber(b) ? b : BigNumber(b);
  return ba.multipliedBy(bb);
};

export const gt = (
  a: string | number | BigNumber,
  b: string | number | BigNumber,
) => {
  const ba = BigNumber.isBigNumber(a) ? a : BigNumber(a);
  const bb = BigNumber.isBigNumber(b) ? b : BigNumber(b);
  return ba.gt(bb);
};

const AMOUNT_REGEX = /^(\d*\.?\d{0,8})?$/;
const THOUSAND_SEPARATED_REGEX = /^\d{1,3}(,\d{3})+(\.\d*)?$/;

/**
 * Validates and normalizes an amount string from typing or pasting.
 * Trims whitespace, normalizes full-width digits/punctuation, and strips
 * thousand-separator commas, while strictly rejecting scientific notation
 * and values with more than 8 decimal places.
 */
export const sanitizeAmount = (raw: string, oldValue = ""): string => {
  if (!raw) return "";

  const trimmed = raw
    .replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[。．]/g, ".")
    .replace(/，/g, ",")
    .trim();

  if (!trimmed) return oldValue;

  const normalized = THOUSAND_SEPARATED_REGEX.test(trimmed)
    ? trimmed.replace(/,/g, "")
    : trimmed;

  return AMOUNT_REGEX.test(normalized) ? normalized : oldValue;
};
