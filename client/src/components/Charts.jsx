import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { COLORS } from './constants.js';
import { money } from '../utils/currency.js';
import { dateOnly } from '../utils/date.js';

const Tip = ({ active, payload }) => active && payload?.length ? <div className="chart-tooltip"><span>{payload[0].name || payload[0].payload.name}</span><strong>{money(payload[0].value)}</strong></div> : null;
export function CategoryChart({ expenses }) {
  const totals = expenses.reduce((acc, e) => ({ ...acc, [e.category]: (acc[e.category] || 0) + e.amount }), {});
  const data = Object.entries(totals).map(([name, value]) => ({ name, value }));
  return <div className="category-chart">{data.length ? <><div className="pie-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius="66%" outerRadius="88%" paddingAngle={3} stroke="none">{data.map((d) => <Cell key={d.name} fill={COLORS[d.name]}/>)}</Pie><Tooltip content={<Tip/>}/></PieChart></ResponsiveContainer><div className="pie-center"><strong>{data.length}</strong><span>categories</span></div></div><div className="legend">{data.sort((a,b) => b.value-a.value).slice(0, 5).map((d) => <div className="legend-item" key={d.name}><i style={{ background: COLORS[d.name] }}/><span>{d.name}</span><strong>{money(d.value)}</strong></div>)}</div></> : <div className="chart-empty"><span className="empty-ring"/> <strong>No expenses yet</strong><span>Add your first expense to see the breakdown.</span></div>}</div>;
}
export function DailyChart({ expenses, month }) {
  const [, mm] = month.split('-').map(Number);
  const days = new Date(Number(month.slice(0,4)), mm, 0).getDate();
  const data = Array.from({ length: days }, (_, i) => ({ day: i + 1, amount: 0 }));
  expenses.forEach((e) => { const day = Number(dateOnly(e.date).slice(8, 10)); if (data[day - 1]) data[day - 1].amount += e.amount; });
  const hasData = data.some((d) => d.amount > 0);
  return <div className="daily-chart"><div className="chart-summary"><strong>{money(expenses.reduce((s,e)=>s+e.amount,0))}</strong><span>spent this month</span></div>{hasData ? <ResponsiveContainer width="100%" height={176}><BarChart data={data} margin={{ top: 10, right: 2, left: -24, bottom: 0 }}><CartesianGrid vertical={false} stroke="#edf0f4" strokeDasharray="3 4"/><XAxis dataKey="day" interval={Math.max(0, Math.floor(days/7)-1)} tickLine={false} axisLine={false} tick={{ fill:'#9ba3b2', fontSize:11 }} tickFormatter={(d)=>String(d).padStart(2,'0')}/><YAxis tickLine={false} axisLine={false} tick={{ fill:'#9ba3b2', fontSize:10 }} tickFormatter={(v)=>v>=1000?`${(v/1000).toFixed(0)}k`:v}/><Tooltip content={<Tip/>} cursor={{ fill: '#f5f6fa' }}/><Bar dataKey="amount" name="Spent" fill="#718ce8" radius={[3,3,0,0]} maxBarSize={18}/></BarChart></ResponsiveContainer> : <div className="bar-empty">Your daily spending will appear here.</div>}</div>;
}
