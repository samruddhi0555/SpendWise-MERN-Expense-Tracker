import mongoose from 'mongoose';

export const CATEGORIES = ['Food & Dining', 'Transport', 'Shopping', 'Bills & Utilities', 'Entertainment', 'Health', 'Travel', 'Other'];

const expenseSchema = new mongoose.Schema({
  description: { type: String, required: true, trim: true, maxlength: 100 },
  amount: { type: Number, required: true, min: 0.01 },
  category: { type: String, required: true, enum: CATEGORIES },
  date: { type: Date, required: true },
  note: { type: String, trim: true, maxlength: 300, default: '' }
}, { timestamps: true });

expenseSchema.index({ date: -1 });
export default mongoose.model('Expense', expenseSchema);
