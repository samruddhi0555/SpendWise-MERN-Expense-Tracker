export const isValidMonth = (month) => typeof month === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(month);

export const isValidExpenseAmount = (value) => {
  if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '')) return false;
  if (typeof value !== 'number' && typeof value !== 'string') return false;
  const amount = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(amount) && amount > 0;
};
