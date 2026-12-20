import { MoreHorizontal, Pencil, Trash2, ReceiptText, ArrowUpDown } from 'lucide-react';
import { formatDate } from '../utils/date.js';
import { money } from '../utils/currency.js';

const initials = (text) => text.split(/\s+/).slice(0,2).map((w)=>w[0]).join('').toUpperCase();
const categoryClass = (category) => category.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
export default function ExpenseTable({ expenses, loading, onEdit, onDelete, onAdd }) {
  if (loading) return <div className="table-state"><span className="spinner"/>Loading transactions…</div>;
  if (!expenses.length) return <div className="table-state empty-state"><span className="empty-icon"><ReceiptText size={20}/></span><strong>No expenses found</strong><span>Add an expense or adjust your filters to see transactions.</span><button className="button button-secondary" onClick={onAdd}>Add an expense</button></div>;
  return <div className="table-scroll"><table><thead><tr><th>DESCRIPTION</th><th>CATEGORY</th><th>DATE <ArrowUpDown size={12}/></th><th className="amount-col">AMOUNT</th><th className="action-col"/></tr></thead><tbody>{expenses.map((e) => <tr key={e._id}><td><div className="expense-name"><span className={`expense-avatar cat-${categoryClass(e.category)}`}>{initials(e.description)}</span><span><strong>{e.description}</strong>{e.note && <small>{e.note}</small>}</span></div></td><td><span className={`category-pill pill-${categoryClass(e.category)}`}><i/>{e.category}</span></td><td className="date-cell">{formatDate(e.date)}</td><td className="amount-col amount-value">−{money(e.amount)}</td><td className="action-col"><div className="row-actions"><button className="icon-button" title="Edit expense" onClick={()=>onEdit(e)}><Pencil size={15}/></button><button className="icon-button danger-hover" title="Delete expense" onClick={()=>onDelete(e)}><Trash2 size={15}/></button><MoreHorizontal className="more-icon" size={17}/></div></td></tr>)}</tbody></table></div>;
}
