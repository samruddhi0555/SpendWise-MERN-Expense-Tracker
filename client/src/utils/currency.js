export const money = (amount, compact = false) => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: amount >= 1000 ? 0 : 2,
  notation: compact && amount >= 10000 ? 'compact' : 'standard'
}).format(Number(amount) || 0);
