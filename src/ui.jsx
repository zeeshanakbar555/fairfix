import {jsPDF} from 'jspdf';
<<<<<<< HEAD
import {useState,useEffect} from 'react';import {createPortal} from 'react-dom';import {X} from 'lucide-react';
=======
<<<<<<< HEAD
import {useState,useEffect} from 'react';import {createPortal} from 'react-dom';import {X} from 'lucide-react';
=======
<<<<<<< HEAD
import {useState,useEffect} from 'react';import {createPortal} from 'react-dom';import {X} from 'lucide-react';
=======
import {useState} from 'react';import {X} from 'lucide-react';
>>>>>>> ebcd0318b699bf27a10d9bcc0747e09cb2db6b08
>>>>>>> 672baaaabe209a9747345c71fa0bb90c23bc7d2e
>>>>>>> dc8ac0e1d6dc9ecb9cf1ca5279f264b243dc106a
export const money=n=>'Rs '+Number(n||0).toLocaleString();
export const fdate=s=>new Date(s).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
const tone={'Free trial':'blue',Paid:'green',Expired:'red',paid:'green',submitted:'amber',unpaid:'red',verified:'green',active:'green',Completed:'green',resolved:'green',Resolved:'green',Fair:'green',pending:'amber',Pending:'amber',open:'amber',Submitted:'amber',Accepted:'blue','Under Review':'blue','In Progress':'blue',accepted:'blue',Slightly:'amber',rejected:'red',Rejected:'red',blocked:'red',inactive:'red',Cancelled:'red',Overpriced:'red',High:'red',Medium:'amber',Low:'blue'};
const cl={green:'bg-emerald-100 text-emerald-700',amber:'bg-amber-100 text-amber-700',red:'bg-red-100 text-red-700',blue:'bg-sky-100 text-sky-700',gray:'bg-slate-100 text-slate-600'};
export const Badge=({s})=><span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${cl[tone[s]||'gray']}`}>{s}</span>;
export const Card=({title,children,className='',action})=><section className={`bg-white rounded-xl border border-slate-200 p-5 ${className}`}>{(title||action)&&<div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy">{title}</h3>{action}</div>}{children}</section>;
export const Stat=({label,value,icon:I})=><div className="pop bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3"><div className="p-2.5 rounded-lg bg-teal/10 text-teal">{I&&<I size={20}/>}</div><div><div className="text-xl font-extrabold text-navy">{value}</div><div className="text-xs text-slate-500">{label}</div></div></div>;
export const Btn=({v='p',className='',...p})=><button {...p} className={`px-4 py-2 rounded-lg text-sm font-semibold transition disabled:opacity-40 ${v==='p'?'bg-teal text-white hover:bg-teal/90':v==='d'?'bg-red-600 text-white hover:bg-red-700':'border border-slate-300 text-navy hover:bg-slate-50'} ${className}`}/>;
export const Field=({label,children})=><label className="block text-sm font-medium text-slate-700 mb-3">{label}<div className="mt-1">{children}</div></label>;
export const Empty=({text})=><div className="text-center text-slate-400 py-10 text-sm">{text}</div>;
export const Table=({cols,rows})=>rows.length?<div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-slate-500 border-b">{cols.map(c=><th key={c[0]} className="py-2 pr-4 font-semibold">{c[0]}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={r.id||i} className="border-b last:border-0 hover:bg-slate-50">{cols.map(c=><td key={c[0]} className="py-2.5 pr-4">{c[1](r)}</td>)}</tr>)}</tbody></table></div>:<Empty text="Nothing here yet."/>;
export const Modal=({title,onClose,children})=>{useEffect(()=>{const f=e=>e.key==='Escape'&&onClose();window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[]);
 return createPortal(<div className="fixed inset-0 z-50 bg-navy/50 flex items-center justify-center p-4" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-auto p-4 sm:p-6"><div className="flex justify-between mb-4"><h3 className="font-bold text-lg text-navy">{title}</h3><button aria-label="Close" onClick={onClose}><X/></button></div>{children}</div></div>,document.body)};
export const Proof=({p})=>{const [o,setO]=useState(false);if(!p?.proofData)return p?.proof?<div>Proof: {p.proof}</div>:null;return <><button className="text-teal underline" onClick={()=>setO(true)}>View screenshot</button>{o&&<Modal title="Payment proof" onClose={()=>setO(false)}><img src={p.proofData} alt="Payment proof" className="max-w-full rounded"/></Modal>}</>};
// Confirmation dialog; set input:true to require a typed reason.
export function Ask({ask,onClose}){const [v,setV]=useState('');if(!ask)return null;
 return <Modal title={ask.title} onClose={onClose}><p className="text-sm text-slate-600 mb-3">{ask.text}</p>{ask.input&&<textarea rows={3} placeholder="Reason / explanation" value={v} onChange={e=>setV(e.target.value)}/>}
  <div className="flex gap-2 justify-end mt-4"><Btn v="o" onClick={onClose}>Cancel</Btn><Btn v={ask.danger?'d':'p'} disabled={ask.input&&!v.trim()} onClick={()=>{ask.ok(v);setV('');onClose()}}>Confirm</Btn></div></Modal>}
export const fd=e=>{e.preventDefault();return Object.fromEntries(new FormData(e.target))};

<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> ebcd0318b699bf27a10d9bcc0747e09cb2db6b08
>>>>>>> 672baaaabe209a9747345c71fa0bb90c23bc7d2e
>>>>>>> dc8ac0e1d6dc9ecb9cf1ca5279f264b243dc106a
export const dlQuote=(q,tech,req)=>{const d=new jsPDF();d.setFontSize(18);d.text('FairFix Quotation',14,18);d.setFontSize(10);
 [`Quotation ID: ${q.id}`,`Technician: ${tech}`,`Repair request: ${req}`,`Estimated time: ${q.eta}`,`Date: ${fdate(q.createdAt||new Date())}`].forEach((t,i)=>d.text(t,14,28+i*6));
 let y=64;d.setFont(undefined,'bold');[['Part',14],['Company',74],['Qty',124],['Price (Rs)',142],['Subtotal (Rs)',168]].forEach(([t,x])=>d.text(t,x,y));d.setFont(undefined,'normal');d.line(14,y+2,196,y+2);y+=9;
 q.items.forEach(i=>{d.text(String(i.name).slice(0,28),14,y);d.text(String(i.brand||'-').slice(0,24),74,y);d.text(String(i.qty),124,y);d.text(String(i.price),142,y);d.text(String(i.price*i.qty),168,y);y+=7;if(y>270){d.addPage();y=20}});
 y+=3;d.line(14,y,196,y);y+=8;d.text(`Labor: Rs ${q.labor}`,14,y);y+=8;d.setFontSize(13);d.setFont(undefined,'bold');d.text(`Total: Rs ${q.total}`,14,y);d.setFont(undefined,'normal');d.setFontSize(10);
 if(q.notes){y+=10;d.text(`Notes: ${q.notes}`,14,y,{maxWidth:180})}d.save(`${q.id}-quotation.pdf`)};
<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
=======
export const dlQuote=(q,tech,req)=>{const rows=q.items.map(i=>`<tr><td>${i.name}</td><td>${i.qty}</td><td>${i.price}</td><td>${i.price*i.qty}</td></tr>`).join('');
 const html=`<html><body style="font-family:sans-serif;padding:24px"><h2>FairFix Quotation ${q.id}</h2><p>Technician: ${tech}<br>Request: ${req}<br>Estimated time: ${q.eta}</p><table border=1 cellpadding=6 style="border-collapse:collapse"><tr><th>Part</th><th>Qty</th><th>Price (Rs)</th><th>Subtotal (Rs)</th></tr>${rows}</table><p>Labor: Rs ${q.labor}</p><h3>Total: Rs ${q.total}</h3><p>${q.notes||''}</p></body></html>`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=`${q.id}-quotation.html`;a.click()};
>>>>>>> 9eaec121ac61e02d6539e872272d84856a2e6845
>>>>>>> ebcd0318b699bf27a10d9bcc0747e09cb2db6b08
>>>>>>> 672baaaabe209a9747345c71fa0bb90c23bc7d2e
>>>>>>> dc8ac0e1d6dc9ecb9cf1ca5279f264b243dc106a
