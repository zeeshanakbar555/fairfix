import {createContext,useContext,useEffect,useState} from 'react';import * as db from './services/db';
const C=createContext();export const useApp=()=>useContext(C);
export const useData=t=>{useApp();return db.all(t)};
export function Provider({children}){
 const [,tick]=useState(0),[toasts,setT]=useState([]);
 useEffect(()=>{const f=()=>tick(x=>x+1);window.addEventListener('ff',f);return()=>window.removeEventListener('ff',f)},[]);
 const toast=(m,type='ok')=>{const id=Math.random();setT(a=>[...a,{id,m,type}]);setTimeout(()=>setT(a=>a.filter(x=>x.id!==id)),3200)};
 const sid=localStorage.getItem('ff_session'),me=sid?db.get('users',sid):null;
 const login=(email,pw)=>{const u=db.all('users').find(x=>x.email===email&&x.password===pw);
  if(!u)return{err:'Incorrect email or password.'};if(u.status==='inactive')return{err:'This account has been deactivated by an admin.'};
  localStorage.setItem('ff_session',u.id);tick(x=>x+1);return{user:u}};
 const logout=()=>{localStorage.removeItem('ff_session');tick(x=>x+1)};
 const register=o=>{if(db.all('users').some(u=>u.email===o.email))return{err:'That email is already registered.'};
  const u=db.add('users',o.role==='technician'?{...o,status:'pending',docs:[],area:'',experience:0,specialization:'Car'}:{...o,status:'active'},o.role[0].toUpperCase());
  localStorage.setItem('ff_session',u.id);tick(x=>x+1);return{user:u}};
 return <C.Provider value={{me,login,logout,register,toast}}>{children}
<<<<<<< HEAD
  <div className="fixed bottom-4 right-4 z-[60] space-y-2">{toasts.map(t=><div key={t.id} className={`page flex items-center px-4 py-3 rounded-lg shadow-lg text-white text-sm ${t.type==='err'?'bg-red-600':'bg-navy'}`}>{t.m}<button aria-label="Dismiss" className="ml-3 opacity-70 hover:opacity-100" onClick={()=>setT(a=>a.filter(y=>y.id!==t.id))}>×</button></div>)}</div></C.Provider>;
=======
<<<<<<< HEAD
  <div className="fixed bottom-4 right-4 z-[60] space-y-2">{toasts.map(t=><div key={t.id} className={`page flex items-center px-4 py-3 rounded-lg shadow-lg text-white text-sm ${t.type==='err'?'bg-red-600':'bg-navy'}`}>{t.m}<button aria-label="Dismiss" className="ml-3 opacity-70 hover:opacity-100" onClick={()=>setT(a=>a.filter(y=>y.id!==t.id))}>×</button></div>)}</div></C.Provider>;
=======
<<<<<<< HEAD
  <div className="fixed bottom-4 right-4 z-[60] space-y-2">{toasts.map(t=><div key={t.id} className={`page flex items-center px-4 py-3 rounded-lg shadow-lg text-white text-sm ${t.type==='err'?'bg-red-600':'bg-navy'}`}>{t.m}<button aria-label="Dismiss" className="ml-3 opacity-70 hover:opacity-100" onClick={()=>setT(a=>a.filter(y=>y.id!==t.id))}>×</button></div>)}</div></C.Provider>;
=======
  <div className="fixed bottom-4 right-4 z-[60] space-y-2">{toasts.map(t=><div key={t.id} className={`page px-4 py-3 rounded-lg shadow-lg text-white text-sm ${t.type==='err'?'bg-red-600':'bg-navy'}`}>{t.m}</div>)}</div></C.Provider>;
>>>>>>> ebcd0318b699bf27a10d9bcc0747e09cb2db6b08
>>>>>>> 672baaaabe209a9747345c71fa0bb90c23bc7d2e
>>>>>>> dc8ac0e1d6dc9ecb9cf1ca5279f264b243dc106a
}
