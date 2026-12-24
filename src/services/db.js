// LocalStorage data layer. One generic CRUD API shared by all panels; swap bodies for fetch() calls when the Express/MongoDB backend exists.
const K='ff_',emit=()=>window.dispatchEvent(new Event('ff'));
export const uid=p=>p+'-'+Math.random().toString(36).slice(2,7).toUpperCase();
export const all=t=>JSON.parse(localStorage.getItem(K+t)||'[]');
const put=(t,a)=>{localStorage.setItem(K+t,JSON.stringify(a));emit()};
export const get=(t,id)=>all(t).find(x=>x.id===id);
export const add=(t,o,p=t[0].toUpperCase())=>{const r={id:uid(p),createdAt:new Date().toISOString(),...o};put(t,[...all(t),r]);return r};
export const upd=(t,id,patch)=>{put(t,all(t).map(x=>x.id===id?{...x,...(typeof patch==='function'?patch(x):patch)}:x))};
export const del=(t,id)=>put(t,all(t).filter(x=>x.id!==id));
export const notify=(userId,text)=>add('notifications',{userId,text,read:false},'N');
export const log=(action,target,description)=>add('logs',{action,target,description},'L');
export const settings={commission:7,fee:2500,freeMonths:3,avgJob:6500,opex:85000};
export const rating=tid=>{const r=all('reviews').filter(x=>x.techId===tid);return r.length?+(r.reduce((s,x)=>s+x.stars,0)/r.length).toFixed(1):0};
const d=n=>new Date(Date.now()-n*864e5).toISOString();
export function init(){
 if(localStorage.getItem(K+'ready'))return;
 const T=(id,name,email,ws,sp,ex,area,st)=>({id,role:'technician',name,email,password:'technician123',phone:'0300-1112233',workshop:ws,specialization:sp,experience:ex,area,status:st,docs:['cnic.jpg','shop-license.pdf'],createdAt:d(60)});
 put('users',[
  {id:'C-DEMO',role:'customer',name:'Ayesha Khan',email:'customer@fairfix.com',password:'customer123',phone:'0321-5550101',address:'Gulshan-e-Iqbal, Karachi',status:'active',createdAt:d(40)},
  {id:'C-2',role:'customer',name:'Bilal Ahmed',email:'bilal@example.com',password:'customer123',phone:'0333-4440202',address:'DHA Phase 6, Karachi',status:'active',createdAt:d(25)},
  T('T-DEMO','Imran Malik','technician@fairfix.com','Malik Auto Care','Car',9,'Gulshan, Clifton','verified'),
  T('T-2','Rashid Ali','rashid@example.com','Cool Point AC','AC',6,'North Nazimabad, Gulshan','verified'),
  T('T-3','Kamran Sheikh','kamran@example.com','Speed Bike Works','Bike',4,'Korangi, Landhi','pending'),
  {id:'A-DEMO',role:'admin',name:'FairFix Admin',email:'admin@fairfix.com',password:'admin123',status:'active',createdAt:d(90)}]);
 put('categories',['Bike','Car','AC','Washing Machine'].map((n,i)=>({id:'CAT-'+i,name:n})));
 put('requests',[{id:'R-1001',customerId:'C-DEMO',category:'Car',title:'Brake noise when stopping',description:'Squealing noise from front wheels. Brake gari ruk ke awaz karti hai.',location:'Gulshan-e-Iqbal',photos:[],status:'open',createdAt:d(2)},
  {id:'R-1000',customerId:'C-2',category:'AC',title:'AC not cooling',description:'1.5 ton split AC blows warm air.',location:'DHA Phase 6',photos:[],status:'booked',createdAt:d(12)}]);
 put('quotes',[{id:'Q-2001',requestId:'R-1000',techId:'T-2',items:[{name:'Gas refill',brand:'Generic R410A',price:3500,qty:1}],labor:1500,total:5000,eta:'1 day',notes:'Leak test included',status:'accepted',createdAt:d(11)}]);
<<<<<<< HEAD
 put('bookings',[{id:'B-3001',requestId:'R-1000',quoteId:'Q-2001',customerId:'C-2',techId:'T-2',total:5000,payment:{status:'paid',method:'cash'},status:'Completed',history:[['Accepted',d(10)],['In Progress',d(9)],['Completed',d(8)]],createdAt:d(10)}]);
=======
<<<<<<< HEAD
 put('bookings',[{id:'B-3001',requestId:'R-1000',quoteId:'Q-2001',customerId:'C-2',techId:'T-2',total:5000,payment:{status:'paid',method:'cash'},status:'Completed',history:[['Accepted',d(10)],['In Progress',d(9)],['Completed',d(8)]],createdAt:d(10)}]);
=======
<<<<<<< HEAD
 put('bookings',[{id:'B-3001',requestId:'R-1000',quoteId:'Q-2001',customerId:'C-2',techId:'T-2',total:5000,payment:{status:'paid',method:'cash'},status:'Completed',history:[['Accepted',d(10)],['In Progress',d(9)],['Completed',d(8)]],createdAt:d(10)}]);
=======
 put('bookings',[{id:'B-3001',requestId:'R-1000',quoteId:'Q-2001',customerId:'C-2',techId:'T-2',total:5000,status:'Completed',history:[['Accepted',d(10)],['In Progress',d(9)],['Completed',d(8)]],createdAt:d(10)}]);
>>>>>>> ebcd0318b699bf27a10d9bcc0747e09cb2db6b08
>>>>>>> 672baaaabe209a9747345c71fa0bb90c23bc7d2e
>>>>>>> dc8ac0e1d6dc9ecb9cf1ca5279f264b243dc106a
 put('reviews',[{id:'RV-1',bookingId:'B-3001',customerId:'C-2',techId:'T-2',stars:5,text:'Honest price, quick work.',createdAt:d(7)}]);
 put('complaints',[]);put('warnings',[]);put('logs',[]);localStorage.setItem(K+'ready','1');
}
init();
