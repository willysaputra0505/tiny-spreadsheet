import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,F=Math.floor;
const B='#VALUE!',G='#N/A',H='#NUM!',D='#DIV/0!',J='#NAME?';
const T=c=>{throw{e:c}};
let SC=0;
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function R(o,A,Z){const t=[];let x;X.lastIndex=0;while(x=X.exec(o)){const k=x.slice(1).findIndex(v=>v!==void 0);t.push([k,k===0?+x[1]:k===1?x[2].slice(1,-1).replaceAll('""','"'):k===2?x[3].replaceAll('$',''):k===3?x[4].toUpperCase():x[5]])}let i=0;const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];const p=v=>t[i]?.[0]===4&&t[i][1]===v;const b=(n,s)=>()=>{let a=n();while(t[i]?.[0]===4&&s.includes(t[i][1]))a=[7,t[i++][1],a,n()];return a};const u=()=>{const a=t[i++];if(!a)throw 0;if(a[0]===0||a[0]===1)return[0,a[1]];if(a[0]===2){const s=a[1].split(':'),v=C(s[0]),w=s.length===1?v:C(s[1]);if(A>=v[0]&&A<=w[0]&&Z>=v[1]&&Z<=w[1])SC=1;return s.length===1?[1,v[0],v[1]]:[2,v[0],v[1],w[0],w[1]]}if(a[0]===3){const s=a[1];if(p('(')){i++;const v=[];if(!p(')'))do{v.push(c())}while(p(',')&&(i++,1));if(!p(')'))throw 0;i++;return[6,s,v]}return[0,({TRUE:!0,FALSE:!1})[s]??T(J)]}if(a[1]!=='(')throw 0;const d=c();if(!p(')'))throw 0;i++;return d};const n=()=>p('-')||p('+')?[4,t[i++][1],n()]:u();const y=()=>{let a=n();for(;p('%');i++)a=[5,a];return a};const c=b(b(b(b(b(y,'^'),'*/'),'+-'),'&'),'<>=<=');const a=c();if(i<t.length)throw 0;return a}
const M=s=>s[0]==="'"?s.slice(1):({TRUE:!0,FALSE:!1})[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
function W(o){
const a=new Map(),h=[];
for(const line of o.split('\n'))if(line){
const p=line.indexOf('\t'),ct=line.slice(p+1),rf=line.slice(0,p),f=ct[0]==='=',c=rf.charCodeAt(0)-64,r=+rf.slice(1);
let y;SC=0;
if(f){try{y=R(ct.slice(1),c,r);if(SC)y=[0,{e:'#CIRC!'}]}catch{y=[0,{e:B}]}}
const cc={c,r,ref:rf,f,ast:y,v:f?void 0:M(ct)};
a.set(r*32+c,cc);
f&&h.push(cc);
}
const raw=(c,r)=>{const x=a.get(r*32+c);if(!x)return null;if(!x.f||x.v!==void 0)return x.v;if(x.b)return{e:'#CIRC!'};x.b=1;try{x.v=ev(x.ast)??0}catch(e){x.v=e?.e?e:{e:B}}x.b=0;return x.v};
const V=(c,r)=>{const v=raw(c,r);if(v?.e)throw v;return v};
const n=v=>{
if(typeof v!=='string')return v===+v?v:v?1:0;
const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);
if(m===null)T(B);
return m[2]?+m[1]/100:+m[1];
};
const t=v=>typeof v==='string'?v:v===null?'':v===!0?'TRUE':v===!1?'FALSE':''+ +v.toPrecision(15);
const y=v=>typeof v==='boolean'?v:v===null?!1:typeof v==='number'?v!==0:({TRUE:!0,FALSE:!1})[v.toUpperCase()]??T(B);
const l=v=>+v===v?0:typeof v==='string'?1:2;
const nz=(v,o)=>v===null?[0,'',!1][l(o)]:v;
const u=(a,b)=>{
if(a===null&&b===null)return 0;
a=nz(a,b);b=nz(b,a);
const c=l(a),d=l(b);
if(c!==d)return c-d;
if(c===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
const x=Number(a),y=Number(b);
return x<y?-1:x>y?1:0;
};
const i=n=>n[0]===2?n.slice(1):n[0]===1?[n[1],n[2],n[1],n[2]]:null;
const s=(q,rd=V)=>{
const o=[];
for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(rd(c,r));
return o;
};
const g=a=>{
const o=[];
for(const e of a){
const r=i(e);
for(const v of r?s(r):[ev(e)]){
const w=r?v:n(v);
if(+w===w)o.push(w);
}
}
return o;
};
const z=(v,L,t)=>{
let f=-1,k=0;
for(const e of L){
if(e!==null&&l(e)===l(v)){
const o=u(e,v);
if(t===0){if(o===0)return k}
else if(t===1?o<=0:o>=0)f=k;
else break;
}
k++;
}
return f;
};
const wt=v=>Math.trunc(v);
const lk=a=>{const v=ev(a[0]);if(v===null)T(G);return[v,i(a[1])]};
const sd=(a,left)=>{
const x=t(ev(a[0]));
const nn=a[1]?wt(n(ev(a[1]))):1;
return left?x.slice(0,nn):x.slice(-nn||1/0);
};
const pt=(a,kk)=>{
const nn=F(n(ev(a[0])));
const d=new Date((nn-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][kk];
};
const sm=(a,d)=>{
const x=g(a);
if(d&&x.length===0)T(D);
let s=0;
for(const v of x)s+=v;
return d?s/x.length:s;
};
const mm=(a,h)=>{
const x=g(a);
let m=x[0]??0;
for(const v of x)if(h?v>m:v<m)m=v;
return m;
};
const fn={
SUM:a=>sm(a,0),
AVERAGE:a=>sm(a,1),
MIN:a=>mm(a,0),
MAX:a=>mm(a,1),
COUNT:a=>{let nn=0;for(const x of a){const q=i(x);if(q!==null){for(const v of s(q,raw))if(v===+v)nn++;continue}try{const v=ev(x);if(v===+v||v===!0||v===!1)nn++;else if(typeof v==='string')try{n(v);nn++}catch{}}catch{}}return nn},
IF:a=>{const c=y(ev(a[0]));if(c)return ev(a[1]);return a[2]?ev(a[2]):!1},
VLOOKUP:a=>{const[v,q]=lk(a);const col=wt(n(ev(a[2])));const ap=a[3]?ev(a[3]):!0;if(col>q[2]-q[0]+1)T('#REF!');const kk=z(v,s([q[0],q[1],q[0],q[3]]),y(ap)?1:0);if(kk<0)T(G);return V(q[0]+col-1,q[1]+kk)},
INDEX:a=>{const q=i(a[0]);let row=wt(n(ev(a[1]))),col=1;if(a[2])col=wt(n(ev(a[2])));else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)T(B);if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)T('#REF!');return V(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{const[v,q]=lk(a);const tt=a[2]?Math.sign(wt(n(ev(a[2])))):1;const kk=z(v,s(q),tt);return kk<0?T(G):kk+1},
CONCAT:a=>{let ss='';for(const x of a){const q=i(x);for(const v of q?s(q):[ev(x)])ss+=t(v)}return ss},
LEFT:a=>sd(a,!0),
RIGHT:a=>sd(a,!1),
LEN:a=>t(ev(a[0])).length,
DATE:a=>{if(a.length!==3)T(B);const[yy,mm,dd]=a.map(x=>wt(n(ev(x))));if(yy<1900||yy>9999)T(H);const mo=yy*12+(mm-1),y2=F(mo/12),d=new Date(0);d.setUTCFullYear(y2,mo-y2*12,1);return d.getTime()/864e5+25568+dd},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function bn(op,a,b){
if(op==='&')return t(a)+t(b);
if('<=>'.includes(op[0])){
const o=u(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
}
const x=n(a),y=n(b);
if(op==='+')return x+y;
if(op==='-')return x-y;
if(op==='*')return x*y;
if(op==='/')return y===0?T(D):x/y;
if(!x&&!y)T(H);
if(!x&&y<0)T(D);
const p=x**y;
return p!==p?T(H):p;
}
function ev(N){
const k=N[0];
if(k===0)return N[1];
if(k===1)return V(N[1],N[2]);
if(k===2)T(B);
if(k===3)T(J);
if(k===4){
const v=ev(N[2]);
if(N[1]==='+')return v;
return -n(v)||0;
}
if(k===5)return n(ev(N[1]))/100;
if(k===6)return fn[N[1]]?fn[N[1]](N[2]):T(J);
return bn(N[1],ev(N[2]),ev(N[3]));
}
let out='';
for(const f of h){
let v;
try{v=V(f.c,f.r)}catch(e){v=e}
out+=f.ref+'\t'+(v?.e?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v??0))+'\n';
}
return out;
}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+id,{recursive:!0});
fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
