import React, { useMemo, useState } from 'react';
import { Activity, BusFront, CalendarDays, ChartNoAxesCombined, ChevronDown, CircleAlert, Clock3, Download, Gauge, LayoutDashboard, MapPinned, Menu, Search, Settings, ShieldCheck, TrainFront, Users, Wrench, X } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const initialAlerts = [
  {id:1, level:'critical', title:'Operator coverage below target', detail:'East garage · Route group 40–49', time:'6 min ago'},
  {id:2, level:'warning', title:'Vehicle availability constraint', detail:'12 buses awaiting inspection', time:'18 min ago'},
  {id:3, level:'info', title:'Service performance report ready', detail:'Previous operating day · All divisions', time:'42 min ago'}
];
const chartData = [{day:'Mon',planned:96,actual:91},{day:'Tue',planned:98,actual:94},{day:'Wed',planned:97,actual:92},{day:'Thu',planned:96,actual:95},{day:'Fri',planned:98,actual:93},{day:'Sat',planned:94,actual:90},{day:'Sun',planned:92,actual:89}];
const nav = [{label:'Overview',icon:LayoutDashboard},{label:'Workforce',icon:Users},{label:'Fleet & assets',icon:BusFront},{label:'Service delivery',icon:MapPinned},{label:'Schedules',icon:CalendarDays},{label:'Performance',icon:ChartNoAxesCombined}];
function App(){
 const [section,setSection]=useState('Overview'),[alerts,setAlerts]=useState(initialAlerts),[query,setQuery]=useState(''),[mobile,setMobile]=useState(false),[agency,setAgency]=useState('Demo Transit Agency');
 const visibleAlerts=useMemo(()=>alerts.filter(a=>(a.title+' '+a.detail).toLowerCase().includes(query.toLowerCase())),[alerts,query]);
 const exportReport=()=>{const rows=[['Alert','Priority','Details','Reported'],...alerts.map(a=>[a.title,a.level,a.detail,a.time])];const csv=rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='tom-operations-alerts.csv';a.click();URL.revokeObjectURL(url)};
 return <div className="shell">
  <aside className={`sidebar ${mobile?'open':''}`}>
   <div className="brand"><div className="brand-mark"><Activity size={22}/></div><div><b>TOM</b><small>TRANSIT OPERATIONS</small></div><button className="mobile-close" onClick={()=>setMobile(false)}><X/></button></div>
   <div className="agency-label">WORKSPACE</div><button className="agency" onClick={()=>setAgency(agency==='Demo Transit Agency'?'Northstar Transit':'Demo Transit Agency')}><span className="agency-dot"/><span>{agency}</span><ChevronDown size={15}/></button>
   <div className="nav-label">OPERATIONS</div><nav>{nav.map(n=><button key={n.label} className={section===n.label?'nav-item active':'nav-item'} onClick={()=>{setSection(n.label);setMobile(false)}}><n.icon size={18}/>{n.label}{n.label==='Workforce'&&<span className="nav-count">3</span>}</button>)}</nav>
   <div className="sidebar-bottom"><div className="status"><span/> All systems operational</div><button className="nav-item" onClick={()=>setSection('Settings')}><Settings size={18}/>Settings</button><div className="profile"><div className="avatar">OM</div><div><b>Operations Manager</b><small>Administrator · Demo</small></div></div></div>
  </aside>
  <main className="main">
   <header className="topbar"><button className="menu-btn" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">Operations <span>/</span> {section}</div><div className="top-actions"><div className="live"><i/> LIVE DEMO DATA</div><button className="icon-btn" title="Settings" onClick={()=>setSection('Settings')}><Settings size={18}/></button><div className="avatar small">OM</div></div></header>
   <div className="content">
    <div className="page-heading"><div><div className="eyebrow">MONDAY, DECEMBER 29, 2026</div><h1>{section}</h1><p>Monitor service delivery, workforce readiness and fleet performance.</p></div><button className="primary" onClick={exportReport}><Download size={16}/> Export report</button></div>
    {section==='Overview'?<>
     <div className="metrics">
      <Metric icon={BusFront} label="Service delivered" value="93.4%" delta="2.1% vs. last week" good/>
      <Metric icon={Users} label="Operator coverage" value="96.8%" delta="Target: 98%" warn/>
      <Metric icon={Gauge} label="Fleet availability" value="89.2%" delta="Target: 90%" warn/>
      <Metric icon={Clock3} label="On-time performance" value="91.6%" delta="1.4% vs. last week" good/>
     </div>
     <div className="grid-main">
      <section className="panel performance"><div className="panel-head"><div><h2>Service delivery</h2><p>Planned vs. delivered service · Last 7 days</p></div><span className="period">7 DAYS <ChevronDown size={14}/></span></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} barGap={5}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9edf2"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#8792a2',fontSize:12}}/><YAxis domain={[80,100]} axisLine={false} tickLine={false} tick={{fill:'#8792a2',fontSize:11}}/><Tooltip/><Bar dataKey="planned" name="Planned" fill="#d9e2ec" radius={[4,4,0,0]}/><Bar dataKey="actual" name="Delivered" fill="#2477d4" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div><div className="legend"><span><i className="planned"/> Planned service</span><span><i className="delivered"/> Delivered service</span></div></section>
      <section className="panel readiness"><div className="panel-head"><div><h2>Operational readiness</h2><p>Current service-day snapshot</p></div><ShieldCheck size={19} color="#2b9b72"/></div><Readiness label="Operator assignments" value={96.8}/><Readiness label="Vehicles available" value={89.2}/><Readiness label="Trips covered" value={93.4}/><Readiness label="Open work orders" value={76}/><div className="readiness-foot">Updated 2 minutes ago</div></section>
     </div>
     <section className="panel alerts"><div className="panel-head alert-head"><div><h2>Operational alerts</h2><p>Items that may require management attention</p></div><div className="alert-tools"><div className="search"><Search size={15}/><input placeholder="Filter alerts" value={query} onChange={e=>setQuery(e.target.value)}/></div><span className="count">{visibleAlerts.length} OPEN</span></div></div>{visibleAlerts.length?visibleAlerts.map(a=><div className="alert-row" key={a.id}><span className={`alert-symbol ${a.level}`}><CircleAlert size={17}/></span><div className="alert-copy"><b>{a.title}</b><small>{a.detail}</small></div><span className={`priority ${a.level}`}>{a.level}</span><time>{a.time}</time><button className="dismiss" onClick={()=>setAlerts(old=>old.filter(x=>x.id!==a.id))}>Dismiss</button></div>):<div className="empty">No matching alerts.</div>}</section>
     <div className="bottom-note"><div><Wrench size={17}/><span><b>Demo environment</b><small>All figures are illustrative sample data, not live transit information.</small></span></div><span>Version 0.1.0 · Foundation release</span></div>
    </>:<section className="panel placeholder"><div className="placeholder-icon">{section==='Fleet & assets'?<BusFront/>:section==='Workforce'?<Users/>:section==='Schedules'?<CalendarDays/>:section==='Performance'?<ChartNoAxesCombined/>:section==='Service delivery'?<TrainFront/>:<Settings/>}</div><h2>{section} module</h2><p>This module is planned for an upcoming TOM release. The foundation dashboard is currently available.</p><button className="secondary" onClick={()=>setSection('Overview')}>Return to overview</button></section>}
   </div>
  </main>
 </div>
}
function Metric({icon:Icon,label,value,delta,good,warn}){return <div className="metric"><div className="metric-top"><span>{label}</span><Icon size={18}/></div><strong>{value}</strong><div className={`delta ${good?'good':warn?'warn':''}`}>{delta}</div></div>}
function Readiness({label,value}){return <div className="readiness-item"><div><span>{label}</span><b>{value}%</b></div><div className="track"><i style={{width:value+'%'}}/></div></div>}
export default App;
