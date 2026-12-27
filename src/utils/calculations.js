export const DISCOUNT_THRESHOLD = 50000;
export const DISCOUNT_PERCENT = 5;
export const VAT_PERCENT = 20;

export const calcDiscount = (subtotal) =>
  subtotal >= DISCOUNT_THRESHOLD ? subtotal * (DISCOUNT_PERCENT / 100) : 0;

export const calcVat = (afterDiscount) => afterDiscount * (VAT_PERCENT / 100);

export const calcTotal = (subtotal) => {
  const discount = calcDiscount(subtotal);
  const afterDiscount = subtotal - discount;
  const vat = calcVat(afterDiscount);
  return { subtotal, discount, vat, total: afterDiscount + vat };
};