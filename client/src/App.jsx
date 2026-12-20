import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowDownLeft, ArrowUpRight, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Coffee, Download, Plus, Search, SlidersHorizontal, Sparkles, Wallet, X } from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import StatCard from './components/StatCard.jsx';
import ExpenseModal from './components/ExpenseModal.jsx';
import ExpenseTable from './components/ExpenseTable.jsx';
import { CategoryChart, DailyChart } from './components/Charts.jsx';
import { CATEGORIES } from './components/constants.js';
import { expenseService, budgetService, apiMessage } from './services/api.js';
import { dateOnly, isValidMonth, localMonth, monthLabel } from './utils/date.js';
import { toCsv } from './utils/csv.js';
import { money } from './utils/currency.js';

export default function App() {
  const [month, setMonth] = useState(localMonth());
  const [expenses, setExpenses] = useState([]);
  const [monthExpenses, setMonthExpenses] = useState([]);
  const [budget, setBudget] = useState(0);
  const [budgetInput, setBudgetInput] = useState('');
  const [budgetEditing, setBudgetEditing] = useState(false);
  const [budgetSaving, setBudgetSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modal, setModal] = useState(null);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All categories');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [active, setActive] = useState('Overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const requestId = useRef(0);

  useEffect(() => { const timer = setTimeout(() => setSearch(searchInput.trim()), 250); return () => clearTimeout(timer); }, [searchInput]);
  const load = useCallback(async () => {
    const currentRequest = ++requestId.current;
    setLoading(true); setError('');
    try {
      const [rows, allRows, b] = await Promise.all([expenseService.list({ month, ...(category !== 'All categories' ? { category } : {}), ...(search ? { search } : {}) }), expenseService.list({ month }), budgetService.get(month)]);
      if (currentRequest !== requestId.current) return;
      setExpenses(rows); setMonthExpenses(allRows); setBudget(b.amount); setBudgetInput(b.amount ? String(b.amount) : '');
    } catch (e) { if (currentRequest === requestId.current) setError(apiMessage(e)); } finally { if (currentRequest === requestId.current) setLoading(false); }
  }, [month, category, search]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 3200); return () => clearTimeout(timer); }, [notice]);
  const total = useMemo(() => monthExpenses.reduce((sum, e) => sum + Number(e.amount), 0), [monthExpenses]);
  const remaining = budget - total;
  const days = new Date(Number(month.slice(0,4)), Number(month.slice(5,7)), 0).getDate();
  const day = month === localMonth() ? new Date().getDate() : days;
  const average = day ? total / day : 0;
  const setOffset = (offset) => { const [y,m] = month.split('-').map(Number); const next = new Date(y, m - 1 + offset, 1); setMonth(`${next.getFullYear()}-${String(next.getMonth()+1).padStart(2,'0')}`); };
  const saveExpense = async (payload) => { setSaving(true); try { if (modal?._id) await expenseService.update(modal._id, payload); else await expenseService.create(payload); setModal(null); setNotice(modal?._id ? 'Expense updated' : 'Expense added'); await load(); } catch (e) { throw apiMessage(e); } finally { setSaving(false); } };
  const deleteExpense = async () => { try { await expenseService.remove(confirmDelete._id); setConfirmDelete(null); setNotice('Expense deleted'); await load(); } catch (e) { setError(apiMessage(e)); setConfirmDelete(null); } };
  const saveBudget = async (event) => { event.preventDefault(); const amount = Number(budgetInput); if (!isValidMonth(month) || budgetInput.trim() === '' || !Number.isFinite(amount) || amount < 0) return setError('Enter a valid budget amount.'); setBudgetSaving(true); try { const result = await budgetService.save(month, amount); setBudget(result.amount); setBudgetEditing(false); setNotice('Monthly budget updated'); } catch (e) { setError(apiMessage(e)); } finally { setBudgetSaving(false); } };
  const exportCsv = () => { if (!expenses.length) return setNotice('There are no visible expenses to export'); const rows = [['Description','Category','Date','Amount','Note'], ...expenses.map(e => [e.description,e.category,dateOnly(e.date),e.amount,e.note || ''])]; const csv = toCsv(rows); const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], {type:'text/csv'})); link.download = `spendwise-${month}.csv`; link.click(); URL.revokeObjectURL(link.href); };
  const changeSection = (name) => { setActive(name); if (name === 'Transactions') document.getElementById('transactions')?.scrollIntoView({behavior:'smooth'}); if (name === 'Analytics') document.getElementById('analytics')?.scrollIntoView({behavior:'smooth'}); if (name === 'Overview') window.scrollTo({top:0,behavior:'smooth'}); if (name === 'Settings') setBudgetEditing(true); };
  return <div className="app-shell"><Sidebar active={active} onSelect={changeSection} open={menuOpen} onClose={()=>setMenuOpen(false)}/><main className="main-content"><header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={()=>setMenuOpen(true)}><SlidersHorizontal size={19}/></button><div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{active}</strong></div></div><div className="topbar-right"><div className="month-control"><CalendarDays size={15}/><span>{monthLabel(month)}</span><button aria-label="Previous month" onClick={()=>setOffset(-1)}><ChevronLeft size={15}/></button><button aria-label="Next month" onClick={()=>setOffset(1)}><ChevronRight size={15}/></button></div><span className="top-divider"/><button className="help-button" title="About SpendWise"><CircleHelp size={18}/></button><span className="top-avatar">S</span></div></header>
  <div className="page-wrap"><section className="welcome-row"><div><div className="eyebrow welcome-eyebrow"><Sparkles size={13}/> YOUR PERSONAL FINANCE</div><h1>Good to see you<span className="heading-dot">.</span></h1><p>Here’s how your money is looking this month.</p></div><button className="button button-primary add-top" onClick={()=>setModal({})}><Plus size={17}/> Add expense</button></section>
  {error && <div className="alert error-alert"><span>{error}</span><button className="icon-button" onClick={()=>setError('')} aria-label="Dismiss"><X size={16}/></button></div>}
  <section className="stats-grid"><StatCard label="TOTAL SPENT" value={money(total)} hint={`in ${monthLabel(month)}`} icon={ArrowUpRight} tone="blue"/><StatCard label="BUDGET LEFT" value={money(remaining)} hint={budget ? `${Math.min(100,Math.round(total/budget*100))}% of monthly budget used` : 'Set a monthly budget'} icon={Wallet} tone={remaining<0?'rose':'green'}/><StatCard label="DAILY AVERAGE" value={money(average)} hint={`across ${day} ${day===1?'day':'days'}`} icon={Activity} tone="violet"/><article className="stat-card budget-card"><div className="stat-top"><span className="stat-label">MONTHLY BUDGET</span><span className="stat-icon amber"><ArrowDownLeft size={18}/></span></div>{budgetEditing ? <form className="budget-edit" onSubmit={saveBudget}><span>$</span><input aria-label="Monthly budget" type="number" min="0" step="0.01" placeholder="Set amount" value={budgetInput} onChange={e=>setBudgetInput(e.target.value)}/><button aria-label="Save budget" disabled={budgetSaving}><Check size={16}/></button><button type="button" aria-label="Cancel" onClick={()=>{setBudgetEditing(false);setBudgetInput(budget?String(budget):'')}}><X size={15}/></button></form> : <div className="budget-number-row"><div className="stat-value">{budget ? money(budget) : 'Not set'}</div><button className="text-button" onClick={()=>setBudgetEditing(true)}>{budget?'Edit':'Set budget'}</button></div>}<div className="budget-progress"><span style={{width:`${budget ? Math.min(100,total/budget*100) : 0}%`}}/></div><div className="stat-bottom"><span>{budget ? `${money(Math.max(0, budget-total))} available` : 'Choose a monthly limit'}</span><button className="tiny-chevron" onClick={()=>setBudgetEditing(true)}><ChevronDown size={14}/></button></div></article></section>
  <section className="charts-grid" id="analytics"><article className="panel chart-panel"><div className="panel-heading"><div><h2>Spending breakdown</h2><p>See where your money goes</p></div><button className="subtle-select" onClick={()=>setCategory('All categories')}>This month <ChevronDown size={14}/></button></div><CategoryChart expenses={monthExpenses}/></article><article className="panel chart-panel daily-panel"><div className="panel-heading"><div><h2>Spending activity</h2><p>Your daily spending rhythm</p></div><span className="chart-period"><i/> Daily</span></div><DailyChart expenses={monthExpenses} month={month}/></article></section>
  <section className="panel transactions-panel" id="transactions"><div className="transactions-heading"><div><div className="title-line"><h2>Recent transactions</h2><span className="count-badge">{expenses.length}</span></div><p>Your latest activity, all in one place</p></div><div className="transaction-tools"><div className="search-box"><Search size={16}/><input placeholder="Search expenses…" aria-label="Search expenses" value={searchInput} onChange={e=>setSearchInput(e.target.value)}/>{searchInput && <button className="clear-search" onClick={()=>setSearchInput('')}><X size={14}/></button>}<kbd>⌘ K</kbd></div><div className="filter-wrap"><button className={`filter-button ${category !== 'All categories'?'filter-selected':''}`} onClick={()=>setCategoryOpen(!categoryOpen)}><SlidersHorizontal size={15}/><span>Filter</span>{category !== 'All categories' && <i/>}</button>{categoryOpen && <><button className="outside-click" onClick={()=>setCategoryOpen(false)}/><div className="filter-menu">{['All categories',...CATEGORIES].map(c=><button className={category===c?'selected':''} key={c} onClick={()=>{setCategory(c);setCategoryOpen(false)}}>{c}{category===c&&<Check size={14}/>}</button>)}</div></>}</div><button className="export-button" onClick={exportCsv}><Download size={15}/><span>Export</span></button></div></div><ExpenseTable expenses={expenses} loading={loading} onEdit={setModal} onDelete={setConfirmDelete} onAdd={()=>setModal({})}/><div className="table-footer"><span>Showing <strong>{expenses.length}</strong> {expenses.length===1?'transaction':'transactions'}</span><span className="footer-period"><CalendarDays size={13}/>{monthLabel(month)}</span></div></section>
  <footer className="page-footer"><span><span className="footer-brand">spendwise.</span> A little more clarity, every day.</span><span>Made for mindful money <Coffee size={13}/></span></footer></div></main>
  {modal && <ExpenseModal expense={modal._id ? modal : null} onClose={()=>setModal(null)} onSave={saveExpense} saving={saving}/>} {confirmDelete && <div className="modal-backdrop"><section className="confirm-modal"><span className="confirm-icon"><Trash2Icon/></span><h2>Delete this expense?</h2><p><strong>{confirmDelete.description}</strong> · {money(confirmDelete.amount)} will be permanently removed.</p><div className="modal-actions"><button className="button button-quiet" onClick={()=>setConfirmDelete(null)}>Keep expense</button><button className="button button-danger" onClick={deleteExpense}>Delete expense</button></div></section></div>} {notice && <div className="toast"><span className="toast-check"><Check size={14}/></span>{notice}<button className="icon-button" onClick={()=>setNotice('')}><X size={15}/></button></div>}</div>;
}
function Trash2Icon(){return <span aria-hidden="true">⌫</span>}
