import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[D,V,R,M,A,U,K]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const ie=v=>v&&v.e;
const fn=x=>isFinite(x)?x:U;
const NR=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/;
const tn=v=>typeof v=='number'?v:v===null?0:ie(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NR.exec(v.trim()));
const tt=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const tb=v=>typeof v=='boolean'?v:ie(v)?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(a,b)=>a===null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
const od=(a,b)=>{const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const EP=Date.UTC(1899,11,30);
const ct=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'%':6};
function ps(src){const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,ts=[];let m;while(m=TK.exec(src))ts.push(m);
let i=0;const io=v=>ts[i]?.[5]===v;
const nu=()=>{const t=ts[i++];
if(t[1]!==undefined)return['l',+t[1]];
if(t[2]!==undefined)return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){const p=t[3].replaceAll('$','').split(':').map(ct),a=p[0],b=p[1]||a;return p[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]]}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(io('(')){i++;const a=[];if(!io(')'))do{a.push(ex(0))}while(io(',')&&i++);i++;return['f',w,a]}return{TRUE:['l',true],FALSE:['l',false]}[w]||['n',w]}
if(t[5]==='-'||t[5]==='+')return['u',t[5],nu()];
const x=ex(0);i++;return x};
const ex=p=>{let a=nu();for(;;){const o=ts[i]?.[5],b=BP[o];if(!(b>=p))break;i++;a=o==='%'?['p',a]:['b',o,a,ex(b+1)]}return a};
return ex(0)}
const rt=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const ac=(a,l,h)=>a.length<l||a.length>h;
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});const cl={};
for(const line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;const[rf,s]=line.split('\t'),[c,r]=ct(rf);
if(s[0]==='=')cl[r*32+c]={c,r,rf,a:ps(s.slice(1))};else cl[r*32+c]={c,r,v:s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s)}}
const F=Object.values(cl).filter(x=>x.a);
for(const f of F){const s=[],g=[];const wk=n=>{if(!Array.isArray(n))return;n[0]==='r'?s.push(n):n[0]==='g'&&g.push(n);n.forEach(wk)};wk(f.a);const o=new Set();
for(const x of s){const y=cl[x[2]*32+x[1]];if(y&&y.a)o.add(y)}
for(const q of g)for(const y of F)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.add(y);
f.d=[...o]}
for(const f of F){const sn=new Set(),st=[...f.d];while(st.length){const w=st.pop();if(w===f){f.y=1;break}if(!sn.has(w)){sn.add(w);st.push(...w.d)}}}
const gv=(c,r)=>{const x=cl[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.y)return K;x.v??=ev(x.a)??0;return x.v};
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o};
const ag=(a,f)=>{const o=[];for(const x of a){const q=rt(x);if(q!==null){for(const v of cs(q)){if(ie(v))return v;typeof v=='number'&&o.push(v)}}else{const v=tn(ev(x));if(ie(v))return v;o.push(v)}}return f(o)};
const wi=x=>{const v=tn(ev(x));return ie(v)?v:Math.trunc(v)};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ie(x)||rk(x)!==rk(v))continue;const o=od(x,v),ok=!t?o===0:t>0?o<=0:o>=0;if(ok){if(!t)return k;f=k}else if(t)break}return f};
const sd=(a,l)=>{if(ac(a,1,2))return V;const t=tt(ev(a[0]));if(ie(t))return t;const n=a.length===2?wi(a[1]):1;if(ie(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||t.length)};
const pt=(a,k)=>{if(ac(a,1,1))return V;let n=tn(ev(a[0]));if(ie(n))return n;if((n=Math.floor(n))<61||n>2958465)return U;const y=new Date(EP+n*864e5);return[y.getUTCFullYear(),y.getUTCMonth()+1,y.getUTCDate()][k]};
const G={
SUM:a=>ag(a,x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>ag(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>ag(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT(a){return a.reduce((n,x)=>{const q=rt(x);if(q!==null){for(const v of cs(q))n+=typeof v=='number';return n}const v=ev(x);return n+(v!==null&&!ie(tn(v)))},0)},
IF:a=>ac(a,2,3)?V:(c=>ie(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false)(tb(ev(a[0]))),
VLOOKUP(a){if(ac(a,3,4))return V;const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=rt(a[1]);if(q===null)return V;const c=wi(a[2]);if(ie(c))return c;const p=a.length===4?tb(ev(a[3])):true;if(ie(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,cs([0,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return gv(q[1]+c-1,q[2]+k)},
INDEX(a){if(ac(a,2,3))return V;const q=rt(a[0]);if(q===null)return V;let r=wi(a[1]);if(ie(r))return r;let w=q[2]===q[4]&&q[3]>q[1],c=a.length===3?wi(a[2]):w?r:1;if(ie(c))return c;if(a.length<3&&w)r=1;if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return gv(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(ac(a,2,3))return V;const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=rt(a[1]);if(q===null)return V;let t=a.length===3?wi(a[2]):1;if(ie(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return A;const k=lk(v,cs(q),t);return k<0?A:k+1},
CONCAT(a){let s='';for(const x of a){const q=rt(x);for(const v of q!==null?cs(q):[ev(x)]){const t=tt(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>ac(a,1,1)?V:(t=>ie(t)?t:t.length)(tt(ev(a[0]))),
DATE(a){if(ac(a,3,3))return V;const p=a.map(wi);const e=p.find(ie);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s<61||s>2958465?U:s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
const bi=(op,a,b)=>{if(op==='&'){const s=tt(a),t=tt(b);return ie(s)?s:ie(t)?t:s+t}if(BP[op]===1){if(ie(a))return a;if(ie(b))return b;a=bl(a,b);b=bl(b,a);const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const x=tn(a);if(ie(x))return x;const y=tn(b);if(ie(y))return y;if(op==='/')return y===0?D:fn(x/y);if(op!=='^')return fn(op==='+'?x+y:op==='-'?x-y:x*y);if(x===0)return y===0?U:y<0?D:0;const p=x**y;return p!==p?U:fn(p)};
const ev=n=>{switch(n[0]){case 'l':return n[1];case 'r':return gv(n[1],n[2]);case 'g':return V;case 'n':return M;case 'u':{const v=ev(n[2]);return n[1]==='+'?v:(x=>ie(x)?x:-x||0)(tn(v))}case 'p':{const x=tn(ev(n[1]));return ie(x)?x:x/100}case 'f':return(G[n[1]]||(()=>M))(n[2]);case 'b':return bi(n[1],ev(n[2]),ev(n[3]))}};
const fm=v=>ie(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v+'';
fs.writeFileSync(d+'/values.txt',F.map(x=>x.rf+'\t'+fm(gv(x.c,x.r))+'\n').join(''))}
