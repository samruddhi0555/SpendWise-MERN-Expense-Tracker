import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES } from './constants.js';
import { dateInputValue, dateOnly } from '../utils/date.js';

const blank = () => ({ description: '', amount: '', category: 'Food & Dining', date: dateInputValue(), note: '' });
export default function ExpenseModal({ expense, onClose, onSave, saving }) {
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  useEffect(() => {
    setForm(expense ? { description: expense.description, amount: String(expense.amount), category: expense.category, date: dateOnly(expense.date), note: expense.note || '' } : blank());
    setError('');
  }, [expense]);
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    if (!form.description.trim()) return setError('Add a short description for this expense.');
    if (form.amount.trim() === '' || !Number.isFinite(Number(form.amount)) || Number(form.amount) <= 0) return setError('Enter an amount greater than zero.');
    if (!form.date) return setError('Choose a date for this expense.');
    try { await onSave({ ...form, description: form.description.trim(), amount: Number(form.amount) }); } catch (e) { setError(e); }
  };
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><div className="eyebrow">TRANSACTION DETAILS</div><h2 id="modal-title">{expense ? 'Edit expense' : 'Add an expense'}</h2></div><button className="icon-button" aria-label="Close" onClick={onClose}><X size={19}/></button></div><form onSubmit={submit}><label>Description<input autoFocus name="description" maxLength="100" placeholder="e.g. Coffee with Alex" value={form.description} onChange={update}/></label><div className="form-grid"><label>Amount<input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" value={form.amount} onChange={update}/></label><label>Category<select name="category" value={form.category} onChange={update}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label></div><label>Date<input name="date" type="date" value={form.date} onChange={update}/></label><label>Note <span className="optional">· optional</span><textarea name="note" maxLength="300" rows="3" placeholder="Add a little more context" value={form.note} onChange={update}/></label>{error && <div className="form-error">{error}</div>}<div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button disabled={saving} className="button button-primary">{saving ? 'Saving…' : expense ? 'Save changes' : 'Add expense'}</button></div></form></section></div>;
}
