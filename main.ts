import fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',J=P.MAKEFUN_OUTPUT_DIR??'/output',U='#VALUE!',D='#DIV/0!',R='#REF!',N='#NUM!',A='#N/A',H='#NAME?',Y='#CIRC!';
const e=v=>typeof v=='string'&&v[0]=='#';
const Q=x=>Array.isArray(x);
const n=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m==null?U:m[4]?+m[1]/100:+m[1])(/^\s*([+-]?(\d+\.?\d*)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const s=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?['FALSE','TRUE'][+v]:''+ +v.toPrecision(15);
const b=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?!!v:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:U;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);let x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const f=x=>Number.isFinite(x)?x:N;
const w=a=>{let x=n(a);return e(x)?x:x|0};
const B=(a,b,o)=>{if(Q(a)||Q(b))return U;if(e(a))return a;if(e(b))return b;if(o=='&')return s(a)+s(b);if('=<>'.includes(o[0])){let u=O(a,b);return eval('u'+(o=='='?'==':o=='<>'?'!=':o)+'0')}let x=n(a),y=n(b);if(e(x))return x;if(e(y))return y;if(o=='/')return y==0?D:f(x/y);if(o!='^')return f(o=='+'?x+y:o=='-'?x-y:x*y);if(x==0)return y==0?N:y<0?D:0;let z=x**y;return z!=z?N:f(z)};
let G;
const v=(c,r)=>{let x=G[r*32+c];if(!x)return null;if(x[5])return x[5]==2?x[3]:Y;if(!x[2])return x[3];x[5]=1;let T0=T,K0=K2;try{x[3]=E(x[2])}catch{x[3]=U}T=T0;K2=K0;x[5]=2;return x[3]};
const L=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(v(c,r));return o};
const Rc=(a,g)=>{let o=[];for(let x of a){if(Q(x)){for(let t of L(x)){if(e(t))return t;typeof t=='number'&&o.push(t)}}else{let t=n(x);if(e(t))return t;o.push(t)}}return g(o)};
const l=(u,q,t)=>{let y=-1,k=K(u);for(let j=0;j<q.length;j++){let x=q[j];if(x==null||e(x)||K(x)!=k)continue;let c=O(x,u);if(t==0){if(c==0)return j}else if(t==1?c<=0:c>=0)y=j;else break}return y};
function h(a,left){let t=s(a[0]);if(e(t))return t;let n2=a.length>1?w(a[1]):1;if(e(n2))return n2;if(n2<0)return U;return left?t.slice(0,n2):n2==0?'':t.slice(-n2)}
function q2(a,k){let x=n(a[0]);if(e(x))return x;x|=0;if(x<61||x>2958465)return N;return+new Date((x-25569)*864e5).toISOString().slice(0,10).split('-')[k]}
const Z={SUM:a=>Rc(a,x=>f(x.reduce((p,t)=>p+t,0))),AVERAGE:a=>Rc(a,x=>x.length?f(x.reduce((p,t)=>p+t,0)/x.length):D),MIN:a=>Rc(a,x=>x.length?Math.min(...x):0),MAX:a=>Rc(a,x=>x.length?Math.max(...x):0),COUNT(a){let j=0;for(let x of a){if(Q(x)){for(let t of L(x))j+=typeof t=='number'}else j+=typeof x=='number'||typeof x=='boolean'||typeof x=='string'&&!e(n(x))}return j},IF(a){let c=b(a[0]);if(e(c))return c;return c?a[1]:a.length>2?a[2]:false},VLOOKUP(a){let u=a[0];if(e(u))return u;if(u==null||Q(u))return u==null?A:U;let q=a[1];if(!Q(q))return U;let c=w(a[2]);if(e(c))return c;let p=a.length>3?b(a[3]):true;if(e(p))return p;if(c<1)return U;if(c>q[2]-q[0]+1)return R;let k=l(u,L([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:v(q[0]+c-1,q[1]+k)},INDEX(a){let q=a[0];if(!Q(q))return U;let r=w(a[1]);if(e(r))return r;let c=1;if(a.length>2){c=w(a[2]);if(e(c))return c}if(r<1||c<1)return U;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return v(q[0]+c-1,q[1]+r-1)},MATCH(a){let u=a[0];if(e(u))return u;if(u==null||Q(u))return u==null?A:U;let q=a[1];if(!Q(q))return U;let t=1;if(a.length>2){t=w(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;let k=l(u,L(q),t);return k<0?A:k+1},CONCAT(a){let o='';for(let x of a){for(let t of Q(x)?L(x):[x]){let u=s(t);if(e(u))return u;o+=u}}return o},LEFT(a){return h(a,1)},RIGHT(a){return h(a,0)},LEN(a){let t=s(a[0]);return e(t)?t:t.length},DATE(a){if(a.length<3)return U;let y=w(a[0]),m=w(a[1]),d=w(a[2]);for(let t of[y,m,d])if(e(t))return t;if(y<1900||y>9999)return N;let s2=Date.UTC(y,m-1,d)/864e5+25569;return s2<61||s2>2958465?N:s2},YEAR(a){return q2(a,0)},MONTH(a){return q2(a,1)},DAY(a){return q2(a,2)}};
const F=(d,a)=>Z[d]?Z[d](a):H;
const TK=/"(?:[^"]|"")*"|\$?[A-Za-z]\$?[1-9]\d{0,2}|\d+(?:\.\d+)?|[A-Za-z_][\w.]*|<>|<=|>=|[&+\-*/^%()=,<>:]/g;
let T,K2;
const PC={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function rf(){let u=(T[K2]||'').replace(/\$/g,'');if(!/\d/.test(u))return 0;K2++;return[u.charCodeAt(0)-64,+u.slice(1)]}
function pr(){let t=T[K2];if(t=='('){K2++;let a=ex(0);K2++;return a}if(t[0]=='"'){K2++;return t.slice(1,-1).replaceAll('""','"')}if(!isNaN(t[0])){K2++;return+t}let a=rf();if(a){if(T[K2]==':'){K2++;let b=rf();return[a[0],a[1],b[0],b[1]]}return v(a[0],a[1])}let w2=t.toUpperCase();K2++;if(T[K2]=='('){K2++;let s2=[];if(T[K2]!=')'){s2.push(ex(0));while(T[K2]==','){K2++;s2.push(ex(0))}}K2++;return F(w2,s2)}return w2=='TRUE'?true:w2=='FALSE'?false:H}
function ex(m){let a;if(T[K2]=='-'||T[K2]=='+'){let s2=T[K2++];a=s2=='+'?ex(6):B(0,ex(6),'-')}else a=pr();for(;;){let o=T[K2];if(o=='%'){K2++;a=B(a,100,'/');continue}let p=PC[o];if(p===undefined||p<m)break;K2++;a=B(a,ex(p+1),o)}return a}
const E=s2=>{T=s2.match(TK);K2=0;return ex(0)};
for(let id of fs.readdirSync(I)){G=[];let g=[];for(let line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').trim().split('\n')){let[ref,ct]=line.split('\t');let c=ref.charCodeAt(0)-64,r=+ref.slice(1),fm=ct[0]=='=';let cl=[c,r,fm?ct.slice(1):0,fm?0:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:isNaN(+ct)?ct:+ct,ref];if(fm)g.push(cl);G[r*32+c]=cl}let o='';for(let cl of g){let y=v(cl[0],cl[1]);o+=cl[4]+'\t'+(e(y)?y:typeof y=='boolean'?y?'TRUE':'FALSE':typeof y=='string'?JSON.stringify(y):''+(y??0))+'\n'}fs.mkdirSync(J+'/'+id,{recursive:true});fs.writeFileSync(J+'/'+id+'/values.txt',o)}
