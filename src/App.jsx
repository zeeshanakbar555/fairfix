import {Routes,Route,Navigate,NavLink,Outlet,useLocation} from 'react-router-dom';import {LogOut,ShieldCheck} from 'lucide-react';
import {useApp} from './ctx.jsx';import {Landing,Login,Register} from './pages/Public.jsx';import * as C from './pages/Customer.jsx';import * as T from './pages/Tech.jsx';import * as A from './pages/Admin.jsx';
const nav={customer:[['dashboard','Dashboard'],['describe-problem','Describe problem'],['ai-check','AI first check'],['quotation-check','Quotation checker'],['technicians','Technicians'],['bookings','Quotes & bookings'],['complaints','Complaints'],['reviews','Reviews'],['profile','Profile']],
 technician:[['dashboard','Dashboard'],['profile','Profile'],['requests','Job requests'],['quotations','My quotations'],['jobs','Jobs'],['earnings','Earnings'],['reviews','Reviews'],['subscription','Subscription'],['warnings','Warnings']],
 admin:[['dashboard','Dashboard'],['customers','Customers'],['technicians','Technicians'],['verification','Verification'],['complaints','Complaints'],['bookings','Bookings'],['quotations','Quotations'],['categories','Categories'],['finance','Finance'],['activity-logs','Activity logs'],['settings','Settings']]};
function Layout({role}){const {me,logout}=useApp(),loc=useLocation();
 if(!me)return <Navigate to="/login"/>;if(me.role!==role)return <Navigate to={`/${me.role}/dashboard`}/>;
 return <div className="min-h-screen md:flex"><aside className="bg-navy text-white md:w-60 md:min-h-screen p-4 shrink-0">
  <div className="flex items-center gap-2 font-extrabold text-xl mb-4"><ShieldCheck className="text-teal"/>FairFix</div>
  <nav className="flex md:flex-col gap-1 overflow-x-auto">{nav[role].map(([p,l])=><NavLink key={p} to={`/${role}/${p}`} className={({isActive})=>`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${isActive?'bg-teal text-white':'text-slate-300 hover:bg-white/10'}`}>{l}</NavLink>)}</nav></aside>
  <div className="flex-1 min-w-0"><header className="bg-white border-b px-6 py-3 flex justify-between items-center"><span className="text-sm text-slate-500 capitalize">{role} panel · <b className="text-navy">{me.name}</b></span><button onClick={logout} className="flex items-center gap-1 text-sm text-navy font-semibold"><LogOut size={16}/>Logout</button></header>
  <main key={loc.pathname} className="page p-4 md:p-6 max-w-6xl"><Outlet/></main></div></div>}
const R=(role,pages)=><Route path={`/${role}`} element={<Layout role={role}/>}>{Object.entries(pages).map(([p,E])=><Route key={p} path={p} element={<E/>}/>)}</Route>;
export default function App(){return <Routes>
 <Route path="/" element={<Landing/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
 {R('customer',{dashboard:C.Dashboard,'describe-problem':C.Describe,'ai-check':C.AICheck,'quotation-check':C.QuoteCheck,technicians:C.Technicians,bookings:C.Bookings,complaints:C.Complaints,reviews:C.Reviews,profile:C.Profile})}
 {R('technician',{dashboard:T.Dashboard,profile:T.Profile,requests:T.Requests,quotations:T.Quotations,jobs:T.Jobs,earnings:T.Earnings,reviews:T.Reviews,subscription:T.Subscription,warnings:T.Warnings})}
 {R('admin',{dashboard:A.Dashboard,customers:A.Customers,technicians:A.Techs,verification:A.Verification,complaints:A.Complaints,bookings:A.Bookings,quotations:A.Quotations,categories:A.Categories,finance:A.Finance,'activity-logs':A.Logs,settings:A.Settings})}
 <Route path="*" element={<Navigate to="/"/>}/></Routes>}
