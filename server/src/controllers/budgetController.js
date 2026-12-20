import Budget from '../models/Budget.js';
import { isValidMonth } from '../utils/validation.js';

export async function getBudget(req, res) {
  const month = req.query.month;
  if (!isValidMonth(month)) return res.status(400).json({ message: 'month must be a valid YYYY-MM value' });
  const budget = await Budget.findOne({ month }).lean();
  res.json(budget || { month, amount: 0 });
}

export async function setBudget(req, res) {
  const { month } = req.params;
  if (!isValidMonth(month)) return res.status(400).json({ message: 'month must be a valid YYYY-MM value' });
  const amount = Number(req.body.amount);
  if (!Number.isFinite(amount) || amount < 0 || amount > 1000000000) return res.status(400).json({ message: 'Budget must be a valid non-negative amount' });
  const budget = await Budget.findOneAndUpdate({ month }, { amount }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true });
  res.json(budget);
}
