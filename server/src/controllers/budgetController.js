import Budget from '../models/Budget.js';

export async function getBudget(req, res) {
  const month = req.query.month;
  if (!/^\d{4}-\d{2}$/.test(month || '')) return res.status(400).json({ message: 'month must use YYYY-MM format' });
  const budget = await Budget.findOne({ month }).lean();
  res.json(budget || { month, amount: 0 });
}

export async function setBudget(req, res) {
  const { month } = req.params;
  if (!/^\d{4}-\d{2}$/.test(month)) return res.status(400).json({ message: 'month must use YYYY-MM format' });
  const amount = Number(req.body.amount);
  if (!Number.isFinite(amount) || amount < 0 || amount > 1000000000) return res.status(400).json({ message: 'Budget must be a valid non-negative amount' });
  const budget = await Budget.findOneAndUpdate({ month }, { amount }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true });
  res.json(budget);
}
