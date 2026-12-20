import mongoose from 'mongoose';
import Expense, { CATEGORIES } from '../models/Expense.js';
import { isValidExpenseAmount, isValidMonth } from '../utils/validation.js';

const monthBounds = (month) => {
  if (!isValidMonth(month)) return null;
  const start = new Date(`${month}-01T00:00:00.000Z`);
  if (Number.isNaN(start.valueOf()) || start.toISOString().slice(0, 7) !== month) return null;
  const end = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1));
  return { $gte: start, $lt: end };
};

export async function listExpenses(req, res) {
  const query = {};
  if (req.query.month) {
    const range = monthBounds(req.query.month);
    if (!range) return res.status(400).json({ message: 'month must use YYYY-MM format' });
    query.date = range;
  }
  if (req.query.category && req.query.category !== 'All categories') {
    if (!CATEGORIES.includes(req.query.category)) return res.status(400).json({ message: 'Unknown category' });
    query.category = req.query.category;
  }
  if (req.query.search) query.description = { $regex: req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  const expenses = await Expense.find(query).sort({ date: -1, createdAt: -1 }).lean();
  res.json(expenses);
}

export async function createExpense(req, res) {
  if (!isValidExpenseAmount(req.body?.amount)) return res.status(400).json({ message: 'Expense amount must be a valid positive number' });
  const expense = await Expense.create(req.body);
  res.status(201).json(expense);
}

export async function updateExpense(req, res) {
  if (Object.hasOwn(req.body || {}, 'amount') && !isValidExpenseAmount(req.body.amount)) return res.status(400).json({ message: 'Expense amount must be a valid positive number' });
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Expense not found' });
  const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.json(expense);
}

export async function deleteExpense(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Expense not found' });
  const expense = await Expense.findByIdAndDelete(req.params.id);
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.json({ message: 'Expense deleted', id: expense.id });
}
