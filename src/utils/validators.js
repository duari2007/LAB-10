export const validateRange = (min, max) => {
  const errors = {};
  const minNum = Number(min);
  const maxNum = Number(max);
  if (min !== '' && (Number.isNaN(minNum) || minNum < 0)) errors.min = 'Некорректное значение';
  if (max !== '' && (Number.isNaN(maxNum) || maxNum < 0)) errors.max = 'Некорректное значение';
  if (min !== '' && max !== '' && minNum > maxNum) errors.range = 'Минимум больше максимума';
  return errors;
};

export const validateCheckout = (values) => {
  const errors = {};
  if (!values.fullName || values.fullName.trim().length < 3)
    errors.fullName = 'Введите имя (минимум 3 символа)';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || ''))
    errors.email = 'Некорректный email';
  if (!/^\+?\d[\d\s-]{9,}$/.test(values.phone || ''))
    errors.phone = 'Некорректный телефон';
  if (!values.address || values.address.trim().length < 5)
    errors.address = 'Введите адрес';
  if (!values.deliveryType)
    errors.deliveryType = 'Выберите способ доставки';
  return errors;
};