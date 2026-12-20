import mongoose from 'mongoose';

const budgetSchema = new mongoose.Schema({
  month: { type: String, required: true, validate: { validator: (month) => /^\d{4}-(0[1-9]|1[0-2])$/.test(month), message: 'Invalid budget month' } },
  amount: { type: Number, required: true, min: 0 }
}, { timestamps: true });
budgetSchema.index({ month: 1 }, { unique: true });
export default mongoose.model('Budget', budgetSchema);
