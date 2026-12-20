import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function StatCard({ label, value, hint, icon: Icon, tone = 'blue', trend }) {
  return <article className="stat-card"><div className="stat-top"><span className="stat-label">{label}</span><span className={`stat-icon ${tone}`}><Icon size={18}/></span></div><div className="stat-value">{value}</div><div className="stat-bottom">{trend !== undefined && <span className={`trend ${trend >= 0 ? 'trend-up' : 'trend-down'}`}>{trend >= 0 ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {Math.abs(trend)}%</span>}<span>{hint}</span></div></article>;
}
