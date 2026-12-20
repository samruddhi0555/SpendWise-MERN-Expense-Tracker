import { LayoutDashboard, ArrowLeftRight, ChartNoAxesCombined, Settings, WalletCards, X } from 'lucide-react';

export default function Sidebar({ active, onSelect, open, onClose }) {
  const items = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Transactions', icon: ArrowLeftRight },
    { name: 'Analytics', icon: ChartNoAxesCombined }
  ];
  return <>
    {open && <button className="scrim" aria-label="Close navigation" onClick={onClose} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><span className="brand-mark"><WalletCards size={21} strokeWidth={2.1} /></span><span>spendwise<span className="brand-period">.</span></span>{open && <button className="icon-button mobile-close" onClick={onClose}><X size={19}/></button>}</div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{items.map(({ name, icon: Icon }) => <button key={name} className={`nav-item ${active === name ? 'nav-active' : ''}`} onClick={() => { onSelect(name); onClose(); }}><Icon size={18}/><span>{name}</span>{name === 'Transactions' && <span className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="nav-divider"/><button className="nav-item" onClick={() => { onSelect('Settings'); onClose(); }}><Settings size={18}/><span>Settings</span></button><div className="profile"><div className="avatar">S</div><div className="profile-copy"><strong>SpendWise user</strong><span>Personal account</span></div><span className="online-dot"/></div></div>
    </aside>
  </>;
}
