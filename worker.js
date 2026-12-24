var xd=Object.defineProperty;var gd=(e,t)=>{for(var n in t)xd(e,n,{get:t[n],enumerable:!0})};var Yr=e=>Math.round(e)&255,ee=(e,t,n,i)=>(Yr(e)|Yr(t)<<8|Yr(n)<<16|Yr(i)<<24)>>>0,Oh=(e,t,n,i)=>(Math.round(e*127)&255|(Math.round(t*127)&255)<<8|(Math.round(n*127)&255)<<16|(i&255)<<24)>>>0,dn=(e,t)=>(Math.max(0,Math.min(65535,Math.round(e*1024)))|Math.max(0,Math.min(65535,Math.round(t*1024)))<<16)>>>0,Se=(e,t)=>(Math.round(e*65535)|Math.round(t*65535)<<16)>>>0,Vo=class{constructor(t=32768){this.cap=t,this.icap=t*2,this.nv=0,this.ni=0,this.P=new Float32Array(t*3),this.N=new Uint32Array(t),this.C=new Uint32Array(t),this.M=new Uint32Array(t),this.U=new Uint32Array(t),this.A=new Uint32Array(t),this.B=new Uint32Array(t),this.I=new Uint32Array(this.icap),this.c=4294967295,this.m=0,this.a=0,this.b=0,this.w=0,this.frame(0,0,1,0)}room(t,n){if(this.nv+t>this.cap){let i=this.cap;for(;this.nv+t>i;)i*=2;let s=(r,o)=>{let a=new r.constructor(o);return a.set(r),a};this.P=s(this.P,i*3);for(let r of["N","C","M","U","A","B"])this[r]=s(this[r],i);this.cap=i}if(this.ni+n>this.icap){let i=this.icap;for(;this.ni+n>i;)i*=2;let s=new Uint32Array(i);s.set(this.I),this.I=s,this.icap=i}}frame(t,n,i,s){return this.ox=t,this.oz=n,this.tx=i,this.tz=s,this.nx=-s,this.nz=i,this}mat(t,n,i=.85,s=0,r=255){return this.m=(t|Yr(i*255)<<8|(s&65535)<<16)>>>0,this.c=ee(n[0],n[1],n[2],r),this}data(t,n=0){return this.a=t,this.b=n,this}v(t,n,i,s,r){let o=this.nv++,a=o*3,l=this.P;return l[a]=this.ox+this.tx*t+this.nx*i,l[a+1]=n,l[a+2]=this.oz+this.tz*t+this.nz*i,this.N[o]=s,this.C[o]=this.c,this.M[o]=this.m,this.U[o]=r,this.A[o]=this.a,this.B[o]=this.b,o}q(t){let n=this.I,i=this.ni;n[i++]=t,n[i++]=t+1,n[i++]=t+2,n[i++]=t,n[i++]=t+2,n[i++]=t+3,this.ni=i}nl(t,n,i){return Oh(this.tx*t+this.nx*i,n,this.tz*t+this.nz*i,this.w)}face(t,n,i,s,r,o=0,a=0,l=0,u=0,c=0,p=0){this.room(4,6);let f=this.w;this.w=Math.min(127,c*4);let d=this.nl(0,0,1);this.w=Math.min(127,p*4);let h=this.nl(0,0,1);this.w=f;let m=this.v(t,i,r,d,dn(o,a));return this.v(n,i,r,d,dn(l,a)),this.v(n,s,r,h,dn(l,u)),this.v(t,s,r,h,dn(o,u)),this.q(m),this}quad(t,n,i,s,r=null){this.room(4,6);let o=n[0]-t[0],a=n[1]-t[1],l=n[2]-t[2],u=s[0]-t[0],c=s[1]-t[1],p=s[2]-t[2],f=a*p-l*c,d=l*u-o*p,h=o*c-a*u,m=Math.hypot(f,d,h)||1,x=this.nl(f/m,d/m,h/m),g=this.v(...t,x,r?r[0]:0);return this.v(...n,x,r?r[1]:0),this.v(...i,x,r?r[2]:0),this.v(...s,x,r?r[3]:0),this.q(g),this}tri(t,n,i){this.room(3,3);let s=n[0]-t[0],r=n[1]-t[1],o=n[2]-t[2],a=i[0]-t[0],l=i[1]-t[1],u=i[2]-t[2],c=r*u-o*l,p=o*a-s*u,f=s*l-r*a,d=Math.hypot(c,p,f)||1,h=this.nl(c/d,p/d,f/d),m=this.v(...t,h,0);this.v(...n,h,0),this.v(...i,h,0);let x=this.I;return x[this.ni++]=m,x[this.ni++]=m+1,x[this.ni++]=m+2,this}wedge(t,n,i,s,r,o){return this.quad([t-n,i-s,r],[t+n,i-s,r],[t+n,i,r+o],[t-n,i,r+o]),this.tri([t-n,i-s,r],[t-n,i,r+o],[t-n,i,r]),this.tri([t+n,i-s,r],[t+n,i,r],[t+n,i,r+o]),this}box(t,n,i,s,r,o,a=31){this.room(24,36);let l,u;return a&1&&(l=this.nl(0,0,1),u=this.v(t,i,o,l,0),this.v(n,i,o,l,0),this.v(n,s,o,l,0),this.v(t,s,o,l,0),this.q(u)),a&2&&(l=this.nl(0,1,0),u=this.v(t,s,o,l,0),this.v(n,s,o,l,0),this.v(n,s,r,l,0),this.v(t,s,r,l,0),this.q(u)),a&4&&(l=this.nl(0,-1,0),u=this.v(t,i,r,l,0),this.v(n,i,r,l,0),this.v(n,i,o,l,0),this.v(t,i,o,l,0),this.q(u)),a&8&&(l=this.nl(-1,0,0),u=this.v(t,i,r,l,0),this.v(t,i,o,l,0),this.v(t,s,o,l,0),this.v(t,s,r,l,0),this.q(u)),a&16&&(l=this.nl(1,0,0),u=this.v(n,i,o,l,0),this.v(n,i,r,l,0),this.v(n,s,r,l,0),this.v(n,s,o,l,0),this.q(u)),a&32&&(l=this.nl(0,0,-1),u=this.v(n,i,r,l,0),this.v(t,i,r,l,0),this.v(t,s,r,l,0),this.v(n,s,r,l,0),this.q(u)),this}extrude(t,n,i,s=0,r=0,o=0,a=!1,l=!1){let u=t.length/2;this.room(u*6,u*12);for(let c=0;c<u-1;c++){let p=t[c*2],f=t[c*2+1]+s,d=t[c*2+2],h=t[c*2+3]+s,m=Math.hypot(d-p,h-f);if(m<1e-4)continue;let x=this.nl(0,-(d-p)/m,(h-f)/m),g=this.v(n-p*r,f,p,x,0);this.v(i+p*o,f,p,x,0),this.v(i+d*o,h,d,x,0),this.v(n-d*r,h,d,x,0),this.q(g)}for(let c of[0,1])if(c?l:a){let p=this.nl(c?1:-1,0,0),f=c?i:n,d=this.nv;for(let h=0;h<u;h++)this.v(f,t[h*2+1]+s,t[h*2],p,0);for(let h=1;h<u-1;h++){let m=this.I;m[this.ni++]=d,m[this.ni++]=c?d+h+1:d+h,m[this.ni++]=c?d+h:d+h+1}}return this}lathe(t,n,i,s,r=8,o=0,a=Math.PI*2,l=!0,u=0){let c=s.length/2;this.room(c*2*(r+1),c*6*r);for(let p=0;p<c-1;p++){let f=s[p*2],d=s[p*2+1],h=s[p*2+2],m=s[p*2+3],x=Math.hypot(h-f,m-d)||1,g=(m-d)/x,v=-(h-f)/x,b=g,y=v,_=g,M=v;if(l){if(p>0){let S=Math.hypot(f-s[p*2-2],d-s[p*2-1])||1,R=(d-s[p*2-1])/S,I=-(f-s[p*2-2])/S;R*g+I*v>.7&&(b=(g+R)/2,y=(v+I)/2)}if(p<c-2){let S=Math.hypot(s[p*2+4]-h,s[p*2+5]-m)||1,R=(s[p*2+5]-m)/S,I=-(s[p*2+4]-h)/S;R*g+I*v>.7&&(_=(g+R)/2,M=(v+I)/2)}}let w=this.nv;for(let S=0;S<=r;S++){let R=o+(a-o)*S/r,I=Math.cos(R),C=Math.sin(R);this.v(t+I*f,i+d,n+C*f,this.nl(I*b,y,C*b),dn(S*u,d)),this.v(t+I*h,i+m,n+C*h,this.nl(I*_,M,C*_),dn(S*u,m))}let T=this.I,A=this.ni;for(let S=0;S<r;S++){let R=w+S*2;h>1e-4&&(T[A++]=R,T[A++]=R+1,T[A++]=R+3),f>1e-4&&(T[A++]=R,T[A++]=R+3,T[A++]=R+2)}this.ni=A}return this}rod(t,n,i,s,r,o,a=.02,l=3){let u=s-t,c=r-n,p=o-i,f=Math.hypot(u,c,p)||1,d=u/f,h=c/f,m=p/f,x=Math.abs(h)>.8?1:0,g=x?0:1,v=-m*g,b=m*x,y=d*g-h*x,_=Math.hypot(v,b,y)||1;v/=_,b/=_,y/=_;let M=h*y-m*b,w=m*v-d*y,T=d*b-h*v;this.room(l*2+2,l*6);let A=this.nv;for(let I=0;I<=l;I++){let C=I/l*6.2831853,L=Math.cos(C),E=Math.sin(C),N=v*L+M*E,F=b*L+w*E,B=y*L+T*E,D=this.nl(N,F,B);this.v(t+N*a,n+F*a,i+B*a,D,0),this.v(s+N*a,r+F*a,o+B*a,D,0)}let S=this.I,R=this.ni;for(let I=0;I<l;I++){let C=A+I*2;S[R++]=C,S[R++]=C+2,S[R++]=C+3,S[R++]=C,S[R++]=C+3,S[R++]=C+1}return this.ni=R,this}cable(t,n,i,s,r,o,a=.3,l=.012,u=5){let c=t,p=n,f=i;for(let d=1;d<=u;d++){let h=d/u,m=t+(s-t)*h,x=n+(r-n)*h-a*4*h*(1-h),g=i+(o-i)*h;this.rod(c,p,f,m,x,g,l,3),c=m,p=x,f=g}return this}band(t,n,i,s=1,r=0){let o=t.length/2-1,a=[];this.room(o*4,o*6);for(let c=0;c<o;c++){let p=t[c*2+2]-t[c*2],f=t[c*2+3]-t[c*2+1],d=Math.hypot(p,f)||1;a.push([-f/d,p/d,d])}let l=0,u=(c,p)=>{let f=c[0],d=c[1];if(p&&p[0]*f+p[1]*d>.6){f+=p[0],d+=p[1];let h=Math.hypot(f,d);f/=h,d/=h}return this.nl(f*s,0,d*s)};for(let c=0;c<o;c++){let p=a[c],f=u(p,a[c-1]),d=u(p,a[c+1]),h=t[c*2],m=t[c*2+1],x=t[c*2+2],g=t[c*2+3],v=r+i-n,b=l+p[2],y=this.v(...s>0?[h,n,m,f,dn(l,r)]:[x,n,g,d,dn(b,r)]);s>0?(this.v(x,n,g,d,dn(b,r)),this.v(x,i,g,d,dn(b,v)),this.v(h,i,m,f,dn(l,v))):(this.v(h,n,m,f,dn(l,r)),this.v(h,i,m,f,dn(l,v)),this.v(x,i,g,d,dn(b,v))),this.q(y),l=b}return this}fan(t,n,i=!0){let s=t.length/2;this.room(s,s*3);let r=this.nv,o=this.nl(0,i?1:-1,0);for(let u=0;u<s;u++)this.v(t[u*2],n,t[u*2+1],o,0);let a=this.I,l=this.ni;for(let u=1;u<s-1;u++)a[l++]=r,a[l++]=r+(i?u:u+1),a[l++]=r+(i?u+1:u);return this.ni=l,this}rim(t,n,i){let s=t.length/2;this.room(s*2,s*6);let r=this.nv,o=this.nl(0,1,0);for(let u=0;u<s;u++)this.v(t[u*2],i,t[u*2+1],o,0),this.v(n[u*2],i,n[u*2+1],o,0);let a=this.I,l=this.ni;for(let u=0;u<s-1;u++){let c=r+u*2;a[l++]=c,a[l++]=c+2,a[l++]=c+3,a[l++]=c,a[l++]=c+3,a[l++]=c+1}return this.ni=l,this}flat(t,n,i,s=!0){let r=t.length/2;this.room(r,n.length);let o=this.nv,a=Oh(0,s?1:-1,0,0),l=this.ox,u=this.oz,c=this.tx,p=this.tz,f=this.nx,d=this.nz;this.frame(0,0,1,0);for(let m=0;m<r;m++)this.v(t[m*2],i,t[m*2+1],a,0);this.ox=l,this.oz=u,this.tx=c,this.tz=p,this.nx=f,this.nz=d;let h=this.I;for(let m=0;m<n.length;m+=3){let x=n[m],g=n[m+1],v=n[m+2],y=(t[g*2]-t[x*2])*(t[v*2+1]-t[x*2+1])-(t[v*2]-t[x*2])*(t[g*2+1]-t[x*2+1])>0===s;h[this.ni++]=o+x,h[this.ni++]=o+(y?v:g),h[this.ni++]=o+(y?g:v)}return this}out(){let t=this.nv,n=this.P,i=null,s=0;for(let p=0;p<t*3;p++){let f=n[p]<0?-n[p]:n[p];f>s&&(s=f)}if(s<327.6){i=new Int16Array(t*4);for(let p=0,f=0,d=0;p<t;p++){let h=Math.round(n[f++]*3200),m=Math.round(n[f++]*3200),x=Math.round(n[f++]*3200);i[d++]=h>>5,i[d++]=m>>5,i[d++]=x>>5,i[d++]=-1-(h&31|(m&31)<<5|(x&31)<<10)}}let r=this.I,o=this.M,a=this.ni,l=t<65536?new Uint16Array(a):new Uint32Array(a),u=0;for(let p of[!1,!0]){p&&(this.nSolid=u);for(let f=0;f<a;f+=3){let d=o[r[f]]&255;(d===7||d===21)===p&&(l[u++]=r[f],l[u++]=r[f+1],l[u++]=r[f+2])}}let c=p=>new Uint8Array(p.slice(0,t).buffer);return{pos:i||n.slice(0,t*3),aN:new Int8Array(this.N.slice(0,t).buffer),aC:c(this.C),aM:c(this.M),aU:new Uint16Array(this.U.slice(0,t).buffer),aA:c(this.A),aB:c(this.B),index:l,nSolid:this.nSolid}}},ds=e=>{let t=0;for(let n=0,i=e.length;n<i;n+=2){let s=(n+2)%i;t+=e[n]*e[s+1]-e[s]*e[n+1]}return t/2},Zr=(e,t,n)=>{let i=!1;for(let s=0,r=e.length,o=r-2;s<r;o=s,s+=2)e[s+1]>n!=e[o+1]>n&&t<(e[o]-e[s])*(n-e[s+1])/(e[o+1]-e[s+1])+e[s]&&(i=!i);return i},W0=(e,t,n)=>{let i=1e9;for(let s=0,r=e.length;s<r;s+=2){let o=(s+2)%r,a=e[s],l=e[s+1],u=e[o]-a,c=e[o+1]-l,p=Math.max(0,Math.min(1,((t-a)*u+(n-l)*c)/(u*u+c*c||1)));i=Math.min(i,Math.hypot(a+u*p-t,l+c*p-n))}return i};function X0(e,t=[]){let n=[];for(let d=0;d<e.length;d+=2)n.push([e[d],e[d+1]]);ds(e)<0&&n.reverse();let i=n,s=(d,h,m,x)=>{let g=(v,b,y)=>(b[0]-v[0])*(y[1]-v[1])-(b[1]-v[1])*(y[0]-v[0]);return g(d,h,m)*g(d,h,x)<-1e-9&&g(m,x,d)*g(m,x,h)<-1e-9};for(let d of t){let h=[];for(let b=0;b<d.length;b+=2)h.push([d[b],d[b+1]]);ds(d)>0&&h.reverse();let m=[];for(let b=0;b<i.length;b++)for(let y=0;y<h.length;y++)m.push([(i[b][0]-h[y][0])**2+(i[b][1]-h[y][1])**2,b,y]);m.sort((b,y)=>b[0]-y[0]);let x=m[0];for(let b of m.slice(0,60)){let y=i[b[1]],_=h[b[2]],M=!0;for(let w=0;M&&w<i.length;w++)s(y,_,i[w],i[(w+1)%i.length])&&(M=!1);for(let w=0;M&&w<h.length;w++)s(y,_,h[w],h[(w+1)%h.length])&&(M=!1);if(M){x=b;break}}if(!x)continue;let[,g,v]=x;i=[...i.slice(0,g+1),...h.slice(v),...h.slice(0,v+1),...i.slice(g)]}let r=i.length,o=new Float64Array(r*2),a=[];for(let d=0;d<r;d++)o[d*2]=i[d][0],o[d*2+1]=i[d][1],a.push(d);let l=[],u=d=>o[d*2],c=d=>o[d*2+1],p=(d,h,m)=>(u(h)-u(d))*(c(m)-c(d))-(u(m)-u(d))*(c(h)-c(d)),f=r*r;for(;a.length>3&&f-- >0;){let d=!1,h=a.length;for(let m=0;m<h;m++){let x=a[(m+h-1)%h],g=a[m],v=a[(m+1)%h],b=p(x,g,v);if(b<=1e-9){if(Math.abs(b)<=1e-9){a.splice(m,1),d=!0;break}continue}let y=!0;for(let _=0;_<h;_++){let M=a[_];if(!(M===x||M===g||M===v)&&!(u(M)===u(x)&&c(M)===c(x)||u(M)===u(g)&&c(M)===c(g)||u(M)===u(v)&&c(M)===c(v))&&p(x,g,M)>=0&&p(g,v,M)>=0&&p(v,x,M)>=0){y=!1;break}}if(y){l.push(x,g,v),a.splice(m,1),d=!0;break}}d||(l.push(a[0],a[1],a[2]),a.splice(1,1))}return a.length===3&&l.push(a[0],a[1],a[2]),{pts:o,tri:l}}var i4=Math.PI*2;function Go(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var on=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255].map(n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4))};var Jr=e=>on(e).map(t=>Math.sqrt(t)*255),wn=e=>e.split(" ").map(t=>Jr("#"+t)),Z0=["5e6f56","4c6b5a","74806a","3f5a4c","6b4a30","7d5a3c","513a28","8a8a80","a7a59a","5f7480","4f6a7d","cfc4a8","d4cfc2","b0b4b6","45423e","6a5844"],q0=[0,1,2,3],Y0=[4,5,6];var Jt=(e,t,n)=>{let i=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,2246822519)|0;return i=Math.imul(i^i>>>13,1274126177),(i^i>>>16)>>>0},Oi=e=>{let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}},Hh={closed:.3,half:.44,open:.8};var Ne=(e,t,n,i={})=>({ww:e,wh:t,sill:n,fl:(i.arch||0)|(i.frame||0)<<2|(i.shut?16:0)|(i.roll?32:0)|(i.bars?64:0)|(i.geo?128:0),tr:(i.trim||0)|(i.fin||0)<<3|(i.age??1)<<6,sc:(i.sc||0)|(i.tc||0)<<4}),K0=(e,t,n)=>ee(Math.min(255,t*20),Math.min(255,n*20),e.ww*50,e.wh*50),J0=e=>ee(e.sill*50,e.fl,e.tr,e.sc),gi=(e,t=1,n=0)=>({ww:0,wh:0,sill:0,fl:0,tr:e<<3|t<<6,sc:n<<4}),Bh={khedival:{wall:wn("d3c4a2 bfae8c c2a878 bd9f88 a89c86 d2bf8c dcd3bf a39276 a18d72 c4b08c b6a78e 978975 8f8371 aa9a7e c9b68f"),gh:[4.7,5.5],fh:[3.6,4.2],bay:[2.55,3.15],sc:[...q0,...q0,...Y0,...Y0,7,9,10],par:[.9,1.3]},deco:{wall:wn("c4b594 a8977c 9c8b73 d0c7b0 b2a288 b59f82 c9b488 a99f8d 93836d"),gh:[4.4,5.2],fh:[3.3,3.7],bay:[2.7,3.4],sc:[4,5,6,0,2,7,11],par:[.8,1.2]},modern:{wall:wn("c2bbaa aea797 a19d8f c6baa0 9ea5a0 b7a98c a89880 cbc6b8 938d80"),gh:[4,4.8],fh:[3,3.4],bay:[3.2,4.4],sc:[13,14,15,7,8,13,5],par:[.9,1.1]},block:{wall:wn("bda98a cbc1aa ab9073 b89f82 9c988c c4ab82 b1b2a4 b3897a c0b294 a69884 bb9b70 aca18e 978b7a"),gh:[3.4,4.2],fh:[2.9,3.2],bay:[2.9,3.7],sc:[13,13,14,4,5,7,12,15],par:[.9,1.1]},brick:{wall:wn("8c6450 95705a 80594a 9a7a62 7b5646"),gh:[3.1,3.6],fh:[2.8,3],bay:[3.2,4.2],sc:[4,5,6,7,13,0],par:[.8,1]},villa:{wall:wn("e2dac6 dccba2 d6bd94 cfa793 e8e2d4 c9bfa8 d9c98f"),gh:[3.8,4.3],fh:[3.5,3.9],bay:[2.9,3.6],sc:[...q0,...Y0,11,12,9],par:[.7,1]},office:{wall:wn("c9b592 b8ab94 d3c9b4 a39d92 c2a987"),gh:[4.6,5.6],fh:[3.3,3.7],bay:[1.5,2.2],sc:[14,13,15,14],par:[1,1.6]},gov:{wall:wn("d0bf98 c5b187 d6c9a9 bda780"),gh:[4.6,5.4],fh:[3.7,4.2],bay:[3,3.8],sc:[6,4,7,0],par:[1,1.5]},stream:{wall:wn("ddd2ba d0c2a2 c8bda6 e0d7c4 cbc4b0 d6c39c c2c6b4 d9c7ae"),gh:[3.9,4.7],fh:[3.1,3.5],bay:[3.2,4.3],sc:[0,1,2,4,5,13,11,9],par:[.9,1.2]},shed:{wall:wn("aca290 bdb096 a08a6e 9a968c"),gh:[3.6,5.2],fh:[3,4],bay:[3.6,5],sc:[7,9,0,4],par:[.3,.6]}},Kr=(e,t,n)=>e+(t-e)*n,It=(e,t,n=0)=>e.map(i=>Math.max(0,Math.min(255,i*t+n))),xi=(e,t,n)=>e.map((i,s)=>Kr(i,t[s],n)),Vh=Jr("#a89c86"),vd=wn("9c5f45 a4694d 8f5842 a8745a 85503c b07c60"),Gh=wn("6f9c94 8fb0a8 c98f86 d0a45c 8c9f6e 7f97b0 cdbf9a b9785e"),bd=wn("2f7f86 1f6b8c 2f7a55 8a5a2c 7a2f26 3d6fa0 5a7f3c a8762c"),yd=(e,t)=>e>9560&&e<10060&&t>-2720&&t<-980&&Math.abs(e-(t<-2e3?9710+(t+2560)*.1:9790+(t+2e3)*.1))<85?"akk":e<-900&&t<-900?"zam":e>-450&&e<-150&&t>250?"gar":e>-350&&e<350&&t<-1130?"bul":e>0&&e<1e3&&t>-900&&t<200?"down":"";function j0(e){let t=yd(e.p[0],e.p[1]),n=t==="bul",i=t==="zam"||t==="gar",s=(Jt(e.seed,5,e.id)&255)/255,r=i&&e.h>13&&(e.st==="block"||e.st==="modern"&&s<.6||e.st==="deco"&&s<.45)?"stream":i&&e.h<=13&&e.h>6&&(e.st==="block"||e.st==="modern"||e.st==="deco")?"villa":Bh[e.st]?e.st:"block",o=Bh[r],a=Oi(e.seed*7919+e.id|0),l=x=>x[a()*x.length|0],u={st:r,S:o,R:a,seed:(e.seed^e.id*2654435761)>>>0&65535},c=Math.max(3,e.h),p=Kr(o.gh[0],o.gh[1],a());c<p+2.6&&(p=c);let f=Math.max(0,Math.round((c-p)/Kr(o.fh[0],o.fh[1],a())));p===c&&(f=0);let d=f?(c-p)/f:0;f>1&&d<2.75&&(f--,d=(c-p)/f),u.fam=t,Object.assign(u,{h:c,gh:p,nf:f,fh:d,par:Kr(o.par[0],o.par[1],a()),bay:Kr(o.bay[0],o.bay[1],a()),age:a()<.18?0:a()<.5?1:a()<.7?2:3,v:a()*6|0,sc:l(o.sc),tc:a()*4|0,sym:a()<.75});let h=l(o.wall),m=a()<.16;if(h=m?It(h,1.05,4):xi(h,Vh,.06+.11*u.age*(.4+.6*a())),h=It(h,(m?1:.86)+.15*a()),m&&(u.age=0),u.wall=h,u.trim=r==="brick"?Jr("#968f83"):u.tc===0?It(h,1.09,6):u.tc===1?It(h,.9):u.tc===2?xi(It(h,1.05),Jr("#e2dac8"),.55):It(h,1.03),u.side=a()<.55?xi(It(h,.93),Jr("#a49a88"),.6):h,u.ac=a()<.2?.06:a()<.65?.18:.3,u.shopR=a(),n){let x=Jt(u.seed,1,9);u.door=bd[x&7],x>>4&1&&(u.low=xi(Gh[x>>8&7],Vh,.18+.02*u.age)),r==="brick"?(u.wall=It(vd[(x>>>12)%6],.88+(x>>>20&15)*.014),u.side=u.wall):x>>16&1&&(u.wall=xi(u.wall,Gh[x>>>24&7],.45))}return u.lux=u.fam==="zam"||u.fam==="gar",u.old=r==="khedival"||r==="deco"||r==="gov",u.ads=u.lux?.06:.2,u.loft=u.lux||r==="office"||r==="gov"?0:u.fam==="bul"?.34:r==="brick"?.2:r==="block"?.13:.05,u.signBase=a()*80|0,u}function Ho(e,t,n,i=!1){let s=e.length/2,r=[];for(let l=0;l<s;l++)r.push({x:e[l*2],z:e[l*2+1],e:t?t[l]:1,m:n===l});let o=0;for(let l=0;l<s;l++){let u=r[l],c=r[(l+1)%s];o+=u.x*c.z-c.x*u.z}if(o>0!==i){let l=[];for(let u=0;u<s;u++){let c=s-1-u,p=r[c],f=r[(c-1+s)%s];l.push({x:p.x,z:p.z,e:f.e,m:f.m})}r=l}for(let l=0;l<3;l++)for(let u=0;u<r.length&&r.length>3;u++){let c=r[(u+r.length-1)%r.length],p=r[u],f=r[(u+1)%r.length],d=p.x-c.x,h=p.z-c.z,m=f.x-p.x,x=f.z-p.z,g=Math.hypot(d,h),v=Math.hypot(m,x),b=(d*x-h*m)/(g*v||1);(v<.25||g<.25||Math.abs(b)<.045&&d*m+h*x>0&&(c.e===p.e||Math.min(g,v)<1.2))&&((v>g||g<.25)&&(c.e=Math.max(p.e,g<.25?0:c.e*0+p.e)),c.m=c.m||p.m,r.splice(u,1),u--)}s=r.length;let a=[];for(let l=0;l<s;l++){let u=r[l],c=r[(l+1)%s],p=c.x-u.x,f=c.z-u.z,d=Math.hypot(p,f)||.01;a.push({i:l,x:u.x,z:u.z,tx:p/d,tz:f/d,L:d,e:u.e,m:u.m})}for(let l=0;l<s;l++){let u=a[l],c=a[(l+1)%s],p=u.tx*c.tz-u.tz*c.tx,f=u.tx*c.tx+u.tz*c.tz,d=Math.atan2(-p,f);u.aR=c.aL=d,u.mR=c.mL=Math.max(-2,Math.min(2,Math.tan(Math.max(-2.4,Math.min(2.4,d))/2))),u.nx=c,c.pv=u}return a}function tr(e,t,n=.35){let i=Math.min(n,t.L*.12),s=Math.round((t.L-2*i)/e.bay);t.L<1.7?s=0:s<1&&(s=1);let r=s?(t.L-2*i)/s:0;return s>60&&(s=60),{m:i,n:s,bw:r}}var _d=`\u0643\u0634\u0631\u064A \u0627\u0644\u0647\u0631\u0645 \u0627\u0644\u0631\u0627\u0628\u0639|Fourth Pyramid Koshary|koshary|#a5121a|#ffe27a|#ffffff|lalezar|3
\u0643\u0634\u0631\u064A \u0628\u0647\u062C\u062A \u0648\u0623\u0648\u0644\u0627\u062F\u0647|Bahgat & Sons Koshary|koshary|#f3c21b|#8f1010|#1d5a2a|rakkas|0
\u0643\u0634\u0631\u064A \u0627\u0644\u0645\u0639\u0644\u0645 \u0634\u0644\u0628\u064A|Moallem Shalaby Koshary|koshary|#0f5c33|#fff3c4|#ffcf2e|changa|1
\u0641\u0648\u0644 \u0627\u0644\u0635\u0628\u0627\u062D \u0631\u0628\u0627\u062D|Early Bird Foul|foul|#1c6b3a|#ffffff|#ffd23c|lalezar|1
\u0641\u0644\u0627\u0641\u0644 \u0623\u0645 \u0646\u0628\u064A\u0644\u0629|Om Nabila Falafel|foul|#f4ead0|#1b6a34|#c8321e|marhey|0
\u0637\u0639\u0645\u064A\u0629 \u0627\u0644\u0623\u0633\u0637\u0649 \u062D\u0646\u0641\u064A|Osta Hanafy Taameya|foul|#c9341d|#fff6dc|#ffcf3a|rakkas|5
\u0639\u0635\u064A\u0631 \u0642\u0635\u0628 \u0628\u0644\u0628\u0644|Bolbol Cane Juice|juice|#7db928|#ffffff|#ff8a1c|lalezar|1
\u0639\u0635\u0627\u0626\u0631 \u0627\u0644\u0645\u0627\u0646\u062C\u0627\u064A\u0629|The Mango Tree Juice|juice|#ff9a16|#6a1b06|#2f8a2c|lemonada|3
\u0641\u0631\u063A\u0644\u064A \u0627\u0644\u0642\u0635\u0628 \u0627\u0644\u062D\u0644\u0648|Sweet Cane|juice|#2c8c4a|#fff36b|#ffffff|marhey|0
\u0635\u064A\u062F\u0644\u064A\u0629 \u0627\u0644\u064A\u0627\u0633\u0645\u064A\u0646|El Yasmine Pharmacy|pharmacy|#f7f7f2|#0c7a4a|#0c7a4a|cairo|1
\u0635\u064A\u062F\u0644\u064A\u0629 \u0627\u0644\u0646\u064A\u0644 \u0627\u0644\u0623\u0632\u0631\u0642|Blue Nile Pharmacy|pharmacy|#0a6d6a|#ffffff|#9ff5d2|reem|1
\u0635\u064A\u062F\u0644\u064A\u0629 \u062F. \u0633\u0648\u0633\u0646|Dr. Sawsan Pharmacy|pharmacy|#0d8f55|#ffffff|#ffffff|messiri|2
\u0646\u0638\u0627\u0631\u0627\u062A \u0639\u064A\u0646 \u0627\u0644\u0635\u0642\u0631|Falcon Eye Optics|optician|#14233f|#ffffff|#4db6ff|changa|1
\u0628\u0635\u0631\u064A\u0627\u062A \u0627\u0644\u0646\u0638\u0631\u0629 \u0627\u0644\u0623\u0648\u0644\u0649|First Sight Opticians|optician|#f2f0ea|#1d2b52|#d02f2f|messiri|5
\u0623\u062D\u0630\u064A\u0629 \u0627\u0644\u0645\u0634\u0648\u0627\u0631|El Meshwar Shoes|shoes|#5a2a17|#ffe3b0|#ffe3b0|aref|7
\u0623\u062D\u0630\u064A\u0629 \u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u0633\u0639\u064A\u062F\u0629|Happy Step Shoes|shoes|#d9184a|#ffffff|#ffe14d|lemonada|1
\u062C\u0632\u0645 \u0639\u0646\u062A\u0631|Antar Shoes|shoes|#111418|#ffc928|#e8321e|rakkas|2
\u0623\u0642\u0645\u0634\u0629 \u0627\u0644\u063A\u0632\u0627\u0644|El Ghazal Fabrics|fabrics|#7a1430|#ffe7b8|#e9b949|aref|4
\u0645\u0627\u0646\u064A\u0641\u0627\u062A\u0648\u0631\u0629 \u0623\u0648\u0644\u0627\u062F \u0645\u0646\u0635\u0648\u0631|Mansour Sons Textiles|fabrics|#234a7a|#fff4d8|#ffc94a|rakkas|0
\u062D\u0631\u064A\u0631 \u0648\u0642\u0637\u0646 \u0627\u0644\u0633\u062A \u0632\u064A\u0646\u0628|Sitt Zeinab Silk & Cotton|fabrics|#ece1c6|#7a1d3c|#7a1d3c|messiri|6
\u0645\u0643\u062A\u0628\u0629 \u0623\u0644\u0641 \u062D\u0643\u0627\u064A\u0629|Thousand Tales Books|books|#14402e|#f2d99a|#f2d99a|aref|7
\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0648\u0631\u0642 \u0627\u0644\u0642\u062F\u064A\u0645|Old Paper Bookshop|books|#e8dbbd|#4a2412|#a8342a|rakkas|6
\u0645\u0648\u0628\u0627\u064A\u0644\u0627\u062A \u0631\u0646\u0629|Ranna Mobiles|mobile|#2316a8|#ffffff|#19e0ff|changa|1
\u0623\u0644\u0648 \u0644\u0644\u0645\u062D\u0645\u0648\u0644|Allo Mobile|mobile|#ff6a00|#ffffff|#1b1b1b|lalezar|1
\u0643\u0644\u0647 \u062A\u0645\u0627\u0645 \u0644\u0644\u0634\u062D\u0646 \u0648\u0627\u0644\u0643\u0631\u0648\u062A|Kollo Tamam Top-up|mobile|#e9112d|#ffffff|#ffe100|cairo|5
\u0645\u062E\u0628\u0632 \u0627\u0644\u0633\u0646\u0627\u0628\u0644|El Sanabel Bakery|bakery|#f0c25a|#6b3208|#8f4a12|marhey|0
\u0639\u064A\u0634 \u0648\u0641\u064A\u0646\u0648 \u0623\u0628\u0648 \u0633\u0645\u0631\u0629|Abu Samra Bakery|bakery|#8c4a1e|#fff0cf|#ffd37a|lalezar|7
\u062D\u0644\u0648\u064A\u0627\u062A \u0628\u0633\u0628\u0648\u0633\u0629 \u0647\u0627\u0646\u0645|Basbousa Hanem Sweets|sweets|#b3125f|#fff0d6|#ffd257|lemonada|3
\u0643\u0646\u0627\u0641\u0629 \u0627\u0644\u0623\u0645\u064A\u0631 \u0627\u0644\u0635\u063A\u064A\u0631|Little Prince Konafa|sweets|#0b4a6e|#ffdf8d|#ffdf8d|aref|1
\u062D\u0644\u0648\u0627\u0646\u064A \u0633\u0643\u0631\u0629|Sokkara Patisserie|sweets|#fff2f4|#c21e56|#c21e56|marhey|2
\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u062F\u0642\u064A\u0642\u0629|The Minute Watches|watches|#101b2d|#e7c26a|#e7c26a|messiri|4
\u0633\u0627\u0639\u0627\u062A\u064A \u0627\u0644\u0632\u0645\u0646 \u0627\u0644\u062C\u0645\u064A\u0644|Good Old Times Watchmaker|watches|#3a2a1a|#f4dfb4|#d9a441|aref|7
\u062A\u0631\u0632\u064A \u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0638\u0628\u0648\u0637|Perfect Fit Tailor|tailor|#20303f|#ffffff|#f0b53a|rakkas|0
\u062A\u0631\u0632\u064A \u0627\u0644\u0634\u064A\u0627\u0643\u0629|El Shiaka Tailor|tailor|#e4d6b4|#2a2118|#a22a1c|aref|6
\u0633\u0641\u0631\u064A\u0627\u062A \u062C\u0646\u0627\u062D \u0627\u0644\u0633\u0644\u0627\u0645\u0629|Safe Wing Travel|travel|#0b6bb0|#ffffff|#ffd02e|cairo|1
\u0631\u062D\u0644\u0627\u062A \u0628\u062D\u0631 \u0648\u0634\u0645\u0633|Sea & Sun Trips|travel|#13a0b8|#fff7d0|#ff8f1f|marhey|1
\u0633\u064A\u0646\u0645\u0627 \u0627\u0644\u0642\u0645\u0631|El Qamar Cinema|cinema|#130b1e|#ffd64a|#ff2d55|lalezar|3
\u0633\u064A\u0646\u0645\u0627 \u0627\u0644\u0646\u062C\u0645\u0629 \u0627\u0644\u0635\u064A\u0641\u064A|Star Summer Cinema|cinema|#8a0f1c|#fff1c4|#ffd23c|rakkas|3
\u0642\u0647\u0648\u0629 \u0627\u0644\u0645\u0632\u0627\u062C|El Mazag Cafe|cafe|#2a1a10|#f3cf8a|#f3cf8a|aref|7
\u0645\u0642\u0647\u0649 \u0627\u0644\u0623\u0635\u062F\u0642\u0627\u0621|Friends' Coffeehouse|cafe|#0f4a3a|#ffe9b5|#ffb92e|rakkas|4
\u0643\u0627\u0641\u064A\u0647 \u0634\u0628\u0627\u0643|Shobbak Cafe|cafe|#efe6d2|#2b2b2b|#c4572a|reem|2
\u0642\u0647\u0648\u0629 \u0639\u0645 \u0633\u064A\u062F|Amm Sayed Coffee|cafe|#1f5f8a|#fff2c9|#fff2c9|rakkas|6
\u0642\u0637\u0639 \u063A\u064A\u0627\u0631 \u0627\u0644\u0623\u0633\u0637\u0649 \u062D\u0645\u0627\u0645\u0629|Osta Hamama Spare Parts|parts|#f5d311|#101010|#d01616|cairo|0
\u0632\u064A\u0648\u062A \u0648\u0641\u0644\u0627\u062A\u0631 \u0627\u0644\u0633\u0631\u0639\u0629|El Soraa Oils & Filters|parts|#c81e1e|#ffffff|#ffd400|changa|5
\u0643\u0627\u0648\u062A\u0634 \u0648\u0628\u0637\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0646\u0633\u0631|El Nesr Tyres & Batteries|parts|#133c7c|#ffe600|#ffffff|cairo|0
\u0635\u0627\u0644\u0648\u0646 \u0646\u0639\u064A\u0645\u0627|Naeeman Barber|barber|#ffffff|#c21a2b|#1e4fa8|lalezar|5
\u062D\u0644\u0627\u0642 \u0627\u0644\u0630\u0648\u0642|El Zoq Barber|barber|#16213a|#ffffff|#ff3b3b|changa|2
\u0639\u0637\u0648\u0631 \u0645\u0633\u0643 \u0627\u0644\u0644\u064A\u0644|Night Musk Perfumes|perfume|#24123c|#f0c8ff|#d59bff|aref|2
\u0639\u0637\u0648\u0631 \u0627\u0644\u0648\u0631\u062F\u0629|El Warda Perfumes|perfume|#7d1035|#ffdfe8|#f5b942|messiri|4
\u0646\u062C\u0641 \u0648\u062B\u0631\u064A\u0627\u062A \u0627\u0644\u0646\u0648\u0631|El Nour Chandeliers|lamps|#1b1408|#ffe08a|#ffc832|rakkas|3
\u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u0644\u0645\u0628\u0627\u062A \u0627\u0644\u0634\u0639\u0627\u0639|El Shoaa Electrics|lamps|#0a4aa0|#ffffff|#ffe600|cairo|1
\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0627\u0628\u062A\u0633\u0627\u0645\u0629|Smile Photo Studio|photo|#f7c600|#151515|#d11f1f|lalezar|1
\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0627\u0644\u0644\u0642\u0637\u0629|El La'ta Studio|photo|#1d1d24|#ffffff|#22c7ff|changa|2
\u0644\u0648\u0643\u0627\u0646\u062F\u0629 \u0627\u0644\u0631\u0627\u062D\u0629|El Raha Hotel|hotel|#123a5c|#ffe9b0|#ffce57|aref|4
\u0628\u0646\u0633\u064A\u0648\u0646 \u0627\u0644\u0633\u0639\u0627\u062F\u0629|Pension El Saada|hotel|#6d1b2a|#fff0d0|#ffd67a|rakkas|2
\u0645\u0643\u062A\u0628\u0629 \u0648\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0642\u0644\u0645|The Pen Stationery|books|#0f7fc0|#ffffff|#ffe04a|marhey|1
\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0634\u064A\u0627\u0643\u0629|El Shiaka Fashion|clothes|#d32f6a|#ffffff|#ffffff|lemonada|1
\u0642\u0645\u0635\u0627\u0646 \u0648\u0628\u062F\u0644 \u0627\u0644\u0628\u0627\u0634\u0627|El Basha Shirts & Suits|clothes|#1c2230|#e9cf8f|#e9cf8f|aref|4
\u0645\u0644\u0627\u0628\u0633 \u0623\u0637\u0641\u0627\u0644 \u0641\u0631\u0627\u0634\u0629|Farasha Kids Wear|clothes|#ff7ab0|#ffffff|#ffef5a|marhey|1
\u062C\u064A\u0646\u0632 \u0645\u064A\u062F\u0627\u0646|Midan Jeans|clothes|#1b3f7a|#ffffff|#ff4d2e|changa|5
\u0628\u0642\u0627\u0644\u0629 \u0627\u0644\u0628\u0631\u0643\u0629|El Baraka Grocery|grocery|#1a7a3c|#ffffff|#ffd93a|rakkas|0
\u0633\u0648\u0628\u0631 \u0645\u0627\u0631\u0643\u062A \u0627\u0644\u0644\u0642\u0645\u0629|El Lo'ma Market|grocery|#e01f26|#ffffff|#fff200|lalezar|1
\u0639\u0637\u0627\u0631\u0629 \u0627\u0644\u062D\u0627\u062C \u0632\u0639\u0641\u0631\u0627\u0646|Hagg Zaafaran Spices|grocery|#8a4b12|#ffe8b8|#ffc23a|rakkas|7
\u0644\u0628 \u0648\u0633\u0648\u062F\u0627\u0646\u064A \u0627\u0644\u062A\u0633\u0627\u0644\u064A|El Tasaly Nuts|grocery|#f2b01e|#7a2208|#1f6d32|marhey|3
\u062E\u0631\u062F\u0648\u0627\u062A \u0648\u0639\u062F\u062F \u0627\u0644\u0645\u0633\u0645\u0627\u0631|El Mosmar Hardware|parts|#4a5560|#ffffff|#ffb400|cairo|6
\u0645\u0641\u0631\u0648\u0634\u0627\u062A \u0627\u0644\u0628\u064A\u062A \u0627\u0644\u0633\u0639\u064A\u062F|Happy Home Furnishings|clothes|#5d2f7a|#fff1d8|#ffcf5a|messiri|1
\u0630\u0647\u0628 \u0648\u0645\u062C\u0648\u0647\u0631\u0627\u062A \u0644\u0624\u0644\u0624\u0629|Lo'loa Jewellery|jewel|#0f0f12|#f2cd6b|#f2cd6b|aref|4
\u0641\u0636\u064A\u0627\u062A \u0648\u0646\u062D\u0627\u0633 \u0627\u0644\u062E\u0627\u0646|El Khan Silver & Brass|jewel|#3b2412|#f0c67a|#f0c67a|aref|7
\u0632\u0647\u0648\u0631 \u0627\u0644\u0631\u0628\u064A\u0639|Spring Flowers|flowers|#e8f3df|#b3205a|#2f8a3a|lemonada|5
\u062A\u0635\u0644\u064A\u062D \u062A\u0644\u064A\u0641\u0632\u064A\u0648\u0646\u0627\u062A \u0627\u0644\u0641\u0647\u0644\u0648\u064A|El Fahlawy TV Repair|mobile|#2b2f36|#7dff9a|#7dff9a|changa|6
\u0645\u0637\u0639\u0645 \u0644\u0642\u0645\u0629 \u0647\u0646\u064A\u0629|Lo'ma Haneya Restaurant|foul|#8f1d14|#ffe9c2|#ffc845|rakkas|3
\u062D\u0648\u0627\u0648\u0634\u064A \u0648\u0643\u0628\u062F\u0629 \u0627\u0644\u0628\u0631\u0646\u0633 \u0627\u0644\u0635\u063A\u064A\u0631|Hawawshi & Kebda|foul|#f08a12|#40100a|#ffffff|lalezar|0
\u0645\u0634\u0648\u064A\u0627\u062A \u0627\u0644\u062F\u062E\u0627\u0646 \u0627\u0644\u0623\u0628\u064A\u0636|White Smoke Grill|foul|#1a1512|#ff8a2a|#ff3d1f|rakkas|2
\u0622\u064A\u0633 \u0643\u0631\u064A\u0645 \u062F\u0646\u062F\u0648\u0631\u0645\u0629|Dandorma Ice Cream|juice|#8fd8ee|#d81b60|#ffffff|marhey|1
\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0633\u0648\u0627\u0642\u0629 \u0627\u0644\u0647\u0627\u062F\u064A\u0629|Calm Driving School|travel|#ffd400|#12325c|#d01818|cairo|0
\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0648\u0623\u0644\u0639\u0627\u0628 \u0643\u0627\u0628\u0644|Cable Computers|mobile|#0b0f1c|#38ffb0|#ff4fd8|changa|2
\u0633\u062A\u0627\u0626\u0631 \u0648\u062A\u0646\u062C\u064A\u062F \u0623\u0628\u0648 \u062E\u064A\u0637|Abu Kheit Upholstery|fabrics|#6e7f3a|#fff7dc|#fff7dc|rakkas|6
\u0646\u062D\u062A \u0648\u0628\u0631\u0627\u0648\u064A\u0632 \u0627\u0644\u0644\u0648\u062D\u0629|El Loha Frames|photo|#d9c7a0|#4b1e12|#4b1e12|messiri|7
\u0647\u062F\u0627\u064A\u0627 \u0648\u062A\u062D\u0641 \u0634\u0648\u0634\u0648|Shoushou Gifts|clothes|#ee3f7f|#ffffff|#ffe95a|lemonada|3
\u0645\u063A\u0633\u0644\u0629 \u0648\u0645\u0643\u0648\u0627\u0629 \u0627\u0644\u0628\u062E\u0627\u0631|El Bokhar Laundry|tailor|#e9f4fa|#0e5fa8|#0e5fa8|cairo|5`,jr=_d.split(`
`).map((e,t)=>{let[n,i,s,r,o,a,l,u]=e.split("|");return{i:t,ar:n,en:i,kind:s,bg:r,fg:o,ac:a,font:l,look:+u}}),$0=jr.length,l4=`\u062F. \u0633\u0646\u0627\u0646 - \u0623\u0633\u0646\u0627\u0646|Dr. Senan, Dentist|#ffffff|#0b5fa5
\u0645\u062D\u0627\u0633\u0628 \u0642\u0627\u0646\u0648\u0646\u064A - \u0645. \u062F\u0641\u062A\u0631|M. Daftar, Accountant|#0d2c4d|#ffffff
\u0645\u062D\u0627\u0645\u064A \u0628\u0627\u0644\u0646\u0642\u0636 - \u0623. \u0645\u064A\u0632\u0627\u0646|A. Mizan, Lawyer|#111111|#f2cf6a
\u0645\u0631\u0643\u0632 \u0644\u063A\u0627\u062A \u0627\u0644\u0644\u0633\u0627\u0646 \u0627\u0644\u0637\u0648\u064A\u0644|Long Tongue Languages|#d11f2a|#ffffff
\u062F. \u0646\u0628\u0636 - \u0628\u0627\u0637\u0646\u0629 \u0648\u0642\u0644\u0628|Dr. Nabd, Heart|#0c7a55|#ffffff
\u0645\u0639\u0647\u062F \u0628\u0627\u0644\u064A\u0647 \u0627\u0644\u0628\u062C\u0639\u0629|Swan Ballet School|#f3e9f2|#8d2a6b
\u062F\u0627\u0631 \u0646\u0634\u0631 \u0627\u0644\u062D\u0628\u0631|El Hebr Publishing|#23262b|#e8e2d2
\u0645\u0643\u062A\u0628 \u0647\u0646\u062F\u0633\u064A \u0645\u0633\u0637\u0631\u0629|Mastara Engineers|#e9e4d4|#1b3e6b
\u0623\u0634\u0639\u0629 \u0648\u062A\u062D\u0627\u0644\u064A\u0644 \u0627\u0644\u0648\u0636\u0648\u062D|Clear Labs|#f6fbff|#0a66b0
\u062A\u0639\u0644\u064A\u0645 \u0639\u0648\u062F \u0648\u0643\u0645\u0627\u0646 \u0627\u0644\u0646\u063A\u0645|El Nagham Oud Lessons|#4a2413|#ffdf9c
\u0634\u0631\u0643\u0629 \u0634\u062D\u0646 \u0627\u0644\u062C\u0645\u0644 \u0627\u0644\u0633\u0631\u064A\u0639|Fast Camel Cargo|#ffb400|#1a1a1a
\u062F. \u0636\u062D\u0643\u0629 - \u0623\u0637\u0641\u0627\u0644|Dr. Dehka, Children|#ffe9f0|#d02f77
\u0643\u0648\u0631\u0633\u0627\u062A \u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0628\u0643\u0631\u0629|Tomorrow Computer Courses|#172b6b|#7ef0ff
\u062E\u064A\u0627\u0637\u0629 \u0641\u0633\u0627\u062A\u064A\u0646 \u0623\u0641\u0631\u0627\u062D \u0644\u064A\u0644\u0629|Leila Wedding Dresses|#fff4f7|#a3214f
\u062C\u0645\u0639\u064A\u0629 \u0645\u062D\u0628\u064A \u0627\u0644\u0642\u0637\u0637|Cat Lovers Society|#2f7d6d|#fff5d0
\u062F\u0627\u0631 \u0623\u0632\u064A\u0627\u0621 \u062F\u0627\u0646\u062A\u064A\u0644\u0627|Dantella Fashion House|#1a1220|#f3b7d0`.split(`
`).map(e=>{let[t,n,i,s]=e.split("|");return{ar:t,en:n,bg:i,fg:s}}),c4=[["\u0628\u064A\u0628\u0648 \u0643\u0648\u0644\u0627","BIBO COLA","#d01525","#ffffff"],["\u0634\u0627\u064A \u0627\u0644\u0639\u0635\u0627\u0631\u064A","EL ASARY TEA","#0f6b34","#ffe27a"],["\u0645\u0643\u0631\u0648\u0646\u0629 \u0627\u0644\u0645\u0644\u0643\u0629 \u0646\u0641\u0631\u062A\u0627\u062A\u0627","NEFERTATA PASTA","#f5c518","#a01414"],["\u0631\u0627\u062F\u064A\u0648 \u0627\u0644\u0645\u0646\u064A\u0644","EL MANIAL RADIO","#10203c","#5fe0ff"],["\u0628\u0637\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0641\u064A\u0644","ELEPHANT BATTERIES","#ff6a00","#111111"],["\u0635\u0627\u0628\u0648\u0646 \u0646\u0638\u0644\u0629","NAZLA SOAP","#ffffff","#1467b5"],["\u0628\u0646\u0643 \u0627\u0644\u062D\u0635\u0627\u0644\u0629","PIGGY BANK","#0b4b8c","#ffd23c"],["\u0633\u0645\u0646\u0629 \u0627\u0644\u0628\u064A\u062A \u0627\u0644\u0643\u0628\u064A\u0631","BIG HOUSE GHEE","#ffe9a8","#9a2a10"]].map(([e,t,n,i])=>({ar:e,en:t,bg:n,fg:i})),Wh=4096,Xh=6144,qh=2816,Yh=qh+660,Zh=Yh+512,Md=Zh+256,wd=Md+384,h4=wd+512,f4={w:819,h:176,aspect:819/176};var Sd=e=>[e%5*819,(e/5|0)*176,819,176],Td=e=>[e%24*170,qh,170,660],Ad=e=>[(e&3)*1024,Yh+(e>>2)*256,1024,256],Ed=e=>[(e&7)*512,Zh+(e>>3)*128,512,128];var Wo=([e,t,n,i],s=2)=>({u0:(e+s)/Wh,v0:1-(t+i-s)/Xh,u1:(e+n-s)/Wh,v1:1-(t+s)/Xh}),Kh=e=>Wo(Sd(e%$0)),Jh=e=>Wo(Td(e%24)),jh=e=>Wo(Ad(e%8)),Q0=e=>Wo(Ed(e%16));var Rd={WALL:0,PLAST:1,STONE:2,CONC:3,BRICK:4,PAINT:5,METAL:6,RAIL:7,SIGN:8,NEON:9,CLOTH:10,GLAZ:11,SHOP:12,ROLL:13,ROOF:14,WOOD:15,ACF:16,LOUV:17,DOOR:18,CURT:19,LEAF:20,LATT:21,CABLE:22,LAMP:23,CLAD:24,DISH:25},Be=13,k0=(...e)=>e.map(t=>Math.sqrt(t)*255),Y=Rd,De=e=>on(e).map(t=>Math.sqrt(t)*255),Cd=[...new Set(jr.map(e=>e.kind))],k=Object.fromEntries(Object.entries({iron:"#1f1e1d",ironG:"#2f3d35",ironB:"#3b2c22",white:"#dcd8cc",ac:"#cfccc0",steel:"#8f9396",conc:"#958f84",dconc:"#7a746a",roof:"#8d8372",dark:"#26231f",cable:"#1a1918",wood:"#6b4a30",wood2:"#8a6540",marble:"#9f9583",granite:"#6d5348",tankB:"#2d5f94",tankW:"#cfccc2",tankK:"#26282a",dish:"#c4c1b6",rust:"#7a4a2e",brick:"#87604d",leaf:"#4c6430",red:"#a8322a",green:"#2f6b45",blue:"#2f5f92",tarp:"#4f7a58"}).map(([e,t])=>[e,De(t)])),er=["#e6e0d2","#c8d3dc","#a8433a","#3c5f8c","#d8b04a","#6a8a5a","#2b2d33","#cf8f9b","#e9e6df","#7c6a9a","#d9d2bd","#417f86"].map(De),$h=jr.filter(e=>/^(clothes|shoes|mobile|jewel|perfume|cafe|sweets|watches|optician|juice|koshary|fabrics)$/.test(e.kind)).map(e=>e.i),Pd=jr.map(e=>({bg:De(e.bg),ac:De(e.ac),glow:[.25,.9,1,.85,.45,.4,.08,.3][e.look],neon:e.look===2||e.look===3,k:Cd.indexOf(e.kind)})),Bi=(e,t,n)=>e+(t-e)*n,Qh=Math.PI*2,Id=[[0,-1.05,.1,-1,.1,-.78,.2,-.7,.2,-.56,.3,-.5,.62,-.3,.66,-.12,.78,-.04,.8,.08,0,.14],[0,-.7,.08,-.66,.08,-.48,.22,-.4,.5,-.24,.54,-.06,.6,.04,0,.1],[0,-.45,.12,-.4,.14,-.22,.34,-.1,.36,.05,0,.08],[0,-.32,.42,-.26,.44,0,0,.04]],kh=[[0,-.22,.07,-.18,.07,-.09,.15,-.03,.15,.04,0,.07],[0,-.16,.1,-.12,.1,.02,0,.04],[0,-.3,.05,-.29,.05,0,0,.02]],Ld=[[0,-1.05,.14,-.62,.64,-.22,.8,.08,0,.14],[0,-.7,.16,-.4,.58,.02,0,.1],[0,-.45,.14,-.2,.36,.05,0,.08],[0,-.32,.44,-.2,.44,0,0,.04]],Nd=[0,-.2,.15,-.02,0,.06],Dd=[0,0,.07,.01,.07,.1,0,.12],tl=class{constructor(t,n,i,s){this.w=t,this.b=n,this.lod=s,this.D=j0(n),this.list=i,this.L=i.lights,this.ox=i.ox,this.oz=i.oz;let r=o=>{let a=new Array(o.length);for(let l=0;l<o.length;l+=2)a[l]=o[l]-i.ox,a[l+1]=o[l+1]-i.oz;return a};this.ring=r(n.p),this.holes=(n.holes||[]).map(r),this.top=this.D.h+this.D.par}zone(t,n,i,s,r,o,a,l,u,c,p=0){let f=this.w,d=(n-t)/(i||1),h=(r-s)/(o||1);f.mat(Y.WALL,u,p+(this.lod&&p?.502:0),c).data(K0(a,d,h),J0(a)),f.face(t,n,s,r,l,0,0,i||1,o||1,this.top-s,this.top-r),f.data(0,0)}zoneM(t,n,i,s,r,o,a,l,u,c,p,f,d=0){let h=this.w,m=(n-t)/i,x=(a-o)/(l||1);h.mat(Y.WALL,p,d+(this.lod?.502:0),f,i).data(K0(u,m,x),J0(u)),h.face(t-s,n+r,o,a,c,1-s/m,0,1+i+r/m,l||1,this.top-o,this.top-a),h.data(0,0)}fd(t){return this.w.w=t===1?this.lod===0?1:0:t===2&&this.lod===1?2:0,this}plast(t,n=.87,i=Y.PLAST){return this.w.mat(i,t,n,this.D.seed),this.w}build(){let{D:t,w:n}=this,i=t.st,s=this.b.e,r=this.b.main;if(i==="stream"&&this.b.corner!==!1){let a=this.curve();a&&([this.ring,s,r]=a)}if(i==="villa"&&t.fam!=="bul"&&t.fam!=="down"&&t.h<17){let a=this.garden();a&&([this.ring,s,r]=a)}let o=Ho(this.ring,s,r);this.W=o;for(let a of o)n.frame(a.x,a.z,a.tx,a.tz),this.E=a,a.s=Jt(t.seed,a.i,77)&65532,this.R=Oi(a.s*31+7),a.e===0?this.party(a):a.e===5?this.arc(a):a.e===1||a.L<2.2?this.back(a):i==="stream"?this.stream(a):i==="office"?this.office(a):i==="shed"?this.shed(a):i==="khedival"||i==="villa"||i==="gov"||i==="deco"?this.classic(a):this.flats(a);for(let a of this.holes)for(let l of Ho(a,null,-1,!0))n.frame(l.x,l.z,l.tx,l.tz),this.E=l,l.s=Jt(t.seed,l.i,99)&65532,this.R=Oi(l.s),l.e=1,this.back(l,!0);i==="khedival"&&t.nf>2&&this.b.corner!==!1&&this.corner(o),this.roof()}corner(t){let{D:n,w:i,lod:s}=this;if(!((n.seed&7)>4))for(let r of t){let o=r.nx;if(r.e<2||o.e<2||r.L<7||o.L<7||r.aR<.7||r.aR>2.2)continue;let a=o.x,l=o.z,u=-r.tz-o.tz,c=r.tx+o.tx,p=Math.hypot(u,c)||1,f=2.05,d=.55,h=a-u/p*d,m=l-c/p*d,x=10,g=n.gh,v=n.h+1.5,b=Math.atan2(c,u),y=Ne(.72,Math.min(n.fh-.8,2.5),.5,{arch:n.v&1,trim:1,shut:0,sc:n.sc,tc:n.tc,age:n.age}),_=2*f*Math.tan(Math.PI/x);for(let S=0;S<x;S++){let R=b+(S+.5-x/2)*Math.PI*2/x,I=Math.cos(R),C=Math.sin(R);Math.cos(R-b)<-.45||(i.frame(h+I*f-C*_/2,m+C*f+I*_/2,C,-I),this.zone(0,_,1,g,g+n.nf*n.fh,n.nf,S&1?gi(0,n.age,n.tc):y,0,It(n.wall,1.04),r.s+S*3),this.zone(0,_,1,g+n.nf*n.fh,v,1,gi(0,n.age),0,n.trim,r.s+60))}i.frame(h,m,1,0),this.plast(n.trim);let M=s>1?8:s?10:20;if(i.lathe(0,0,g,[.2,-1.1,f*.62,-.55,f+.02,0],M),s<2)for(let S=1;S<n.nf;S++)i.lathe(0,0,g+S*n.fh,[f,-.16,f+.16,-.06,f+.16,.04,f,.07],M);i.lathe(0,0,v,[f,-.7,f+.12,-.6,f+.42,-.2,f+.46,0,f*.9,.02],M);let w=n.v<3?It(n.wall,.9):n.v<5?De("#6f7f78"):De("#8a8f92");i.lathe(0,0,v,[f*.82,0,f*.82,.9,f*.9,1],M),this.plast(w,.55,n.v<3?Y.PLAST:Y.PAINT);let T=[],A=s>1?3:7;for(let S=0;S<=A;S++){let R=S/A*Math.PI/2;T.push(Math.max(S===A?0:.05,Math.cos(R)*f*.9),1+Math.sin(R)*f*1.15)}i.lathe(0,0,v,T,M),s<2&&(this.plast(n.trim),i.lathe(0,0,v+1+f*1.13,[.22,0,.1,.22,.16,.42,.05,.6,.03,1.5,0,1.55],6)),this.tower=[h,m,f+.3];break}}party(t){let{D:n,w:i,lod:s}=this,r=n.R(),o=this.top,a=n.h,l=Math.max(1,Math.round(t.L/3.8)),u=n.nf+1,c=a/u,p=t.L/l,f=n.st==="brick"?2:r<.42?7:r<.8?0:4,d=n.st==="brick"?n.wall:f===7?It(k.brick,.85+r*.5):xi(n.side,k.conc,.55),[h,m]=this.next(t);if(h>o+.3)return;let x=h>1?h-.4:0,g=(Jt(t.s,5,5)&1023)/1024,v=a-m,b=Math.min(t.L-1.2,v-2.8,7+(t.s>>3&15)*.4),y=0,_=0;if(t.L>5.8&&g<n.ads&&(b>4.4?(y=1+(t.s>>4)%8,_=b):v>4&&(_=Math.min(t.L-1.2,(v-2.4)*4,15),y=_>5?9+(t.s>>4)%8:0)),i.mat(Y.WALL,d,s?.502:0,t.s,y?_*10:0).data(ee(p*20,c*20,l,u),ee(Math.min(255,h*2),y,f<<3|192,64|n.tc<<4)),i.face(0,t.L,x,o,0,0,x/c,l,o/c,o-x,0),i.data(0,0),s||u<3)return;let M=R=>[(R&255)/255,(R>>>8&255)/255,(R>>>16&255)/255,(R>>>24)/255],w=M(Jt(t.s,7,1)),T=M(Jt(t.s,8,2));if(w[3]<=.12)return;let A=Math.floor(w[1]*(l-.01)),S=[[A,11]];l>3&&T[2]>.35&&S.push([Math.floor((w[1]*(l-.01)+l*.5)%l),12]);for(let[R,I]of S){let C=(R+.5)*p;C+.75<t.L&&this.pipe(C+.68,.03,Math.max(.2,h),a-.4,.057,T[0]<.4?k0(.105,.075,.055):T[0]<.75?k0(.36,.355,.33):It(d,.87));for(let L=1;L<u;L++){let E=M(Jt(t.s,L+3,I));E[2]<.4&&L*c>h&&C>1.6&&this.ac(C-1.15,L*c+1.44,0,E[0])}}}next(t){let n=1e9,i=0,s=Math.max(4,Math.ceil(t.L/2.2));for(let r=0;r<=s;r++){let o=Math.max(.12,Math.min(t.L-.12,t.L*r/s)),a=t.x+t.tx*o-t.tz*.5+this.ox,l=t.z+t.tz*o+t.tx*.5+this.oz,u=0;for(let c of this.list)c===this.b||c.h<=u||!c.bb||a<c.bb[0]||a>c.bb[1]||l<c.bb[2]||l>c.bb[3]||Zr(c.p,a,l)&&!(c.vil??=j0(c).st==="villa")&&(u=c.h);n=Math.min(n,u),r&&r<s&&(i=Math.max(i,u))}return[n,i]}back(t,n=!1){let{D:i,w:s,lod:r,R:o}=this,{m:a,n:l,bw:u}=tr(i,t),c=this.top,p=i.st==="brick",f=p?2:i.st==="office"?3:o()<.2?4:0,d=Math.min(3,i.age+1),h=p?i.wall:i.side;if(!l){this.zone(0,t.L,1,0,c,i.nf+1,gi(f,d),0,h,t.s);return}let m=i.st==="khedival"||i.st==="villa"||i.st==="deco"||i.st==="gov",x=Math.min(u-.5,m?1.05:p?.95:1.25),g=m?1.75:1.2,v=Ne(Math.max(.5,x),Math.min(g,2),.95,{shut:m||p&&o()<.5,frame:m||p?0:1,roll:!m&&o()<.3,trim:o()<.5?5:0,fin:f,age:d,sc:i.sc,tc:i.tc});v.sc|=128;let b=Ne(Math.min(1,x),.8,2,{bars:1,frame:2,fin:f,age:d,sc:7});if(r>1&&i.nf?this.zoneM(a,t.L-a,l,a,a,0,i.h,i.nf+1,v,0,h,t.s,i.ac*1.3):(this.zoneM(a,t.L-a,l,a,a,0,i.gh,1,b,0,p?h:It(h,.93),t.s+3),i.nf&&this.zoneM(a,t.L-a,l,a,a,i.gh,i.h,i.nf,v,0,h,t.s,i.ac*1.3)),this.zone(0,t.L,l,i.h,c,1,gi(p?7:f,d),0,h,t.s+4),r===0){this.fd(1),this.fit(t,a,u,l,i.gh,i.fh,i.nf,v,t.s,0,i.ac*1.3,p?.22:.1,!1);for(let y=0;y<l;y++){let _=Jt(t.s>>2,y,88);(_&255)/255<.45&&this.pipe(a+y*u+.14,.05,.2,c-.3,.055,(_>>>8&255)/255<.4?k0(.11,.08,.06):It(h,.79))}this.fd(0)}}pipe(t,n,i,s,r,o){let a=this.w;a.mat(Y.PAINT,o||It(this.D.side,.8),.7,3),a.lathe(t,n,0,[r,i,r,s],3,0,Math.PI);for(let l=i+1;l<Math.min(s,7);l+=2.9)a.lathe(t,n,l,[r+.02,0,r+.02,.1],3,0,Math.PI)}fit(t,n,i,s,r,o,a,l,u,c,p,f,d,h){let m=this.w,x=this.D,g=l.ww/2;if(l.ww)for(let v=0;v<a;v++)for(let b=0;b<s;b++){if(h&&h(b,v))continue;let y=Jt(u,b,v),_=(y&255)/255,M=(y>>>24)/255,w=(y>>>16&255)/255,T=n+(b+.5)*i,A=r+v*o+l.sill;if(d&&l.sill>.3&&(this.plast(x.trim),m.box(T-g-.12,T+g+.12,A-.11,A,c,c+.11,A>Be?29:31)),l.fl&16&&l.fl&128&&_>=Hh.open)for(let S of[-1,1]){let R=.35+1.1*(w*(S>0?7:11)%1),I=Math.cos(R),C=Math.sin(R),L=g*.98,E=T+S*g,N=Z0[l.sc&15];m.mat(Y.LOUV,De("#"+N),.8,u);let F=[E,A+.02,c+.02],B=[E+S*I*L,A+.02,c+.02+C*L],D=A+l.wh-.02,V=[0,0,0,0],G=[F,B,[B[0],D,B[2]],[F[0],D,F[2]]],tt=[Vt(0,0),Vt(L,0),Vt(L,l.wh),Vt(0,l.wh)];m.quad(G[0],G[1],G[2],G[3],tt)}if(M<p){let S=w<.5?-1:1,R=i/2-g;l.sill>.75&&w<.7?this.ac(T,A-.72,c,w):R>.5?this.ac(T+S*(g+.48),A+.1+w*.9,c,w):this.ac(T,A+l.wh+.06,c,w)}else M>1-f&&l.sill>.3&&this.laundry(T-g-.25,T+g+.25,A-.12,c,Jt(u,b+50,v))}}ac(t,n,i,s){let r=this.w,o=n>Be,a=It(k.ac,.82+s*.25);if(r.mat(Y.PAINT,a,.6,s*999),r.box(t-.41,t+.41,n,n+.56,o?i:i+.06,i+.42,o?28:30),r.mat(Y.ACF,a,.6,s*999),r.face(t-.41,t+.41,n,n+.56,i+.42,0,0,1,1),!(n>7.5)){r.mat(Y.METAL,k.steel,.6);for(let l of[-.3,.3])r.rod(t+l,n-.3,i,t+l,n-.01,i+.4,.016,3);r.mat(Y.CABLE,k.white,.8),r.rod(t+.36,n+.1,i+.12,t+.36,n-1.1-s,i+.03,.014,3)}}laundry(t,n,i,s,r){let o=this.w;o.mat(Y.CABLE,k.cable,.9);let a=s+.42;i<Be&&(o.rod(t,i,s,t,i,a+.1,.012,3),o.rod(n,i,s,n,i,a+.1,.012,3),o.rod(t,i,a,n,i,a,.006,3));let l=t+.05,u=0;for(;l<n-.25&&u<7;){let c=Jt(r,u,3),p=.22+(c&63)/160,f=.35+(c>>6&63)/95;if(l+p>n)break;(c>>20&7)>0&&this.cloth(l,l+p,i-f,i,a-(c>>3&1?.2:0),er[(c>>>12)%er.length],c),l+=p+.05,u++}}cloth(t,n,i,s,r,o,a){let l=this.w;l.mat(Y.CLOTH,o,.92,a&65535),l.a=ee(0,0,0,0);let u=.03;l.quad([t,i,r+u],[n,i,r-u],[n,s,r],[t,s,r],[Vt(0,0),Vt(n-t,0),Vt(n-t,s-i),Vt(0,s-i)])}balcony(t,n,i,s,r,o,a={}){this.fd(2),this.balc(t,n,i,s,r,o,a),this.fd(0)}balc(t,n,i,s,r,o,a){let{w:l,D:u,lod:c}=this,p=a.d||0,f=a.t||.16,d=a.col||u.trim,h=1,m=n-t,x=i>Be,g=(v,b)=>{l.mat(Y.RAIL,a.iron||k.iron,.6,o).data(ee(a.pat||0,0,0,0)),this.rail3(t,n,v,i+h,p,b),l.data(0)};if(this.plast(d),c>0){r===1?(l.box(t,n,i-f,i,p,p+s,31),g(i,s)):r>3&&r<6?(l.box(t,n,i-f,i,p,p+s,5),this.closed(t,n,i,p,s,r,o,a)):l.box(t,n,i-f,i+h,p,p+s,31);return}if(a.mould?l.extrude(x?[0,-.3,s-.14,-.22,s,-.1,s,0]:[0,-.3,s-.16,-.24,s-.1,-.14,s,-.1,s,0,0,0],t,n,i,0,0,!0,!0):l.box(t,n,i-f,i,p,p+s,x?29:31),a.plate&&m>1.7){let v=o%16,b=Q0(v),y=Math.min(m-.2,2.3),_=y/4,M=Bi(t+y/2+.1,n-y/2-.1,(o>>>9&63)/63),w=p+s+.03;l.mat(Y.PAINT,k.dconc,.6,o),l.box(M-y/2-.02,M+y/2+.02,i+.22,i+.26+_,w-.01,w+.05,63),l.mat(Y.SIGN,[255,255,255],.5,o,90),l.quad([M-y/2,i+.24,w+.056],[M+y/2,i+.24,w+.056],[M+y/2,i+.24+_,w+.056],[M-y/2,i+.24+_,w+.056],[Se(b.u0,b.v0),Se(b.u1,b.v0),Se(b.u1,b.v1),Se(b.u0,b.v1)])}if(a.cons){let v=Math.max(2,Math.round(m/(x?2:1.5)));this.plast(d);for(let b=0;b<v;b++){let y=t+.22+(m-.44)*b/(v-1||1);if(i>7.5){l.wedge(y,.085,i-f,.5,p,s*.8);continue}l.box(y-.09,y+.09,i-f-.22,i-f,p,p+s*.82,29),l.box(y-.08,y+.08,i-f-.46,i-f-.22,p,p+s*.46,29),l.box(y-.07,y+.07,i-f-.66,i-f-.46,p,p+s*.18,29)}}if(r===1||r===6){let v=r===6?i+.42:i,b=a.iron||k.iron,y=p+s;if(r===6&&(this.plast(d),l.box(t,n,i,v,y-.1,y,x?25:59),x||(l.box(t,t+.1,i,v,p,y-.1,26),l.box(n-.1,n,i,v,p,y-.1,26))),g(v+(r===6?.06:0),s-.04),l.mat(Y.PAINT,b,.5,o),l.box(t,n,i+h,i+h+.045,y-.075,y-.02,x?5:39),i<7.5){l.box(t,t+.05,i+h,i+h+.045,p,y-.05,14),l.box(n-.05,n,i+h,i+h+.045,p,y-.05,22);for(let _ of[t+.02,n-.02])l.box(_-.02,_+.02,v,i+h,y-.065,y-.025,25)}}else if(r===2)this.plast(d),l.box(t,n,i,i+h-.06,p+s-.12,p+s,x?25:57),x?(l.box(t,t+.12,i,i+h,p,p+s-.12,8),l.box(n-.12,n,i,i+h,p,p+s-.12,16)):(l.box(t,t+.12,i,i+h-.06,p,p+s-.12,24),l.box(n-.12,n,i,i+h-.06,p,p+s-.12,24)),this.plast(It(d,1.06)),l.box(t-.03,n+.03,i+h-.06,i+h,p+s-.15,p+s+.03,x?29:63),x||(l.box(t-.03,t+.15,i+h-.06,i+h,p,p+s-.15,26),l.box(n-.15,n+.03,i+h-.06,i+h,p,p+s-.15,26));else if(r===3){l.mat(Y.RAIL,d,.85,o).data(ee(5,0,0,0)),this.rail3(t,n,i,i+h,p,s-.07),l.data(0),this.plast(d);let v=p+s;l.box(t,n,i+h-.1,i+h,v-.18,v,x?29:63),x||(l.box(t,t+.18,i+h-.1,i+h,p,v-.18,14),l.box(n-.18,n,i+h-.1,i+h,p,v-.18,22),l.box(t,n,i,i+.1,v-.16,v-.01,3))}else this.closed(t,n,i,p,s,r,o,a);a.life!==!1&&this.life(t,n,i,p,s,r,o)}rail3(t,n,i,s,r,o){let a=this.w,l=s-i,u=n-t,c=(f,d,h,m,x)=>a.quad(f,d,h,m,[Vt(0,0),Vt(x,0),Vt(x,l),Vt(0,l)]),p=r+o-.02;c([t,i,p],[n,i,p],[n,s,p],[t,s,p],u),c([t+.02,i,r],[t+.02,i,p],[t+.02,s,p],[t+.02,s,r],o),c([n-.02,i,p],[n-.02,i,r],[n-.02,s,r],[n-.02,s,p],o)}closed(t,n,i,s,r,o,a,l){let u=this.w,c=(l.fh||3)-.18;u.mat(Y.GLAZ,De("#"+Z0[o===5?4+a%3:[13,12,14,15][a&3]]),.5,a).data(ee(a>>3&3,c*20,0,0));let p=(f,d,h)=>u.quad([f[0],i,f[1]],[d[0],i,d[1]],[d[0],i+c,d[1]],[f[0],i+c,f[1]],[Vt(0,0),Vt(h,0),Vt(h,c),Vt(0,c)]);p([t,s+r],[n,s+r],n-t),p([t,s],[t,s+r],r),p([n,s+r],[n,s],r),u.data(0),l.last&&(this.plast(this.D.trim),u.box(t-.05,n+.05,i+c,i+c+.12,s,s+r+.08,31))}life(t,n,i,s,r,o,a){let l=this.w,u=n-t,c=this.D.lux,p=f=>(Jt(a,f,9)&1023)/1024;if(o===4||o===5){p(1)<.3&&this.ac(Bi(t+.5,n-.5,p(2)),i+.2,s+r,p(3));return}if(p(1)<(c?.07:.3)){this.w.mat(Y.CABLE,k.cable,.9);let f=s+r+.32;if(i<Be){for(let m of[t+.1,n-.1])l.rod(m,i+.95,s+r-.02,m,i+.98,f+.05,.011,3);l.rod(t+.1,i+.98,f,n-.1,i+.98,f,.006,3)}let d=t+.15,h=0;for(;d<n-.4&&h<12;){let m=Jt(a,h,31),x=.25+(m&63)/130,g=.4+(m>>6&63)/80;if(d+x>n-.1)break;(m>>20&7)>1&&this.cloth(d,d+x,i+.98-g,i+.98,m>>9&1?f:f-.16,er[(m>>>12)%er.length],m),d+=x+.04,h++}}if(p(2)<(c?.42:.22)){let f=1+(p(3)*3|0);for(let d=0;d<f;d++){let h=Bi(t+.25,n-.25,p(4+d));i<Be&&(l.mat(Y.PAINT,k.rust,.9,5),l.lathe(h,s+r-.28,i,[.09,0,.14,.24],6)),this.bush(h,i+.22,s+r-.28,.22+p(9+d)*.22,a+d)}}if(p(5)<.12){let f=[k.tarp,k.blue,k.red,De("#c8b48a")][p(6)*4|0],d=this.D.fh-.25;l.mat(Y.CLOTH,f,.92,a).data(ee(1,0,0,0));let h=[Vt(0,0),Vt(u,0),Vt(u,d-1.1),Vt(0,d-1.1)];l.quad([t,i+1.1,s+r+.1],[n,i+1.1,s+r+.1],[n,i+d,s+r],[t,i+d,s+r],h),l.data(0)}p(7)<this.D.ac*1.4&&this.ac(Bi(t+.5,n-.5,p(8)),i+1.2+p(3)*.5,s,p(6))}bush(t,n,i,s,r){let o=this.w;o.mat(Y.LEAF,It(k.leaf,.7+(r&7)/12),.8,r),o.lathe(t,i,n,n>7.5||this.lod?[s*.3,0,s,s*.8,0,s*1.7]:[s*.3,0,s,s*.55,s*.8,s*1.2,0,s*1.7],n>7.5||this.lod?4:5)}classic(t){let{D:n,w:i,lod:s,R:r}=this,o=n.st,a=o==="khedival",l=o==="deco",u=o==="villa",c=o==="gov",p=t.e===3||t.m,{m:f,n:d,bw:h}=tr(n,t,a||c?.75:.5),m=n.gh,x=n.h,g=n.nf,v=n.fh,b=n.v;if(!d)return this.back(t);if(this.ground(t,f,d,h),!g){this.crown(t);return}let y=s>1?0:!u&&d>=5?d>=10&&b&1?2:1:d>=3&&b<3?1:0,_=y?[[0,y,1],[y,d-2*y,0],[d-y,y,1]]:[[0,d,0]],M=a&&y&&b!==4?.16:0,w=h-.55,T=Math.min(w,a?1.24:c?1.35:l?1.65:1.15),A=Math.min(v-.72,a?2.9:2.6),S=a?[0,1,0,2,0,2][b]:u&&b===1?1:0,R=s===0,I={shut:!l||b<3,sc:n.sc,tc:n.tc,age:n.age,geo:R},C=(D={})=>Ne(T,A,.06,{...I,...D}),L=(D={})=>Ne(T,Math.min(A-.62,2.25),.78,{...I,...D}),E=Math.max(1,Math.min(g,Math.ceil((Be-m)/v))),N=g-2,F=s>1?[[0,g,"m"]]:g>=4?[[0,1,"n"],...s===0&&E>1&&E-1<N?[[1,E-1,"m"],[E,N-E+1,"m"]]:[[1,N,"m"]],[g-1,1,"a"]]:g>=2?[[0,1,"n"],[1,g-1,"m"]]:[[0,1,"n"]],B=n.wall;for(let[D,V,G]of _){let tt=G?M:0,dt=f+D*h,Tt=dt+V*h,Ut=D===0?0:dt,$=D+V===d?t.L:Tt;if(tt){this.plast(B);for(let[ht,gt]of[[Ut,-1],[$,1]])i.data(0),i.mat(Y.PLAST,B,.88,n.seed),gt<0?i.quad([ht,m,0],[ht,m,tt],[ht,x,tt],[ht,x,0]):i.quad([ht,m,tt],[ht,m,0],[ht,x,0],[ht,x,tt])}let et=l?5:a&&b===2?1:0;for(let[ht,gt,yt]of F){let Lt=m+ht*v,Ot=t.s+D*5+ht*131&65535,Kt,Bt=0;if(a)if(yt==="n")Kt=C({arch:S,trim:3}),Bt=b===3?2:G||b===2||V===1?1:b===5?2:0;else if(yt==="a")Kt=b&1?Ne(T,Math.min(1.9,A-.6),.8,{...I,arch:b===1?1:2,trim:1}):C({trim:1}),Bt=b&1?0:2;else{let un=b===2||b===5;Kt=G||un?C({trim:2,arch:S===1?0:S}):L({trim:b===4?1:2}),Bt=G||un?1:0}else c?(Kt=L({trim:yt==="n"?3:1,fin:3}),Bt=yt==="n"&&!G&&V<=3?1:0):u?(Kt=yt==="n"?C({trim:1,arch:S}):L({trim:5}),Bt=yt==="n"?b<3?1:2:0):(Kt=G?C({trim:0,fin:et,frame:2}):L({trim:0,fin:et,frame:b&1?2:0}),G||(Kt.ww=Math.min(w,1.9)),Bt=G?1:b===2?2:0);let fs=R&&Lt<Be;if(fs||(Kt.fl&=127),Kt.fl&16||(Kt.fl|=32),Kt.tr|=et<<3,this.zoneM(dt,Tt,V,dt-Ut,$-Tt,Lt,Lt+gt*v,gt,Kt,tt,yt==="n"&&b===4?It(B,.94):B,Ot,n.ac),s>1)continue;let Xr=n.seed>>3&3,Dh=[k.iron,k.iron,k.ironG,k.ironB][n.seed>>5&3],Fh=l?b&1?2:1:u?b&1?3:1:a&&yt==="n"&&b===1?3:1,H0=new Set;for(let un=0;un<gt;un++){let qr=Lt+un*v;if(Bt===2||Bt===1&&V===1&&l){let us=dt+.12,Qs=Tt-.12;this.balcony(us,Qs,qr+.02,l?1.15:1,Fh,Jt(Ot,un,5),{plate:Lt<m+2.5*v&&(Jt(Ot,un,8)&3)<2,d:tt,mould:!l,cons:a,pat:Xr,iron:Dh});for(let ks=0;ks<V;ks++)H0.add(ks+un*64)}else if(Bt===1)for(let us=0;us<V;us++){let Qs=Jt(Ot,us,un+40);if(u&&(Qs&3)===0)continue;let ks=dt+(us+.5)*h,Uh=Math.min(h/2-.1,T/2+.42),zh=a&&(Qs>>9&15)===0&&un>0;this.balcony(ks-Uh,ks+Uh,qr+.02,a?.92:.8,zh?4:Fh,Qs,{plate:qr<m+2.5*v&&(Qs>>>13&7)<2,d:tt,mould:1,cons:a,pat:Xr,iron:Dh,fh:v}),zh&&H0.add(us+un*64)}}R&&(this.fd(1),this.fit(t,dt,h,V,Lt,v,gt,Kt,Ot,tt,n.ac,Kt.sill>.3?.05:0,fs,Bt===2?(un,qr)=>H0.has(un+qr*64):null),fs&&!l&&(yt==="n"||yt==="m")&&this.hoods(dt,h,V,Lt,v,gt,Kt,tt,yt==="n"?2:b&1?0:1),this.fd(0))}}if(s===0){this.fd(1),i.mat(Y.CABLE,k.cable,.9,1);let D=2+(t.L/7|0);for(let V=0;V<D;V++){let G=r()*t.L*.7,tt=Math.min(t.L-.1,G+3+r()*9),dt=m+.1+(r()*Math.min(2,g)|0)*v+r()*.5;i.cable(G,dt,.19,tt,dt+(r()-.5)*.8,.19,.15+r()*.5,.011,5)}if(r()<.7){let V=r()<.5?.3:t.L-.3;for(let G=0;G<3;G++)i.mat(Y.CABLE,G&1?k.dconc:k.cable,.9,1),i.rod(V+G*.045,2.6,.2,V+G*.045,Math.min(x-1,m+g*v*(.4+.3*G)),.2,.009,3)}this.fd(0)}if(s<2){this.fd(2);let D=kh[n.seed>>7&1];this.plast(n.trim);for(let V of l?[]:s===0&&!u?Array.from({length:g},(G,tt)=>tt):g>=4?[0,1,g-1]:[0])for(let[G,tt,dt]of _){let Tt=dt?M:0,Ut=G===0?0:f+G*h,$=G+tt===d?t.L:f+(G+tt)*h;i.oxs=0;let et=G===0&&t.pv?.e>1?t.mL:0,ht=G+tt===d&&t.nx?.e>1?t.mR:0;this.shift(Tt,()=>s||m+V*v>Be?i.extrude(Nd,Ut,$,m+V*v,et,ht):i.extrude(V===0||V===g-1||g<3?D:kh[2],Ut,$,m+V*v,et,ht,!et,!ht))}if(l&&s===0){this.fd(1),this.plast(n.trim);for(let V=0;V<g;V++)for(let G of[.8,2.95])i.box(f*.5,t.L-f*.5,m+V*v+G,m+V*v+G+.07,0,.06,31);this.fd(2)}if(a&&b!==0){let V=y?[f+y*h,t.L-f-y*h]:[];for(let G of[f*.5,t.L-f*.5,...V]){this.plast(n.trim);let tt=G<f+y*h+.01||G>t.L-f-y*h-.01?M:0;i.box(G-.24,G+.24,m+(s?.06:.5),x-.9,tt,tt+.12,25),s||(i.box(G-.3,G+.3,m+.06,m+.5,tt,tt+.17,27),i.box(G-.32,G+.32,x-1.25,x-.9,tt,tt+.2,29))}}this.fd(0)}this.crown(t)}shift(t,n){let i=this.w,s=i.ox,r=i.oz;i.ox+=i.nx*t,i.oz+=i.nz*t,n(),i.ox=s,i.oz=r}hoods(t,n,i,s,r,o,a,l,u){if(!u||!a.ww)return;let c=this.w,p=a.ww/2+.16;this.plast(this.D.trim);for(let f=0;f<o;f++)for(let d=0;d<i;d++){let h=t+(d+.5)*n,m=s+f*r+a.sill+a.wh+(a.fl&3?.3:.14);if(!(m>s+(f+1)*r-.12)&&(c.box(h-p-.08,h+p+.08,m,m+.1,l,l+.2,m>Be?29:31),u===2&&m<Be+4)){for(let g of[-1,1])c.box(h+g*p-.07,h+g*p+.07,m-.34,m,l,l+.14,29);let x=Math.min(.42,s+(f+1)*r-.16-m-.1);if(x>.15&&(a.fl&3)===0){let g=[h-p-.08,m+.1],v=[h+p+.08,m+.1],b=[h,m+.1+x];c.quad([g[0],g[1],l+.2],[b[0],b[1],l+.2],[b[0],b[1]+.1,l+.2],[g[0],g[1]+.08,l+.2].map((y,_)=>y)),c.quad([b[0],b[1],l+.2],[v[0],v[1],l+.2],[v[0],v[1]+.08,l+.2],[b[0],b[1]+.1,l+.2]),c.quad([g[0],g[1]+.08,l+.2],[b[0],b[1]+.1,l+.2],[b[0],b[1]+.1,l],[g[0],g[1]+.08,l]),c.quad([b[0],b[1]+.1,l+.2],[v[0],v[1]+.08,l+.2],[v[0],v[1]+.08,l],[b[0],b[1]+.1,l])}}}}crown(t){let{D:n,w:i,lod:s}=this,r=n.st,o=n.h,a=this.top,l=t.e>1,u=r==="khedival"?n.v&1?0:1:r==="gov"?1:r==="deco"||r==="villa"?2:3,c=t.pv?.e>1?t.mL:0,p=t.nx?.e>1?t.mR:0;if(this.zone(0,t.L,Math.max(1,Math.round(t.L/3)),o,a,1,gi(r==="deco"?5:0,n.age,n.tc),0,n.wall,t.s+8),!(s>1)){if(this.fd(2),this.plast(n.trim),i.extrude(s?Ld[u]:Id[u],0,t.L,o,c,p,!c&&!s,!p&&!s),this.fd(1),s===0&&i.extrude(Dd,0,t.L,a-.12,c,p,!c,!p),s===0&&l&&u<2){let f=o>17,d=Math.min(f?40:70,Math.round(t.L/(f?1.1:.62))),h=f?.14:.085;for(let m=0;m<d;m++){let x=(m+.5)*t.L/d;i.box(x-h,x+h,o-.56,o-.32,.1,u?.4:.5,29)}}if(s===0&&r==="khedival"&&l&&n.v<3){let f=Math.max(2,Math.round(t.L/4));for(let d=0;d<=f;d++){let h=Bi(.3,t.L-.3,d/f);i.box(h-.22,h+.22,o+.14,a+.12,-.02,.1,27),i.lathe(h,-.12,a+.12,[.15,0,.07,.16,.19,.42,0,.74],6)}}this.fd(0)}}flats(t){let{D:n,w:i,lod:s}=this,r=n.st,o=r==="brick",a=r==="modern",l=n.h,u=n.gh,c=n.nf,p=n.fh,{m:f,n:d,bw:h}=tr(n,t,o?.1:.3);if(!d)return this.back(t);if(this.ground(t,f,d,h),!c){this.crown(t);return}let m=o?2:a?[0,6,4,0,6,0][n.v]:0,x=o?0:1,g=n.wall,v=n.age,b=Math.min(h-.6,a?2.1:o?1:1.45),_=Ne(b,o?1.15:1.3,.92,{frame:x,shut:!x,roll:x&&n.v%3===0,trim:a&&n.v<2?4:n.v===3?5:0,fin:m,age:v,sc:n.sc,tc:n.tc,geo:s===0}),M=Ne(Math.min(h-.7,o?1:1.9),2.15,.04,{frame:x,shut:!x,fin:m,age:v,sc:n.sc,tc:n.tc}),w=[],T=o?3:a?n.v&1?1:2:2+(n.v&1);for(let S=0;S<d;S++)w.push(d<3?S===(n.v&1)%d:(S+(n.v>>1))%T===0);a&&n.v===5&&w.fill(!0);let A=0;for(s>1&&(this.zoneM(f,t.L-f,d,f,f,u,l,c,_,0,g,t.s,n.ac*1.2),A=d);A<d;){let S=A;for(;S<d&&w[S]===w[A];)S++;let R=s===0&&!w[A]?Math.max(0,Math.min(c,Math.ceil((Be-u)/p))):0,I=R&&R<c?[[0,R,_],[R,c-R,{..._,fl:_.fl&127}]]:[[0,c,w[A]?M:R?_:{..._,fl:_.fl&127}]];for(let[C,L,E]of I)this.zoneM(f+A*h,f+S*h,S-A,A?0:f,S<d?0:f,u+C*p,u+(C+L)*p,L,E,0,g,t.s+A*17+C&65535,w[A]?0:n.ac*1.2),s===0&&this.fit(t,f+A*h,h,S-A,u+C*p,p,L,E,t.s+A*17+C&65535,0,w[A]?0:n.ac*1.2,w[A]?0:.14,!o&&C<R);A=S}if(s<2){for(let S=0;S<d;S++)if(w[S])for(let R=0;R<c;R++){let I=Jt(t.s,S,R+200),C=(I&1023)/1024,L=f+S*h,E=u+R*p,N=a&&w[S+1],F=o?C<.55?2:C<.8?1:5:a?C<.55?n.v&1?2:6:C<.85?4:5:C<.3?2:C<.55?1:C<.8?4:C<.92?5:6,B=o?C<.4?It(n.wall,1):n.trim:(I>>12&7)===0?xi(n.wall,er[(I>>>16)%12],.35):n.trim;this.balcony(L+(N?0:.08),L+h-(N?0:.08),E,o?.95:1.25,F,I,{col:B,pat:I>>6&3,iron:[k.iron,k.white,k.ironG,k.blue][I>>8&3],fh:p,last:R===c-1})}}if(s<2&&!o){this.fd(2),this.plast(It(n.trim,.97));let S=a?0:c;for(let R=S;R<=c;R++)i.box(0,t.L,u+R*p-.14,u+R*p+.02,0,a?.22:.1,31);this.fd(0)}if(o){if(this.zone(0,t.L,d,l,this.top,1,gi(7,2),0,g,t.s+5),s<2)for(let S=0;S<=d;S++){let R=Math.max(.15,Math.min(t.L-.15,f+S*h)),I=1.3+(Jt(t.s,S,1)&7)*.12;if(i.mat(Y.CONC,k.conc,.92,4),i.box(R-.14,R+.14,l,l+I,-.28,.01,63),s===0){i.mat(Y.METAL,k.rust,.8);for(let[C,L]of[[-.09,-.05],[.09,-.05],[-.09,-.22],[.09,-.22]])i.rod(R+C,l+I,L,R+C*1.4,l+I+.55+(Jt(t.s,S,C*100|0)&7)*.07,L*1.1,.009,3)}}}else this.crown(t)}stream(t){let{D:n,w:i,lod:s}=this,{m:r,n:o,bw:a}=tr(n,t,.35),l=n.h,u=n.gh,c=n.nf,p=n.fh,f=n.v,d=n.wall;if(!o)return this.back(t);if(this.ground(t,r,o,a),!c){this.crown(t);return}let h={fin:f===2?5:f===4?6:0,age:Math.min(n.age,2),sc:n.sc,tc:n.tc,frame:f&1?1:2},m={R:Ne(Math.min(5,a-.03),1.45,.95,{...h,roll:1}),B:Ne(Math.min(a-.7,2.3),2.2,.04,{...h,roll:1}),W:Ne(Math.min(a-.9,1.6),1.45,.92,{...h,shut:1,frame:0}),P:Ne(.86,.86,1.5,{...h,arch:3}),S:Ne(Math.min(1.5,a-.9),Math.min(5,p-.02),.01,{...h,frame:2})};if(s>1){this.zoneM(r,t.L-r,o,r,r,u,l,c,m.R,0,d,t.s),this.crown(t);return}let x="";for(let g=0;g<o;g++)x+=o<3?g===(f&1)%o?"B":"R":f<2?g===o>>1&&o>4?"S":g===0||g===o-1?"B":"R":f<4?g===0?"P":(g-1)%3<2?"B":"R":g%3===1?"B":g===o-1&&o>3?"P":"W";for(let g=0;g<o;){let v=g,b=x[g];for(;v<o&&x[v]===b;)v++;let y=r+g*a,_=r+v*a;if(this.zoneM(y,_,v-g,g?0:r,v<o?0:r,u,l,c,m[b],0,b==="P"?It(d,1.04):d,t.s+g*17&65535,b==="W"?n.ac:0),b==="B")for(let M=0;M<c;M++)this.curved(y+.12,_-.12,u+M*p,1.3,Jt(t.s,g,M+200));else if(b==="R"){this.plast(n.trim);for(let M=0;M<c;M++)i.box(y,_,u+M*p+2.48,u+M*p+2.58,0,.4,s?5:u+M*p>Be?29:31)}else if(b==="S"){this.plast(n.trim);for(let M of[(y+_)/2-m.S.ww/2-.16,(y+_)/2+m.S.ww/2+.04])i.box(M,M+.12,u,l+1.4,0,.45,27)}else b==="W"&&s===0&&this.fit(t,y,a,v-g,u,p,c,m.W,t.s+g*17&65535,0,n.ac,.03,!0);g=v}this.crown(t)}curved(t,n,i,s,r){let{w:o,D:a,lod:l}=this,u=i>Be,c=l||u?2:4,p=h=>{let m=t+h,x=n-h,g=s-h,v=Math.min(s-.1,(n-t)/2-.1)-h,b=[m,0];for(let y=0;y<=c;y++){let _=y/c*Math.PI/2;b.push(m+v-v*Math.cos(_),g-v+v*Math.sin(_))}for(let y=c;y>=0;y--){let _=y/c*Math.PI/2;b.push(x-v+v*Math.cos(_),g-v+v*Math.sin(_))}return b.push(x,0),b},f=p(0),d=a.v%3===1?.42:.94;if(this.plast(a.trim),o.band(f,i-.18,i+d),o.fan(f,i-.18,!1),l){o.fan(f,i+d);return}if(!u){let h=p(.1);o.band(h,i,i+d,-1),o.rim(f,h,i+d),o.fan(h,i+.01)}d<.9&&(o.mat(Y.RAIL,k.white,.5,r).data(ee(4,0,0,0)),o.band(f,i+d,i+1,1,.44),o.data(0)),this.life(t+.5,n-.5,i,0,s,2,r)}curve(){let t=this.ring,n=t.length/2,i=Array.from(this.b.e),s=ds(t)>0?1:-1,r=this.b.main;for(let o=0;o<n;o++){let a=(o+n-1)%n,l=(o+1)%n,u=t[o*2],c=t[o*2+1],p=u-t[a*2],f=c-t[a*2+1],d=t[l*2]-u,h=t[l*2+1]-c,m=Math.hypot(p,f),x=Math.hypot(d,h);if(i[a]<2||i[o]<2||m<8||x<8||(p*h-f*d)/(m*x)*s<.75)continue;let g=2.7,v=Fd[this.lod],b=[u-p/m*g,c-f/m*g],y=[u+d/x*g,c+h/x*g],_=[];for(let M=0;M<=v;M++){let w=M/v,T=1-w;_.push(T*T*b[0]+2*T*w*u+w*w*y[0],T*T*b[1]+2*T*w*c+w*w*y[1])}if(this.lod<2){let M=this.w;M.mat(Y.STONE,k.marble,.8,4).data(0,0),M.w=0;let w=[u,c,..._],T=[];for(let A=1;A<=v;A++)T.push(0,A,A+1);M.flat(w,T,.172)}return[[...t.slice(0,o*2),..._,...t.slice(o*2+2)],[...i.slice(0,o),...new Array(v).fill(5),...i.slice(o)],r>=o?r+v:r]}return null}garden(){let{D:t,w:n,lod:i}=this,s=Ho(this.ring,this.b.e,this.b.main),r=s.length,o=Math.abs(ds(this.ring));if(r<3||o<230||this.holes.length)return null;let a=d=>d.e===0?0:d.e===1?2:3.4,l=[];for(let d of s){let h=d.pv,m=a(h),x=a(d),g=h.x+h.tz*m,v=h.z-h.tx*m,b=d.x+d.tz*x,y=d.z-d.tx*x,_=h.tx*d.tz-h.tz*d.tx;if(Math.abs(_)<.15){l.push(b,y);continue}let M=((b-g)*d.tz-(y-v)*d.tx)/_;l.push(g+h.tx*M,v+h.tz*M)}for(let d=0;d<r;d++){let h=(d+1)%r,m=l[h*2]-l[d*2],x=l[h*2+1]-l[d*2+1];if(m*s[d].tx+x*s[d].tz<3||!Zr(this.ring,l[d*2]+(s[d].e?0:s[d].tz*.05),l[d*2+1]-(s[d].e?0:s[d].tx*.05))&&s[d].e&&s[d].pv.e)return null}let u=Math.abs(ds(l));if(u<o*.32||u<70)return null;let c=X0(this.ring),p=It(t.wall,.97);n.mat(Y.LEAF,De("#66763f"),.9,3).data(0,0),n.w=0,n.flat(c.pts,c.tri,.12);let f=s.findIndex(d=>d.m&&d.e>1);return f<0&&(f=s.reduce((d,h,m)=>h.e>1&&(d<0||h.L>s[d].L)?m:d,-1)),s.forEach((d,h)=>{if(!d.e)return;n.frame(d.x,d.z,d.tx,d.tz);let m=d.L,x=Oi(t.seed+h*7),g=d.e===1?2.3:1.05,v=(_,M)=>{if(!(M-_<.2)&&(this.plast(p),n.box(_,M,0,g,-.22,0,i>1?3:35),d.e>1&&i<2)){n.mat(Y.RAIL,k.iron,.6,5).data(ee(t.v&3,0,0,0));for(let w of[g])n.face(_,M,w,w+1,-.1,0,0,M-_,1);n.data(0)}},b=h===f&&m>7,y=m/2;if(!b)v(0,m);else{if(v(0,y-2),v(y+2,m),i<2){this.plast(It(p,1.05));for(let _ of[y-2.3,y+1.7])n.box(_,_+.6,0,2.7,-.42,.06,i?27:59),i||(n.box(_-.07,_+.67,2.7,2.84,-.49,.13,63),n.mat(Y.LAMP,De("#ffe9bd"),.4,1,255),n.lathe(_+.3,-.18,2.84,[.05,0,.17,.16,.12,.32,0,.36],6),this.plast(It(p,1.05)));n.mat(Y.RAIL,k.iron,.55,2).data(ee(1,0,0,0));for(let _ of[0,.96])n.face(y-1.7,y+1.7,.2+_,1.2+_,-.12,0,0,3.4,1);n.data(0)}n.mat(Y.STONE,k.marble,.8,5),n.quad([y-1.4,.135,0],[y+1.4,.135,0],[y+1.4,.135,-3.4],[y-1.4,.135,-3.4])}if(!(i>1)){if(n.mat(Y.LEAF,It(k.leaf,.95),.85,6),d.e>1)for(let[_,M]of b?[[.5,y-2.6],[y+2.6,m-.5]]:[[.5,m-.5]])M-_>1&&n.box(_,M,.1,1.55+x()*.3,-.95,-.4,27);if(x()<.75&&m>8){let _=1.4+x()*(m-2.8);b&&Math.abs(_-y)<2.4||this.palm(_,-1.7,4.5+x()*4.5,x)}}}),[l,s.map(d=>d.e),s.findIndex(d=>d.m)]}palm(t,n,i,s){let r=this.w,o=this.lod;r.mat(Y.WOOD,De("#8a7a62"),.9,2),r.lathe(t,n,0,[.2,0,.14,i],o?4:6),r.mat(Y.CLOTH,De("#56702f"),.8,0).data(0);let a=o?6:10,l=s()*6;for(let u=0;u<a;u++){let c=l+u*Qh/a,p=Math.cos(c),f=Math.sin(c),d=.5+(u&1)*.55,h=.26,m=(x,g,v)=>[t+p*x-f*v,i+g,n+f*x+p*v];if(o){r.quad(m(.1,0,-h),m(.1,0,h),m(2.1,d*.2,h*.7),m(2.1,d*.2,-h*.7));continue}r.quad(m(.08,0,-.07),m(.08,0,.07),m(1.15,d,h),m(1.15,d,-h)),r.quad(m(1.15,d,-h),m(1.15,d,h),m(2.35,d-.95,.06),m(2.35,d-.95,-.06))}}arc(t){let{D:n,w:i,lod:s}=this,r={fin:0,age:Math.min(n.age,2),sc:n.sc,tc:n.tc,frame:2};if(this.zone(0,t.L,1,0,n.gh,1,gi(3,1,n.tc),0,It(n.trim,.92),n.seed+5),n.nf&&this.zone(0,t.L,1,n.gh,n.h,n.nf,Ne(Math.min(5,t.L-.05),1.45,.95,r),0,n.wall,n.seed),s===0){this.plast(n.trim);for(let o=0;o<n.nf;o++)i.extrude([0,-.1,.4,-.1,.4,0],0,t.L,n.gh+o*n.fh+2.58,t.mL,t.mR)}this.crown(t)}office(t){let{D:n,lod:i}=this,{m:s,n:r,bw:o}=tr(n,t,.3);if(!r)return this.back(t);if(this.ground(t,s,r,o),!n.nf){this.crown(t);return}let a=n.v<3,l=Math.min(1,n.age),u=Ne(Math.min(5,a?o-.12:o-.5),a?n.fh-.75:1.75,a?.5:.95,{frame:1,fin:3,age:l,roll:n.v&1,sc:n.sc,tc:n.tc}),c=0;if(r<250&&this.zoneM(s,t.L-s,r,s,s,n.gh,n.h,n.nf,u,0,n.wall,t.s),i<2){if(this.fd(2),this.plast(It(n.trim,1.02)),n.v%3===0)for(let p=0;p<=r;p+=2){let f=Math.max(.12,Math.min(t.L-.12,s+p*o));this.w.box(f-.11,f+.11,n.gh,n.h,0,.3,27)}else for(let p=0;p<=n.nf;p++)this.w.box(0,t.L,n.gh+p*n.fh-.12,n.gh+p*n.fh+.05,0,.16,31);this.fd(0)}this.crown(t)}shed(t){return this.back(t)}ground(t,n,i,s){let{D:r,w:o,lod:a,R:l}=this,u=r.gh,c=r.st,p=c==="khedival"||c==="deco"||c==="gov",f=t.e===3,d=p?1:r.low?0:c==="brick"?2:c==="modern"?3:0,h=p?It(xi(r.wall,r.trim,.3),.95):r.low||r.wall,m=gi(d,Math.max(1,r.age),r.tc),x=c!=="villa"&&c!=="gov"&&(c==="stream"?f&&r.shopR<.55:f||r.shopR<.72)&&u>=3,g=f||t.m?Math.min(i-1,i>2?(i>>1)+(r.v&1?0:-1):0):-1;if(!x){let S=Ne(Math.min(1.1,s-.7),Math.min(1.7,u-2.2),1.45,{bars:1,frame:0,trim:p?1:0,fin:d,age:r.age,sc:r.sc,tc:r.tc});g<0||a>1?this.zoneM(n,t.L-n,i,n,n,0,u,1,S,0,h,t.s+13):(g>0?this.zoneM(n,n+g*s,g,n,0,0,u,1,S,0,h,t.s+13):this.zone(0,n,1,0,u,1,m,0,h,t.s+11),g<i-1?this.zoneM(n+(g+1)*s,t.L-n,i-1-g,0,n,0,u,1,S,0,h,t.s+14):this.zone(t.L-n,t.L,1,0,u,1,m,0,h,t.s+12),this.entrance(n+g*s,n+(g+1)*s,h,m,t));return}let v=Math.min(u-.9,2.95+(r.seed&7)*.05),b=Math.min(1.15,u-v-.12),y=u-v>2;if(a>1)this.zoneM(n,t.L-n,i,n,n,0,u,1,Ne(s-.5,v-.3,.1,{frame:1,roll:1,fin:d,age:r.age,sc:r.sc,tc:r.tc}),0,h,t.s+16);else if(y){let S=Ne(Math.min(1.3,s-.8),Math.max(.6,u-v-1.55),1.25,{frame:0,trim:1,fin:d,age:r.age,sc:r.sc,tc:r.tc,arch:r.v===1?2:0});this.zoneM(n,t.L-n,i,n,n,v,u,1,S,0,h,t.s+16)}else this.zone(0,t.L,i,v,u,1,m,0,h,t.s+15);let _=Math.min(.5,s*.14),M=0,w=0,T=0,A=S=>{a<2&&S>w+.01&&this.zone(w,S,1,0,v,1,m,0,h,t.s+18+T)};for(;M<i;){let S=1;if(M===g){let E=n+M*s,N=E+s;A(E),a<2&&this.entrance(E,N,h,m,t,v),w=N,M++,T++;continue}let R=l(),I=M<g?g:i;for(;S<3&&M+S<I&&s*S<2.6;)S++;M+S<I&&s*(S+1)<6.4&&R<.28&&S++;let C=n+M*s+_/2,L=n+(M+S)*s-_/2;A(C),this.shop(C,L,v,b,T++,t,y),w=L,M+=S}A(t.L)}niche(t,n,i,s,r,o,a=!0){let l=this.w;l.mat(Y.PLAST,o,.88,this.D.seed),l.quad([t,i,0],[t,i,-r],[t,s,-r],[t,s,0]),l.quad([n,i,-r],[n,i,0],[n,s,0],[n,s,-r]),l.quad([t,s,-r],[n,s,-r],[n,s,0],[t,s,0]),a&&(l.mat(Y.STONE,k.marble,.6,1),l.quad([t,i,0],[n,i,0],[n,i,-r],[t,i,-r]))}shop(t,n,i,s,r,o,a){let{w:l,D:u,lod:c,R:p}=this,f=n-t,d=u.fam==="akk"&&(r+u.signBase)%5?$h[(u.signBase+r*7+o.i*13)%$h.length]:(u.signBase+r*37+o.i*13)%$0,h=Pd[d],m=Jt(o.s,r,501),x=(m&1023)/1024,g=(m>>>10&1023)/1024,v=(m>>>20&1023)/1024,b=x<.24?1:x<.3?2:0,y=.17,_=c===0?.32:0;if(c<2&&(c===0&&this.niche(t,n,y,i,_,It(u.wall,.85)),l.mat(Y.SHOP,h.bg,.3,m&65535,255).data(ee(Math.min(255,f*20),i*20,h.k,b),ee(g*255,v*255,d,0)),c===0&&(this.zone0(t,n,0,y),l.mat(Y.SHOP,h.bg,.3,m&65535,255).data(ee(Math.min(255,f*20),i*20,h.k,b),ee(g*255,v*255,d,0))),l.face(t,n,c===0?y:0,i,-_,0,0,f,i),l.data(0,0)),v<.06&&c)return;if(c===0&&x>.3&&g<.62){let B=[[Y.STONE,k.granite],[Y.STONE,k.marble],[Y.CLAD,h.bg],[Y.CLAD,k.steel],[Y.WOOD,k.wood2],[Y.CLAD,k.dark],[Y.CLAD,De("#7d8f86")],[Y.CLAD,h.ac]][m>>>13&7],D=.17;l.mat(B[0],B[1],B[0]===Y.STONE?.35:.5,m&65535),l.box(t-D,t+.015,0,i,0,.055,25),l.box(n-.015,n+D,0,i,0,.055,25),l.box(t-D,n+D,i-.02,i+Math.min(s,1),0,.05,27)}let M=Math.min(.18,.1+g*.1),w=t-M,T=n+M,A=Math.min(s,.74+v*v*.8),S=i-.12+g*.12,R=.1+x*.22,I=Math.min(T-w,A*4.65),C=Math.min(A,(T-w)/3.6),L=(w+T)/2,E=Kh(d),N=(B,D,V)=>{l.mat(Y.SIGN,[255,255,255],.5,m&65535,h.glow*255),l.room(4,6);let G=L-Math.min(T-w,C*4.65)/2,tt=L+Math.min(T-w,C*4.65)/2,dt=l.nl(0,0,1),Tt=l.v(G,D,B,dt,Se(E.u0,E.v0));l.v(tt,D,B,dt,Se(E.u1,E.v0)),l.v(tt,V,B,dt,Se(E.u1,E.v1)),l.v(G,V,B,dt,Se(E.u0,E.v1)),l.q(Tt)},F=S+(A-C)/2;if(c>0){l.mat(Y.PAINT,h.bg,.6,m&65535),c===1&&T-w>C*4.7&&l.face(w,T,F,F+C,.1),N(.12,F,F+C);return}if(l.mat(Y.PAINT,h.bg,.55,m&65535),l.box(w,T,F,F+C,0,R,31),N(R+.006,F+.01,F+C-.01),l.mat(Y.METAL,k.steel,.5),l.box(w-.02,T+.02,F+C,F+C+.03,R-.04,R+.02,5),l.box(w-.02,T+.02,F-.03,F,0,R+.02,5),h.neon&&b!==1){l.mat(Y.NEON,h.ac,.4,m&65535,255);let B=R+.035;l.rod(w+.05,F+.05,B,T-.05,F+.05,B,.013,4),l.rod(w+.05,F+C-.05,B,T-.05,F+C-.05,B,.013,4),l.rod(w+.05,F+.05,B,w+.05,F+C-.05,B,.013,4),l.rod(T-.05,F+.05,B,T-.05,F+C-.05,B,.013,4)}if(b!==1&&this.L.push(o.x+o.tx*L-o.tz*.9+this.ox,2.4,o.z+o.tz*L+o.tx*.9+this.oz,5.5,1,.86-g*.2,.66-g*.3,.8),g<.3&&b!==1){let B=1.1+v*.7,D=i-.1,V=D-.62,G=[h.bg,k.red,k.green,k.blue][m>>>28&3];l.mat(Y.CLOTH,G,.9,m&65535).data(ee(1,0,0,0));let tt=[Vt(0,0),Vt(f,0),Vt(f,B),Vt(0,B)];l.quad([t,V,B+R],[n,V,B+R],[n,D,R],[t,D,R],tt);let dt=[Vt(0,0),Vt(f,0),Vt(f,.24),Vt(0,.24)];l.quad([t,V-.24,B+R],[n,V-.24,B+R],[n,V,B+R],[t,V,B+R],dt),l.data(0),l.mat(Y.METAL,k.steel,.5);for(let Tt of[t+.04,n-.04])l.rod(Tt,V,B+R-.02,Tt,D-.55,0,.016,3)}if(m>>>25<30){let B=Jh(m>>>5),D=2.9,V=t-.1,G=u.gh+.25;if(G+D<u.h-.5){l.mat(Y.PAINT,h.bg,.55,m&65535),l.box(V-.07,V+.07,G,G+D,.35,1.12,39);for(let tt of[1,-1]){l.mat(Y.SIGN,[255,255,255],.5,m&65535,230);let dt=[Se(B.u0,B.v0),Se(B.u1,B.v0),Se(B.u1,B.v1),Se(B.u0,B.v1)];tt>0?l.quad([V+.072,G,1.12],[V+.072,G,.35],[V+.072,G+D,.35],[V+.072,G+D,1.12],dt):l.quad([V-.072,G,.35],[V-.072,G,1.12],[V-.072,G+D,1.12],[V-.072,G+D,.35],dt)}l.mat(Y.METAL,k.steel,.6);for(let tt of[.4,D-.4])l.rod(V,G+tt,0,V,G+tt,.36,.02,3)}}v>.62&&!a&&this.ac(Bi(t+.5,n-.5,g),F+C+.06,0,x)}zone0(t,n,i,s){let r=this.w;r.mat(Y.STONE,k.marble,.7,2).data(0,0),r.box(t,n,i,s,-.32,.05,3)}entrance(t,n,i,s,r,o=0){let{w:a,D:l,lod:u}=this,c=n-t,p=Math.min(c-.6,l.st==="khedival"?1.9:1.5),f=Math.min((o||l.gh)-.15,l.st==="khedival"?3.3:2.8),d=(t+n)/2,h=d-p/2,m=d+p/2,x=o||l.gh;this.zone(t,h,1,0,x,1,s,0,i,r.s+31),this.zone(m,n,1,0,x,1,s,0,i,r.s+32),this.zone(h,m,1,f,x,1,s,0,i,r.s+33);let g=u===0?.4:0,v=u===0?.3:0;u===0&&(this.niche(h,m,v,f,g,l.trim),a.mat(Y.STONE,k.marble,.6,3),a.box(h-.15,m+.15,0,.16+.07,0,.36,27),a.box(h,m,0,v,-.4,.02,3),this.plast(l.trim),a.box(h-.2,h,0,f,0,.1,25),a.box(m,m+.2,0,f,0,.1,25),a.box(h-.28,m+.28,f,f+.22,0,.18,31)),a.mat(Y.DOOR,l.door||(l.v&1?k.wood:[k.ironG,k.wood2,k.iron][l.seed%3]),.6,l.seed).data(ee(p*20,f*20,l.v&3,0)),a.face(h,m,v,f,-g,0,0,1,1),a.data(0),u===0&&(this.porter(h,m,t,n,r),a.mat(Y.LAMP,De("#eafff0"),.4,1,255),a.lathe(d,.16,f-.02,[0,-.18,.08,-.14,.08,-.04,.03,0],6),this.L.push(r.x+r.tx*d-r.tz*.7+this.ox,2.6,r.z+r.tz*d+r.tx*.7+this.oz,4.5,.78,1,.84,.55))}porter(t,n,i,s,r,o){let{w:a,D:l}=this,u=Jt(l.seed,r.i,41),c=t-i,p=s-n;if(c>.75)for(let h=0;h<1+(u&3)&&h<3;h++){let m=Q0(u>>4+h*4),x=1.45+h*.19;a.mat(Y.SIGN,[255,255,255],.4,u&65535,60),a.room(4,6);let g=a.nl(0,0,1),v=t-.72,b=a.v(v,x,.02,g,Se(m.u0,m.v0));a.v(v+.6,x,.02,g,Se(m.u1,m.v0)),a.v(v+.6,x+.15,.02,g,Se(m.u1,m.v1)),a.v(v,x+.15,.02,g,Se(m.u0,m.v1)),a.q(b)}p>.8&&u>>9&1&&(a.mat(Y.DOOR,k.steel,.5,u&65535).data(ee(12,9,4,0)),a.face(n+.24,n+.84,1.15,1.6,.03,0,0,1,1),a.data(0));let f=u&16?n+.3:t-1.15,d=It(k.wood2,.8+(u>>12&7)*.05);if(a.mat(Y.WOOD,d,.8,u&255),u>>16&1){a.box(f,f+1.1,.56,.62,.12,.5,27);for(let h of[f+.06,f+.96])a.box(h,h+.08,.16,.56,.16,.46,25);a.box(f,f+1.1,.82,1,.1,.14,27)}else{let h=f+.5,m=.2;a.box(h-m,h+m,.56,.61,.14,.54,27),a.box(h-m,h+m,.61,1.06,.13,.16,27);for(let[x,g]of[[-m+.03,.17],[m-.03,.17],[-m+.03,.51],[m-.03,.51]])a.rod(h+x,.16,g,h+x,.57,g,.018,3)}if(l.lux||(u>>20&3)===0)for(let h of[t-.3,n+.3])a.mat(Y.PAINT,l.lux?k.white:k.rust,.8,5),a.lathe(h,.72,.16,[.13,0,.2,.34],6),this.bush(h,.48,.72,.28,u)}roof(){let{D:t,w:n,lod:i,ring:s,holes:r,W:o}=this,a=t.st,l=t.h,u=Oi(t.seed+5),c=l<Be,p=i>1,f=i===1||!i&&c,d=X0(s,r);if(n.mat(Y.ROOF,It(k.roof,.85+u()*.25),.94,t.seed).data(0,0),n.w=0,n.flat(d.pts,d.tri,l),f){this.fd(2);let E=.22;for(let N of o){n.frame(N.x,N.z,N.tx,N.tz),n.mat(a==="brick"?Y.BRICK:Y.PLAST,It(t.side,.92),.9,t.seed);let F=E*N.mL,B=N.L-E*N.mR;B-F<.1||(n.quad([B,l,-E],[F,l,-E],[F,this.top,-E],[B,this.top,-E]),n.quad([0,this.top,0],[N.L,this.top,0],[B,this.top,-E],[F,this.top,-E]))}}let h=Math.abs(ds(s)),m=1e9,x=-1e9,g=1e9,v=-1e9;for(let E=0;E<s.length;E+=2)m=Math.min(m,s[E]),x=Math.max(x,s[E]),g=Math.min(g,s[E+1]),v=Math.max(v,s[E+1]);let b=this.tower?[this.tower]:[],y=(E,N=14)=>{for(let F=0;F<N;F++){let B=Bi(m,x,u()),D=Bi(g,v,u());if(!(!Zr(s,B,D)||W0(s,B,D)<E+.3||r.some(V=>Zr(V,B,D)||W0(V,B,D)<E+.2)||b.some(V=>Math.hypot(V[0]-B,V[1]-D)<V[2]+E)))return b.push([B,D,E]),[B,D]}return null},_=o.reduce((E,N)=>N.L>E.L?N:E),M=_.tx,w=_.tz,T=(E,N,F)=>{if(!E)return;let B=Oi(E[0]*971+E[1]*57|0);F===void 0?n.frame(E[0],E[1],M,w):n.frame(E[0],E[1],Math.cos(F),Math.sin(F)),N(B)},A=f||p?59:57;h>60&&T(y(2.4)||y(1.7),E=>{let N=Math.min(2.1,1.6+E()),F=1.5,B=2.5+E()*.5;n.mat(a==="brick"?Y.BRICK:Y.PLAST,a==="brick"?It(k.brick,1.05):t.side,.9,t.seed),n.box(-N,N,l,l+B,-F,F,A),!(p||!f)&&(n.mat(Y.CONC,k.conc,.95),n.box(-N-.12,N+.12,l+B,l+B+.14,-F-.12,F+.12,59),n.mat(Y.DOOR,k.steel,.7,7).data(ee(18,40,1,0)),n.face(-.45,.45,l,l+2,F+.01,0,0,1,1),n.data(0))});let S=u(),R=u(),I=Math.min(5,1+(h/130|0)),C=0;h>45&&S<t.loft&&T(y(1.5),E=>{this.pigeons(l,E),C=1}),h>230&&R<(t.old?.75:.4)&&T(y(3.1),E=>{let N=2.6+E()*1.6,F=1.3+E()*.3;if(!(p&&C)&&(C=1,n.mat(E()<.3?Y.BRICK:Y.PLAST,E()<.3?k.brick:t.side,.92,t.seed),n.box(-N,N,l,l+2.6,-F,F,f||p?57:25),n.mat(Y.METAL,It(k.rust,1.1),.8),(f||p)&&n.quad([-N-.2,l+2.55,F+.3],[N+.2,l+2.55,F+.3],[N+.2,l+2.8,-F-.1],[-N-.2,l+2.8,-F-.1]),f)){n.mat(Y.DOOR,k.wood2,.7,5).data(ee(16,38,1,0));for(let B of[-N*.5,N*.45])n.face(B-.4,B+.4,l,l+1.9,F+.01,0,0,1,1);n.data(0)}});for(let E=0;E<I;E++)T(y(.8),N=>{if(p){if(E||C)return;let F=[k.tankB,k.tankW,k.tankK][N()*3|0];n.mat(Y.PAINT,F,.55),n.box(-.6,.6,l,l+1.6,-.6,.6,59)}else this.tank(0,l,0,N)});if(p)return;let L=Math.min(i?12:9,Math.round(h/24*(.4+u())*(a==="office"||a==="gov"?.3:t.lux?.5:1)));for(let E=0;E<L;E++){let N=y(.55,6),F=Oi(t.seed+E*13);N&&this.dish(N[0],l,N[1],.38+F()*F()*.55,F)}if(f&&h>80&&u()<(t.lux?.15:.55)&&T(y(1.7,8),E=>{let N=-1.6,F=0,B=l+1.85;if(n.mat(Y.METAL,k.steel,.7),!i)for(let D of[-1.7,1.7])n.rod(D,l,0,D,l+1.9,0,.025,3);for(;N<1.2;){let D=Jt(t.seed,F++,61),V=.4+(D&63)/90;D>>20&3&&this.cloth(N,N+V,B-.6-(D>>6&63)/90,B,0,er[(D>>>12)%12],D),N+=V+.07}},u()*6),f&&h>120&&u()<(t.lux?.55:.1)&&T(y(2.2,8),E=>this.arbour(l,E)),!i){for(let N=0;N<Math.min(3,h/110);N++)T(y(.3,5),F=>{let B=2+F()*3;n.mat(Y.METAL,k.steel,.6),n.rod(0,l,0,0,l+B,0,.02,3);for(let D=0;D<6;D+=c?1:2)n.rod(-.4+D*.04,l+B-.1-D*.13,0,.4-D*.04,l+B-.1-D*.13,0,.008,3)});let E=c?Math.min(8,h/45|0):0;for(let N=0;N<E;N++)T(y(.5,4),F=>{let B=[k.wood2,k.conc,k.rust,k.dark,k.white,k.brick][F()*6|0],D=.2+F()*.5,V=.15+F()*.4,G=.12+F()*F()*.9;n.mat([Y.WOOD,Y.CONC,Y.METAL,Y.PAINT,Y.PAINT,Y.BRICK][F()*6|0],B,.9,N),n.box(-D,D,l,l+G,-V,V,27)},u()*6)}if((a==="khedival"||a==="modern"||a==="office")&&l>17&&!t.lux&&(Jt(t.seed,3,17)&255)<84){let E=o.find(N=>N.m)||_;if(E.L>9){n.frame(E.x,E.z,E.tx,E.tz);let N=Jt(t.seed,4,17)&7,F=jh(N),B=Math.min(E.L-1,12+(t.seed&3)),D=B/4,V=this.top+.5,G=E.L/2;n.mat(Y.SIGN,[255,255,255],.5,3,235);let tt=[Se(F.u0,F.v0),Se(F.u1,F.v0),Se(F.u1,F.v1),Se(F.u0,F.v1)];n.quad([G-B/2,V,-.3],[G+B/2,V,-.3],[G+B/2,V+D,-.3],[G-B/2,V+D,-.3],tt),n.mat(Y.METAL,k.dconc,.8),n.box(G-B/2,G+B/2,V-.08,V+D+.08,-.42,-.31,62);let dt=i?2:4;for(let Tt=0;Tt<=dt;Tt++){let Ut=G-B/2+B*Tt/dt;n.rod(Ut,l,-2.2,Ut,V+D*.8,-.4,.05,3)}}}}arbour(t,n){let i=this.w,s=this.lod,r=1.7,o=1.3,a=t+2.25;if(i.mat(Y.WOOD,k.wood2,.9),!s)for(let[l,u]of[[-r,-o],[r,-o],[r,o],[-r,o]])i.rod(l,t,u,l,a,u,.05,4);i.mat(Y.CLOTH,n()<.5?De("#b79a62"):De("#4f6d38"),.95,8),i.quad([-r-.2,a,o+.2],[r+.2,a,o+.2],[r+.2,a+.1,-o-.2],[-r-.2,a+.1,-o-.2],[Vt(0,0),Vt(3.8,0),Vt(3.8,3),Vt(0,3)]);for(let l=0;l<4;l++)this.bush((l&1?1:-1)*(r+.1),t,(l&2?1:-1)*o,.35+n()*.3,l);n()<.5&&(i.mat(Y.LEAF,De("#a83270"),.8,3).data(ee(1,0,0,0)),i.lathe(r,o*.3,a-.35,[.1,0,.6,.4,0,.75],4),i.data(0))}tank(t,n,i,s){let r=this.w,o=this.lod===0&&n<Be,a=s(),l=a<.3?k.tankB:a<.55?k.tankW:k.tankK;if(a<.72){let u=.5+s()*.18,c=1.1+s()*.5,p=o?.5:0;if(p){r.mat(Y.METAL,k.rust,.8);for(let[f,d]of[[-.4,-.4],[.4,-.4],[.4,.4],[-.4,.4]])r.rod(t+f,n,i+d,t+f,n+p,i+d,.03,3);r.box(t-.55,t+.55,n+p,n+p+.05,i-.55,i+.55,31)}r.mat(Y.PAINT,l,.55,a*999),r.lathe(t,i,n+p+.05,o?[u*.96,0,u,c*.33,u*.95,c*.36,u,c*.39,u,c*.66,u*.95,c*.69,u,c*.72,u,c*.95,u*.4,c+.12,0,c+.2]:[u,0,u,c,0,c+.2],o?10:6)}else if(r.mat(Y.CONC,k.conc,.92,3),r.box(t-.8,t+.8,n+(o?.5:0),n+1.7,i-.6,i+.6,o?63:59),o)for(let u of[-.65,.65])r.box(t+u-.12,t+u+.12,n,n+.5,i-.55,i+.55,57)}dish(t,n,i,s,r,o=this.lod===0&&n<Be){let a=this.w,l=(r()-.5)*.14,u=Math.atan2(.537,-.843)+l,c=.64+(r()-.5)*.08,p=Math.cos(u)*Math.cos(c),f=Math.sin(c),d=Math.sin(u)*Math.cos(c),h=-Math.sin(u),m=Math.cos(u),x=-Math.cos(u)*Math.sin(c),g=Math.cos(c),v=-Math.sin(u)*Math.sin(c);a.frame(t,i,1,0);let b=n+.35+s*1.05,y=It(k.dish,.72+r()*.4),_=o?9:6,M=s*.22;a.mat(Y.DISH,y,.6,r()*999),a.room(_+1,_*3);let w=a.nv;a.v(-p*M,b-f*M,-d*M,a.nl(p,f,d),0);for(let S=0;S<_;S++){let R=S/_*Qh,I=Math.cos(R)*s,C=Math.sin(R)*s,L=h*I+x*C,E=g*C,N=m*I+v*C,F=p-L/s*.42,B=f-E/s*.42,D=d-N/s*.42,V=Math.hypot(F,B,D);a.v(L,b+E,N,a.nl(F/V,B/V,D/V),0)}let T=a.I,A=a.ni;for(let S=0;S<_;S++)T[A++]=w,T[A++]=w+1+(S+1)%_,T[A++]=w+1+S;if(a.ni=A,o){a.mat(Y.METAL,k.rust,.7),a.rod(0,n,0,0,b,0,.025,3);let S=s*.95;a.rod(x*-s,b-g*s,v*-s,p*S-x*s*.3,b+f*S-g*s*.3,d*S-v*s*.3,.012,3),a.mat(Y.PAINT,k.white,.5),a.rod(p*S-x*s*.3,b+f*S-g*s*.3,d*S-v*s*.3,p*(S+.1)-x*s*.33,b+f*(S+.1)-g*s*.33,d*(S+.1)-v*s*.33,.035,3)}}pigeons(t,n){let i=this.w,s=this.lod,r=3+n()*3.2,o=1.1,a=[k.red,k.blue,k.green,De("#d0a43a"),k.white],l=a[n()*5|0],u=a[n()*4|0],c=t+r,p=s||t<Be,f=(h,m,x,g,v,b)=>{i.mat(Y.LATT,b,.8,4),i.face(h,m,x,g,v,0,0,m-h,1.9)},d=()=>i.frame(i.ox,i.oz,-i.tz,i.tx);if(s>1){i.mat(Y.WOOD,l,.85),i.box(-o,o,c,c+1.9,-o,o,59),f(-o*.7,o*.7,t,c,0,k.wood2);return}for(let h=0;h<4;h++)f(-o,o,c+.1,c+1.95,o,l),!(h&1)&&s&&f(-o*.9,o*.9,t,c,o*.9,k.wood2),d();if(i.mat(Y.WOOD,k.wood,.9),i.box(-o-.3,o+.3,c,c+.1,-o-.3,o+.3,61),i.mat(Y.WOOD,u,.85),i.box(-o-.25,o+.25,c+1.95,c+2.07,-o-.25,o+.25,p?63:61),!s){i.mat(Y.WOOD,k.wood2,.9);for(let[h,m]of[[-o,-o],[o,-o],[o,o],[-o,o]])i.box(h-.06,h+.06,t,c,m-.06,m+.06,57);i.mat(Y.WOOD,l,.85);for(let h of[.35,.7])i.box(-o,o,t+r*h,t+r*h+.14,o-.03,o+.04,63);i.mat(Y.RAIL,k.wood2,.9,1).data(ee(4,0,0,0)),i.face(-.25,.25,t,c,o+.12,0,0,.5,r),i.data(0),i.mat(Y.PAINT,k.white,.7,2);for(let h=0;h<4;h++)i.lathe(-o+n()*2*o,o+.1-n()*.4,c+2.07,[.03,0,.07,.08,.035,.2,0,.24],4)}}},Vt=(e,t)=>(Math.max(0,Math.min(65535,Math.round(e*1024)))|Math.max(0,Math.min(65535,Math.round(t*1024)))<<16)>>>0,Fd=[4,2,1],Ud=null;function tf(e,t=0){let n=Ud||=new Vo(131072);n.nv=n.ni=0,n.w=0,n.data(0,0);let i=e;i.ox??=0,i.oz??=0,i.lights=[];for(let r of e){if(!r.p)continue;let o=r.bb=[1e9,-1e9,1e9,-1e9];for(let a=0;a<r.p.length;a+=2)o[0]=Math.min(o[0],r.p[a]),o[1]=Math.max(o[1],r.p[a]),o[2]=Math.min(o[2],r.p[a+1]),o[3]=Math.max(o[3],r.p[a+1])}for(let r of e)!r.p||r.p.length<6||new tl(n,r,i,t).build();let s=n.out();return s.lights=new Float32Array(i.lights),s}var Af=1;var Ef=3,Xl=0,ql=1;var Rf=1;var Ga=100;var Cf=204,Yl=205;var wl=0,Sl=1,Tl=2,ba=3,Al=4,El=5,Rl=6,Cl=7,Zl=0,Pf=1,If=2;var Kl=1,Jl=2,jl=3,$l=4,Ql=5,kl=6,tc=7;var ec=300;var Lf=302;var ya=1e3,eo=1001,Pl=1002,mr=1003;var nc=1006;var ic=1008;var sc=1009;var Ha=1015;var fo=1023;var io=2300,_a=2301,xa=2302,Il=2303,Ll=2400,Nl=2401,Dl=2402;var rc="",Fn="srgb",Fl="srgb-linear",Ul="linear",ga="srgb";var va=7680;var Nf=519;var Df=35044;var dr=2e3,zl=2001;function zd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Od.Float16Array=Float16Array);function Bd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ol(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var ef={},Ma=null;function Ff(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ae(...e){e=Ff(e);let t="THREE."+e.shift();if(Ma)Ma("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function re(...e){e=Ff(e);let t="THREE."+e.shift();if(Ma)Ma("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Wi(...e){let t=e.join(" ");t in ef||(ef[t]=!0,Ae(...e))}var Vd={[wl]:wl,[Tl]:Rl,[Al]:Al,[ba]:El,[Sl]:Sl,[Rl]:Tl,[Cl]:Cl,[El]:ba},Xi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var v4=Math.PI/180,Gd=180/Math.PI;function uo(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[e&255]+ke[e>>8&255]+ke[e>>16&255]+ke[e>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[n&63|128]+ke[n>>8&255]+"-"+ke[n>>16&255]+ke[n>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function Nt(e,t,n){return Math.max(t,Math.min(n,e))}function Hd(e,t){return(e%t+t)%t}function el(e,t,n){return(1-n)*e+n*t}function oc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=oc(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Xd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=oc(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Nt(this.x,t.x,n.x),this.y=Nt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Nt(this.x,t,n),this.y=Nt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Nt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],u=i[s+1],c=i[s+2],p=i[s+3],f=r[o+0],d=r[o+1],h=r[o+2],m=r[o+3];if(p!==m||l!==f||u!==d||c!==h){let x=l*f+u*d+c*h+p*m;x<0&&(f=-f,d=-d,h=-h,m=-m,x=-x);let g=1-a;if(x<.9995){let v=Math.acos(x),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+f*a,u=u*g+d*a,c=c*g+h*a,p=p*g+m*a}else{l=l*g+f*a,u=u*g+d*a,c=c*g+h*a,p=p*g+m*a;let v=1/Math.sqrt(l*l+u*u+c*c+p*p);l*=v,u*=v,c*=v,p*=v}}t[n]=l,t[n+1]=u,t[n+2]=c,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],p=r[o],f=r[o+1],d=r[o+2],h=r[o+3];return t[n]=a*h+c*p+l*d-u*f,t[n+1]=l*h+c*f+u*p-a*d,t[n+2]=u*h+c*d+a*f-l*p,t[n+3]=c*h-a*p-l*f-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),p=a(r/2),f=l(i/2),d=l(s/2),h=l(r/2);switch(o){case"XYZ":this._x=f*c*p+u*d*h,this._y=u*d*p-f*c*h,this._z=u*c*h+f*d*p,this._w=u*c*p-f*d*h;break;case"YXZ":this._x=f*c*p+u*d*h,this._y=u*d*p-f*c*h,this._z=u*c*h-f*d*p,this._w=u*c*p+f*d*h;break;case"ZXY":this._x=f*c*p-u*d*h,this._y=u*d*p+f*c*h,this._z=u*c*h+f*d*p,this._w=u*c*p-f*d*h;break;case"ZYX":this._x=f*c*p-u*d*h,this._y=u*d*p+f*c*h,this._z=u*c*h-f*d*p,this._w=u*c*p+f*d*h;break;case"YZX":this._x=f*c*p+u*d*h,this._y=u*d*p+f*c*h,this._z=u*c*h-f*d*p,this._w=u*c*p-f*d*h;break;case"XZY":this._x=f*c*p-u*d*h,this._y=u*d*p-f*c*h,this._z=u*c*h+f*d*p,this._w=u*c*p+f*d*h;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],u=n[2],c=n[6],p=n[10],f=i+a+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>p){let d=2*Math.sqrt(1+i-a-p);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>p){let d=2*Math.sqrt(1+a-i-p);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+p-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+o*a+s*u-r*l,this._y=s*c+o*l+r*a-i*u,this._z=r*c+o*u+i*l-s*a,this._w=o*c-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-n;if(a<.9995){let u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(nf.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(nf.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*i),c=2*(a*n-r*s),p=2*(r*i-o*n);return this.x=n+l*u+o*p-a*c,this.y=i+l*c+a*u-r*p,this.z=s+l*p+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Nt(this.x,t.x,n.x),this.y=Nt(this.y,t.y,n.y),this.z=Nt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Nt(this.x,t,n),this.y=Nt(this.y,t,n),this.z=Nt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Nt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new H,nf=new ii,wt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,u)}set(t,n,i,s,r,o,a,l,u){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=n,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],p=i[7],f=i[2],d=i[5],h=i[8],m=s[0],x=s[3],g=s[6],v=s[1],b=s[4],y=s[7],_=s[2],M=s[5],w=s[8];return r[0]=o*m+a*v+l*_,r[3]=o*x+a*b+l*M,r[6]=o*g+a*y+l*w,r[1]=u*m+c*v+p*_,r[4]=u*x+c*b+p*M,r[7]=u*g+c*y+p*w,r[2]=f*m+d*v+h*_,r[5]=f*x+d*b+h*M,r[8]=f*g+d*y+h*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return n*o*c-n*a*u-i*r*c+i*a*l+s*r*u-s*o*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],p=c*o-a*u,f=a*l-c*r,d=u*r-o*l,h=n*p+i*f+s*d;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/h;return t[0]=p*m,t[1]=(s*u-c*i)*m,t[2]=(a*i-s*o)*m,t[3]=f*m,t[4]=(c*n-s*l)*m,t[5]=(s*r-a*n)*m,t[6]=d*m,t[7]=(i*l-u*n)*m,t[8]=(o*n-i*r)*m,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+n,0,0,1),this}scale(t,n){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(il.makeScale(t,n)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(il.makeRotation(-t)),this}translate(t,n){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(il.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},il=new wt,sf=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let e={enabled:!0,workingColorSpace:Fl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ga&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ga&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rc?Ul:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Fl]:{primaries:t,whitePoint:i,transfer:Ul,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),e}var Dn=qd();function wi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function pr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var nr,wa=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{nr===void 0&&(nr=Ol("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=nr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ol("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(wi(n[i]/255)*255):n[i]=wi(n[i]);return{data:n,width:t.width,height:t.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yd=0,Sa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=uo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sl(s[o].image)):r.push(sl(s[o]))}else r=sl(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function sl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?wa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var Zd=0,rl=new H,vs=class e extends Xi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=eo,s=eo,r=nc,o=ic,a=fo,l=sc,u=e.DEFAULT_ANISOTROPY,c=rc){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=uo(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ae(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ae(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case eo:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case eo:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vs.DEFAULT_IMAGE=null;vs.DEFAULT_MAPPING=ec;vs.DEFAULT_ANISOTROPY=1;var pn=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let n=Nt(t.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,u=l[0],c=l[4],p=l[8],f=l[1],d=l[5],h=l[9],m=l[2],x=l[6],g=l[10];if(Math.abs(c-f)<.01&&Math.abs(p-m)<.01&&Math.abs(h-x)<.01){if(Math.abs(c+f)<.1&&Math.abs(p+m)<.1&&Math.abs(h+x)<.1&&Math.abs(u+d+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let b=(u+1)/2,y=(d+1)/2,_=(g+1)/2,M=(c+f)/4,w=(p+m)/4,T=(h+x)/4;return b>y&&b>_?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=w/i):y>_?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=T/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=w/r,s=T/r),this.set(i,s,r,n),this}let v=Math.sqrt((x-h)*(x-h)+(p-m)*(p-m)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(x-h)/v,this.y=(p-m)/v,this.z=(f-c)/v,this.w=Math.acos((u+d+g-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Nt(this.x,t.x,n.x),this.y=Nt(this.y,t.y,n.y),this.z=Nt(this.z,t.z,n.z),this.w=Nt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Nt(this.x,t,n),this.y=Nt(this.y,t,n),this.z=Nt(this.z,t,n),this.w=Nt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ye=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,o,a,l,u,c,p,f,d,h,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,u,c,p,f,d,h,m,x)}set(t,n,i,s,r,o,a,l,u,c,p,f,d,h,m,x){let g=this.elements;return g[0]=t,g[4]=n,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=u,g[6]=c,g[10]=p,g[14]=f,g[3]=d,g[7]=h,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),o=1/ir.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*c,d=o*p,h=a*c,m=a*p;n[0]=l*c,n[4]=-l*p,n[8]=u,n[1]=d+h*u,n[5]=f-m*u,n[9]=-a*l,n[2]=m-f*u,n[6]=h+d*u,n[10]=o*l}else if(t.order==="YXZ"){let f=l*c,d=l*p,h=u*c,m=u*p;n[0]=f+m*a,n[4]=h*a-d,n[8]=o*u,n[1]=o*p,n[5]=o*c,n[9]=-a,n[2]=d*a-h,n[6]=m+f*a,n[10]=o*l}else if(t.order==="ZXY"){let f=l*c,d=l*p,h=u*c,m=u*p;n[0]=f-m*a,n[4]=-o*p,n[8]=h+d*a,n[1]=d+h*a,n[5]=o*c,n[9]=m-f*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let f=o*c,d=o*p,h=a*c,m=a*p;n[0]=l*c,n[4]=h*u-d,n[8]=f*u+m,n[1]=l*p,n[5]=m*u+f,n[9]=d*u-h,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*u,h=a*l,m=a*u;n[0]=l*c,n[4]=m-f*p,n[8]=h*p+d,n[1]=p,n[5]=o*c,n[9]=-a*c,n[2]=-u*c,n[6]=d*p+h,n[10]=f-m*p}else if(t.order==="XZY"){let f=o*l,d=o*u,h=a*l,m=a*u;n[0]=l*c,n[4]=-p,n[8]=u*c,n[1]=f*p+m,n[5]=o*c,n[9]=d*p-h,n[2]=h*p-d,n[6]=a*c,n[10]=m*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,Jd)}lookAt(t,n,i){let s=this.elements;return Sn.subVectors(t,n),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Vi.crossVectors(i,Sn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Vi.crossVectors(i,Sn)),Vi.normalize(),Xo.crossVectors(Sn,Vi),s[0]=Vi.x,s[4]=Xo.x,s[8]=Sn.x,s[1]=Vi.y,s[5]=Xo.y,s[9]=Sn.y,s[2]=Vi.z,s[6]=Xo.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],p=i[5],f=i[9],d=i[13],h=i[2],m=i[6],x=i[10],g=i[14],v=i[3],b=i[7],y=i[11],_=i[15],M=s[0],w=s[4],T=s[8],A=s[12],S=s[1],R=s[5],I=s[9],C=s[13],L=s[2],E=s[6],N=s[10],F=s[14],B=s[3],D=s[7],V=s[11],G=s[15];return r[0]=o*M+a*S+l*L+u*B,r[4]=o*w+a*R+l*E+u*D,r[8]=o*T+a*I+l*N+u*V,r[12]=o*A+a*C+l*F+u*G,r[1]=c*M+p*S+f*L+d*B,r[5]=c*w+p*R+f*E+d*D,r[9]=c*T+p*I+f*N+d*V,r[13]=c*A+p*C+f*F+d*G,r[2]=h*M+m*S+x*L+g*B,r[6]=h*w+m*R+x*E+g*D,r[10]=h*T+m*I+x*N+g*V,r[14]=h*A+m*C+x*F+g*G,r[3]=v*M+b*S+y*L+_*B,r[7]=v*w+b*R+y*E+_*D,r[11]=v*T+b*I+y*N+_*V,r[15]=v*A+b*C+y*F+_*G,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],p=t[6],f=t[10],d=t[14],h=t[3],m=t[7],x=t[11],g=t[15],v=l*d-u*f,b=a*d-u*p,y=a*f-l*p,_=o*d-u*c,M=o*f-l*c,w=o*p-a*c;return n*(m*v-x*b+g*y)-i*(h*v-x*_+g*M)+s*(h*b-m*_+g*w)-r*(h*y-m*M+x*w)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return n*(o*c-a*u)-i*(r*c-a*l)+s*(r*u-o*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],p=t[9],f=t[10],d=t[11],h=t[12],m=t[13],x=t[14],g=t[15],v=n*a-i*o,b=n*l-s*o,y=n*u-r*o,_=i*l-s*a,M=i*u-r*a,w=s*u-r*l,T=c*m-p*h,A=c*x-f*h,S=c*g-d*h,R=p*x-f*m,I=p*g-d*m,C=f*g-d*x,L=v*C-b*I+y*R+_*S-M*A+w*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/L;return t[0]=(a*C-l*I+u*R)*E,t[1]=(s*I-i*C-r*R)*E,t[2]=(m*w-x*M+g*_)*E,t[3]=(f*M-p*w-d*_)*E,t[4]=(l*S-o*C-u*A)*E,t[5]=(n*C-s*S+r*A)*E,t[6]=(x*y-h*w-g*b)*E,t[7]=(c*w-f*y+d*b)*E,t[8]=(o*I-a*S+u*T)*E,t[9]=(i*S-n*I-r*T)*E,t[10]=(h*M-m*y+g*v)*E,t[11]=(p*y-c*M-d*v)*E,t[12]=(a*A-o*R-l*T)*E,t[13]=(n*R-i*A+s*T)*E,t[14]=(m*b-h*_-x*v)*E,t[15]=(c*_-p*b+f*v)*E,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*o,0,u*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,u=r+r,c=o+o,p=a+a,f=r*u,d=r*c,h=r*p,m=o*c,x=o*p,g=a*p,v=l*u,b=l*c,y=l*p,_=i.x,M=i.y,w=i.z;return s[0]=(1-(m+g))*_,s[1]=(d+y)*_,s[2]=(h-b)*_,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+g))*M,s[6]=(x+v)*M,s[7]=0,s[8]=(h+b)*w,s[9]=(x-v)*w,s[10]=(1-(f+m))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let o=ir.set(s[0],s[1],s[2]).length(),a=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let u=1/o,c=1/a,p=1/l;return Bn.elements[0]*=u,Bn.elements[1]*=u,Bn.elements[2]*=u,Bn.elements[4]*=c,Bn.elements[5]*=c,Bn.elements[6]*=c,Bn.elements[8]*=p,Bn.elements[9]*=p,Bn.elements[10]*=p,n.setFromRotationMatrix(Bn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,n,i,s,r,o,a=dr,l=!1){let u=this.elements,c=2*r/(n-t),p=2*r/(i-s),f=(n+t)/(n-t),d=(i+s)/(i-s),h,m;if(l)h=r/(o-r),m=o*r/(o-r);else if(a===dr)h=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===zl)h=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=h,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=dr,l=!1){let u=this.elements,c=2/(n-t),p=2/(i-s),f=-(n+t)/(n-t),d=-(i+s)/(i-s),h,m;if(l)h=1/(o-r),m=o/(o-r);else if(a===dr)h=-2/(o-r),m=-(o+r)/(o-r);else if(a===zl)h=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=h,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},ir=new H,Bn=new ye,Kd=new H(0,0,0),Jd=new H(1,1,1),Vi=new H,Xo=new H,Sn=new H,of=new ye,af=new ii,qi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],c=s[9],p=s[2],f=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(of,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return af.setFromEuler(this),this.setFromQuaternion(af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jd=0,lf=new H,sr=new ii,vi=new ye,qo=new H,$r=new H,$d=new H,Qd=new ii,cf=new H(1,0,0),hf=new H(0,1,0),ff=new H(0,0,1),uf={type:"added"},kd={type:"removed"},rr={type:"childadded",child:null},ol={type:"childremoved",child:null},al=!0,ll=!0,bs=class e extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new qi,i=new ii,s=new H(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new wt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=al,this.matrixWorldAutoUpdate=ll,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return sr.setFromAxisAngle(t,n),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,n){return sr.setFromAxisAngle(t,n),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(hf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,n){return lf.copy(t).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(hf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?qo.copy(t):qo.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt($r,qo,this.up):vi.lookAt(qo,$r,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(vi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),rr.child=t,this.dispatchEvent(rr),rr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(kd),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let p=l[u];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),p=o(t.shapes),f=o(t.skeletons),d=o(t.animations),h=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),h.length>0&&(i.nodes=h)}return i.object=s,i;function o(a){let l=[];for(let u in a){let c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ll=t}};bs.DEFAULT_UP=new H(0,1,0);var Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function cl(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var _e=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Dn.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=Dn.workingColorSpace){return this.r=t,this.g=n,this.b=i,Dn.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=Dn.workingColorSpace){if(t=Hd(t,1),n=Nt(n,0,1),i=Nt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=cl(o,r,t+1/3),this.g=cl(o,r,t),this.b=cl(o,r,t-1/3)}return Dn.colorSpaceToWorking(this,s),this}setStyle(t,n=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);Ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Fn){let i=Uf[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Dn.workingToColorSpace(tn.copy(this),t),Math.round(Nt(tn.r*255,0,255))*65536+Math.round(Nt(tn.g*255,0,255))*256+Math.round(Nt(tn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Dn.workingColorSpace){Dn.workingToColorSpace(tn.copy(this),n);let i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,u,c=(a+o)/2;if(a===o)l=0,u=0;else{let p=o-a;switch(u=c<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,n=Dn.workingColorSpace){return Dn.workingToColorSpace(tn.copy(this),n),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Fn){Dn.workingToColorSpace(tn.copy(this),t);let n=tn.r,i=tn.g,s=tn.b;return t!==Fn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+n,Vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Vn),t.getHSL(ps),Vn.s===0&&(Vn.h=ps.h),ps.s===0&&(ps.h=Vn.h);let i=el(Vn.h,ps.h,n),s=el(Vn.s,ps.s,n),r=el(Vn.l,ps.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new _e;_e.NAMES=Uf;var Gn=new H,bi=new H,hl=new H,yi=new H,or=new H,ar=new H,df=new H,fl=new H,ul=new H,dl=new H,pl=new pn,ml=new pn,xl=new pn,so=class e{constructor(t=new H,n=new H,i=new H){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Gn.subVectors(t,n),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Gn.subVectors(s,n),bi.subVectors(i,n),hl.subVectors(t,n);let o=Gn.dot(Gn),a=Gn.dot(bi),l=Gn.dot(hl),u=bi.dot(bi),c=bi.dot(hl),p=o*u-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(u*l-a*c)*f,h=(o*c-a*l)*f;return r.set(1-d-h,h,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return pl.setScalar(0),ml.setScalar(0),xl.setScalar(0),pl.fromBufferAttribute(t,n),ml.fromBufferAttribute(t,i),xl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(xl,r.z),o}static isFrontFacing(t,n,i,s){return Gn.subVectors(i,n),bi.subVectors(t,n),Gn.cross(bi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Gn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,i),ar.subVectors(r,i),fl.subVectors(t,i);let l=or.dot(fl),u=ar.dot(fl);if(l<=0&&u<=0)return n.copy(i);ul.subVectors(t,s);let c=or.dot(ul),p=ar.dot(ul);if(c>=0&&p<=c)return n.copy(s);let f=l*p-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),n.copy(i).addScaledVector(or,o);dl.subVectors(t,r);let d=or.dot(dl),h=ar.dot(dl);if(h>=0&&d<=h)return n.copy(r);let m=d*u-l*h;if(m<=0&&u>=0&&h<=0)return a=u/(u-h),n.copy(i).addScaledVector(ar,a);let x=c*h-d*p;if(x<=0&&p-c>=0&&d-h>=0)return df.subVectors(r,s),a=(p-c)/(p-c+(d-h)),n.copy(s).addScaledVector(df,a);let g=1/(x+m+f);return o=m*g,a=f*g,n.copy(i).addScaledVector(or,o).addScaledVector(ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new H(1/0,1/0,1/0),n=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Hn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Hn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Hn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qr),Zo.subVectors(this.max,Qr),lr.subVectors(t.a,Qr),cr.subVectors(t.b,Qr),hr.subVectors(t.c,Qr),!gl(tp,lr,cr,hr,Zo)))return!1;Gi.subVectors(cr,lr),Hi.subVectors(hr,cr),ms.subVectors(lr,hr);let n=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-ms.z,ms.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,ms.z,0,-ms.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-ms.y,ms.x,0];return gl(n,lr,cr,hr,Zo)?(Ko.crossVectors(Gi,Hi),n=[Ko.x,Ko.y,Ko.z],gl(n,lr,cr,hr,Zo)):!1}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new H,new H,new H,new H,new H,new H,new H,new H],Hn=new H,Yo=new Yi,lr=new H,cr=new H,hr=new H,Gi=new H,Hi=new H,ms=new H,Qr=new H,Zo=new H,Ko=new H,xs=new H,tp=[1,0,0,0,1,0,0,0,1];function gl(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){xs.fromArray(e,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),u=n.dot(xs),c=i.dot(xs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}var Te=new H,Jo=new Wt,ep=0,oe=class extends Xi{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Df,this.updateRanges=[],this.gpuType=Ha,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Jo.fromBufferAttribute(this,n),Jo.applyMatrix3(t),this.setXY(n,Jo.x,Jo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Te.fromBufferAttribute(this,n),Te.applyMatrix3(t),this.setXYZ(n,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Te.fromBufferAttribute(this,n),Te.applyMatrix4(t),this.setXYZ(n,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Te.fromBufferAttribute(this,n),Te.applyNormalMatrix(t),this.setXYZ(n,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Te.fromBufferAttribute(this,n),Te.transformDirection(t),this.setXYZ(n,Te.x,Te.y,Te.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):Wd(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):Xd(t,this.array)}};var si=class extends oe{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var ri=class extends oe{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var An=class extends oe{constructor(t,n,i){super(new Float32Array(t),n,i)}},np=new Yi,kr=new H,vl=new H,Si=class{constructor(t=new H,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):np.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let n=kr.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(vl)),this.expandByPoint(kr.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ip=0,Nn=new ye,bl=new bs,fr=new H,Tn=new Yi,to=new Yi,ei=new H,jo=new H,$o=new H,mn=class e extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?ri:si)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,n,i){return Nn.makeTranslation(t,n,i),this.applyMatrix4(Nn),this}scale(t,n,i){return Nn.makeScale(t,n,i),this.applyMatrix4(Nn),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new An(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(jo.addVectors(this.boundingBox.min,Tn.min),$o.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(jo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(jo.addVectors(Tn.min,to.min),$o.addVectors(Tn.max,to.max),Tn.expandByPoint(jo),Tn.expandByPoint($o)):(Tn.expandByPoint(to.min),Tn.expandByPoint(to.max))}Tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ei));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)ei.fromBufferAttribute(a,u),l&&(fr.fromBufferAttribute(t,u),ei.add(fr)),s=Math.max(s,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new oe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],u=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new H,l[A]=new H;let c=new H,p=new H,f=new H,d=new Wt,h=new Wt,m=new Wt,x=new H,g=new H;function v(A,S,R){u[A]=u[S]=u[R]=1,c.fromBufferAttribute(i,A),p.fromBufferAttribute(i,S),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,A),h.fromBufferAttribute(r,S),m.fromBufferAttribute(r,R),p.sub(c),f.sub(c),h.sub(d),m.sub(d);let I=1/(h.x*m.y-m.x*h.y);isFinite(I)&&(x.copy(p).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(I),g.copy(f).multiplyScalar(h.x).addScaledVector(p,-m.x).multiplyScalar(I),a[A].add(x),a[S].add(x),a[R].add(x),l[A].add(g),l[S].add(g),l[R].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,S=b.length;A<S;++A){let R=b[A],I=R.start,C=R.count;for(let L=I,E=Math.min(t.count,I+C);L<E;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new H,_=new H,M=new H,w=new H;function T(A){M.fromBufferAttribute(s,A),w.copy(M);let S=a[A];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),y.lengthSq()===0&&(Math.abs(w.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(w,y).normalize()),_.crossVectors(w,S);let I=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,I)}for(let A=0,S=i.count;A<S;++A)u[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new oe(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,u=new H,c=new H,p=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let h=t.getX(f+0),m=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(n,h),r.fromBufferAttribute(n,m),o.fromBufferAttribute(n,x),c.subVectors(o,r),p.subVectors(s,r),c.cross(p),a.fromBufferAttribute(i,h),l.fromBufferAttribute(i,m),u.fromBufferAttribute(i,x),a.add(c),l.add(c),u.add(c),i.setXYZ(h,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let f=0,d=n.count;f<d;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),c.subVectors(o,r),p.subVectors(s,r),c.cross(p),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)ei.fromBufferAttribute(t,n),ei.normalize(),t.setXYZ(n,ei.x,ei.y,ei.z)}toNonIndexed(){function t(a,l){let u=a.array,c=a.itemSize,p=a.normalized,f=new u.constructor(l.length*c),d=0,h=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*c;for(let g=0;g<c;g++)f[h++]=u[d++]}return new oe(f,c,p)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,i);n.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let c=0,p=u.length;c<p;c++){let f=u[c],d=t(f,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let p=0,f=u.length;p<f;p++){let d=u[p];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(n))}let r=t.morphAttributes;for(let u in r){let c=[],p=r[u];for(let f=0,d=p.length;f<d;f++)c.push(p[f].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yl=new H,sp=new H,rp=new wt,Aa=class{constructor(t=new H(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=yl.subVectors(i,n).cross(sp.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:n.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||rp.getNormalMatrix(t),s=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},op=0,Ea=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=Rf,this.side=Xl,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=Yl,this.blendEquation=Ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ae(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ae(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Aa().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new H,_l=new H,Qo=new H,ko=new H,Ra=class{constructor(t=new H,n=new H(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Mi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,n),Mi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){_l.copy(t).add(n).multiplyScalar(.5),Qo.copy(n).sub(t).normalize(),ko.copy(this.origin).sub(_l);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Qo),a=ko.dot(this.direction),l=-ko.dot(Qo),u=ko.lengthSq(),c=Math.abs(1-o*o),p,f,d,h;if(c>0)if(p=o*l-a,f=o*a-l,h=r*c,p>=0)if(f>=-h)if(f<=h){let m=1/c;p*=m,f*=m,d=p*(p+o*f+2*a)+f*(o*p+f+2*l)+u}else f=r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+u;else f=-r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+u;else f<=-h?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+u):f<=h?(p=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+u):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+u);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(_l).addScaledVector(Qo,f),d}intersectSphere(t,n){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l,u=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(i=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(i=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,n,i,s,r){let o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,p=t.x-o.x,f=t.y-o.y,d=t.z-o.z,h=n.x-o.x,m=n.y-o.y,x=n.z-o.z,g=i.x-o.x,v=i.y-o.y,b=i.z-o.z,y=Math.abs(l),_=Math.abs(u),M=Math.abs(c),w,T,A,S,R,I,C,L,E,N,F,B;if(y>=_&&y>=M?(A=l,I=p,E=h,B=g,l>=0?(w=u,T=c,S=f,R=d,C=m,L=x,N=v,F=b):(w=c,T=u,S=d,R=f,C=x,L=m,N=b,F=v)):_>=M?(A=u,I=f,E=m,B=v,u>=0?(w=c,T=l,S=d,R=p,C=x,L=h,N=b,F=g):(w=l,T=c,S=p,R=d,C=h,L=x,N=g,F=b)):(A=c,I=d,E=x,B=b,c>=0?(w=l,T=u,S=p,R=f,C=h,L=m,N=g,F=v):(w=u,T=l,S=f,R=p,C=m,L=h,N=v,F=g)),A===0)return null;let D=w/A,V=T/A,G=1/A,tt=S-D*I,dt=R-V*I,Tt=C-D*E,Ut=L-V*E,$=N-D*B,et=F-V*B,ht=$*Ut-et*Tt,gt=tt*et-dt*$,yt=Tt*dt-Ut*tt;if(s){if(ht<0||gt<0||yt<0)return null}else if((ht<0||gt<0||yt<0)&&(ht>0||gt>0||yt>0))return null;let Lt=ht+gt+yt;if(Lt===0)return null;let Ot=G*(ht*I+gt*E+yt*B);return(Lt>0?Ot<0:Ot>0)?null:this.at(Ot/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends Ea{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pf=new ye,gs=new Ra,ta=new Si,mf=new H,ea=new H,na=new H,ia=new H,xf=new H,gf=new H,vf=new H,sa=new Wt,ra=new Wt,oa=new Wt,Ml=new pn,aa=new pn,bf=new H,la=new H,ro=class extends bs{constructor(t=new mn,n=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){return this.getVertexAttribute("position",t,n)}getVertexAttribute(t,n,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let l=this.morphTargetInfluences;if(o&&l){aa.setScalar(0);for(let u=0,c=o.length;u<c;u++){let p=l[u];p!==0&&(Ml.fromBufferAttribute(o[u],n),a?aa.addScaledVector(Ml,p):aa.addScaledVector(Ml.sub(i),p))}i.add(aa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(ta.containsPoint(gs.origin)===!1&&(gs.intersectSphere(ta,mf)===null||gs.origin.distanceToSquared(mf)>(t.far-t.near)**2))&&(pf.copy(r).invert(),gs.copy(t.ray).applyMatrix4(pf),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,gs)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,m=f.length;h<m;h++){let x=f[h],g=o[x.materialIndex],v=Math.max(x.start,d.start),b=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,_=b;y<_;y+=3){let M=a.getX(y),w=a.getX(y+1),T=a.getX(y+2);s=ca(this,g,t,i,u,c,p,M,w,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{let h=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let x=h,g=m;x<g;x+=3){let v=a.getX(x),b=a.getX(x+1),y=a.getX(x+2);s=ca(this,o,t,i,u,c,p,v,b,y),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,m=f.length;h<m;h++){let x=f[h],g=o[x.materialIndex],v=Math.max(x.start,d.start),b=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,_=b;y<_;y+=3){let M=y,w=y+1,T=y+2;s=ca(this,g,t,i,u,c,p,M,w,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{let h=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let x=h,g=m;x<g;x+=3){let v=x,b=x+1,y=x+2;s=ca(this,o,t,i,u,c,p,v,b,y),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}};function ap(e,t,n,i,s,r,o,a){let l;if(t.side===ql?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Xl,a),l===null)return null;la.copy(a),la.applyMatrix4(e.matrixWorld);let u=n.ray.origin.distanceTo(la);return u<n.near||u>n.far?null:{distance:u,point:la.clone(),object:e}}function ca(e,t,n,i,s,r,o,a,l,u){e.getVertexAttribute("position",a,ea),e.getVertexAttribute("position",l,na),e.getVertexAttribute("position",u,ia);let c=ap(e,t,n,i,ea,na,ia,bf);if(c){let p=new H;so.getBarycoord(bf,ea,na,ia,p),s&&(e.getVertexAttribute("uv",a,sa),e.getVertexAttribute("uv",l,ra),e.getVertexAttribute("uv",u,oa),c.uv=new Wt().addScaledVector(sa,p.x).addScaledVector(ra,p.y).addScaledVector(oa,p.z)),r&&(e.getVertexAttribute("uv1",a,sa),e.getVertexAttribute("uv1",l,ra),e.getVertexAttribute("uv1",u,oa),c.uv1=new Wt().addScaledVector(sa,p.x).addScaledVector(ra,p.y).addScaledVector(oa,p.z)),o&&(e.getVertexAttribute("normal",a,xf),e.getVertexAttribute("normal",l,gf),e.getVertexAttribute("normal",u,vf),c.normal=new H().addScaledVector(xf,p.x).addScaledVector(gf,p.y).addScaledVector(vf,p.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:u,normal:new H,materialIndex:0};so.getNormal(ea,na,ia,f.normal),c.face=f,c.barycoord=p}return c}var ys=class extends vs{constructor(t=null,n=1,i=1,s,r,o,a,l,u=mr,c=mr,p,f){super(null,o,a,l,u,c,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};function lp(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=zf(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u;if(i&&(r=dp(e,t,r,n)),e.length>80*n){a=e[0],l=e[1];let c=a,p=l;for(let f=n;f<s;f+=n){let d=e[f],h=e[f+1];d<a&&(a=d),h<l&&(l=h),d>c&&(c=d),h>p&&(p=h)}u=Math.max(c-a,p-l),u=u!==0?32767/u:0}return oo(r,o,n,a,l,u,0),o}function zf(e,t,n,i,s){let r;if(s===Sp(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=yf(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=yf(o/i|0,e[o],e[o+1],r);return r&&xr(r,r.next)&&(lo(r),r=r.next),r}function _s(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(xr(n,n.next)||xe(n.prev,n,n.next)===0)){if(lo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function oo(e,t,n,i,s,r,o){if(!e)return;!o&&r&&vp(e,i,s,r);let a=e;for(;e.prev!==e.next;){let l=e.prev,u=e.next;if(r?hp(e,i,s,r):cp(e)){t.push(l.i,e.i,u.i),lo(e),e=u.next,a=u.next;continue}if(e=u,e===a){o?o===1?(e=fp(_s(e),t),oo(e,t,n,i,s,r,2)):o===2&&up(e,t,n,i,s,r):oo(_s(e),t,n,i,s,r,1);break}}}function cp(e){let t=e.prev,n=e,i=e.next;if(xe(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,a=t.y,l=n.y,u=i.y,c=Math.min(s,r,o),p=Math.min(a,l,u),f=Math.max(s,r,o),d=Math.max(a,l,u),h=i.next;for(;h!==t;){if(h.x>=c&&h.x<=f&&h.y>=p&&h.y<=d&&no(s,a,r,l,o,u,h.x,h.y)&&xe(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function hp(e,t,n,i){let s=e.prev,r=e,o=e.next;if(xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,u=o.x,c=s.y,p=r.y,f=o.y,d=Math.min(a,l,u),h=Math.min(c,p,f),m=Math.max(a,l,u),x=Math.max(c,p,f),g=Bl(d,h,t,n,i),v=Bl(m,x,t,n,i),b=e.prevZ,y=e.nextZ;for(;b&&b.z>=g&&y&&y.z<=v;){if(b.x>=d&&b.x<=m&&b.y>=h&&b.y<=x&&b!==s&&b!==o&&no(a,c,l,p,u,f,b.x,b.y)&&xe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=m&&y.y>=h&&y.y<=x&&y!==s&&y!==o&&no(a,c,l,p,u,f,y.x,y.y)&&xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=m&&b.y>=h&&b.y<=x&&b!==s&&b!==o&&no(a,c,l,p,u,f,b.x,b.y)&&xe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=m&&y.y>=h&&y.y<=x&&y!==s&&y!==o&&no(a,c,l,p,u,f,y.x,y.y)&&xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fp(e,t){let n=e;do{let i=n.prev,s=n.next.next;!xr(i,s)&&Bf(i,n,n.next,s)&&ao(i,s)&&ao(s,i)&&(t.push(i.i,n.i,s.i),lo(n),lo(n.next),n=e=s),n=n.next}while(n!==e);return _s(n)}function up(e,t,n,i,s,r){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_p(o,a)){let l=Vf(o,a);o=_s(o,o.next),l=_s(l,l.next),oo(o,t,n,i,s,r,0),oo(l,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function dp(e,t,n,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:e.length,u=zf(e,a,l,i,!1);u===u.next&&(u.steiner=!0),s.push(yp(u))}s.sort(pp);for(let r=0;r<s.length;r++)n=mp(s[r],n);return n}function pp(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function mp(e,t){let n=xp(e,t);if(!n)return t;let i=Vf(n,e);return _s(i,i.next),_s(n,n.next)}function xp(e,t){let n=t,i=e.x,s=e.y,r=-1/0,o;if(xr(e,n))return n;do{if(xr(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let p=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>r&&(r=p,o=n.x<n.next.x?n:n.next,p===i))return o}n=n.next}while(n!==t);if(!o)return null;let a=o,l=o.x,u=o.y,c=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Of(s<u?i:r,s,l,u,s<u?r:i,s,n.x,n.y)){let p=Math.abs(s-n.y)/(i-n.x);ao(n,e)&&(p<c||p===c&&(n.x>o.x||n.x===o.x&&gp(o,n)))&&(o=n,c=p)}n=n.next}while(n!==a);return o}function gp(e,t){return xe(e.prev,e,t.prev)<0&&xe(t.next,e,e.next)<0}function vp(e,t,n,i){let s=e;do s.z===0&&(s.z=Bl(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,bp(s)}function bp(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let u=0;u<n&&(a++,o=o.nextZ,!!o);u++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=o}r.nextZ=null,n*=2}while(t>1);return e}function Bl(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function yp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Of(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function no(e,t,n,i,s,r,o,a){return!(e===o&&t===a)&&Of(e,t,n,i,s,r,o,a)}function _p(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Mp(e,t)&&(ao(e,t)&&ao(t,e)&&wp(e,t)&&(xe(e.prev,e,t.prev)||xe(e,t.prev,t))||xr(e,t)&&xe(e.prev,e,e.next)>0&&xe(t.prev,t,t.next)>0)}function xe(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function xr(e,t){return e.x===t.x&&e.y===t.y}function Bf(e,t,n,i){let s=fa(xe(e,t,n)),r=fa(xe(e,t,i)),o=fa(xe(n,i,e)),a=fa(xe(n,i,t));return!!(s!==r&&o!==a||s===0&&ha(e,n,t)||r===0&&ha(e,i,t)||o===0&&ha(n,e,i)||a===0&&ha(n,t,i))}function ha(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fa(e){return e>0?1:e<0?-1:0}function Mp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Bf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ao(e,t){return xe(e.prev,e,e.next)<0?xe(e,t,e.next)>=0&&xe(e,e.prev,t)>=0:xe(e,t,e.prev)<0||xe(e,e.next,t)<0}function wp(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function Vf(e,t){let n=Vl(e.i,e.x,e.y),i=Vl(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function yf(e,t,n,i){let s=Vl(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function lo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Vl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}var Gl=class{static triangulate(t,n,i=2){return lp(t,n,i)}},gr=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];_f(t),Mf(i,t);let o=t.length;n.forEach(_f);for(let l=0;l<n.length;l++)s.push(o),o+=n[l].length,Mf(i,n[l]);let a=Gl.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _f(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Mf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}function Gf(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(wf(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(wf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function an(e){let t={};for(let n=0;n<e.length;n++){let i=Gf(e[n]);for(let s in i)t[s]=i[s]}return t}function wf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ur(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ua(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Zi=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break t}o=n.length;break e}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Zi{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,a=2*n-i;break;case Dl:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:o=t,l=2*i-n;break;case Dl:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=n}let u=(i-n)*.5,c=this.valueSize;this._weightPrev=u/(n-a),this._weightNext=u/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,h=(i-n)/(s-n),m=h*h,x=m*h,g=-f*x+2*f*m-f*h,v=(1+f)*x+(-1.5-2*f)*m+(-.5+f)*h+1,b=(-1-d)*x+(1.5+d)*m+.5*h,y=d*x-d*m;for(let _=0;_!==a;++_)r[_]=g*o[c+_]+v*o[u+_]+b*o[l+_]+y*o[p+_];return r}},Ia=class extends Zi{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=(i-n)/(s-n),p=1-c;for(let f=0;f!==a;++f)r[f]=o[u+f]*p+o[l+f]*c;return r}},La=class extends Zi{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Na=class extends Zi{interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this.inTangents,p=this.outTangents;if(!c||!p){let h=(i-n)/(s-n),m=1-h;for(let x=0;x!==a;++x)r[x]=o[u+x]*m+o[l+x]*h;return r}let f=a*2,d=t-1;for(let h=0;h!==a;++h){let m=o[u+h],x=o[l+h],g=d*f+h*2,v=p[g],b=p[g+1],y=t*f+h*2,_=c[y],M=c[y+1],w=Ap(i,n,v,_,s);r[h]=Hf(w,m,b,M,x)}return r}};function Hf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Tp(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Ap(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=Hf(r,t,n,i,s)-e;if(Math.abs(a)<1e-10)break;let l=Tp(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(n,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ua(t.settings)&&(i.settings={inTangents:ur(t.settings.inTangents,Array),outTangents:ur(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Na(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case io:n=this.InterpolantFactoryMethodDiscrete;break;case _a:n=this.InterpolantFactoryMethodLinear;break;case xa:n=this.InterpolantFactoryMethodSmooth;break;case Il:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ae("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;ua(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;ua(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Bd(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){re("KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],c=t[a+1];if(u!==c&&(a!==1||u!==t[0]))if(s)l=!0;else{let p=a*i,f=p-i,d=p+i;for(let h=0;h!==i;++h){let m=n[p+h];if(m!==n[f+h]||m!==n[d+h]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,f=o*i;for(let d=0;d!==i;++d)n[f+d]=n[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,u=0;u!==i;++u)n[l+u]=n[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Tf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=_a;var Ki=class extends En{constructor(t,n,i){super(t,n,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=io;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends En{constructor(t,n,i,s){super(t,n,i,s)}};Da.prototype.ValueTypeName="color";var Fa=class extends En{constructor(t,n,i,s){super(t,n,i,s)}};Fa.prototype.ValueTypeName="number";var Ua=class extends Zi{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),u=t*a;for(let c=u+a;u!==c;u+=4)ii.slerpFlat(r,0,o,u-a,o,u,l);return r}},co=class extends En{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends En{constructor(t,n,i){super(t,n,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=io;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends En{constructor(t,n,i,s){super(t,n,i,s)}};za.prototype.ValueTypeName="vector";var Oa=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return u.push(c,p),this},this.removeHandler=function(c){let p=u.indexOf(c);return p!==-1&&u.splice(p,2),this},this.getHandler=function(c){for(let p=0,f=u.length;p<f;p+=2){let d=u[p],h=u[p+1];if(d.global&&(d.lastIndex=0),d.test(c))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wf=new Oa,Ba=class{constructor(t){this.manager=t!==void 0?t:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=new H,pa=new ii,ni=new H,Va=class extends bs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=dr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(da,pa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,ni.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){let s=super.updateWorldMatrix(t,n,i);return this.matrixWorld.decompose(da,pa,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}};var ho=class extends Va{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var ac="\\[\\]\\.:\\/",Ep=new RegExp("["+ac+"]","g"),lc="[^"+ac+"]",Rp="[^"+ac.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",lc),Pp=/(WCOD+)?/.source.replace("WCOD",Rp),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),Np=new RegExp("^"+Cp+Pp+Ip+Lp+"$"),Dp=["material","materials","bones","map"],ma=["__proto__","constructor","prototype"],Hl=class{constructor(t,n,i){let s=i||se.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},se=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(t){let n=Np.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(ma.includes(i)||ma.includes(n.objectIndex)||ma.includes(s)||ma.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=n.nodeName;re("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=Hl;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b4=new Float32Array(1);var Wl=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,e2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,o2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,l2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,d2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,p2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,m2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,M2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,w2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,S2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R2="gl_FragColor = linearToOutputTexel( gl_FragColor );",C2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,I2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,N2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,F2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,V2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,X2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,q2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,j2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,$2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e5=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s5=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,r5=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,o5=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,a5=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,l5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h5=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f5=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,u5=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,d5=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p5=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m5=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x5=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,g5=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v5=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,b5=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y5=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_5=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M5=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,w5=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S5=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T5=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A5=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,E5=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R5=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C5=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P5=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,I5=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Dt={alphahash_fragment:kp,alphahash_pars_fragment:t2,alphamap_fragment:e2,alphamap_pars_fragment:n2,alphatest_fragment:i2,alphatest_pars_fragment:s2,aomap_fragment:r2,aomap_pars_fragment:o2,batching_pars_vertex:a2,batching_vertex:l2,begin_vertex:c2,beginnormal_vertex:h2,bsdfs:f2,iridescence_fragment:u2,bumpmap_pars_fragment:d2,clipping_planes_fragment:p2,clipping_planes_pars_fragment:m2,clipping_planes_pars_vertex:x2,clipping_planes_vertex:g2,color_fragment:v2,color_pars_fragment:b2,color_pars_vertex:y2,color_vertex:_2,common:M2,defaultnormal_vertex:w2,displacementmap_pars_vertex:S2,displacementmap_vertex:T2,emissivemap_fragment:A2,emissivemap_pars_fragment:E2,colorspace_fragment:R2,colorspace_pars_fragment:C2,envmap_fragment:P2,envmap_common_pars_fragment:I2,envmap_pars_fragment:L2,envmap_pars_vertex:N2,envmap_physical_pars_fragment:X2,envmap_vertex:D2,fog_vertex:F2,fog_pars_vertex:U2,fog_fragment:z2,fog_pars_fragment:O2,gradientmap_pars_fragment:B2,lightmap_pars_fragment:V2,lights_lambert_fragment:G2,lights_lambert_pars_fragment:H2,lights_pars_begin:W2,lights_toon_fragment:q2,lights_toon_pars_fragment:Y2,lights_phong_fragment:Z2,lights_phong_pars_fragment:K2,lights_physical_fragment:J2,lights_physical_pars_fragment:j2,lights_fragment_begin:$2,lights_fragment_maps:Q2,lights_fragment_end:k2,lightprobes_pars_fragment:tm,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:om,map_particle_fragment:am,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:fm,morphcolor_vertex:um,morphnormal_vertex:dm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:xm,normal_fragment_maps:gm,normal_pars_fragment:vm,normal_pars_vertex:bm,normal_vertex:ym,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Tm,opaque_fragment:Am,packing:Em,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Pm,dithering_pars_fragment:Im,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Um,shadowmask_pars_fragment:zm,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:Vm,skinnormal_vertex:Gm,specularmap_fragment:Hm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Km,uv_pars_vertex:Jm,uv_vertex:jm,worldpos_vertex:$m,background_vert:Qm,background_frag:km,backgroundCube_vert:t5,backgroundCube_frag:e5,cube_vert:n5,cube_frag:i5,depth_vert:s5,depth_frag:r5,distance_vert:o5,distance_frag:a5,equirect_vert:l5,equirect_frag:c5,linedashed_vert:h5,linedashed_frag:f5,meshbasic_vert:u5,meshbasic_frag:d5,meshlambert_vert:p5,meshlambert_frag:m5,meshmatcap_vert:x5,meshmatcap_frag:g5,meshnormal_vert:v5,meshnormal_frag:b5,meshphong_vert:y5,meshphong_frag:_5,meshphysical_vert:M5,meshphysical_frag:w5,meshtoon_vert:S5,meshtoon_frag:T5,points_vert:A5,points_frag:E5,shadow_vert:R5,shadow_frag:C5,sprite_vert:P5,sprite_frag:I5};var ct={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Xf={basic:{uniforms:an([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:an([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:an([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:an([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:an([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new _e(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:an([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:an([ct.points,ct.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:an([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:an([ct.common,ct.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:an([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:an([ct.sprite,ct.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:an([ct.common,ct.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:an([ct.lights,ct.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Xf.physical={uniforms:an([Xf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var L5=new wt;L5.set(-1,0,0,0,1,0,0,0,1);var fM={[Kl]:"LINEAR_TONE_MAPPING",[Jl]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[kl]:"AGX_TONE_MAPPING",[tc]:"NEUTRAL_TONE_MAPPING",[Ql]:"CUSTOM_TONE_MAPPING"};var uM=new Float32Array(16),dM=new Float32Array(9),pM=new Float32Array(4);var mM={[Kl]:"Linear",[Jl]:"Reinhard",[jl]:"Cineon",[$l]:"ACESFilmic",[kl]:"AgX",[tc]:"Neutral",[Ql]:"Custom"};var xM={[Af]:"SHADOWMAP_TYPE_PCF",[Ef]:"SHADOWMAP_TYPE_VSM"};var gM={[Lf]:"ENVMAP_MODE_REFRACTION"};var vM={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};var N5=new wt;N5.set(-1,0,0,0,1,0,0,0,1);var bM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var P={paint:0,metal:1,rubber:2,concrete:3,stone:4,plaster:5,brick:6,glass:7,lamp:8,glow:9,roof:10,tile:11,wood:12,cloth:13,grille:14,leaf:15,marble:16,gold:17,sign:18,granite:19,skin:20,bronze:21,asphalt:22,grass:23,soil:24,louver:25,win:26,lwin:40,lfac:41,lat:42,ltc:43,mosaic:44,glyph:45,flag:46,pool:47,jet:48,screen:49,ablaq:50,bed:51,sbronze:52,fgran:53,carved:54},ut=(e,t,n,i,s=0)=>({c:on(e).map(Math.sqrt),r:t,m:n,k:i,e:s}),xn={cream:ut("#d9c8a4",.85,0,P.plaster),beige:ut("#c9b28a",.86,0,P.plaster),sand:ut("#b99f74",.88,0,P.plaster),ochre:ut("#b98d4f",.86,0,P.plaster),rose:ut("#b9766a",.85,0,P.plaster),greyp:ut("#a39c8e",.88,0,P.plaster),whitep:ut("#e2dccb",.82,0,P.plaster),brown:ut("#7a5f45",.86,0,P.plaster),stone:ut("#c4ad84",.88,0,P.stone),lstone:ut("#d6c6a2",.86,0,P.stone),dstone:ut("#8f7c5e",.9,0,P.stone),pink:ut("#c08a78",.86,0,P.stone),concrete:ut("#9d968a",.9,0,P.concrete),dconcrete:ut("#6f6a62",.92,0,P.concrete),lconcrete:ut("#c2bbac",.88,0,P.concrete),brick:ut("#8a4b37",.9,0,P.brick),marble:ut("#ddd6c8",.3,0,P.marble),granite:ut("#8a5a4c",.45,0,P.granite),bgranite:ut("#3a3836",.35,0,P.granite),white:ut("#ece7db",.42,0,P.paint),black:ut("#141414",.45,0,P.paint),red:ut("#a62d1f",.42,0,P.paint),blue:ut("#1f4f86",.42,0,P.paint),green:ut("#2f6a45",.45,0,P.paint),yellow:ut("#d8a21e",.42,0,P.paint),orange:ut("#d0622a",.45,0,P.paint),grey:ut("#7d7f80",.5,0,P.paint),dgrey:ut("#2e3133",.55,0,P.paint),teal:ut("#2a7f7d",.45,0,P.paint),steel:ut("#a9adb0",.36,.9,P.metal),dsteel:ut("#5b6166",.45,.9,P.metal),iron:ut("#262524",.6,.5,P.metal),brass:ut("#c79a4a",.32,.9,P.metal),chrome:ut("#e3e6e8",.14,.95,P.metal),alu:ut("#c4c7c9",.42,.8,P.metal),bronze:ut("#4c4a34",.45,.7,P.bronze),gold:ut("#d9a441",.28,.95,P.gold),rubber:ut("#17181a",.88,0,P.rubber),wood:ut("#6e4a2c",.75,0,P.wood),lwood:ut("#a67c4d",.75,0,P.wood),cloth:ut("#d9cdb4",.9,0,P.cloth),clothR:ut("#a5372c",.9,0,P.cloth),clothG:ut("#3e7a55",.9,0,P.cloth),clothB:ut("#38608f",.9,0,P.cloth),glass:ut("#1c2a2e",.07,0,P.glass),glassB:ut("#1a3140",.06,0,P.glass),glassG:ut("#23372f",.07,0,P.glass),roof:ut("#a79c88",.93,0,P.roof),tile:ut("#b8ab94",.8,0,P.tile),leaf:ut("#3f5a24",.7,0,P.leaf),grass:ut("#4c5f2a",.9,0,P.grass),soil:ut("#8b7350",.95,0,P.soil),grille:ut("#3b3d3e",.6,.6,P.grille),lamp:ut("#ffd08a",.4,0,P.lamp,1),lampW:ut("#fff1d6",.4,0,P.lamp,1),glowR:ut("#ff2a1a",.4,0,P.glow,1),glowG:ut("#27e07a",.4,0,P.glow,1),glowB:ut("#2f8cff",.4,0,P.glow,1),glowY:ut("#ffb327",.4,0,P.glow,1),glowW:ut("#fff4e0",.4,0,P.glow,1),louver:ut("#5e6f56",.8,0,P.louver)},Wn=(e,t,n)=>new H(e,t,n),br=class{constructor(t=0){this.lod=t,this.p=[],this.n=[],this.c=[],this.a=[],this.ix=[],this.m=[1,0,0,0,0,1,0,0,0,0,1,0],this.st=[],this.cm=xn.cream,this.u=[],this.uvm=null,this.pt=0,this.parts=[null],this.lights=[],this.fx=[],this.stage=0}mat(t){if(this.cm=typeof t=="string"?xn[t]:t,!this.cm)throw new Error("mat "+t);return this}color(t,n=.45,i=0,s=P.paint){return this.cm=ut(t,n,i,s),this}push(){return this.st.push(this.m.slice()),this}pop(){return this.m=this.st.pop(),this}mul(t){let n=this.m,i=new Array(12);for(let s=0;s<3;s++){let r=s*4;for(let o=0;o<4;o++)i[r+o]=n[r]*t[o]+n[r+1]*t[4+o]+n[r+2]*t[8+o]+(o===3?n[r+3]:0)}return this.m=i,this}move(t,n,i){return this.mul([1,0,0,t,0,1,0,n,0,0,1,i])}rx(t){let n=Math.cos(t),i=Math.sin(t);return this.mul([1,0,0,0,0,n,-i,0,0,i,n,0])}ry(t){let n=Math.cos(t),i=Math.sin(t);return this.mul([n,0,i,0,0,1,0,0,-i,0,n,0])}rz(t){let n=Math.cos(t),i=Math.sin(t);return this.mul([n,-i,0,0,i,n,0,0,0,0,1,0])}scale(t,n=t,i=t){return this.mul([t,0,0,0,0,n,0,0,0,0,i,0])}at(t,n,i,s){return this.push().move(t,n,i),s(this),this.pop()}pt3(t,n,i){let s=this.m;return[s[0]*t+s[1]*n+s[2]*i+s[3],s[4]*t+s[5]*n+s[6]*i+s[7],s[8]*t+s[9]*n+s[10]*i+s[11]]}detail(t){return this.lod===0&&t(this),this}part(t,n){let i=this.parts.length,s=this.pt3(...t.pivot||[0,0,0]),r=this.pt3(0,0,0),o=this.pt3(...t.axis||[0,1,0]),a=Wn(o[0]-r[0],o[1]-r[1],o[2]-r[2]).normalize();this.parts.push({pv:s,ax:[a.x,a.y,a.z],rot:t.kind!=="move",amp:t.amp??1,speed:t.speed??1,phase:t.phase??0,wave:{spin:0,sine:1,press:2,step:3,arm:4,hold:5,free:6}[t.wave||"spin"],parent:this.pt});let l=this.pt;return this.pt=i,n(this),this.pt=l,this}light(t,n,i,s,r,o,a="work"){let l=this.pt3(t,n,i);return this.lights.push({x:l[0],y:l[1],z:l[2],r:s,k:r,c:on(o),when:a}),this}emit(t,n,i,s,r=1,o={}){let a=this.pt3(n,i,s);return this.fx.push({kind:t,x:a[0],y:a[1],z:a[2],rate:r,...o}),this}v(t,n,i,s,r,o,a=0){let l=this.m,u=this.p.length/3,c=this.cm;this.p.push(l[0]*t+l[1]*n+l[2]*i+l[3],l[4]*t+l[5]*n+l[6]*i+l[7],l[8]*t+l[9]*n+l[10]*i+l[11]);let p=l[0]*s+l[1]*r+l[2]*o,f=l[4]*s+l[5]*r+l[6]*o,d=l[8]*s+l[9]*r+l[10]*o,h=1/(Math.hypot(p,f,d)||1);return this.n.push(p*h*127,f*h*127,d*h*127,a*127),this.c.push(c.c[0]*255,c.c[1]*255,c.c[2]*255,c.e*255),this.a.push(c.r*255,c.m*255,c.k,this.pt),this.u.push(0,0),u}sign(t,n,i,s=0,r=0,o=0,a=0){let l=this.cm;this.cm={...ut("#ffffff",.5,0,P.sign),e:a};let u=[[-1,-1,t.u0,t.v0],[1,-1,t.u1,t.v0],[1,1,t.u1,t.v1],[-1,1,t.u0,t.v1]].map(([c,p,f,d])=>{let h=this.v(s+c*n/2,r+p*i/2,o,0,0,1);return this.u[h*2]=f,this.u[h*2+1]=d,h});return this.quad(...u),this.cm=l,this}tri(t,n,i){this.ix.push(t,n,i)}quad(t,n,i,s){this.ix.push(t,n,i,t,i,s)}box(t,n,i,s=0,r=0,o=0,a=.03){let l=t/2,u=n/2,c=i/2;a=Math.min(a,l*.9,u*.9,c*.9),this.lod>0&&a<.05&&(a=0);let p=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],f={};for(let d=0;d<(a>0?2:1);d++)for(let h=0;h<6;h++){let m=p[h],x=h<2?[0,0,m[0]]:h<4?[1,0,0]:[-m[2],0,0],g=h<2?[0,1,0]:h<4?[0,0,m[1]]:[0,1,0],v=[];for(let[b,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let _=m[0]+x[0]*b+g[0]*y,M=m[1]+x[1]*b+g[1]*y,w=m[2]+x[2]*b+g[2]*y,T=_*(l-(m[0]?0:a)),A=M*(u-(m[1]?0:a)),S=w*(c-(m[2]?0:a)),R=this.v(s+T,r+A,o+S,...m,d);v.push(R),f[d+"|"+_+M+w+"|"+(h>>1)]=R}d===0&&(Wn(...x).cross(Wn(...g)).dot(Wn(...m))>0?this.quad(v[0],v[1],v[2],v[3]):this.quad(v[0],v[3],v[2],v[1]))}if(a>0){let d=(v,b,y,_)=>f["1|"+v+b+y+"|"+_],h=v=>Wn(this.p[v*3],this.p[v*3+1],this.p[v*3+2]),m=(v,b,y,_)=>{let M=h(v),w=h(b),T=h(y);return w.sub(M).cross(T.sub(M)).dot(_)>0},x=(v,b,y)=>{let _=this.m;return Wn(_[0]*v+_[1]*b+_[2]*y,_[4]*v+_[5]*b+_[6]*y,_[8]*v+_[9]*b+_[10]*y)},g=(v,b,y,_,M)=>m(v,b,y,M)?this.quad(v,b,y,_):this.quad(v,_,y,b);for(let v of[-1,1])for(let b of[-1,1]){g(d(v,b,-1,0),d(v,b,1,0),d(v,b,1,1),d(v,b,-1,1),x(v,b,0)),g(d(v,-1,b,0),d(v,1,b,0),d(v,1,b,2),d(v,-1,b,2),x(v,0,b)),g(d(-1,v,b,1),d(1,v,b,1),d(1,v,b,2),d(-1,v,b,2),x(0,v,b));for(let y of[-1,1]){let _=d(v,b,y,0),M=d(v,b,y,1),w=d(v,b,y,2);m(_,M,w,x(v,b,y))?this.tri(_,M,w):this.tri(_,w,M)}}}return this}lathe(t,n=20,i=0,s=0,r=0,o=0,a=Math.PI*2,l=.75){this.lod>0&&(n=Math.max(6,n>>1));let u=t.length,c=Math.abs(a-o-Math.PI*2)<1e-4,p=[];for(let f=0;f<u-1;f++){let d=t[f+1][0]-t[f][0],h=t[f+1][1]-t[f][1],m=Math.hypot(d,h)||1;p.push([h/m,-d/m])}for(let f=0;f<u-1;f++){let d=t[f],h=t[f+1];if(Math.hypot(d[0]-h[0],d[1]-h[1])<1e-6)continue;let m=p[f],x=_=>{let M=p[_];if(!M||M[0]*m[0]+M[1]*m[1]<l)return m;let w=M[0]+m[0],T=M[1]+m[1],A=Math.hypot(w,T)||1;return[w/A,T/A]},g=x(f-1),v=x(f+1),b=Math.hypot(d[0]-h[0],d[1]-h[1])<.12?1:0,y=[];for(let _=0;_<=n;_++){let M=o+(a-o)*_/n,w=Math.cos(M),T=Math.sin(M);y.push(this.v(i+d[0]*w,s+d[1],r+d[0]*T,g[0]*w,g[1],g[0]*T,b),this.v(i+h[0]*w,s+h[1],r+h[0]*T,v[0]*w,v[1],v[0]*T,b))}for(let _=0;_<n;_++){let M=_*2;d[0]<1e-5?this.tri(y[M],y[M+1],y[M+3]):h[0]<1e-5?this.tri(y[M],y[M+1],y[M+2]):this.quad(y[M],y[M+1],y[M+3],y[M+2])}}return this}cyl(t,n,i=0,s=0,r=0,o=20,a=.03,l=t){return a=Math.min(a,t*.45,n*.45),this.lod>0&&a<.05?this.lathe([[0,-n/2],[t,-n/2],[l,n/2],[0,n/2]],o,i,s,r):this.lathe([[0,-n/2],[t-a,-n/2],[t,-n/2+a],[l,n/2-a],[l-a,n/2],[0,n/2]],o,i,s,r,0,Math.PI*2,.5)}cylX(t,n,i,s,r,o,a,l){return this.push().move(i,s,r).rz(-Math.PI/2),this.cyl(t,n,0,0,0,o,a,l),this.pop()}cylZ(t,n,i,s,r,o,a,l){return this.push().move(i,s,r).rx(Math.PI/2),this.cyl(t,n,0,0,0,o,a,l),this.pop()}ring(t,n,i,s=0,r=0,o=0,a=24,l=.02){return l=Math.min(l,i*.4,(n-t)*.4),this.lathe([[t,-i/2],[n-l,-i/2],[n,-i/2+l],[n,i/2-l],[n-l,i/2],[t,i/2],[t,-i/2]],a,s,r,o,0,Math.PI*2,.5)}dome(t,n,i=0,s=0,r=0,o=20,a=7){let l=[];this.lod&&(a=4);for(let u=0;u<=a;u++){let c=u/a*Math.PI/2;l.push([Math.cos(c)*t,Math.sin(c)*n])}return l[a][0]=0,this.lathe(l,o,i,s,r)}ball(t,n=0,i=0,s=0,r=14){let o=[],a=this.lod?5:9;for(let l=0;l<=a;l++){let u=l/a*Math.PI-Math.PI/2;o.push([Math.abs(Math.cos(u))<1e-6?0:Math.cos(u)*t,Math.sin(u)*t])}return this.lathe(o,r,n,i,s)}torus(t,n,i=0,s=0,r=0,o=24,a=8,l=Math.PI*2,u=0){this.lod&&(o=Math.max(8,o>>1),a=5);let c=[];for(let p=0;p<=o;p++){let f=u+l*p/o,d=Math.cos(f),h=Math.sin(f);for(let m=0;m<=a;m++){let x=m/a*Math.PI*2,g=Math.cos(x),v=Math.sin(x);c.push(this.v(i+d*(t+n*g),s+n*v,r+h*(t+n*g),d*g,v,h*g))}}for(let p=0;p<o;p++)for(let f=0;f<a;f++){let d=p*(a+1)+f,h=d+a+1;this.quad(c[d],c[d+1],c[h+1],c[h])}return this}pipe(t,n=.08,i=10,s=.3,r=!0){this.lod&&(i=Math.max(5,i>>1));let o=t.map(c=>Wn(...c)),a=[o[0]];for(let c=1;c<o.length-1;c++){let p=o[c-1].clone().sub(o[c]),f=o[c+1].clone().sub(o[c]),d=Math.min(s,p.length()*.49,f.length()*.49);if(p.normalize(),f.normalize(),p.dot(f)<-.999){a.push(o[c]);continue}let h=o[c].clone().addScaledVector(p,d),m=o[c].clone().addScaledVector(f,d),x=this.lod?2:5;for(let g=0;g<=x;g++){let v=g/x;a.push(h.clone().multiplyScalar((1-v)**2).addScaledVector(o[c],2*v*(1-v)).addScaledVector(m,v*v))}}a.push(o[o.length-1]);let l=null,u=[];for(let c=0;c<a.length;c++){let p=a[Math.min(c+1,a.length-1)].clone().sub(a[Math.max(0,c-1)]).normalize();l||(l=Math.abs(p.y)>.9?Wn(1,0,0):Wn(0,1,0)),l=l.clone().addScaledVector(p,-l.dot(p)).normalize();let f=p.clone().cross(l),d=[];for(let h=0;h<=i;h++){let m=h/i*Math.PI*2,x=Math.cos(m),g=Math.sin(m),v=l.x*x+f.x*g,b=l.y*x+f.y*g,y=l.z*x+f.z*g;d.push(this.v(a[c].x+v*n,a[c].y+b*n,a[c].z+y*n,v,b,y))}if(u.push(d),r&&(c===0||c===a.length-1)){let h=c?1:-1,m=this.v(a[c].x,a[c].y,a[c].z,p.x*h,p.y*h,p.z*h),x=[];for(let g=0;g<=i;g++){let v=g/i*Math.PI*2,b=Math.cos(v),y=Math.sin(v);x.push(this.v(a[c].x+(l.x*b+f.x*y)*n,a[c].y+(l.y*b+f.y*y)*n,a[c].z+(l.z*b+f.z*y)*n,p.x*h,p.y*h,p.z*h))}for(let g=0;g<i;g++)c?this.tri(m,x[g],x[g+1]):this.tri(m,x[g+1],x[g])}}for(let c=0;c<a.length-1;c++)for(let p=0;p<i;p++)this.quad(u[c][p],u[c][p+1],u[c+1][p+1],u[c+1][p]);return this}prism(t,n,i=0,s=0,r=0,o=.02){let a=t.length;this.lod&&(o=0);let l=0,u=0;for(let p of t)l+=p[0]/a,u+=p[1]/a;let c=t.map(p=>{let f=Math.hypot(p[0]-l,p[1]-u)||1;return[p[0]-(p[0]-l)/f*o,p[1]-(p[1]-u)/f*o]});for(let p of[1,-1]){let f=this.v(i+l,s+u,r+p*n/2,0,0,p),d=c.map(h=>this.v(i+h[0],s+h[1],r+p*n/2,0,0,p));for(let h=0;h<a;h++){let m=(h+1)%a;p>0?this.tri(f,d[h],d[m]):this.tri(f,d[m],d[h])}}for(let p=0;p<a;p++){let f=(p+1)%a,d=t[p],h=t[f],m=Math.hypot(h[0]-d[0],h[1]-d[1])||1,x=(h[1]-d[1])/m,g=-(h[0]-d[0])/m,v=n/2-o,b=[this.v(i+d[0],s+d[1],r-v,x,g,0),this.v(i+h[0],s+h[1],r-v,x,g,0),this.v(i+h[0],s+h[1],r+v,x,g,0),this.v(i+d[0],s+d[1],r+v,x,g,0)];if(this.quad(...b),o>0)for(let y of[1,-1]){let _=this.v(i+d[0],s+d[1],r+y*v,x,g,0,1),M=this.v(i+h[0],s+h[1],r+y*v,x,g,0,1),w=this.v(i+c[f][0],s+c[f][1],r+y*n/2,0,0,y,1),T=this.v(i+c[p][0],s+c[p][1],r+y*n/2,0,0,y,1);y>0?this.quad(_,M,w,T):this.quad(M,_,T,w)}}return this}gear(t,n,i,s=0,r=0,o=0,a=.12){if(this.lod)return this.cylZ(t,i,s,r,o,14,0);let l=[];for(let u=0;u<n;u++){let c=u/n*Math.PI*2,p=Math.PI*2/n;for(let[f,d]of[[0,t-a],[.18,t],[.42,t],[.6,t-a]])l.push([Math.cos(c+f*p)*d,Math.sin(c+f*p)*d])}return this.prism(l,i,s,r,o,.015)}bolts(t,n=.045,i="y"){return this.detail(()=>{let s=this.cm;this.mat("dsteel");for(let[r,o,a]of t)this.push().move(r,o,a),i==="x"&&this.rz(-Math.PI/2),i==="-x"&&this.rz(Math.PI/2),i==="z"&&this.rx(Math.PI/2),i==="-z"&&this.rx(-Math.PI/2),this.lathe([[n,0],[n,n*.8],[n*.8,n],[0,n]],6),this.pop();this.cm=s})}boltRing(t,n,i,s,r,o=.045,a="y"){let l=[];for(let u=0;u<n;u++){let c=(u+.5)/n*Math.PI*2,p=Math.cos(c)*t,f=Math.sin(c)*t;l.push(a==="y"?[i+p,s,r+f]:a[a.length-1]==="x"?[i,s+p,r+f]:[i+p,s+f,r])}return this.bolts(l,o,a)}flange(t,n,i,s,r="y"){return this.push().move(n,i,s),r==="x"&&this.rz(-Math.PI/2),r==="z"&&this.rx(Math.PI/2),this.cyl(t*1.45,.09,0,0,0,14,.015),this.boltRing(t*1.24,6,0,.045,0,.03),this.pop()}ibeam(t,n,i,s,r,o,a="z"){this.push().move(s,r,o),a==="x"&&this.ry(Math.PI/2),a==="y"&&this.rx(Math.PI/2);let l=Math.min(t,n)*.16;return this.box(t,l,i,0,n/2-l/2,0,.012).box(t,l,i,0,-n/2+l/2,0,.012).box(l,n-l*2,i,0,0,0,.004),this.pop()}strut(t,n,i=.05,s=8){return this.pipe([t,n],i,s,0)}bar(t,n,i,s=i,r=.012){let o=Wn(...t),a=Wn(...n),l=a.clone().sub(o),u=l.length(),c=Math.atan2(l.x,l.z),p=-Math.asin(l.y/u);return this.push().move((t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2).ry(c).rx(p),this.box(i,s,u,0,0,0,r),this.pop()}ladder(t,n,i,s,r=.42,o=0){return this.detail(()=>{this.push().move(t,0,s).ry(o);for(let a of[-1,1])this.box(.045,i-n,.06,a*r/2,(n+i)/2,0,.01);for(let a=n+.2;a<i;a+=.3)this.cylX(.02,r,0,a,0,6,0);this.pop()})}rail(t,n=1,i=!1){let s=i?[...t,t[0]]:t;for(let r=0;r<s.length-1;r++){let o=s[r],a=s[r+1],l=Math.hypot(a[0]-o[0],a[2]-o[2]),u=Math.max(1,Math.round(l/1.3));for(let c=0;c<=u;c++){let p=c/u;this.box(.05,n,.05,o[0]+(a[0]-o[0])*p,o[1]+(a[1]-o[1])*p+n/2,o[2]+(a[2]-o[2])*p,0)}this.strut([o[0],o[1]+n,o[2]],[a[0],a[1]+n,a[2]],.032,6),this.strut([o[0],o[1]+n*.55,o[2]],[a[0],a[1]+n*.55,a[2]],.022,5)}return this}vent(t,n,i,s,r,o="z",a=6){return this.detail(()=>{this.push().move(i,s,r),o==="x"&&this.ry(Math.PI/2),o==="-x"&&this.ry(-Math.PI/2),o==="-z"&&this.ry(Math.PI);let l=this.cm;this.mat("dark").box(t,n,.03,0,0,0,0),this.mat("graph");for(let u=0;u<a;u++)this.push().move(0,-n/2+(u+.5)*n/a,.03).rx(.6),this.box(t*.96,n/a*.72,.018,0,0,0,0),this.pop();this.cm=l,this.pop()})}geometry(){let t=new mn;t.setAttribute("position",new An(this.p,3)),t.setAttribute("aN",new oe(new Int8Array(this.n.map(Math.round)),4,!0)),t.setAttribute("aC",new oe(new Uint8Array(this.c.map(s=>Math.min(255,Math.round(s)))),4,!0)),t.setAttribute("aM",new oe(new Uint8Array(this.a.map(Math.round)),4,!1)),t.setAttribute("aU",new An(this.u,2)),t.setIndex(this.p.length/3>65535?new ri(this.ix,1):new si(this.ix,1)),t.userData.parts=this.parts,t.userData.lights=this.lights,t.userData.fx=this.fx;let n=0,i=0;for(let s=0;s<this.p.length;s+=3)n=Math.max(n,this.p[s+1]),i=Math.max(i,Math.hypot(this.p[s],this.p[s+2]));return t.userData.h=n,t.userData.r=i,t}};var z=(e,t=.85,n=0,i=P.plaster,s=0)=>({c:on(e).map(Math.sqrt),r:t,m:n,k:i,e:s}),Q=Math.PI,nt=Q*2,ln=(e,t,n)=>new H(e,t,n),D5=new Set([P.glass,P.lamp,P.glow,P.sign,P.grille,P.lwin,P.lfac,P.lat,P.ltc,P.pool,P.jet,P.flag,P.carved,P.glyph,P.mosaic,P.screen]),Ti=e=>{let t=0;for(let n=0;n<e.length;n++){let i=e[(n+1)%e.length];t+=e[n][0]*i[1]-i[0]*e[n][1]}return t};function pt(e,t){let n=Ti(e)>0?1:-1,i=e.length,s=[];for(let r=0;r<i;r++){let o=e[r],a=e[(r+1)%i],l=Math.hypot(a[0]-o[0],a[1]-o[1])||1;s.push([(a[1]-o[1])/l*n,-(a[0]-o[0])/l*n])}return e.map((r,o)=>{let a=s[(o+i-1)%i],l=s[o],u=t/Math.max(.25,1+a[0]*l[0]+a[1]*l[1]);return[r[0]+(a[0]+l[0])*u,r[1]+(a[1]+l[1])*u]})}var Xt=(e,t=32,n=0,i=0,s=0)=>Array.from({length:t},(r,o)=>[n+Math.cos(s+o/t*nt)*e,i+Math.sin(s+o/t*nt)*e]),ot=(e,t,n,i)=>[[e,t],[n,t],[n,i],[e,i]];function Et(e,t,n,i,s="round",r=12,o=1){let a=(t-e)/2,l=(e+t)/2,u=[[e,n],[t,n]];for(let c=0;c<=r;c++){let p=c/r,f=p*Q,d=Math.cos(f),h=Math.sin(f);if(s==="point"){let x=.3500000000000001,g=Math.acos(x/1.35),v=p<.5?p*2*g:(1-p)*2*g;d=(1.35*Math.cos(v)-x)*(p<.5?1:-1),h=1.35*Math.sin(v)}else if(s==="keel"){let m=Math.abs(d);h=Math.pow(Math.max(0,1-Math.pow(m,2.1)),.62)*.82+Math.max(0,.24-m)*.85}else s==="seg"&&(h*=.36);u.push([l+d*a,i+h*a*o])}return u}var St=class extends br{constructor(t=0){super(t),this.fl=null,this.fh=0,this.sd=1}v(t,n,i,s,r,o,a=0){let l=super.v(t,n,i,s,r,o,a);if(this.fl&&!D5.has(this.cm.k)){let u=l*3;this.a[l*4+2]+=64,this.u[l*2]=Math.max(0,this.fl(this.p[u],this.p[u+1],this.p[u+2])),this.u[l*2+1]=this.fh}return l}uv(t,n,i){return this.u[t*2]=n,this.u[t*2+1]=i,t}flood(t,n,i,s=0,r=0){let o=this.fl,a=this.fh;return this.fl=typeof t=="function"?t:(l,u,c)=>t*(.22+.78*Math.exp(-Math.max(0,u-r)/n)),this.fh=s,i(this),this.fl=o,this.fh=a,this}face(t,n,i,s=0){let r=t.map((x,g)=>{let v=this.v(x[0],x[1],x[2],n[0],n[1],n[2],s);return i&&this.uv(v,i[g][0],i[g][1]),v}),[o,a,l]=t,u=a[0]-o[0],c=a[1]-o[1],p=a[2]-o[2],f=l[0]-o[0],d=l[1]-o[1],h=l[2]-o[2],m=(c*h-p*d)*n[0]+(p*f-u*h)*n[1]+(u*d-c*f)*n[2];return t.length===3?m>0?this.tri(r[0],r[1],r[2]):this.tri(r[0],r[2],r[1]):m>0?this.quad(r[0],r[1],r[2],r[3]):this.quad(r[0],r[3],r[2],r[1]),this}wall(t,n,i,s,r=0){return this.face([[t,n,r],[i,n,r],[i,s,r],[t,s,r]],[0,0,1])}win(t,n,i,s,r,o="#4a4238",a=2,l=2,u=.4){let c=this.cm;this.cm={c:F5[o]||=on(o).map(Math.sqrt),r:a/255,m:l/255,k:P.lwin,e:u};let p=this.sd++%900+1,f=.002;return this.face([[t,n,r],[i,n,r],[i,s,r],[t,s,r]],[0,0,1],[[p+f,f],[p+1-f,f],[p+1-f,1-f],[p+f,1-f]]),this.cm=c,this}pwall(t,n,i,s,r,o,a,l,u=.5,c=.55,p=.4){let f=this.cm,d=typeof o=="string"?xn[o]:o;this.cm={...d,r:u,m:c,k:P.lfac,e:p};let h=(this.sd=(this.sd*7+13)%97)*4;return this.face([[t,n,r],[i,n,r],[i,s,r],[t,s,r]],[0,0,1],[[h,h],[h+a,h],[h+a,h+l],[h,h+l]]),this.cm=f,this}shape(t,n=[],i=0,s=0,{side:r=s>0,rv:o=s,back:a=!1}={}){let l=t.map(d=>new Wt(d[0],d[1])),u=n.map(d=>d.map(h=>new Wt(h[0],h[1]))),c=[...t,...n.flat()],p=gr.triangulateShape(l,u);for(let[d,h]of a?[[1,i],[-1,i-s]]:[[1,i]]){let m=c.map(x=>this.v(x[0],x[1],h,0,0,d));for(let[x,g,v]of p){let b=c[x],y=c[g],_=c[v];((y[0]-b[0])*(_[1]-b[1])-(y[1]-b[1])*(_[0]-b[0]))*d>0?this.tri(m[x],m[g],m[v]):this.tri(m[x],m[v],m[g])}}let f=(d,h,m)=>{let x=(Ti(d)>0?1:-1)*(h?-1:1);for(let g=0;g<d.length;g++){let v=d[g],b=d[(g+1)%d.length],y=Math.hypot(b[0]-v[0],b[1]-v[1]);y<1e-5||this.face([[v[0],v[1],i],[b[0],b[1],i],[b[0],b[1],i-m],[v[0],v[1],i-m]],[(b[1]-v[1])/y*x,-(b[0]-v[0])/y*x,0])}};if(r&&s>0&&f(t,!1,s),o>0)for(let d of n)f(d,!0,o);return this}flat(t,n,i=[],s=1){let r=t.map(u=>new Wt(u[0],u[1])),o=i.map(u=>u.map(c=>new Wt(c[0],c[1]))),a=[...t,...i.flat()],l=a.map(u=>this.v(u[0],n,u[1],0,s,0));for(let[u,c,p]of gr.triangulateShape(r,o)){let f=a[u],d=a[c],h=a[p];((d[0]-f[0])*(h[1]-f[1])-(d[1]-f[1])*(h[0]-f[0]))*s<0?this.tri(l[u],l[c],l[p]):this.tri(l[u],l[p],l[c])}return this}ext(t,n,i,{top:s=!0,bottom:r=!1,holes:o=[],skip:a}={}){for(let[l,u]of[[t,!1],...o.map(c=>[c,!0])]){let c=(Ti(l)>0?1:-1)*(u?-1:1);for(let p=0;p<l.length;p++){if(!u&&a?.(p))continue;let f=l[p],d=l[(p+1)%l.length],h=Math.hypot(d[0]-f[0],d[1]-f[1])||1;this.face([[f[0],n,f[1]],[d[0],n,d[1]],[d[0],i,d[1]],[f[0],i,f[1]]],[(d[1]-f[1])/h*c,0,-(d[0]-f[0])/h*c])}}return s&&this.flat(t,i,o),r&&this.flat(t,n,o,-1),this}mould(t,n,i,{closed:s=!0,caps:r=!1}={}){let o=t.length,a=s&&Ti(t)>0?1:-1,l=[];for(let p=0;p<(s?o:o-1);p++){let f=t[p],d=t[(p+1)%o],h=Math.hypot(d[0]-f[0],d[1]-f[1])||1;l.push([(d[1]-f[1])/h*a,-(d[0]-f[0])/h*a])}let u=p=>{let f=l[s?(p+o-1)%o:Math.max(0,p-1)],d=l[s?p:Math.min(l.length-1,p)],h=1/Math.max(.3,1+f[0]*d[0]+f[1]*d[1]);return[(f[0]+d[0])*h,(f[1]+d[1])*h]},c=t.map((p,f)=>u(f));for(let p=0;p<l.length;p++){let f=(p+1)%o,d=l[p];for(let h=0;h<i.length-1;h++){let m=i[h],x=i[h+1],g=x[0]-m[0],v=x[1]-m[1],b=Math.hypot(g,v);if(b<1e-6)continue;let y=(_,M)=>[t[_][0]+c[_][0]*M[0],n+M[1],t[_][1]+c[_][1]*M[0]];this.face([y(p,m),y(f,m),y(f,x),y(p,x)],[d[0]*v/b,-g/b,d[1]*v/b])}}return this}along(t,n,i){let s=Math.hypot(n[0]-t[0],n[1]-t[1]),r=Math.atan2(-(n[1]-t[1]),n[0]-t[0]);return this.push().move(t[0],0,t[1]).ry(r),i(this,s),this.pop(),this}sides(t,n){let i=Ti(t)>0?[...t].reverse():t;for(let s=0;s<i.length;s++)this.along(i[s],i[(s+1)%i.length],(r,o)=>n(r,o,s,i[s],i[(s+1)%i.length]));return this}grid(t,n){let{n:i,m:s,y0:r,y1:o,w:a,h:l,sill:u=.9,rec:c=.22,frame:p="#4a4238",nx:f=2,ny:d=2,lit:h=.4,mg:m=0}=n,x=(t-m*2)/i,g=(o-r)/s,v=this.cm;if(this.lod>0||n.far)return m>0&&this.wall(0,r,m,o).wall(t-m,r,t,o),this.pwall(m,r,t-m,o,0,v,i,s,a/x,l/g,h);let b=M=>m+x*(M+.5)-a/2,y=M=>r+g*M+u,_=0;for(let M=0;M<=i;M++){let w=M<i?b(M):t;w>_+1e-4&&this.wall(_,r,w,o),_=M<i?w+a:t}for(let M=0;M<i;M++){let w=b(M),T=r;for(let A=0;A<=s;A++){if(A<s&&n.skip?.(M,A))continue;let S=A<s?y(A):o;S>T+1e-4&&this.wall(w,T,w+a,S),A<s&&(this.face([[w,S,0],[w+a,S,0],[w+a,S,-c],[w,S,-c]],[0,1,0]),this.face([[w,S+l,0],[w+a,S+l,0],[w+a,S+l,-c],[w,S+l,-c]],[0,-1,0]),this.face([[w,S,0],[w,S+l,0],[w,S+l,-c],[w,S,-c]],[1,0,0]),this.face([[w+a,S,0],[w+a,S+l,0],[w+a,S+l,-c],[w+a,S,-c]],[-1,0,0]),this.win(w,S,w+a,S+l,-c,p,f,d,h),n.sills&&(this.cm=n.sills===!0?v:typeof n.sills=="string"?xn[n.sills]:n.sills,this.box(a+.3,.12,.22,w+a/2,S-.06,.05,0),this.cm=v),n.each?.(this,w,S,M,A)),T=A<s?S+l:o}}return this}column(t,n,i,s,r,o="ionic",a=20,l=0){let u=this.lod>0;if(this.push().move(i,s,r).ry(l),u)return this.lathe([[t*1.25,0],[t*1.25,t*.5],[t,t*.5],[t*.84,n-t*.9],[t*1.3,n-t*.5],[t*1.3,n]],12),this.pop();let c=o==="corinth"?t*2.3:o==="papyrus"||o==="palm"?t*2.4:t*.95,p=t*1.38;this.box(p*2,t*.28,p*2,0,t*.14,0,.02);let f=n-c-t*.28,d=[[t*1.34,t*.28],[t*1.36,t*.42],[t*1.3,t*.54],[t*1.12,t*.6],[t*1.12,t*.68],[t*1.2,t*.74],[t*1.18,t*.84],[t*1.02,t*.92]];for(let m=0;m<=6;m++){let x=m/6;d.push([t*(1-.16*x*x),t*.95+(f-t*.7)*x])}d.push([t*.92,t*.28+f-t*.08],[t*.92,t*.28+f]),this.lathe(d,a,0,0,0,0,nt,.8);let h=n-c;if(o==="ionic"){this.lathe([[t*.84,h],[t*1.12,h+t*.26],[t*1,h+t*.34]],a),this.box(t*2,t*.42,t*1.75,0,h+t*.46,0,.02);for(let m of[-1,1])for(let x of[-1,1])this.cylZ(t*.4,t*.24,m*t*1,h+t*.36,x*t*.86,14,.02),this.cylZ(t*.16,t*.3,m*t*1,h+t*.36,x*t*.88,8,.01);for(let m of[-1,1])this.cylZ(t*.27,t*1.7,m*t*1,h+t*.36,0,10,0);this.box(t*2.3,t*.24,t*2.05,0,n-t*.12,0,.025)}else if(o==="corinth"){this.lathe([[t*.84,h],[t*.9,h+c*.3],[t*1,h+c*.6],[t*1.32,h+c*.88]],a);for(let m=0;m<2;m++)for(let x=0;x<8;x++){let g=(x+m*.5)/8*nt;this.push().ry(g).move(0,h+c*(.05+.32*m),t*.9).rx(.16),this.prism([[-t*.3,0],[t*.3,0],[t*.32,c*.26],[t*.14,c*.4],[-t*.14,c*.4],[-t*.32,c*.26]],t*.14,0,0,0,.01),this.push().move(0,c*.37,t*.12).rx(1.1).box(t*.34,t*.24,t*.1,0,0,0,.01).pop().pop()}for(let m of[-1,1])for(let x of[-1,1])this.push().move(m*t*1.08,h+c*.8,x*t*1.08).ry(Math.atan2(m,x)).cylZ(t*.2,t*.2,0,0,0,10,.01).pop();this.box(t*2.6,c*.1,t*2.6,0,n-c*.05,0,.02)}else if(o==="papyrus"){this.lathe([[t*.84,h],[t*.86,h+c*.12],[t*1,h+c*.42],[t*1.36,h+c*.74],[t*1.42,h+c*.84],[t*.8,h+c*.85],[t*.8,n]],a),this.box(t*1.7,c*.15,t*1.7,0,n-c*.075,0,.02);for(let m=0;m<3;m++)this.torus(t*.87,t*.05,0,h-t*(.1+m*.15),0,a,6)}else this.lathe([[t*.84,h],[t*.92,h+c*.2],[t*1.25,h+c*.55],[t*1.28,h+c*.62]],a).box(t*2.55,c*.36,t*2.55,0,n-c*.18,0,.02);return this.pop()}balus(t,n=.9,i=.32){if(this.lod){for(let s=0;s<t.length-1;s++){let r=t[s],o=t[s+1];this.bar([r[0],r[1]+n/2,r[2]],[o[0],o[1]+n/2,o[2]],.22,n,0)}return this}for(let s=0;s<t.length-1;s++){let r=t[s],o=t[s+1],a=Math.hypot(o[0]-r[0],o[2]-r[2]),l=Math.max(1,Math.round(a/i));this.bar([r[0],r[1]+.08,r[2]],[o[0],o[1]+.08,o[2]],.26,.16,0),this.bar([r[0],r[1]+n-.07,r[2]],[o[0],o[1]+n-.07,o[2]],.28,.14,.02);for(let u=0;u<l;u++){let c=(u+.5)/l,p=r[0]+(o[0]-r[0])*c,f=r[1]+(o[1]-r[1])*c,d=r[2]+(o[2]-r[2])*c;u%9===4?this.box(.26,n-.3,.24,p,f+n/2,d,0):this.lathe([[.06,0],[.1,(n-.3)*.28],[.045,(n-.3)*.62],[.07,n-.3]],6,p,f+.16,d)}}return this}steps(t,n,i,s,r,o=.34,a=.165){let l=Math.max(1,Math.round((i-n)/a)),u=(i-n)/l;if(this.lod){let c=l*o;return this.face([[s-t/2,n,r],[s+t/2,n,r],[s+t/2,i,r-c],[s-t/2,i,r-c]],[0,c,i-n]),this}for(let c=0;c<l;c++){let p=r-c*o;this.face([[s-t/2,n+u*c,p],[s+t/2,n+u*c,p],[s+t/2,n+u*(c+1),p],[s-t/2,n+u*(c+1),p]],[0,0,1]),this.face([[s-t/2,n+u*(c+1),p],[s+t/2,n+u*(c+1),p],[s+t/2,n+u*(c+1),p-o],[s-t/2,n+u*(c+1),p-o]],[0,1,0])}for(let c of[-1,1])this.face([[s+c*t/2,n,r],[s+c*t/2,i,r-l*o],[s+c*t/2,n,r-l*o]],[c,0,0]);return this}},F5={},{sqrt:U5,abs:yr,min:_r,max:Un,hypot:Ms}=Math,Ai=class e{constructor(){this.s=[],this.dis=null,this.lo=[1e9,1e9,1e9],this.hi=[-1e9,-1e9,-1e9]}_add(t,n,i,s,r){if(this.s.push({f:t,c:n,r:i,k:s,sub:r}),!r)for(let o=0;o<3;o++)this.lo[o]=_r(this.lo[o],n[o]-i),this.hi[o]=Un(this.hi[o],n[o]+i);return this}static rot(t){return new ye().makeRotationFromEuler(new qi(t[0]||0,t[1]||0,t[2]||0,"YXZ")).elements}ell(t,n,i,s,r,o,a=null,l=.06,u=!1){let c=a?e.rot(a):null,p=Un(s,r,o);return this._add((f,d,h)=>{let m=f-t,x=d-n,g=h-i;if(c){let y=c[0]*m+c[1]*x+c[2]*g,_=c[4]*m+c[5]*x+c[6]*g,M=c[8]*m+c[9]*x+c[10]*g;m=y,x=_,g=M}let v=Ms(m/s,x/r,g/o),b=Ms(m/(s*s),x/(r*r),g/(o*o));return b<1e-9?-_r(s,r,o):v*(v-1)/b},[t,n,i],p,l,u)}cap(t,n,i,s=i,r=.06,o=!1){let a=n[0]-t[0],l=n[1]-t[1],u=n[2]-t[2],c=a*a+l*l+u*u||1e-9;return this._add((p,f,d)=>{let h=p-t[0],m=f-t[1],x=d-t[2],g=Un(0,_r(1,(h*a+m*l+x*u)/c));return Ms(h-a*g,m-l*g,x-u*g)-(i+(s-i)*g)},[(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2],U5(c)/2+Un(i,s),r,o)}chain(t,n=.06){for(let i=0;i<t.length-1;i++)this.cap(t[i],t[i+1],t[i][3],t[i+1][3],n);return this}box(t,n,i,s,r,o,a=.03,l=null,u=.04,c=!1){let p=l?e.rot(l):null;return s-=a,r-=a,o-=a,this._add((f,d,h)=>{let m=f-t,x=d-n,g=h-i;if(p){let v=p[0]*m+p[1]*x+p[2]*g,b=p[4]*m+p[5]*x+p[6]*g,y=p[8]*m+p[9]*x+p[10]*g;m=v,x=b,g=y}return m=yr(m)-s,x=yr(x)-r,g=yr(g)-o,Ms(Un(m,0),Un(x,0),Un(g,0))+_r(Un(m,x,g),0)-a},[t,n,i],Ms(s,r,o)+a*2,u,c)}fn(t,n,i,s=.05,r=!1){return this._add(t,n,i,s,r)}d(t,n,i,s){let r=1e3;for(let o of s||this.s){let a=o.f(t,n,i),l=o.k;if(o.sub){let u=Un(l-yr(-a-r),0)/l;r=Un(r,-a)+u*u*l*.25}else{let u=Un(l-yr(r-a),0)/l;r=_r(r,a)-u*u*l*.25}}return this.dis?r+this.dis(t,n,i,r):r}mesh(t,n=.08,i=null){let r=this.lo.map(v=>v-n),o=this.hi.map((v,b)=>Math.ceil((v+n-r[b])/t/6)*6+3),a=new Map,l=[],u=[],c=[],p=(v,b,y)=>(v*o[1]+b)*o[2]+y,f=new Map,d=o.map(v=>(v-3)/6),h=6*t*.87,m=[];for(let v=0;v<d[0];v++)for(let b=0;b<d[1];b++)for(let y=0;y<d[2];y++){let _=[r[0]+(v+.5)*6*t,r[1]+(b+.5)*6*t,r[2]+(y+.5)*6*t],M=this.s.filter(w=>Ms(_[0]-w.c[0],_[1]-w.c[1],_[2]-w.c[2])<w.r+h+w.k+.12);M.length&&(yr(this.d(_[0],_[1],_[2],M))>h*1.7+.12||m.push([v,b,y,M]))}let x=(v,b,y,_)=>{let M=p(v,b,y),w=f.get(M);return w===void 0&&(w=this.d(r[0]+v*t,r[1]+b*t,r[2]+y*t,_),f.set(M,w)),w},g=this.near=[];for(let[v,b,y,_]of m)for(let M=v*6;M<(v+1)*6;M++)for(let w=b*6;w<(b+1)*6;w++)for(let T=y*6;T<(y+1)*6;T++){let A=[],S=0;if(i&&!i(r[0]+(M+.5)*t,r[1]+(w+.5)*t,r[2]+(T+.5)*t))continue;for(let tt=0;tt<8;tt++){let dt=x(M+(tt&1),w+(tt>>1&1),T+(tt>>2),_);A.push(dt),dt<0&&(S|=1<<tt)}if(S===0||S===255)continue;let R=0,I=0,C=0,L=0;for(let[tt,dt]of z5){if(A[tt]<0==A[dt]<0)continue;let Tt=A[tt]/(A[tt]-A[dt]);R+=(tt&1)+((dt&1)-(tt&1))*Tt,I+=(tt>>1&1)+((dt>>1&1)-(tt>>1&1))*Tt,C+=(tt>>2)+((dt>>2)-(tt>>2))*Tt,L++}let E=r[0]+(M+R/L)*t,N=r[1]+(w+I/L)*t,F=r[2]+(T+C/L)*t,B=t*.35,D=()=>{let tt=this.d(E+B,N,F,_)-this.d(E-B,N,F,_),dt=this.d(E,N+B,F,_)-this.d(E,N-B,F,_),Tt=this.d(E,N,F+B,_)-this.d(E,N,F-B,_),Ut=Ms(tt,dt,Tt)||1;return[tt/Ut,dt/Ut,Tt/Ut]},V=D(),G=Un(-t*.5,_r(t*.5,this.d(E,N,F,_)));E-=V[0]*G,N-=V[1]*G,F-=V[2]*G,V=D(),a.set(p(M,w,T),l.length/3),l.push(E,N,F),u.push(...V),g.push(_)}for(let[v,b,y,_]of m)for(let M=v*6;M<(v+1)*6;M++)for(let w=b*6;w<(b+1)*6;w++)for(let T=y*6;T<(y+1)*6;T++){let A=x(M,w,T,_);for(let S=0;S<3;S++){let R=x(M+(S===0),w+(S===1),T+(S===2),_);if(A<0==R<0)continue;let I=(S+1)%3,C=(S+2)%3,L=(D,V)=>{let G=[M,w,T];return G[I]-=D,G[C]-=V,a.get(p(...G))},E=L(0,0),N=L(1,0),F=L(1,1),B=L(0,1);E===void 0||N===void 0||F===void 0||B===void 0||(A<0?c.push(E,N,F,E,F,B):c.push(E,F,N,E,B,F))}}return{P:l,N:u,I:c,n:c.length/3}}put(t,n,i=null){let s=this.mesh(t.lod?n*2.6:n),r=t.p.length/3,o=t.cm;for(let a=0;a<s.P.length;a+=3)i&&(t.cm=i(s.P[a],s.P[a+1],s.P[a+2],s.N[a],s.N[a+1],s.N[a+2])||o),t.v(s.P[a],s.P[a+1],s.P[a+2],s.N[a],s.N[a+1],s.N[a+2]);t.cm=o;for(let a=0;a<s.I.length;a+=3)t.tri(r+s.I[a],r+s.I[a+1],r+s.I[a+2]);return t}},z5=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];var Wa=["#3d5128","#47592e","#334722","#505f33"].map(e=>z(e,.75,0,P.leaf)),Zf=(e,t,n,i,s,r,o=0)=>{let a=ln().crossVectors(n,r).normalize().multiplyScalar(s/2),l=ln().crossVectors(a,n).normalize(),u=t.clone().addScaledVector(n,i*.5),c=t.clone().addScaledVector(n,i);c.y-=o*i,u.y-=o*i*.2;let p=(d,h)=>e.v(d.x+a.x*h,d.y+a.y*h,d.z+a.z*h,l.x,Math.abs(l.y)+.15,l.z),f=[p(t,.35),p(t,-.35),p(u,1),p(u,-1),p(c,0)];e.quad(f[0],f[1],f[3],f[2]),e.tri(f[2],f[3],f[4])};function Ei(e,t,n,i,s=.6,r=.8,o=70,a=1){let l=Go(a*97+5);if(e.lod)return e.mat(Wa[a%4]).lathe([[0,0],[s*.8,r*.2],[s,r*.55],[s*.6,r*.9],[0,r]],8,t,n,i),e;e.mat(Wa[2]).lathe([[0,0],[s*.55,r*.15],[s*.66,r*.5],[s*.4,r*.78],[0,r*.82]],8,t,n,i);for(let u=0;u<o;u++){e.cm=Wa[u%4];let c=l()*nt,p=Math.acos(1-l()*1.15),f=ln(Math.cos(c)*Math.sin(p),Math.cos(p),Math.sin(c)*Math.sin(p)),d=ln(t+f.x*s*.5,n+r*.42+f.y*r*.34,i+f.z*s*.5);f.x+=(l()-.5)*.9,f.z+=(l()-.5)*.9,f.normalize(),Zf(e,d,f,s*(.45+l()*.3),s*.26,ln(l()-.5,1,l()-.5).normalize(),.12)}return e}function Ri(e,t,n,i,s=8,r=1,o=!1){let a=Go(r*131+9),l=e.lod>0;e.push().move(t,n,i).ry(a()*nt);let u=(a()-.5)*.6,c=o?z("#a59c8b",.85,0,P.concrete):z("#6b563d",.95,0,P.wood),p=h=>ln(u*h*h,s*h,0);if(l)e.mat(c),e.strut([0,0,0],[u,s,0],.2,5);else if(o)e.mat(c),e.lathe([[.42,0],[.3,s*.15],[.34,s*.5],[.22,s*.88],[.2,s]],12);else{e.mat(c);let h=Math.round(s/.42),m=null;for(let x=0;x<=h*2;x++){let g=x/(h*2),v=p(g),b=(.27-.07*g+(g<.06?.12*(1-g/.06):0))*(x%2?1.16:.92),y=[];for(let _=0;_<=9;_++){let M=_/9*nt+x*.35;y.push(e.v(v.x+Math.cos(M)*b,v.y,v.z+Math.sin(M)*b,Math.cos(M),x%2?.5:-.3,Math.sin(M)))}if(m)for(let _=0;_<9;_++)e.quad(m[_],y[_],y[_+1],m[_+1]);m=y}}let f=p(1),d=l?13:28;for(let h=0;h<d;h++){let m=h/d,x=h*2.39996+a()*.3,g=1.15-m*1.75,v=(o?2.7:3.1)*(.85+a()*.3),b=!o&&m>.9;e.cm=b?z("#8a7444",.9,0,P.leaf):Wa[h%4];let y=f.clone(),_=ln(Math.cos(x)*Math.cos(g),Math.sin(g),Math.sin(x)*Math.cos(g)),M=l?3:5,w=ln(-Math.sin(x),0,Math.cos(x)),T=null;for(let A=0;A<=M;A++){let S=(l?.46:.06)*(l?Math.sin(Q*(.12+.86*A/M)):1-.7*A/M),R=ln().crossVectors(w,_).normalize();R.y<0&&R.multiplyScalar(-1);let I=[e.v(y.x+w.x*S,y.y-(l?S*.35:0),y.z+w.z*S,R.x,R.y,R.z),e.v(y.x,y.y+.02,y.z,R.x,R.y,R.z),e.v(y.x-w.x*S,y.y-(l?S*.35:0),y.z-w.z*S,R.x,R.y,R.z)];if(T&&(e.quad(T[0],T[1],I[1],I[0]),e.quad(T[1],T[2],I[2],I[1])),T=I,!l&&A>0)for(let C=0;C<3;C++)for(let L of[-1,1]){let E=y.clone().addScaledVector(_,-v/M*C/3),N=.64*Math.sin(Q*Math.min(1,.16+.8*(A-C/3)/M));Zf(e,E,ln(w.x*L+_.x*.75,_.y*.75-.3,w.z*L+_.z*.75).normalize(),N,.105,R,.12)}y=y.clone().addScaledVector(_,v/M),_.y-=(.26+m*.1)*6/M*(b?.6:1),_.normalize()}}if(!l&&!o){e.mat(z("#a4521c",.6,0,P.paint));for(let h=0;h<4;h++){let m=h*1.7+1;for(let x=0;x<7;x++)e.ball(.07,f.x+Math.cos(m+x*.16)*(.45+.05*(x%3)),f.y-.45-x*.1,Math.sin(m+x*.16)*(.45+.05*(x%2)),5)}}return e.pop(),e}function Xa(e,t,n,i=.7,s=.8,r=0){return e.mat(z("#46602a",.8,r,P.bed)),e.bar([t[0],t[1]+s/2,t[2]],[n[0],n[1]+s/2,n[2]],i,s,.06),e}var Ci=16,Ss=8.4,ws=138,oi=36,wr=(ws-Ss)/oi,Mr=[[-5,8.6],[4,8],[9,7.45],[16,6.95],[28,6.5],[48,6.12],[72,5.8],[95,5.6],[109,5.68],[117,6.02],[122,6.5],[127,7.25],[131.5,8.25],[135.5,9.4],[138,10.2],[142,11.6]],gn=e=>{let t=1;for(;t<Mr.length-3&&e>Mr[t+1][0];)t++;let[n,i,s,r]=[Mr[t-1],Mr[t],Mr[t+1],Mr[t+2]],o=s[0]-i[0],a=Math.max(0,Math.min(1,(e-i[0])/o)),l=(s[1]-n[1])/(s[0]-n[0])*o,u=(r[1]-i[1])/(r[0]-i[0])*o,c=a*a,p=c*a;return(2*p-3*c+1)*i[1]+(p-2*c+a)*l+(3*c-2*p)*s[1]+(p-c)*u},cc=e=>nt*e/Ci,hc=e=>(.27+.014*(e-5.6))/cc(e),O5=e=>{let t=e-Math.floor(e);return .5*(Math.floor(e)+t-.62*Math.sin(nt*t)/nt)},B5=z("#d2c8b2",.82,0,P.ltc,.5),Kf=z("#9b907c",.85,0,P.ltc,.17),Jf=z("#b7ad99",.85,0,P.ltc,.3),jf=z("#d2c8b2",.82,0,P.lat,.5);function V5(e,t){e.mat(B5);let n=.62;for(let i of[1,-1])for(let s=0;s<Ci;s++){let r=oi*t,o=null;for(let a=0;a<=r;a++){let l=M=>{let w=Ss+M*wr,T=gn(w),A=(s+i*O5(M))/Ci*nt;return ln(Math.cos(A)*T,w,Math.sin(A)*T)},u=a/t,c=l(u),p=l(Math.min(oi,u+.04)).sub(l(Math.max(0,u-.04))).normalize(),f=c.y,d=gn(f),h=gn(f+.5)-gn(f-.5),m=Math.atan2(c.z,c.x),x=ln(Math.cos(m),-h,Math.sin(m)).normalize(),g=ln().crossVectors(p,x).normalize(),v=hc(d)*cc(d),b=.1,y=[[-v,-n],[-v,-b],[-v+b,0],[v-b,0],[v,-b],[v,-n]],_=[];for(let M=0;M<5;M++){let w=y[M],T=y[M+1],A=-(T[1]-w[1]),S=T[0]-w[0],R=Math.hypot(A,S),I=g.x*(A/R)+x.x*S/R,C=g.y*(A/R)+x.y*S/R,L=g.z*(A/R)+x.z*S/R;for(let E of[w,T])_.push(e.v(c.x+g.x*E[0]+x.x*E[1],c.y+g.y*E[0]+x.y*E[1],c.z+g.z*E[0]+x.z*E[1],I,C,L,M===1||M===3?1:0))}if(o)for(let M=0;M<5;M++){let w=M*2;e.quad(o[w],o[w+1],_[w+1],_[w])}o=_}}for(let i=0;i<Ci;i++){let s=(i+oi/2)/Ci*nt,r=gn(ws),o=hc(r)*cc(r)*1.25;e.push().ry(-s).move(r-.28,ws-.15,0).rz(-.62),e.prism([[-.34,0],[.34,0],[.12,1.7],[-.12,1.7]],o*1.7,0,0,0,.06),e.pop()}}function G5(e){e.mat(jf);let t=32,n=26,i=[],s=l=>Ss+(ws-wr-Ss)*Math.pow(l/n,.9);for(let l=0;l<=n;l++){let u=s(l),c=gn(u),p=gn(u+.5)-gn(u-.5);e.cm={...jf,r:hc(c)};let f=[];for(let d=0;d<=t;d++){let h=d/t*Ci,m=d/t*nt,x=e.v(Math.cos(m)*c,u,Math.sin(m)*c,Math.cos(m),-p,Math.sin(m));e.uv(x,h,(u-Ss)/wr),f.push(x)}i.push(f)}for(let l=0;l<n;l++)for(let u=0;u<t;u++)e.quad(i[l][u],i[l+1][u],i[l+1][u+1],i[l][u+1]);let r=ws-wr,o=gn(r),a=gn(ws)+.5;for(let l=0;l<Ci;l++){let u=[[l-.5,o,r,oi-1],[l,a,ws+.8,oi],[l+.5,o,r,oi-1]].map(([c,p,f,d])=>{let h=c/Ci*nt;return e.uv(e.v(Math.cos(h)*p,f,Math.sin(h)*p,Math.cos(h),-.6,Math.sin(h)),c+Ci,d===oi?d-.001:d)});e.tri(u[0],u[1],u[2])}}var $f=(e,t,n,i,s,r)=>{let o=Xt(t,s,0,0,Q/s);for(let a=0;a<s;a++)e.along(o[(a+1)%s],o[a],(l,u)=>r(l,u,a))};function H5(e){let t=new St(e),n=e>0;t.sd=5,t.mat(Kf);let i=[];for(let p=0;p<=(n?1:10);p++){let f=1+125*p/(n?1:10);i.push([Math.min(gn(f)-1.55,4.7),f])}if(n)G5(t);else{t.lathe(i,28),V5(t,4),t.mat(Jf);for(let p=2;p<oi-2;p+=2){let f=Ss+p*wr,d=gn(f)-.5,h=Math.min(gn(f)-1.6,4.65);t.lathe([[h,f-.13],[d,f-.13],[d,f+.13],[h,f+.13]],32,0,0,0,0,nt,.2)}t.mat(Kf);for(let p=1;p<oi-3;p++)for(let f=0;f<4;f++)if((p+f)%3===0){let d=Ss+p*wr,h=Math.min(gn(d)-1.55,4.7);t.push().ry(f*Q/2+.3+p*.02).move(0,d+.9,h-.02),t.mat("dgrey").box(.9,1.5,.1,0,0,0,0),t.pop()}for(let p=0;p<4;p++)t.mat(Jf),t.push().ry(p*Q/2+Q/4),t.box(.7,118,.5,0,66,4.75,0),t.pop()}let s=n?1:0,r=z("#d8cfbc",.75,0,P.concrete),o=z("#e4dcca",.7,0,P.plaster);t.flood((p,f)=>f>126?.55:.2,1,()=>{n||t.mat(r).lathe([[4.7,124],[4.9,127],[6.2,130.5],[8.3,133.4],[8.55,134]],40),t.mat(r).lathe([[5,133.7],[8.7,133.7],[8.7,134.35],[8.3,134.35],[8.3,134.9]],40,0,0,0,0,nt,.3);let p=n?16:32;if($f(t,8.32,0,0,p,(f,d)=>{f.win(.06,134.9,d-.06,137.5,0,"#8d8676",1,1,.92),n||f.mat(r).box(.14,2.7,.2,0,136.2,.02,0)}),t.mat(r).lathe([[8.2,137.5],[8.9,137.5],[8.9,138.2],[7.7,138.2],[7.7,139]],40,0,0,0,0,nt,.3),$f(t,7.72,0,0,p,(f,d)=>{f.win(.06,139,d-.06,141.7,0,"#8d8676",1,1,.85),n||f.mat(r).box(.14,2.8,.2,0,140.3,.02,0)}),t.mat(r).lathe([[7.6,141.7],[8.5,142.1],[9,142.6],[9,143.15],[8.9,143.15],[8.9,143.05],[3.9,143.05]],40,0,0,0,0,nt,.3),t.mat(o).lathe([[8.95,143.1],[8.95,144.1],[8.7,144.1],[8.7,143.1]],40,0,0,0,0,nt,.3),t.lathe([[4.1,143],[4.1,146.6],[5.6,147],[5.6,147.35],[3.9,147.35],[3.9,152.6],[4.5,153],[4.5,153.6],[2.9,153.6],[2.9,159.2],[3.2,159.5],[3.2,160],[0,160]],32,0,0,0,0,nt,.3),t.detail(()=>{t.mat("dsteel");for(let f=0;f<36;f++){let d=f/36*nt;t.box(.05,1.7,.05,Math.cos(d)*8.82,144.9,Math.sin(d)*8.82,0)}for(let f of[144.5,144.95,145.4,145.72])t.torus(8.82,.03,0,f,0,36,5);for(let f=0;f<12;f++)t.push().ry(f/12*nt),t.win(-.7,143.4,.7,145.9,4.13,"#6f675a",2,1,.8),f%2&&t.win(-.45,148.6,.45,151.2,3.93,"#6f675a",1,2,.5),t.mat(r).box(.18,6,.22,.95,150,3.92,0),t.pop();t.mat("alu");for(let f=0;f<7;f++){t.push().ry(f/7*nt+.3);let d=154.6+f%3*1.5;t.lathe([[0,0],[.45,.06],[.8,.22],[.82,.22],[.46,.02],[0,-.05]].map(([h,m])=>[h,m]),14,0,0,0),t.push().move(0,d,3.3).rx(Q/2-.1),t.lathe([[.06,-.4],[.06,0],[.45,.06],[.8,.24]],14),t.pop().pop()}for(let f=0;f<8;f++){let d=f/8*nt;t.mat("dsteel").strut([Math.cos(d)*3.1,160,Math.sin(d)*3.1],[Math.cos(d)*3.1,161.1,Math.sin(d)*3.1],.035,5)}t.torus(3.1,.035,0,161.1,0,24,5)}),t.mat("white").lathe([[1.05,160],[1.05,168.4],[.72,168.6],[.72,176]],14,0,0,0,0,nt,.3),t.mat("red").lathe([[.74,176],[.4,176.2],[.4,178.6]],12),t.mat("white").lathe([[.4,178.6],[.38,181.2]],10),t.mat("red").lathe([[.38,181.2],[.28,181.3],[.26,184]],10),t.mat("white").lathe([[.26,184],[.1,184.1],[.05,186.7],[0,186.8]],8),t.detail(()=>{for(let f of[163.6,168.5,172.4]){t.mat("dsteel").ring(.7,1.75,.08,0,f,0,16,0),t.torus(1.72,.03,0,f+1,0,18,5);for(let d=0;d<4;d++)t.push().ry(d*Q/2+f),t.mat("alu").box(.42,2.6,.16,0,f+1.9,1.5,.03),t.mat("dsteel").box(.08,.08,.8,0,f+1.4,1.1,0).box(.08,.08,.8,0,f+2.6,1.1,0),t.pop()}}),t.mat("glowR").ball(.28,0,186.9,0,8),!n)for(let f of[168.7,178])for(let d of[0,2.1,4.2])t.ball(.13,Math.cos(d)*1.15,f+.2,Math.sin(d)*1.15,6)}),t.push().ry(Q);let a=z("#94705f",.42,0,P.granite),l=z("#a98371",.3,0,P.granite),u=xn.lstone,c=3;return t.flood(.75,5,()=>{let p=ot(-11.8,-12.3,11.8,12.3);t.mat(a).ext(p,-.6,2.45),t.mould(p,2.3,[[0,0],[.14,.02],[.14,.3],[0,.3]]),t.mould(p,0,[[.16,-.6],[.16,.34],[0,.42]]),t.mat(l).steps(12.4,0,2.6,0,19.3),t.mat("tile").flat(ot(-11.8,-12.3,11.8,12.3),2.6),t.mat(l).box(12.4,2.6,1.7,0,1.3,13.1,0);for(let h of[-1,1])t.mat(a).box(1.5,1.5,6.6,h*6.95,.75,15.5,.05).box(1.7,.22,6.9,h*6.95,1.55,15.5,.04),t.box(1.5,2.9,1.6,h*6.95,1.45,13,.05),t.detail(()=>{t.mat("dstone").lathe([[.3,0],[.5,.12],[.36,.3],[.62,.8],[.72,.86],[.62,.9],[0,.84]],14,h*6.95,1.66,17.6),Ei(t,h*6.95,2.55,17.6,.55,.7,60,c++)});let f=pt(ot(-10.2,-10.6,10.2,10.6),0),d=8.1;t.sides(f,(h,m,x)=>{let g=h.pt3(m/2,0,1)[2]<h.pt3(m/2,0,0)[2]-.5,v=7,b=m/v;for(let y=0;y<v;y++){let _=b*y;if(!(g&&y>1&&y<5)){h.mat(l),h.wall(_,2.6,_+.55,d),h.wall(_+b-.55,2.6,_+b,d),h.wall(_+.55,2.6,_+b-.55,3.3),h.wall(_+.55,7,_+b-.55,d),h.face([[_+.55,3.3,0],[_+b-.55,3.3,0],[_+b-.55,3.3,-.5],[_+.55,3.3,-.5]],[0,1,0]);for(let[M,w]of[[_+.55,1],[_+b-.55,-1]])h.face([[M,3.3,0],[M,7,0],[M,7,-.5],[M,3.3,-.5]],[w,0,0]);if(h.win(_+.55,3.3,_+b-.55,7,-.5,"#5a4a30",2,3,.8),!n){h.mat("brass");for(let M=0;M<3;M++)h.box(.07,3.7,.1,_+.55+(b-1.1)*(M+1)/4,5.15,-.28,0)}}}if(g){let y=b*2,_=b*5;h.mat(z("#caa86a",.3,0,P.mosaic,.35)).wall(y,2.6,_,d,-1.8);for(let[w,T]of[[y,1],[_,-1]])h.face([[w,2.6,0],[w,d,0],[w,d,-1.8],[w,2.6,-1.8]],[T,0,0]);h.mat(r).face([[y,7.6,0],[_,7.6,0],[_,7.6,-1.8],[y,7.6,-1.8]],[0,-1,0]),h.wall(y,7.6,_,d);let M=(y+_)/2;h.mat("brass").box(4.3,3.5,.16,M,4.35,-1.75,.03);for(let w=0;w<4;w++)h.win(M-1.95+w*.98,2.65,M-1.02+w*.98,5.9,-1.64,"#8a6a34",1,3,.98);if(!n){h.mat("brass");for(let w=0;w<5;w++)h.box(.06,1.2,.09,M-.1+(w%2?1:-1)*(w>2?1:0)+(w>2,0),4.2,-1.56,0)}}}),t.mat(u).mould(f,d-.5,[[0,0],[.1,.06],[.14,.22],[.42,.36],[.42,.66],[0,.7]]),t.mat("tile").flat(f,d),t.mat(u),t.mould(pt(f,-.2),d,[[0,0],[0,.9],[-.3,.9],[-.3,0]]),t.mat(r);for(let h=0;h<8;h++){let m=-5.25+h*1.5;t.push().move(m,7.05,12.4).rx(-.07).rz(h%2?.42:-.42),t.box(1.66,.15,5.2,0,0,0,.02),t.pop()}for(let h of[-4.5,-1.5,1.5,4.5])t.lathe([[.16,2.6],[.11,6.8]],10,h,0,14);t.mat("lampW");for(let h of[-3,0,3])t.box(.5,.06,.5,h,7.3,10.9,0);for(let h=0;h<16;h++){let m=h/16*nt;t.box(.3,.12,.3,Math.cos(m)*9.2,d+.12,Math.sin(m)*9.2,0)}n||(t.mat("steel").rail([[-6.2,.16,19.2],[-6.2,2.6,13.8]],.95).rail([[6.2,.16,19.2],[6.2,2.6,13.8]],.95),t.rail([[0,.1,19.2],[0,2.6,13.8]],.95))}),t.pop(),t.geometry()}var Qf={id:"tower",ar:"\u0628\u0631\u062C \u0627\u0644\u0642\u0627\u0647\u0631\u0629",en:"Cairo Tower",x:-1097.3,z:-180.7,yaw:0,r:26,build:H5,dist:[650,6e3],shadow:[0,0,0,1],view:{yaw:200,pitch:4,dist:230,ty:92},walls:[{ring:[-11.8,12.3,-11.8,-12.3,-7.8,-12.3,-7.8,-19.3,7.8,-19.3,7.8,-12.3,11.8,-12.3,11.8,12.3],y0:0,y1:8.5}]};var{sin:Ts,cos:t1,abs:As,max:fc,min:W5,hypot:kf,atan2:e1}=Math;function X5(e=.35){let t=new Ai,n=[-1,1];t.ell(0,.98,-.3,.335,.44,.37,[-.25,0,0],.1).ell(0,.8,.02,.3,.36,.46,[.62,0,0],.14).ell(0,.56,.4,.325,.37,.44,[.35,0,0],.14).ell(0,1.22,-.32,.29,.34,.31,[-.35,0,0],.12),t.chain([[0,1.38,-.12,.2],[0,1.12,.2,.2],[0,.8,.56,.19],[0,.46,.78,.14]],.1);for(let d of n){t.ell(d*.24,1,-.42,.135,.3,.185,[-.12,0,d*.06],.09),t.chain([[d*.235,.82,-.5,.125],[d*.215,.5,-.535,.096],[d*.205,.24,-.55,.08],[d*.2,.12,-.57,.088]],.05),t.ell(d*.2,.075,-.68,.108,.078,.175,null,.05);for(let h=-1.5;h<=1.5;h++)t.ell(d*.2+h*.048,.06,-.8+As(h)*.018,.031,.054,.075,null,.018);t.ell(d*.285,.5,.36,.155,.345,.315,[.3,0,d*-.1],.08),t.chain([[d*.32,.3,.14,.115],[d*.325,.14,.36,.085],[d*.31,.09,.5,.07]],.06),t.ell(d*.325,.072,-.02,.098,.074,.2,[0,d*-.12,0],.05),t.cap([d*.325,.08,.08],[d*.32,.1,.42],.072,.08,.05);for(let h=-1;h<=1;h++)t.ell(d*.335+h*.056,.056,-.185+As(h)*.015,.032,.05,.065,null,.018)}t.chain([[.06,.2,.82,.062],[.3,.085,.8,.052],[.47,.065,.52,.046],[.5,.062,.22,.042],[.49,.065,.08,.04]],.03).ell(.49,.085,-.02,.066,.066,.125,null,.04);let i=0,s=1.6,r=-.5,o=t1(e),a=Ts(e),l=(d,h,m)=>[i+d*o+m*a,s+h,r-d*a+m*o],u=(d,h,m,x,g,v,b,y,_)=>{let M=l(d,h,m);t.ell(M[0],M[1],M[2],x,g,v,[b?.[0]||0,(b?.[1]||0)+e,b?.[2]||0],y,_)},c=(d,h,m,x,g,v)=>t.cap(l(...d),l(...h),m,x,g,v),p=(d,h,m,x,g,v,b,y)=>{let _=l(d,h,m);t.box(_[0],_[1],_[2],x,g,v,b,[0,e,0],y)};u(0,.03,.17,.3,.335,.2,null,.07),u(0,.2,.06,.19,.13,.15,null,.05);for(let d of n)u(d*.225,.05,.05,.115,.2,.14,[0,0,d*-.15],.05),u(d*.205,-.16,.02,.13,.2,.145,[0,0,d*-.2],.06);u(0,-.33,-.03,.185,.22,.155,[-.15,0,0],.07),t.ell(0,1.3,-.42,.305,.345,.245,[-.18,0,0],.09).ell(0,1.4,-.12,.295,.305,.27,[.35,0,0],.1).ell(0,1.02,-.6,.185,.3,.13,[-.1,0,0],.08).ell(0,.76,-.6,.1,.17,.085,null,.06),u(0,.045,0,.195,.19,.215,null,.05),u(0,.115,-.125,.13,.07,.085,null,.03),p(0,-.04,-.245,.09,.074,.13,.055,.035),c([0,.098,-.13],[0,.034,-.355],.062,.05,.03),p(0,.014,-.372,.054,.031,.024,.02,.01);for(let d of n)u(d*.047,-.064,-.325,.062,.05,.072,null,.016),u(d*.122,-.02,-.125,.08,.1,.105,null,.04),c([d*.1,-.085,-.22],[d*.135,-.105,-.12],.035,.045,.03),c([d*.04,.124,-.205],[d*.142,.128,-.14],.026,.02,.022),u(d*.086,.078,-.222,.038,.022,.024,null,.012,!0),u(d*.083,.074,-.196,.0285,.0225,.024,null,.003),c([d*.05,.088,-.226],[d*.124,.092,-.18],.0105,.009,.005),c([d*.054,.056,-.222],[d*.122,.06,-.178],.009,.008,.005),c([d*.034,.004,-.4],[d*.046,.01,-.392],.009,.007,.006,!0),c([0,-.113,-.4],[d*.07,-.119,-.345],.0085,.0085,.006,!0),c([d*.07,-.119,-.345],[d*.112,-.14,-.235],.0085,.007,.006,!0);c([0,-.012,-.402],[0,-.105,-.402],.006,.006,.006,!0),u(0,-.138,-.3,.06,.038,.072,null,.018),u(0,-.172,-.262,.05,.046,.055,null,.03);for(let d of n)u(d*.19,.205,.01,.062,.074,.034,[0,d*-.45,d*-.4],.02),u(d*.19,.205,-.018,.036,.046,.022,[0,d*-.45,d*-.4],.01,!0);let f=l(0,0,-.13);return t.dis=(d,h,m,x)=>{if(x>.12||x<-.12||h<.58)return 0;let g=(d-f[0])*o-(m-f[2])*a,v=h-f[1],b=(d-f[0])*a+(m-f[2])*o,y=kf(g,v),_=kf(g,v*.93,b),M=m-(.02+(h-1)*.22),w=(N,F,B)=>W5(1,fc(0,(B-N)/(F-N))),T=w(.205,.245,y+fc(0,b)*.6)*w(-.15,-.02,b)*w(.16,.04,M)*w(.6,.72,h);if(h<1.2&&(T=fc(T*w(.95,1.2,h),w(.27,.2,As(d))*w(-.4,-.5,m)*w(.6,.72,h))),T<=.01)return 0;let A=_/.165+.18*Ts(g*9),S=Math.floor(A),R=A-S,I=e1(g,-v-.02),C=I*(2.6+S*.95)+S*.5+.22*Ts(R*3+S),L=As(C-Math.floor(C)-.5)*2,E=(1-L*L)*(.25+.95*R)*(1-R**7);return-T*(.048*E+.0035*Ts(C*19)-.014)},t}var q5={},uc=(e,t)=>q5[e]||=t(),Y5=e=>{let t=Float64Array.from(e.P),n=Float64Array.from(e.N),i=e.I.slice();for(let s=0;s<t.length;s+=3)t[s]=-t[s],n[s]=-n[s];for(let s=0;s<i.length;s+=3){let r=i[s+1];i[s+1]=i[s+2],i[s+2]=r}return{P:t,N:n,I:i}};function dc(e,t,n,i="bronze"){e.push().scale(t),e.mat(i);let s=As(n),r=uc("lion"+s+"|"+e.lod,()=>{let o=X5(s);return e.lod?[o.mesh(.085)]:[o.mesh(.0175,.08,(a,l,u)=>l>1.05&&u<.12),o.mesh(.034,.08,(a,l,u)=>l<1.09||u>.08)]});for(let o of n<0?uc("lionM"+s+"|"+e.lod,()=>r.map(Y5)):r)qa(e,o);return e.pop(),e}function qa(e,t,n){let i=e.p.length/3;for(let s=0;s<t.P.length;s+=3)n&&(e.cm=n(t.P[s],t.P[s+1],t.P[s+2])||e.cm),e.v(t.P[s],t.P[s+1],t.P[s+2],t.N[s],t.N[s+1],t.N[s+2]);for(let s=0;s<t.I.length;s+=3)e.tri(i+t.I[s],i+t.I[s+1],i+t.I[s+2]);return e}function Z5(){let e=new Ai,t=[-1,1];e.ell(0,.62,.55,.4,.4,.95,null,.12).ell(0,.7,-.3,.4,.44,.5,null,.14).ell(0,.6,1.12,.42,.42,.46,null,.12);for(let n of t){e.ell(n*.36,.42,1.05,.19,.4,.5,[.1,0,0],.08),e.cap([n*.38,.14,.75],[n*.4,.13,1.35],.13,.13,.06),e.ell(n*.39,.1,.5,.13,.1,.22,null,.05),e.ell(n*.33,.46,-.36,.18,.38,.3,null,.1),e.cap([n*.345,.2,-.45],[n*.345,.165,-1.5],.185,.135,.07),e.ell(n*.345,.13,-1.62,.15,.125,.19,null,.05);for(let i=-1;i<=1;i++)e.ell(n*.345+i*.085,.1,-1.775,.043,.082,.06,null,.02)}e.box(0,.02,-.05,.56,.09,1.85,.02,null,.02),e.cap([0,.85,-.45],[0,1.42,-.62],.33,.26,.12).ell(0,1.52,-.66,.235,.225,.27,null,.08).cap([0,1.52,-.8],[0,1.36,-1.1],.165,.115,.07).ell(0,1.33,-1.15,.115,.095,.085,null,.04).cap([0,1.63,-.74],[0,1.44,-1.12],.085,.06,.05),e.box(0,1.1,-.36,.36,.52,.17,.08,[-.1,0,0],.08);for(let n of t){e.box(n*.24,.98,-.66,.115,.34,.1,.05,[-.06,0,0],.05);let i=[];for(let s=0;s<=11;s++){let r=s/11,o=-2+r*5,a=.245-.075*r;i.push([n*(.235+.1*r),1.5+Ts(o+Q)*a*1.02-.02,-.62+t1(o)*a*-1,.08-.045*r])}e.chain(i,.02),e.ell(n*.165,1.56,-.86,.045,.035,.05,null,.02),e.ell(n*.3,1.46,-.6,.09,.05,.11,null,.03)}e.box(0,.62,-1.02,.135,.6,.1,.04,null,.05).cap([0,.3,-1.1],[0,.98,-1.1],.12,.13,.05).ell(0,1.2,-1.12,.095,.125,.1,null,.04).box(0,1.17,-1.07,.135,.14,.06,.04,null,.03);for(let n of t)e.cap([n*.17,1,-1.1],[n*.1,.8,-1.2],.055,.045,.03),e.cap([n*.06,.1,-1.12],[n*.06,.42,-1.12],.07,.075,.03);return e.dis=(n,i,s,r)=>{if(r>.1)return 0;let o=0;return i>.55&&i<1.62&&s>-.8&&s<-.18&&As(n)>.06&&(o+=.007*Ts(i*62)),i>.9&&s<-.5&&As(n)>.2&&(o+=.006*Ts(e1(i-1.5,s+.62)*24)),o},e}function po(e,t,n=!1){e.push().scale(t);let i=e.lod?2:n?1:0,s=uc("ram"+i,()=>Z5().mesh([.062,.095,.22][i]));return qa(e,s),e.pop(),e}var go=-595,vo=76,{sin:Tr,cos:mo,abs:qM,max:yc,min:Es,hypot:xc}=Math,Ve=[[-782,99.3],[-660.5,87.05],[-574.8,75.3],[-406.9,52.4],[-380.9,48.85],[-329.5,42.4]],Cn=[0];for(let e=1;e<Ve.length;e++)Cn.push(Cn[e-1]+xc(Ve[e][0]-Ve[e-1][0],Ve[e][1]-Ve[e-1][1]));var K5=Cn[Cn.length-1],yo=e=>{let t=0;for(;t<Ve.length-2&&e>Ve[t+1][0];)t++;return Cn[t]+(e-Ve[t][0])/(Ve[t+1][0]-Ve[t][0])*(Cn[t+1]-Cn[t])},J5=yo(-411),ai=e=>.1+1.5*Tr(Q*yc(0,Es(1,e/J5))),zn=(e,t=0)=>{let n=0;for(;n<Ve.length-2&&e>Cn[n+1];)n++;let i=(e-Cn[n])/(Cn[n+1]-Cn[n]),s=Ve[n],r=Ve[n+1],o=f=>{let d=Ve[yc(0,f)],h=Ve[Es(Ve.length-1,f+1)],m=xc(h[0]-d[0],h[1]-d[1])||1;return[(h[0]-d[0])/m,(h[1]-d[1])/m]},a=Cn[n+1]-Cn[n],l=Es(14,a/2),u=i*a,c=o(n);if(u<l&&n>0){let f=o(n-1),d=.5+.5*u/l;c=[f[0]+(c[0]-f[0])*d,f[1]+(c[1]-f[1])*d]}else if(u>a-l&&n<Ve.length-2){let f=o(n+1),d=.5+.5*(a-u)/l;c=[f[0]+(c[0]-f[0])*d,f[1]+(c[1]-f[1])*d]}let p=xc(c[0],c[1]);return c=[c[0]/p,c[1]/p],{x:s[0]+(r[0]-s[0])*i-c[1]*t,z:s[1]+(r[1]-s[1])*i+c[0]*t,dx:c[0],dz:c[1],yaw:Math.atan2(-c[1],c[0])}},zt=10.1,_c=yo(-778.5),Mc=yo(-411.5),Rs=yo(-750),ja=yo(-417.4),pc=(ja-Rs-67)/6,wc=[1,2,3].map(e=>Rs+pc*e).concat([Rs+pc*3+33.5],[3,4,5].map(e=>Rs+pc*e+67)),gc=wc[3],mc=z("#7d8a80",.55,.25,P.paint),Sr=z("#5f6b63",.6,.25,P.paint),bo=z("#4d5f56",.5,.3,P.paint),Za=z("#a39384",.6,0,P.fgran),xo=z("#93806f",.55,0,P.fgran),Ka=z("#ab8977",.45,0,P.fgran),Ya=[Rs,...wc,ja],vc=e=>{let t=0;for(;t<Ya.length-2&&e>Ya[t+1];)t++;let n=Ya[t],i=Ya[t+1],s=yc(0,Es(1,(e-n)/(i-n))),r=2.9,o=2.9;if(i===gc)return r=1.5,o=3.2,r+(o-r)*s**1.6;if(n===gc)return 1.5+1.7*(1-s)**1.6;let a=s*2-1;return 1.15+1.75*a*a},j5=2.36,ji=Math.round((Mc-2.2-(_c+2.2))/j5),Ze=_c+2.2,Rn=(Mc-2.2-Ze)/ji,$5=9,Ye=(e,t,n)=>{let i=zn(e,t);return[i.x-go,n,i.z-vo]},bc=e=>e%$5===5&&e>2&&e<ji-2,$a=[];for(let e=0;e<=ji;e++)if(bc(e))for(let t of[-zt,zt]){let n=Ze+e*Rn,i=zn(n,t);$a.push([i.x,ai(n)+6.35,i.z])}var r1=(e,t,n=1)=>{if(e.push().move(0,t,0).scale(n),e.mat("lamp").lathe([[.13,0],[.24,.12],[.27,.62],[.2,.74]],6),e.mat(bo),!e.lod)for(let i=0;i<6;i++){let s=i/6*nt;e.strut([mo(s)*.15,0,Tr(s)*.15],[mo(s)*.29,.64,Tr(s)*.29],.018,4)}e.lathe([[.33,.66],[.34,.72],[.2,.86],[.07,.94],[.05,1.08],[0,1.14]],8).lathe([[.05,-.16],[.17,-.04],[.16,.02],[0,.02]],8),e.pop()};function Q5(e,t){if(e.mat(Za).box(.74,1.42,.74,0,.71,0,.04).box(.9,.16,.9,0,.1,0,.03).box(.88,.14,.88,0,1.4,0,.03),e.mat(bo),t)e.lathe([[.17,1.45],[.08,5.6]],6);else{e.lathe([[.27,1.47],[.27,1.56],[.2,1.62],[.16,1.95],[.19,2],[.19,2.07],[.125,2.14],[.1,2.9],[.13,2.95],[.13,3.02],[.095,3.08],[.075,5.35],[.12,5.42],[.12,5.5],[.07,5.56],[.07,5.8]],10);for(let n of[-1,1])e.pipe([[0,5.05,0],[0,5.35,n*.42],[0,5.62,n*.86],[0,5.42,n*.98]],.034,6,.22),e.pipe([[0,4.55,0],[0,4.95,n*.3],[0,5.36,n*.52]],.022,5,.2)}for(let n of[-1,1])e.push().move(0,5.42,n*.98).rx(Q),e.mat("lamp").lathe([[.05,0],[.22,.06],[.25,.2],[.18,.42],[0,.48]],t?6:10),e.mat(bo),e.lathe([[.07,-.12],[.27,.02],[.27,.07],[.05,.06]],t?6:10),e.pop();r1(e,5.72,.92)}function k5(e,t,n,i){return s=>{let r=new St(s),o=s>0,a=o?3:1;for(let l=e;l<t;l+=a){let u=Es(t,l+a),c=Ze+l*Rn,p=Ze+u*Rn,f=ai(c),d=ai(p),h=p>Rs-2&&c<ja+2;for(let m of[-1,1]){let x=_=>m*_,g=(_,M,w)=>Ye(_,x(M),w),v=zn((c+p)/2),b=[-v.dz*m,0,v.dx*m],y=[-b[0],0,-b[2]];if(r.mat("tile").face([g(c,7.6,f+.16),g(p,7.6,d+.16),g(p,zt+.1,d+.16),g(c,zt+.1,f+.16)],[0,1,0]),r.mat("lconcrete").face([g(c,7.6,f-.05),g(p,7.6,d-.05),g(p,7.6,d+.16),g(c,7.6,f+.16)],y),r.mat(mc).face([g(c,zt+.22,f+.22),g(p,zt+.22,d+.22),g(p,zt+.22,d-.34),g(c,zt+.22,f-.34)],b).face([g(c,zt+.22,f+.22),g(p,zt+.22,d+.22),g(p,zt-.12,d+.22),g(c,zt-.12,f+.22)],[0,1,0]),o||r.face([g(c,zt-.12,f+.22),g(p,zt-.12,d+.22),g(p,zt-.12,d+.15),g(c,zt-.12,f+.15)],y),h){let _=vc(c),M=vc(p),w=8.75;r.mat(Sr).face([g(c,zt+.22,f-.34),g(p,zt+.22,d-.34),g(p,w,d-.42),g(c,w,f-.42)],[0,-1,0]),r.mat(mc).face([g(c,w,f-.42),g(p,w,d-.42),g(p,w,d-.42-M),g(c,w,f-.42-_)],b);let T=.22;if(r.face([g(c,w+T,f-.42-_),g(p,w+T,d-.42-M),g(p,w+T,d-.3-M),g(c,w+T,f-.3-_)],b).mat(Sr).face([g(c,w+T,f-.42-_),g(p,w+T,d-.42-M),g(p,w-.5,d-.42-M),g(c,w-.5,f-.42-_)],[0,-1,0]),!o){r.mat(mc).face([g(c,w+T,f-.3-_),g(p,w+T,d-.3-M),g(p,w,d-.3-M),g(c,w,f-.3-_)],[0,1,0]);for(let[C,L,E,N]of[[c,f,_,.17],[(c+p)/2,(f+d)/2,(_+M)/2,.1]]){let F=g(C,w+N/2,0);r.push().move(F[0],L-.42-E/2+.06,F[2]).ry(v.yaw).box(.07,E-.12,N,0,0,0,0).pop()}r.mat(Sr);let A=g(c,w,f-.42),S=g(c,zt+.1,f-.42),R=g(c,zt+.1,f-.58),I=g(c,w,f-1.25);for(let C of[-.03,.03])r.face([A,S,R,I].map(L=>[L[0]+v.dx*C,L[1],L[2]+v.dz*C]),[v.dx*Math.sign(C),0,v.dz*Math.sign(C)])}}if(o){r.mat(bo);for(let[_,M]of[[1.24,.12],[.36,.08],[.98,.05]])r.face([g(c,zt,f+_),g(p,zt,d+_),g(p,zt,d+_-M),g(c,zt,f+_-M)],b);for(let _=l;_<u;_++){let M=Ze+_*Rn,w=ai(M);for(let T of[0,.34,.67]){let A=Ze+(_+T)*Rn,S=T?.035:.09;r.face([g(A-S,zt,w+.2),g(A+S,zt,w+.2),g(A+S,zt,w+1.2),g(A-S,zt,w+1.2)],b)}}}else t3(r,c,p,f,d,g,v,bc(l))}if(h&&(r.mat(Sr).face([Ye(c,-8.3,f-.5),Ye(p,-8.3,d-.5),Ye(p,8.3,d-.5),Ye(c,8.3,f-.5)],[0,-1,0]),!o&&l%2===0)){let x=Ye(c,0,f-.95);r.push().move(...x).ry(zn(c).yaw).box(.28,.9,8.3*2,0,0,0,0).pop();for(let g of[-4.2,0,4.2])r.bar(Ye(c,g,f-.8),Ye(Ze+Es(t,l+2)*Rn,g,ai(Ze+Es(t,l+2)*Rn)-.8),.2,.6,0)}for(let m=l;m<u;m++)if(bc(m))for(let x of[-zt,zt]){let g=Ze+m*Rn,v=Ye(g,x,ai(g)+.16);r.push().move(...v).ry(zn(g).yaw),Q5(r,o),r.pop()}}for(let l of wc)l>=Ze+e*Rn&&l<Ze+t*Rn&&e3(r,l,o);for(let[l,u,c]of[[n,Ze,Ze-3.4],[i,Ze+ji*Rn,Ze+ji*Rn+3.4]])if(l)for(let p of[-1,1]){let f=ai(u)+.16;r.mat("tile").face([Ye(u,p*7.6,f),Ye(c,p*7.6,.16),Ye(c,p*(zt+.1),.16),Ye(u,p*(zt+.1),f)],[0,1,0]),r.mat("lconcrete").face([Ye(u,p*7.6,f),Ye(c,p*7.6,.16),Ye(c,p*7.6,-.1),Ye(u,p*7.6,f-.3)],[zn(u).dz*p,0,-zn(u).dx*p])}return n&&n1(r,Rs,-1,o),i&&n1(r,ja,1,o),r.geometry()}}function t3(e,t,n,i,s,r,o,a){e.mat(bo);let c=(x,g)=>{let v=(x-t)/(n-t);return r(x,zt,i+(s-i)*v+g)};if(!a){let x=c(t,0);e.push().move(x[0],x[1],x[2]).ry(o.yaw),e.box(.13,1.08,.13,0,.22+.54,0,.015).box(.17,.07,.17,0,1.24+.03,0,.015),e.lathe([[.05,0],[.075,.05],[.04,.12],[0,.14]],6,0,1.24+.06,0),e.pop()}e.bar(c(t,1.24),c(n,1.24),.12,.075,.02),e.bar(c(t,1.24-.24),c(n,1.24-.24),.045,.045,0),e.bar(c(t,.22+.1),c(n,.22+.1),.06,.055,0);let p=n-t,f=(x,g,v,b=.026)=>{let y=c(x,0),_=y[1];for(let[M,w,T,A]of[[o.dx*b/2,o.dz*b/2,o.dz,-o.dx],[-o.dz*b/2,o.dx*b/2,o.dx,o.dz]])for(let S of[1,-1])e.face([[y[0]-M+T*S*b/2,_+g,y[2]-w+A*S*b/2],[y[0]+M+T*S*b/2,_+g,y[2]+w+A*S*b/2],[y[0]+M+T*S*b/2,_+v,y[2]+w+A*S*b/2],[y[0]-M+T*S*b/2,_+v,y[2]-w+A*S*b/2]],[T*S,0,A*S])},d=13;for(let x=1;x<d;x++)x===6||x===7||f(t+p*x/d,.22+.1,1.24-.24);let h=(x,g,v,b)=>{let y=c(x,g);e.push().move(...y).ry(o.yaw).rx(Q/2),e.torus(v,b,0,0,0,v>.15?14:9,3),e.pop()};for(let x=0;x<8;x++)h(t+p*(x+.5)/8,1.24-.135,.085,.012);let m=(t+n)/2;h(m,.66,.205,.017),h(m,.66,.1,.013),f(m,.22+.1,.455),f(m,.865,1.24-.24);for(let x of[-1,1]){let g=c(m+x*.145,.515),v=c(m+x*.3,.22+.12),b=c(m+x*.145,.805),y=c(m+x*.3,1.24-.26);e.strut(g,v,.012,4).strut(b,y,.012,4)}}function e3(e,t,n){let i=zn(t),s=ai(t)-.42,r=t===gc,o=vc(t);if(e.push().move(i.x-go,0,i.z-vo).ry(i.yaw),r){if(e.mat(Za),e.lathe([[7.6,-13],[7.4,-5.9],[7.9,-5.7],[7.9,-5],[6.7,-4.75],[6.6,s-o-1],[7,s-o-.85],[7,s-o-.35],[0,s-o-.35]],40,0,0,0,0,nt,.4),e.mat(Sr).lathe([[5.2,s-o-.4],[5.2,s-o+.15],[0,s-o+.15]],28),!n)for(let a=0;a<24;a++){let l=a/24*nt;e.box(.5,.4,.5,mo(l)*5.6,s-o-.1,Tr(l)*5.6,.03)}for(let a of[-11.5,11.5])e.mat(Za).lathe([[1.7,-13],[1.6,-4.4],[1.75,-4.2],[0,-3.7]],16,0,0,a)}else{let u=[];for(let f=0;f<=12;f++){let d=-Q/2+(f/12-.5)*Q;u.push([mo(d)*1.75,-9.4+Tr(d)*1.75*1.35])}for(let f=0;f<=12;f++){let d=Q/2+(f/12-.5)*Q;u.push([mo(d)*1.75,9.4+Tr(d)*1.75*1.35])}let c=s-o-.25,p=n?u.filter((f,d)=>d%3===0):u;e.mat(Za),e.ext(pt(p,.5),-13,-5.1),e.mould(p,-5.1,[[.5,0],[.12,.35],[0,.4]]),e.ext(p,-4.8,c-.5),e.mould(p,c-.5,[[0,0],[.22,.12],[.22,.42],[.1,.5]]),e.flat(pt(p,.1),c),e.mat(Sr);for(let f of[-8.75,8.75,-4.2,4.2,0])e.box(1.1,.42,.8,0,c+.12,f,.03)}e.pop()}function n1(e,t,n,i){let s=zn(t+n*2.6),r=ai(t);e.push().move(s.x-go,0,s.z-vo).ry(s.yaw),e.mat("stone");let o=ot(-3.4,-12.9,3.4,12.9);e.ext(o,-12,r-.12),e.mould(o,r-.75,[[0,0],[.2,.1],[.2,.62],[0,.63]]),e.mould(o,-5.2,[[.3,-7],[.3,0],[0,.3]]),e.pop();for(let a of[-1,1]){let l=zn(t+n*2.6,a*11.55);e.push().move(l.x-go,r-.1,l.z-vo).ry(l.yaw),n3(e,i),e.pop()}}function n3(e,t){e.flood(.42,8,()=>{if(e.mat(xo).box(2.5,.45,2.5,0,.22,0,.04).box(2.2,.4,2.2,0,.62,0,.04),e.mat(Ka).box(1.9,1.9,1.9,0,1.75,0,.05),e.mould(ot(-.95,-.95,.95,.95),2.55,[[0,0],[.1,.05],[.14,.16],[0,.3]]),((i,s,r,o,a=Ka)=>{e.mat(a);let l=o-r;for(let u=0;u<4;u++){e.push().ry(u*Q/2);let c=(i-s)/l,p=[[-i,r,i],[i,r,i],[s,o,s],[-s,o,s]];e.face(p,[0,c,1]),e.pop()}})(.8,.58,2.7,11.2),!t)for(let i=0;i<4;i++){e.push().ry(i*Q/2),e.mat(xo);let s=(r,o)=>.8-.22*((o-2.7)/8.5);for(let r of[-1,1])e.bar([r*.46,3.3,s(0,3.3)+.01],[r*.34,10.4,s(0,10.4)+.01],.07,.05,0);e.box(.78,.07,.05,0,3.3,s(0,3.3)+.01,0),e.pop()}e.mat(Ka).mould(ot(-.58,-.58,.58,.58),11.2,[[0,0],[.07,.04],[.07,.14],[0,.18],[.03,.45],[.14,.7],[.3,.86],[.3,1.02],[0,1.03]]),e.flat(ot(-.6,-.6,.6,.6),12.22)}),e.push().move(0,12.2,0),e.mat("bronze").box(.7,.16,.7,0,.08,0,.03),r1(e,.32,1.5),e.pop()}var Ja=6,o1=[];for(let e=0;e<Ja;e++){let t=Math.round(ji*e/Ja),n=Math.round(ji*(e+1)/Ja);o1.push([t,n])}var i3=z("#565040",.46,.7,P.sbronze),a1=e=>t=>{let n=new St(t);return n.flood(.36,4,()=>{n.mat(xo).box(2.75,.3,4.5,0,.15,0,.04).box(2.45,.28,4.2,0,.43,0,.04),n.mat(Ka).box(2.05,1.95,3.8,0,1.52,0,.05);let i=ot(-1.02,-1.9,1.02,1.9);n.mould(i,.57,[[.2,0],[.2,.16],[.06,.3],[0,.34]]),n.mould(i,2.38,[[0,0],[.05,.04],[.08,.14],[.22,.26],[.22,.46],[.16,.52]]),n.flat(pt(i,.17),2.9),n.mat(xo).box(1.72,.16,3.35,0,2.97,0,.03),n.detail(()=>{for(let s of[-1,1])n.push().ry(s*Q/2),n.mat(xo).box(2.7,1.1,.05,0,1.52,1.03,.02),n.pop();n.box(1.3,1.1,.05,0,1.52,-1.91,.02)}),n.push().move(0,3.04,.06),dc(n,1.62,e,i3),n.pop()}),n.geometry()},i1=a1(.36),s1=a1(-.36),s3=[[_c,-1,i1,s1],[Mc,1,s1,i1]].flatMap(([e,t,n,i])=>[-1,1].map(s=>{let r=zn(e,s*11.35),o=r.yaw+(t>0?-Q/2:Q/2);return{id:"lion-"+(t>0?"e":"w")+(s>0?"s":"n"),hide:!0,ar:"\u0623\u0633\u062F \u0642\u0635\u0631 \u0627\u0644\u0646\u064A\u0644",en:"Lion of Qasr El-Nil",x:r.x,z:r.z,y:0,yaw:o,r:2.4,build:s*t>0==t>0?i:n,dist:[55,1400],shadow:[0,0,1,1],view:{yaw:150,pitch:4,dist:13,ty:3.2},walls:[[-1.35,-2.2,1.35,-2.2,1.35,2.2,-1.35,2.2]]}})),l1=[...o1.map(([e,t],n)=>({id:"qasr"+n,hide:n!==3,ar:"\u0643\u0648\u0628\u0631\u064A \u0642\u0635\u0631 \u0627\u0644\u0646\u064A\u0644",en:"Qasr El-Nil Bridge",x:go,z:vo,y:0,yaw:0,r:0,clear:[0,0,0,0,0,0],build:k5(e,t,n===0,n===Ja-1),dist:[95,4200],shadow:[0,0,1,1],walls:[]})),...s3],r3={line:Ve,half:zt,deckY:ai,at:zn,len:K5,s0:Ze,s1:Ze+ji*Rn,lamps:$a};var{cos:Pi,sin:Ii}=Math,o3=z("#4b5530",.9,0,P.grass),t0=3,e0=-1,Qa=z("#b07f6c",.42,0,P.fgran),c1=z("#4a423e",.3,0,P.fgran),ka=z("#a89c8c",.5,0,P.fgran),a3=z("#bfa77c",.92,0,P.concrete),Sc=z("#b9ac96",.75,0,P.tile),h1=z("#8f7a68",.7,0,P.tile),n0=Array.from({length:8},(e,t)=>{let n=(t+.5)/8*nt;return[t0+Pi(n)*29.6,4.7,e0+Ii(n)*29.6]});function l3(e){let t=new St(e),n=e>0,i=n?.3:.19,s=72,r=(c,p,f)=>t.lathe([[c,f],[p,f]],s),o=(c,p,f=.28)=>n?t:t.lathe([[c+f/2,.1],[c+f/2,p-.03],[c+f/2-.03,p],[c-f/2+.03,p],[c-f/2,p-.03],[c-f/2,.1]],s);t.mat(Sc),r(35.9,31.2,i),t.mat(h1),r(34.4,33.6,i+.012),t.mat(Sc),r(24.6,21.4,i),r(17.6,14.2,i),t.mat(h1),r(17,16.5,i+.012);let a=.062,l=.1;for(let c=0;c<4;c++){let p=c*Q/2+Q/4;for(let[f,d,h]of[[31.2,24.6,a],[21.4,17.6,l]]){let m=p+h,x=p+Q/2-h;if(t.mat(o3).lathe([[f,i+.03],[d,i+.03]],20,0,0,0,m,x),t.mat(Sc).lathe([[f,i],[d,i]],3,0,0,0,p-h,p+h),!n){t.mat(ka);for(let b of[f,d])t.lathe([[b+.13,.1],[b+.13,.36],[b-.13,.36],[b-.13,.1]],20,0,0,0,m,x,.2);for(let b of[m,x])t.bar([Pi(b)*d,.27,Ii(b)*d],[Pi(b)*f,.27,Ii(b)*f],.26,.18,0)}let g=n?8:22,v=[d+1,f-1];for(let b=0;b<2;b++)t.mat(z(b?"#46552f":"#37462a",.8,b?.9:.2,P.bed)),t.lathe([[v[b]+.42,i],[v[b]+.42,.52+b*.1],[v[b]+.34,.6+b*.1],[v[b]-.34,.6+b*.1],[v[b]-.42,.52+b*.1],[v[b]-.42,i]],g,0,0,0,m+.05,x-.05,.3)}}for(let c=0;c<12;c++){let p=(c+.5)/12*nt+0;Math.abs((p+Q/4)%(Q/2)-0)<.12||Ri(t,Pi(p)*27.9,i,Ii(p)*27.9,6.2+c%3*.7,c+3)}t.detail(()=>{for(let c=0;c<16;c++){let p=(c+.5)/16*nt;Ei(t,Pi(p)*19.5,.2,Ii(p)*19.5,.62,.95,60,c)}for(let c=0;c<16;c++){let p=(c+.5)/16*nt;t.push().move(Pi(p)*23.9,i,Ii(p)*23.9).ry(-p+Q/2),t.mat("marble").box(1.9,.1,.52,0,.45,0,.02),t.mat(c1);for(let f of[-.65,.65])t.box(.16,.42,.42,f,.21,0,.02);t.pop()}});for(let[c,p,f]of n0){t.push().move(c-t0,0,f-e0),t.mat("bgranite").box(.5,.5,.5,0,.4,0,.03),t.mat("iron").lathe([[.13,.6],[.09,.9],[.06,1],[.05,4.2],[.09,4.3],[0,4.4]],n?5:10);for(let d of[-1,1])t.mat("iron").pipe([[0,3.9,0],[d*.3,4.25,0],[d*.55,4.25,0]],.025,5,.1),t.mat("lamp").ball(.2,d*.55,4.52,0,10);t.pop()}t.flood(.5,4,()=>{t.mat(c1),t.lathe([[14.15,.1],[14.15,.74],[14.25,.78],[14.25,.9],[13.45,.9],[13.45,.55],[13.35,.3]],s,0,0,0,0,nt,.2),t.lathe([[11,.3],[11,1.25],[11.1,1.3],[11.1,1.42],[10.4,1.44]],s,0,0,0,0,nt,.2)}),t.mat(z("#1c3a3c",.05,0,P.pool,.5)),t.lathe([[13.5,.7],[10.9,.7]],s);let u=n?12:36;t.cm=z("#e8f0f2",.4,0,P.jet,.8);for(let c=0;c<u;c++){let p=c/u*nt,f=n?.3:.09,d=null,h=n?4:9;for(let m=0;m<=h;m++){let x=m/h,g=13.2-1.75*x,v=.72+2.1*4*x*(1-x)*.5+0,b=f*(1+x*1.6),y=[];for(let _ of[-1,1]){let M=t.v(Pi(p)*g-Ii(p)*b*_,v,Ii(p)*g+Pi(p)*b*_,Pi(p)*.6,.8,Ii(p)*.6);t.uv(M,c*.37+(_+1)*.25,x*.9),y.push(M)}d&&t.quad(d[0],d[1],y[1],y[0]),d=y}}t.mat(ka),r(10.5,3,1.44),t.flood((c,p)=>.55*Math.exp(-Math.max(0,p-2)/14)+.1,1,()=>{t.mat(Qa);for(let[x,g,v]of[[4.2,1.44,1.8],[3.5,1.8,2.16],[2.8,2.16,2.52]])t.box(x*2,v-g,x*2,0,(g+v)/2,0,.03);t.mat(ka).box(3.9,.3,3.9,0,2.66,0,.04),t.mat(Qa).box(3.4,1.35,3.4,0,3.45,0,.05).box(3.7,.26,3.7,0,4.24,0,.05);let c=4.37,p=18,f=20,d=1,h=.67,m=z("#b98672",.4,0,P.carved,.5);for(let x=0;x<4;x++){t.push().ry(x*Q/2);let g=n?1:8;for(let v=0;v<g;v++){let b=v/g,y=(v+1)/g,_=d+(h-d)*b,M=d+(h-d)*y,w=c+(p-c)*b,T=c+(p-c)*y,A=21,S=0;t.mat(m).face([[-_,w,_],[_,w,_],[M,T,M],[-M,T,M]],[0,.024,1],[[x*7-_/d*.5+.5,b*A],[x*7+_/d*.5+.5,b*A],[x*7+M/d*.5+.5,y*A],[x*7-M/d*.5+.5,y*A]])}t.mat(Qa).face([[-h,p,h],[h,p,h],[0,f,0]],[0,.36,1]),t.pop()}},.1);for(let c=0;c<4;c++)t.push().ry(c*Q/2+Q/4).move(0,1.44,-7.15),t.flood(.42,3,()=>{t.mat(ka).box(1.75,.22,4.5,0,.11,0,.03),t.mat(Qa).box(1.5,.95,4.2,0,.68,0,.04).box(1.62,.12,4.34,0,1.2,0,.03),t.push().move(0,1.3,.05),t.mat(a3),po(t,1.02),t.pop()},0,1.4),t.mat("lampW").box(.3,.08,.2,0,.08,-2.75,0),t.pop();return t.geometry()}var c3=(e,t=20)=>Xt(e,t).flat(),f1={id:"tahrir",ar:"\u0645\u064A\u062F\u0627\u0646 \u0627\u0644\u062A\u062D\u0631\u064A\u0631",en:"Tahrir Square",x:t0,z:e0,yaw:0,r:36,build:l3,dist:[170,3600],shadow:[0,0,1,1],walls:[{ring:c3(14.3),y0:0,y1:1.2},...n0.map(([e,,t])=>({ring:Xt(.3,4,e-t0,t-e0).flat(),y0:0,y1:4}))],view:{yaw:28,pitch:9,dist:46,ty:7}};var{sin:Ps,cos:h3,abs:Pn,max:Cs,min:f3,hypot:_o,atan2:d1}=Math,u3={},d3=(e,t)=>u3[e]||=t();function p3(){let e=new Ai,t=[-1,1];for(let n of t){let i=n>0?-.05:.04;e.cap([n*.085,.88,0],[n*.1,.5,i*.6],.098,.078,.03).cap([n*.1,.5,i*.6],[n*.105,.11,i],.076,.062,.03).ell(n*.11,.045,i-.055,.048,.046,.135,[0,n*-.22,0],.02).box(n*.11,.016,i-.05,.05,.016,.135,.012,[0,n*-.22,0],.01)}e.ell(0,.98,.005,.172,.2,.118,null,.05).ell(0,1.2,0,.186,.2,.122,null,.06).ell(0,1.36,.012,.195,.115,.098,null,.05),e.fn((n,i,s)=>{let r=(i-.62)/.55,o=.178-.012*r,a=.128-.01*r,l=_o(n/o,(s-.012)/a)-1;return Cs(l*a,Pn(i-.88)-.26)*.8},[0,.88,0],.34,.03),e.fn((n,i,s)=>Cs(Pn(n-0)-(.012+Cs(0,.92-i)*.2),-(s+.02),Pn(i-.77)-.17),[0,.77,-.12],.2,.012,!0);for(let n of t)e.box(n*.062,1.27,-.112,.03,.115,.014,.008,[.1,0,n*.24],.008),e.ell(n*.19,1.385,.012,.072,.062,.07,null,.04);e.cap([.232,1.355,.015],[.275,1.09,.045],.062,.052,.03).cap([.275,1.09,.045],[.205,.985,-.135],.05,.042,.025).ell(.175,.985,-.16,.04,.034,.042,null,.02),e.cap([-.232,1.355,.015],[-.268,1.09,.03],.062,.052,.03).cap([-.268,1.09,.03],[-.262,.86,-.035],.05,.042,.025).ell(-.262,.8,-.045,.036,.052,.034,null,.02).cap([-.258,.795,-.17],[-.262,.8,.075],.021,.021,.006),e.cap([0,1.42,.012],[0,1.52,0],.054,.052,.02).cap([0,1.435,-.045],[0,1.44,.05],.064,.062,.012).cap([0,1.42,-.085],[0,1.18,-.128],.015,.022,.008),e.ell(0,1.625,-.012,.076,.1,.092,null,.02).ell(0,1.56,-.048,.05,.042,.046,null,.02).cap([0,1.645,-.1],[0,1.602,-.116],.011,.017,.012).cap([-.036,1.578,-.094],[.036,1.578,-.094],.011,.011,.008).ell(0,1.583,-.1,.016,.01,.01,null,.006);for(let n of t)e.ell(n*.031,1.637,-.09,.017,.009,.014,null,.006,!0).ell(n*.031,1.635,-.082,.012,.009,.01,null,.002).cap([n*.014,1.657,-.098],[n*.052,1.66,-.078],.008,.007,.008).ell(n*.079,1.62,.002,.012,.03,.02,null,.008);return e.fn((n,i,s)=>{let r=(i-1.685)/.155,o=.09-.014*r;return Cs(_o(n,s+.002)-o,Pn(i-1.762)-.078)-.004},[0,1.762,0],.13,.006),e.cap([0,1.846,0],[.05,1.84,.055],.005,.005,.004).cap([.062,1.832,.062],[.072,1.72,.075],.006,.011,.004),e.dis=(n,i,s,r)=>Pn(r)>.04?0:i>.12&&i<.6?.0035*Ps(i*34+n*20)*Ps(d1(s,Pn(n)-.1)*2):i>.62&&i<1.36&&Pn(n)>.2?.004*Ps(i*40+n*9+s*12):0,e}function u1(e){let t=new Ai,n=[-1,1];t.cap([0,.92,0],[0,.2,0],.165,.112,.04).ell(0,.95,0,.175,.15,.125,null,.06).ell(0,1.17,0,.135,.16,.1,null,.06).ell(0,1.34,0,.185,.085,.085,null,.05);for(let i of n)t.ell(i*.068,1.24,-.082,.055,.056,.05,null,.02).ell(i*.062,.04,-.075,.045,.042,.125,null,.02).cap([i*.062,.1,-.01],[i*.075,.8,-.01],.07,.1,.05);if(t.cap([.205,1.335,0],[.235,1.06,.015],.048,.04,.03).cap([.235,1.06,.015],[.225,.82,-.03],.038,.032,.02).ell(.225,.775,-.035,.03,.045,.03,null,.015),t.cap([-.205,1.335,0],[-.255,1.09,-.01],.048,.04,.03).cap([-.255,1.09,-.01],[-.215,1.26,-.165],.038,.032,.02).ell(-.212,1.29,-.185,.032,.04,.032,null,.015),t.cap([-.212,.02,-.19],[-.212,1.78,-.19],.016,.014,.006),e==="n")t.fn((i,s,r)=>{let o=(s-1.76)/.16,a=.02+.075*Cs(0,o)**1.6;return Cs(_o(i+.212,r+.19)-a,Pn(s-1.84)-.08)*.7},[-.212,1.84,-.19],.14,.01);else for(let i=0;i<6;i++){let s=i/6*nt;t.cap([-.212,1.77,-.19],[-.212+h3(s)*.055,1.91,-.19+Ps(s)*.055],.022,.01,.012)}t.cap([0,1.4,0],[0,1.5,0],.046,.044,.02).ell(0,1.59,-.01,.07,.092,.082,null,.02).ell(0,1.535,-.04,.046,.036,.045,null,.02).cap([0,1.612,-.086],[0,1.572,-.102],.009,.014,.01).ell(0,1.546,-.088,.02,.009,.01,null,.006);for(let i of n)t.ell(i*.029,1.603,-.08,.016,.008,.012,null,.005,!0).ell(i*.029,1.602,-.072,.012,.008,.009,null,.002);t.ell(0,1.625,.028,.105,.105,.092,null,.02).box(0,1.46,.062,.115,.165,.045,.03,null,.03);for(let i of n)t.box(i*.092,1.4,-.058,.036,.15,.03,.02,[.12,0,i*-.05],.015);return t.fn((i,s,r)=>Cs(_o(i,r-.005)-.098,Pn(s-1.735)-.022),[0,1.735,0],.12,.006),e==="n"?t.cap([0,1.74,.03],[0,1.93,.055],.07,.038,.02).cap([0,1.75,-.03],[0,1.8,-.05],.012,.01,.01):t.ell(0,1.83,.005,.072,.125,.072,null,.03).ell(0,1.955,.005,.026,.035,.026,null,.02),t.dis=(i,s,r,o)=>Pn(o)>.04?0:s>1.24&&s<1.72&&(r>-.02||Pn(i)>.058)&&Pn(i)<.15?.0035*Ps(d1(i,r+.02)*34):s<.92&&s>.06&&i>-.19?.0035*Ps(i*95)*f3(1,(.95-s)*4):0,t}function m3(){let e=new Ai,t=[-1,1];e.ell(0,.4,-.12,.15,.2,.15,null,.03).ell(0,.27,-.17,.095,.07,.085,null,.03).cap([0,.45,-.265],[0,.355,-.295],.018,.03,.02).ell(0,.3,-.262,.042,.017,.02,null,.01).cap([0,.2,-.09],[0,.02,-.08],.085,.1,.04).ell(0,.02,-.05,.24,.085,.12,null,.05);for(let n of t)e.ell(n*.062,.43,-.245,.034,.016,.024,null,.01,!0).ell(n*.062,.428,-.232,.026,.016,.02,null,.003).cap([n*.03,.468,-.258],[n*.11,.472,-.22],.012,.01,.012),e.box(n*.165,.27,-.1,.062,.24,.075,.04,[0,0,n*.1],.03),e.ell(n*.225,.42,-.13,.075,.03,.035,[0,0,n*.35],.01),e.chain([[n*.075,.6,-.06,.034],[n*.165,.7,-.06,.031],[n*.195,.83,-.06,.025],[n*.15,.96,-.06,.014]],.015);return e.ell(0,.47,-.06,.205,.165,.145,null,.04).ell(0,.8,-.055,.118,.118,.035,null,.01),e.dis=(n,i,s,r)=>Pn(r)<.05&&_o(n,(i-.38)*.8)>.16&&i<.62&&i>.04?.009*Ps(i*62):0,e}var x3={gent:[p3,.0165,.06],ladyN:[()=>u1("n"),.02,.09],ladyS:[()=>u1("s"),.02,.09],goddess:[m3,.022,.1]};function Is(e,t,n,i=!1){let s=t==="goddess"?1:t==="gent"?1.85:1.96,r=e.lod?2:i?1:0,[o,a,l]=x3[t],u=d3(t+r,()=>o().mesh([a,.036,l][r]));return e.push().scale(n/s),qa(e,u),e.pop(),e}var{cos:Ge,sin:He,abs:mw}=Math,v1=-201.1,b1=-322.4,li=z("#c08873",.86,0,P.plaster),s0=z("#ae7763",.88,0,P.stone),At=z("#e0d5bd",.8,0,P.concrete),g3=z("#e0d5bd",.8,0,P.stone),Ns=z("#e6dbc3",.78,0,P.plaster),y1=z("#8d958f",.6,.2,P.roof),p1=z("#5a3a20",.6,0,P.wood),m1=z("#23282a",.55,.4,P.paint),Ls=[[0,0],[.08,.05],[.08,.22],[.24,.34],[.24,.44],[.55,.62],[.62,.92],[0,.96]],Ds=[[0,0],[.1,.05],[.14,.12],[.14,.3],[0,.36]];function _1(e,t,n,i,s,r,o=0,a=.5,l=li,u=14,c=.32){let p=e.lod>0,f=p?6:u,d=r.map(([h,m,x,g,v])=>Et(h-m,h+m,x,g,v||"round",f));if(e.mat(l).shape(ot(t,i,n,s),d,o,0,{rv:a,side:!1}),c>0&&!p)for(let[h,m,x,g,v]of r){let b=Et(h-m,h+m,x,g,v||"round",f),y=Et(h-m-c,h+m+c,x,g,v||"round",f);y[0][1]=y[1][1]=x,e.mat(At);for(let _=1;_<b.length;_++){let M=(_+1)%b.length;if(_===b.length-0)continue;let w=b[_],T=b[M],A=y[M],S=y[_];e.face([[w[0],w[1],o+.1],[T[0],T[1],o+.1],[A[0],A[1],o+.1],[S[0],S[1],o+.1]],[0,0,1]);let R=A[0]-S[0],I=A[1]-S[1],C=Math.hypot(R,I)||1;e.face([[S[0],S[1],o+.1],[A[0],A[1],o+.1],[A[0],A[1],o],[S[0],S[1],o]],[I/C,-R/C,0])}e.box(.5,.75,.34,h,g+m+.22,o+.08,.04)}return e}var i0=(e,t,n,i,s,r,o,a,l)=>{let u=Math.max(.2,s-i);if(e.win(t-n,i,t+n,s,r,"#5b4632",o,a,l),e.lod){e.win(t-n*.8,s,t+n*.8,s+n*.8,r,"#5b4632",o,1,l);return}let c=Et(t-n,t+n,s,s,"round",12).slice(2);e.mat(z("#5b4632",.6,0,P.paint)),e.mat("glass"),e.shape(c,[],r,0),e.mat(z("#5b4632",.6,0,P.paint));for(let p=1;p<5;p++){let f=p/5*Q;e.bar([t,s,r+.04],[t+Ge(f)*n,s+He(f)*n,r+.04],.07,.06,0)}e.bar([t-n,s,r+.04],[t+n,s,r+.04],.1,.08,0)};function x1(e,t){let n=e.lod>0,i=12.2,s=44.4,r=5,o=(s-i)/r,a=u=>t>0?u:-u,l=(u,c)=>t>0?[u,c]:[-c,-u];e.flood(.62,9,()=>{let[u,c]=l(i,s),p=c-u;e.push().move(u,0,0),e.mat(s0).grid(p,{n:r,m:1,y0:0,y1:4.3,w:1.9,h:1.7,sill:1.55,rec:.45,frame:"#3a3a38",nx:4,ny:2,lit:.5,sills:At}),e.mat(At),e.mould([[p,0],[0,0]].reverse(),0,[[.35,0],[.35,.85],[.1,1.02],[0,1.02]],{closed:!1}),e.mould([[0,0],[p,0]],4.1,Ds,{closed:!1});let f=[];for(let d=0;d<r;d++)f.push([o*(d+.5),1.55,5.5,8.6]);_1(e,0,p,4.3,12,f,0,.7);for(let[d,h,m,x]of f)i0(e,d,h,m,x,-.7,4,4,.45),e.mat(At).box(3.9,.26,.5,d,5.36,.08,.03);for(let d=0;d<=r;d++){let h=Math.min(p-.7,Math.max(.7,o*d));e.mat(At).box(1.5,.95,.9,h,4.93,.28,.04),e.column(.46,6.45,h,5.4,.38,"ionic",n?8:16)}e.mat(At).box(p,.55,.9,p/2,12.12,.32,.03),e.mat(Ns).box(p,.75,.7,p/2,12.75,.24,0),e.mat(At).mould([[0,.6],[p,.6]],13.05,Ls,{closed:!1}),e.flat([[0,.6],[p,.6],[p,-1],[0,-1]],14),e.mat(li).wall(0,14,p,15.6),e.mat(At);for(let d=0;d<r;d++)e.box(3.4,1,.12,o*(d+.5),14.78,.05,.03),n||(e.mat("marble").box(2.9,.66,.06,o*(d+.5),14.78,.11,.01),e.mat(At));e.mould([[0,0],[p,0]],15.5,Ds,{closed:!1}),e.pop()})}function g1(e,t){let n=e.lod>0,i=44.4,s=62.4,r=(i+s)/2,o=4.6,a=s-i;e.push().move(t*r,0,0),e.flood(.62,9,()=>{let l=ot(-a/2,-26,a/2,o),u=(c,p,f)=>{if(c.mat(s0),c.wall(0,0,p,4.3),f){let d=p/2;_1(c,0,p,4.3,14,[[d,2.9,5.2,9],[d-6.4,.95,6,8.6],[d+6.4,.95,6,8.6]],0,1),i0(c,d,2.9,5.2,9,-1,5,4,.5);for(let h of[-1,1]){i0(c,d+h*6.4,.95,6,8.6,-1,2,3,.5);for(let m of[4.15,8.2])c.mat(At).box(1.35,.95,.8,d+h*m,4.93,.26,.04),c.column(.46,6.45,d+h*m,5.4,.36,"ionic",n?8:16)}c.mat(At),c.box(6.6,.3,.7,d,5.05,.15,.03),n||c.balus([[d-2.9,5.2,.12],[d+2.9,5.2,.12]],.85,.36),c.mat("marble").box(3.6,.9,.1,d,13.15,.1,.02)}else c.mat(li),c.grid(p,{n:Math.max(2,Math.round(p/6.2)),m:1,y0:4.3,y1:14,w:2,h:4.6,sill:1.6,rec:.5,frame:"#5b4632",nx:3,ny:5,lit:.3,sills:At});c.mat(At),c.box(p,.55,.9,p/2,12.12+1.6,.3,.03)};e.sides(l,(c,p,f,d,h)=>{d[1]<-25&&h[1]<-25||u(c,p,d[1]>o-.1&&h[1]>o-.1)}),e.mat(At).mould(l,0,[[.35,0],[.35,.85],[.1,1.02],[0,1.02]]).mould(l,4.1,Ds).mould(l,14.2,Ls),e.mat(li).ext(pt(l,-.2),15.1,16.9),e.mat(At).mould(pt(l,-.2),16.7,Ds),e.flat(pt(l,-.1),17.05);for(let c of[-1,1])for(let p of[o-1.1,-24.8])e.mat(At).box(1.5,.7,1.5,c*(a/2-1.1),17.4,p,.05),e.lathe([[.2,0],[.42,.12],[.3,.3],[.55,.75],[.4,1.15],[.12,1.3],[.16,1.45],[0,1.6]],n?6:12,c*(a/2-1.1),17.75,p);e.mat(Ns).lathe([[6.2,17],[6.2,18.1],[6.45,18.2],[6.45,18.5],[6,18.55]],n?16:32,0,0,-8),e.mat(y1).dome(6,3,0,18.5,-8,n?16:32,8),e.mat(At).lathe([[.7,0],[.55,.3],[.25,.6],[.3,.9],[0,1.6]],10,0,21.4,-8)}),e.pop()}function v3(e){let t=e.lod>0,n=11.9;e.push().move(0,0,1.9),e.flood(.85,13,()=>{e.mat(s0).shape(ot(-n,0,n,4.2),[ot(-4.7,-.01+0,4.7,4.2-.001).map(o=>[o[0],Math.max(.001,Math.min(4.199,o[1]))])],0,0,{side:!1,rv:0}),e.mat(li);{let o=Et(-4.7,4.7,4.2,9.7,"round",t?8:22),a=[[-n,4.2],[-4.7,4.2],...o.slice(2).reverse(),[4.7,4.2],[n,4.2],[n,16.6],[-n,16.6]];e.shape(a,[],0,0)}e.mat(At);let s=(o,a,l,u)=>{let c=t?8:26;for(let p=0;p<c;p++){let f=p/c*Q,d=(p+1)/c*Q,h=(m,x,g)=>[Ge(x)*m,9.7+He(x)*m,g];e.face([h(o,f,l),h(a,f,l),h(a,d,l),h(o,d,l)],[0,0,1]),e.face([h(a,f,l),h(a,d,l),h(a,d,l-u),h(a,f,l-u)],[Ge((f+d)/2),He((f+d)/2),0]),e.face([h(o,f,l),h(o,d,l),h(o,d,l-u),h(o,f,l-u)],[-Ge((f+d)/2),-He((f+d)/2),0])}};s(4.7,5.55,.22,.22),s(4.7,5,.36,.3),s(4.35,4.72,-.5,3.4);for(let o of[-1,1])e.box(.86,8.4,.5,o*5.12,5.5,0,.03),e.box(1.1,.42,.7,o*5.12,9.62,.08,.04),e.face([[o*4.7,0,0],[o*4.7,9.7,0],[o*4.7,9.7,-3.4],[o*4.7,0,-3.4]],[-o,0,0]);e.push().move(0,0,-3.4),e.mat(g3);{let o=Et(-1.75,1.75,1.2,5,"round",t?6:14),a=Et(-4.7,4.7,1,9.7,"round",t?8:20),l=[ot(-3.9,2.4,-2.7,5.4),ot(2.7,2.4,3.9,5.4)];e.shape(a,[o,...l,Et(-2.6,2.6,8,9.6,"round",t?6:14)],0,0,{side:!1,rv:.5})}e.mat(p1).box(3.5,3.9,.2,0,3.15,-.45,.02),e.detail(()=>{for(let o of[-1,1])for(let[a,l]of[[2.1,1.3],[3.9,1.7]])e.mat(p1).box(1.3,l,.1,o*.86,a,-.33,.05);e.mat("brass").ball(.07,-.12,3,-.28,8).ball(.07,.12,3,-.28,8)}),e.mat("glass").shape(Et(-1.75,1.75,5.05,5.06,"round",12),[],-.4,0),e.win(-3.9,2.4,-2.7,5.4,-.4,"#5b4632",2,3,.9),e.win(2.7,2.4,3.9,5.4,-.4,"#5b4632",2,3,.9),i0(e,0,2.6,8,9.6,-.4,6,1,.95),e.mat(At).box(9.2,.34,.5,0,7.35,.1,.03).box(4.6,.3,.6,0,6.95,.15,.03),e.pop(),e.mat("marble").steps(9.2,0,1.2,0,2.9),e.box(9.2,1.2,3.6,0,.6,-1,0);for(let o of[-1,1])e.mat(At).box(1.3,1.5,3.2,o*5.3,.75,1.6,.05);for(let o of[-1,1]){for(let l of[6.55,11.05])e.mat(At).box(1.6,3.3,1.1,o*l,1.65,.3,.05).box(1.75,.28,1.25,o*l,3.3,.32,.04),e.column(.56,8.2,o*l,3.44,.52,"ionic",t?10:24);let a=o*8.8;e.mat(At).shape(ot(a-1.62,3.2,a+1.62,11.4),[Et(a-1.2,a+1.2,4.3,8.7,"round",t?6:12)],.1,0,{side:!1,rv:.55}),e.mat(Ns).shape(Et(a-1.25,a+1.25,4.2,8.7,"round",t?6:12),[],-.44,0),e.mat(At).box(2.7,.5,.9,a,4.05,.2,.04),e.push().move(a,4.3,.04).ry(Q),e.mat(Ns),Is(e,o<0?"ladyN":"ladyS",4.9),e.pop(),e.mat("marble").box(2.4,.8,.1,a,10.6,.15,.02)}e.mat(At);for(let o of[-1,1])e.box(5.9,.6,1.2,o*8.85,11.95,.36,.03),e.mat(Ns).box(5.7,.85,1,o*8.85,12.65,.3,0),e.mat(At),e.mould(o<0?[[-11.9,.82],[-5.85,.82]]:[[5.85,.82],[11.9,.82]],13.05,[[0,0],[.06,.05],[.18,.2],[.38,.36],[.42,.55],[0,.6]],{closed:!1}),e.box(5.9,.6,.8,o*8.85,13.3,.42,0);e.box(1.9,2,.7,0,14.9,.15,.06),e.push().move(0,14.05,.5).ry(Q),Is(e,"goddess",2.35),e.pop(),e.detail(()=>{for(let o of[-1,1])e.mat(At).cylZ(.95,.14,o*7.4,14.9,.06,24,.04),e.mat("marble").cylZ(.72,.1,o*7.4,14.9,.15,24,.03)}),e.mat(At);let r=[[-n,-5],[-n,0],[n,0],[n,-5]];e.mould(r.slice().reverse(),16.5,Ls.map(([o,a])=>[o*1.25,a*1.1])),e.mat(At).ext(ot(-n+.3,-5,n-.3,.1),17.5,20.2),e.mould(ot(-n+.3,-5,n-.3,.1),19.9,Ds.map(([o,a])=>[o*1.8,a*1.4])),e.flat(ot(-n,-5,n,.3),20.4),e.mat("marble").box(13.5,1.5,.14,0,18.75,.14,.03),e.detail(()=>{e.mat(z("#7a5a3a",.6,0,P.paint));let o=-5.9,a=[3,1,4,2,2,5,1,3,2,4,3,1,2,5,2,3];for(let l of a){for(let u=0;u<l;u++)e.box(.05,.5,.03,o,18.75,.22,0),u%2&&e.box(.17,.05,.03,o+.08,18.52+u%4*.2,.22,0),o+=.2;if(o+=.16,o>6)break}});for(let o of[-1,1])e.mat(li).face([[o*n,0,0],[o*n,16.6,0],[o*n,16.6,-5],[o*n,0,-5]],[o,0,0]),e.mat(At).box(2.2,1.1,2.2,o*(n-1.4),20.9,-1.4,.06),e.lathe([[.3,0],[.62,.15],[.42,.4],[.8,1],[.6,1.5],[.16,1.7],[.24,1.95],[0,2.2]],t?7:14,o*(n-1.4),21.4,-1.4)}),e.mat("white").lathe([[.09,20.3],[.05,29]],6,0,0,-1),e.mat("gold").ball(.14,0,29.05,-1,8),Fs(e,.06,26.6,-1,3.6,2.4),e.pop()}function Fs(e,t,n,i,s,r){let o=e.lod?3:14;e.cm=z("#ffffff",.8,0,P.flag);let a=null;for(let l=0;l<=o;l++){let u=l/o,c=He(u*7.5)*.16*s*u*.55,p=Ge(u*7.5)*.5*u,f=[0,1].map(d=>e.uv(e.v(t+s*u*.96,n+r*d-u*u*r*.1,i+c,-p,0,1),u*.999+5e-4,d*.999+5e-4));a&&e.quad(a[0],f[0],f[1],a[1]),a=f}return e}function b3(e){let t=e.lod>0,n=15.6;e.flood(.3,7,()=>{let i=ot(-62.4,-28.6,62.4,0),s=ot(-40,-121,40,-28.6),r=(l,u,c)=>e.sides(l,(p,f,d,h,m)=>{if(u(h,m))return;let x=Math.max(1,Math.round(f/c));if(p.mat(s0).wall(0,0,f,3.4),p.mat(li).grid(f,{n:x,m:1,y0:3.4,y1:n,w:1.7,h:3.2,sill:5.6,rec:.4,frame:"#4c4a44",nx:3,ny:4,lit:.25,sills:At}),!t)for(let g=0;g<=x;g++)p.mat(li).box(.9,n-3.4,.3,Math.min(f-.45,Math.max(.45,f/x*g)),(n+3.4)/2,.1,0)});r(i,(l,u)=>l[1]>-.1&&u[1]>-.1,5.4),r(s,(l,u)=>l[1]>-28.7&&u[1]>-28.7,5.8);let o=[[62.4,0],[62.4,-28.6],[-62.4,-28.6],[-62.4,0]];if(e.mat(At).mould(o,3.2,Ds,{closed:!1}).mould(o,14.7,Ls,{closed:!1}).mould(s,3.2,Ds).mould(s,14.7,Ls),e.mat("roof").flat(pt(i,-.2),n).flat(pt(s,-.2),n-.02),e.mat(At).mould(o,n-.1,[[0,0],[0,.9],[-.35,.9],[-.35,0]],{closed:!1}).mould(s,n-.1,[[0,0],[0,.9],[-.35,.9],[-.35,0]]),e.mat(li).ext(ot(-12,-125,14,-121),0,14),e.mat(At).mould(ot(-12,-125,14,-121),13.2,Ls),e.mat(li).ext(ot(-11,-26,11,-3),n,18.6),e.mat(At).mould(ot(-11,-26,11,-3),18.2,Ls),e.mat("roof").flat(ot(-11,-26,11,-3),18.7),e.mat(Ns).lathe([[8.6,18.7],[8.6,21.4],[8.95,21.5],[8.95,21.95],[8.4,22]],t?18:40,0,0,-14.5),!t)for(let l=0;l<16;l++)e.push().move(0,0,-14.5).ry(l/16*nt),e.win(-.75,19.3,.75,21,8.63,"#5b4632",2,2,.7),e.mat(At).box(.35,2.6,.3,1.7,20.05,8.6,.02),e.pop();if(e.mat(y1).dome(8.4,5,0,21.95,-14.5,t?18:40,9),!t)for(let l=0;l<16;l++){let u=l/16*nt;for(let c=0;c<6;c++){let p=f=>[Ge(u)*Ge(f)*8.45,21.95+He(f)*5.05,-14.5+He(u)*Ge(f)*8.45];e.bar(p(c/6*1.45),p((c+1)/6*1.45),.16,.12,0)}}e.mat(At).lathe([[1.2,0],[1.2,1.2],[1.4,1.3],[.9,1.7],[.3,2.3],[.35,2.6],[0,3.4]],t?8:16,0,26.7,-14.5);let a=(l,u,c,p,f,d)=>{let h=t?4:9,m=(l+u)/2,x=(u-l)/2;e.mat(Ns).ext(ot(l-.5,c,u+.5,p),n,f);for(let g=0;g<h;g++){let v=g/h*Q,b=(g+1)/h*Q,y=(_,M)=>[m+Ge(_)*x,f+He(_)*d,M];e.mat("glassG").face([y(v,c),y(b,c),y(b,p),y(v,p)],[Ge((v+b)/2)*d,He((v+b)/2)*x,0])}for(let[g,v]of[[c,-1],[p,1]]){let b=[[m,f,g]];for(let y=0;y<=h;y++){let _=y/h*Q;b.push([m+Ge(_)*x,f+He(_)*d,g])}for(let y=1;y<=h;y++)e.face([b[0],b[y],b[y+1]],[0,0,v])}if(!t){e.mat("steel");for(let g=c;g<=p+.01;g+=(p-c)/Math.round((p-c)/3))for(let v=0;v<h;v++){let b=v/h*Q,y=(v+1)/h*Q;e.bar([m+Ge(b)*x,f+He(b)*d+.03,g],[m+Ge(y)*x,f+He(y)*d+.03,g],.1,.1,0)}}};a(-8.5,8.5,-104,-32,18.2,4.2);for(let l of[-1,1])a(l*26-4,l*26+4,-112,-34,16.6,1.8),a(l*34-13,l*34+13-0,-18,-11,16.6,1.6)})}function y3(e){let t=e.lod>0,n=t?.28:.185,i=z("#bdae94",.8,0,P.tile),s=z("#4b5530",.9,0,P.grass),r=(c,p,f,d)=>{e.mat(s).flat(ot(c,p,f,d),n+.03),t||e.mat("lstone").mould(ot(c,p,f,d),.1,[[.14,0],[.14,.26],[-.12,.26],[-.12,0]])};e.mat(i).flat(ot(-52,3,69.4,54.6),n-.01);let o=1.6;for(let c of[-1,1])r(c>0?o+14:-50,15,c>0?66:o-14,27),r(c>0?o+14:-50,31,c>0?66:o-14,51),r(c>0?o+14:-44,7.5,c>0?46:o-14,12.5);e.mat(At);let a=ot(o-4.4,24,o+4.4,41);e.mould(a,.1,[[0,0],[0,.62],[.12,.68],[.12,.82],[-.5,.82],[-.5,.3]]),e.mat(z("#1c3a3c",.05,0,P.pool,.25)).flat(pt(a,-.45),.58),e.detail(()=>{let c=7,p=()=>(c=c*16807%2147483647)/2147483647;for(let[f,d]of[[o-2.2,27],[o+2.4,28],[o-2.4,37.6],[o+2.1,38],[o,32.5]])for(let h=0;h<26;h++){let m=p()*nt,x=p()*.75,g=1.5+p()*1.1,v=f+Ge(m)*x,b=d+He(m)*x,y=(p()-.5)*.5,_=(p()-.5)*.5;e.cm=z("#4f6a35",.8,0,P.leaf),e.strut([v,.5,b],[v+y,.5+g,b+_],.014,3);for(let M=0;M<7;M++){let w=M/7*nt+h;e.face([[v+y,.5+g,b+_],[v+y+Ge(w)*.24-He(w)*.035,.5+g+.1,b+_+He(w)*.24+Ge(w)*.035],[v+y+Ge(w)*.24+He(w)*.035,.5+g+.1,b+_+He(w)*.24-Ge(w)*.035]],[0,1,0])}}for(let f=0;f<26;f++){let d=o+(p()-.5)*6.6,h=25.5+p()*14;e.cm=z("#476633",.6,0,P.leaf),e.lathe([[.26,.6],[0,.595]],7,d,0,h),f%4===0&&(e.cm=z("#7d9ed0",.6,0,P.cloth),e.lathe([[0,.6],[.1,.72],[.16,.82]],6,d,0,h))}});let l=[z("#b9a47c",.9,0,P.concrete),z("#8d7a6a",.6,0,P.fgran),z("#5a5550",.5,0,P.fgran)];e.flood(.35,3,()=>{for(let c of[-1,1])for(let p=0;p<4;p++){let f=o+c*9.4,d=13.5+p*9.6;e.mat(At).box(2.9,.8,1.5,f,.58,d,.04),e.push().move(f,.98,d).ry(c*Q/2*-1+(p%2,0)),e.mat(l[p%3]),e.scale(.62),t?e.box(1.1,1.5,3.4,0,.75,0,0):po(e,1,!0),e.pop()}if(!t)for(let[c,p,f]of[[-30,10,1],[-19,10,0],[22,10,1],[36,10,2],[-38,21,2],[40,21,0]])e.mat(At).box(1.5,1.1,1.5,c,.7,p,.04),e.push().move(c,1.25,p).ry(Q),e.mat(l[f]),Is(e,f===1?"ladyS":"ladyN",2.5,!0),e.pop()});for(let[c,p,f]of[[-46,19,1],[-31,24,2],[-17,48,4],[21,48,5],[33,20,6],[54,18,8],[62,42,9],[-42,42,10]])Ri(e,c,n,p,7+f%4*.8,f,f%5===0);e.detail(()=>{for(let c=0;c<22;c++){let p=c%2?1:-1;Ei(e,p>0?17+c*2.2:-14-c*1.6,.2,c%3?26.2:32,.55,.8,46,c)}});for(let c of[-1,1])Xa(e,[o+c*14.8,.2,15.5],[o+c*14.8,.2,26.5],.6,.55,.5),Xa(e,[o+c*14.8,.2,31.5],[o+c*14.8,.2,50.5],.6,.55,.5);let u=[[[-51,55.2],[o-5,55.2]],[[o+5,55.2],[70.4,55.2]],[[70.4,55.2],[70.4,3]]];for(let[c,p]of u)e.along(c,p,(f,d)=>{f.mat(At).box(d,.75,.5,d/2,.45,0,.04).box(d,.12,.62,d/2,.86,0,.02);let h=Math.round(d/6);for(let m=0;m<=h;m++){let x=d/h*m;if(f.mat(At).box(.8,3.2,.8,x,1.7,0,.05).box(1,.22,1,x,3.35,0,.04),f.lathe([[.16,0],[.34,.22],[.2,.5],[0,.62]],8,x,3.45,0),m<h){f.mat(m1);let g=d/h-.8,v=x+.4;for(let y of[1.15,2.55])f.box(g,.06,.05,v+g/2,y,0,0);let b=t?5:Math.round(g/.19);for(let y=1;y<b;y++){let _=v+g*y/b;f.box(t?.05:.028,1.95,.028,_,1.92,0,0)}}}});for(let c of[-1,1])if(e.mat(At).box(1.7,4.4,1.7,o+c*5,2.3,55.2,.06).box(2,.35,2,o+c*5,4.6,55.2,.05),e.lathe([[.4,0],[.7,.3],[.45,.8],[.12,1],[0,1.4]],10,o+c*5,4.75,55.2),e.mat(m1),!t){e.push().move(o+c*4.1,0,55).ry(c*-1.15+(c>0?Q:0));for(let p=0;p<18;p++)e.box(.035,3.3+He(p/18*Q)*.5,.035,.1+p*.2,1.95,0,0);for(let p of[.5,2.2,3.4])e.box(3.6,.07,.06,1.8,p,0,0);e.pop()}}function _3(e){let t=new St(e);return t.sd=40,b3(t),x1(t,1),x1(t,-1),g1(t,1),g1(t,-1),v3(t),y3(t),t.geometry()}var M3=e=>e.flatMap(t=>[t[0]+v1,t[1]+b1]),M1={id:"museum",ar:"\u0627\u0644\u0645\u062A\u062D\u0641 \u0627\u0644\u0645\u0635\u0631\u064A",en:"Egyptian Museum",x:v1,z:b1,yaw:0,r:80,clear:M3([[-64,-128],[71,-128],[71,56],[-52,56],[-52,6],[-64,6]]),build:_3,dist:[230,3600],shadow:[0,0,1,1],view:{yaw:8,pitch:5,dist:62,ty:9},walls:[[-62.4,0,-60,4.6,-44.4,4.6,-44.4,0,-11.9,0,-11.9,1.9,11.9,1.9,11.9,0,44.4,0,44.4,4.6,62.4,4.6,62.4,-28.6,40,-28.6,40,-121,-40,-121,-40,-28.6,-62.4,-28.6],{ring:[-2.8,24,6,24,6,41,-2.8,41],y0:0,y1:1},{ring:[-6,1.9,6,1.9,6,5.1,-6,5.1],y0:0,y1:1.3},...[-1,1].flatMap(e=>[0,1,2,3].map(t=>{let n=1.6+e*9.4,i=13.5+t*9.6;return{ring:[n-1.5,i-.8,n+1.5,i-.8,n+1.5,i+.8,n-1.5,i+.8],y0:0,y1:1.8}})),{ring:[-51,54.9,-3.4,54.9,-3.4,55.5,-51,55.5],y0:0,y1:3.4},{ring:[6.6,54.9,70.6,54.9,70.6,3,70.1,3,70.1,55.5,6.6,55.5],y0:0,y1:3.4}]};var zs=-70.5,Os=171.5,Us=[[-11,178.8],[-28.6,177.9],[-40.8,175.4],[-57.8,169.5],[-69.8,163.9],[-80.1,157.9],[-89.5,153.6],[-103.1,139.9],[-134.9,166.3],[-134.1,173.5],[-121.2,177.3],[-121.8,182.9],[-22.6,206.6],[-19.9,197.4],[-14,198.8],[-10.9,196.2]].map(e=>[e[0]-zs,e[1]-Os]),Tc=[[[-103.5,151.4],[-95.1,159.1],[-100.8,169.5],[-102.8,176.3],[-116.5,172.9],[-114.8,167.8],[-119.7,162.1],[-111.4,153.8],[-109.3,156.2]],[[-91.6,167.6],[-87.7,163.8],[-74.6,171.3],[-77.6,182.4],[-95.2,178.2],[-94.9,173.8]],[[-52.8,182.6],[-40.9,185.7],[-42.5,191.8],[-54.4,188.7]],[[-35.8,193.6],[-34.6,186.4],[-17.3,189.5],[-18.5,196.7]]].map(e=>e.map(t=>[t[0]-zs,t[1]-Os])),Ar=z("#dccba8",.86,0,P.plaster),w1=z("#c5b08a",.86,0,P.stone),ci=z("#d9c8a4",.84,0,P.plaster),r0="#5b5144",$i=5.4,Er=3.5,Ac=12,vn=$i+Er*Ac;function w3(e){let t=new St(e),n=e>0;return t.sd=11,t.flood((i,s,r)=>(r<14?.62:.2)*(.3+.7*Math.exp(-s/26)),1,()=>{if(t.sides(Us,(r,o,a,l,u)=>{let c=Math.max(1,Math.round(o/3.15)),p=o/c;if(r.mat(w1),o<8?r.wall(0,0,o,$i):r.grid(o,{n:c,m:1,y0:0,y1:$i,w:1.75,h:2.9,sill:1.2,rec:.4,frame:r0,nx:3,ny:3,lit:.3}),r.mat(Ar).grid(o,{n:c,m:Ac,y0:$i,y1:vn,w:1.55,h:1.95,sill:.85,rec:.28,frame:r0,nx:2,ny:2,lit:.22,sills:ci}),!n){r.mat(ci);for(let f=0;f<=c;f++)r.box(.46,vn-$i-Er-.4,.34,Math.min(o-.23,Math.max(.23,p*f)),$i+(vn-$i-Er)/2+.1,.1,0)}}),t.mat(ci).mould(Us,$i-.3,[[0,0],[.22,.1],[.22,.42],[0,.5]]).mould(Us,vn-Er-.15,[[0,0],[.3,.12],[.3,.36],[0,.42]]).mould(Us,vn-.1,[[0,0],[.18,.1],[.55,.4],[.55,.75],[0,.8]]),t.mat(Ar).mould(Us,vn+.6,[[0,0],[0,1],[-.35,1],[-.35,-.6]]),t.mat("roof").flat(pt(Us,-.2),vn+.3,Tc),!n){t.mat(z("#b39d78",.9,0,P.plaster));for(let r of Tc)t.ext(r.slice().reverse(),0,.1,{top:!1});for(let r of Tc)t.sides(r,(o,a)=>{o.push().move(a,0,0).ry(Q),o.grid(a,{n:Math.max(1,Math.round(a/3.4)),m:Ac+1,y0:1,y1:vn+.3,w:1.3,h:1.6,sill:.9,rec:.1,frame:r0,nx:2,ny:1,lit:.2,far:!0}),o.pop()})}let i=[-71.4-zs,163-Os],s=[-44.2-zs,174.3-Os];t.along(s,i,(r,o)=>{let a=vn+6.6,l=1.7,u=o/2,c=o;r.push().move(0,0,l);let p=[-6.6,0,6.6].map(g=>Et(u+g-2.3,u+g+2.3,1.2,13.2,"keel",n?6:14));r.mat(w1).shape(ot(0,0,c,18.6),p,0,0,{side:!1,rv:2});for(let g of[-6.6,0,6.6]){let v=u+g;if(r.mat(z("#8d7a5c",.8,0,P.stone)).shape(Et(v-2.35,v+2.35,1.2,13.2,"keel",n?6:14),[ot(v-1.7,1.25,v+1.7,5.6)],-2,0,{side:!1}),r.win(v-1.7,1.25,v+1.7,5.6,-2.15,"#4a3a28",4,3,1),!n){r.cm=z("#a8926c",.8,0,P.screen),r.face([[v-1.9,6.4,-1.8],[v+1.9,6.4,-1.8],[v+1.9,14.2,-1.8],[v-1.9,14.2,-1.8]],[0,0,1],[[0,0],[8,0],[8,16.4],[0,16.4]]),r.mat("glowY");let b=r.cm;r.cm=z("#e2a24a",.5,0,P.lamp,.1),r.wall(v-1.8,6.5,v+1.8,14,-1.95),r.cm=b,r.mat(ci).box(5.4,.3,.5,v,6.05,-1.8,.03)}}if(!n){r.mat(ci);for(let g of[-9.9,-3.3,3.3,9.9])r.box(1,16.8,.5,u+g,9.4,.12,.05)}r.mat(ci).box(c+.5,.6,.9,u,18.7,.1,.05);let f=19,d=7,h=Math.round((vn-f)/Er),m=f+Er*h;if(r.mat(Ar).grid(c,{n:d,m:h,y0:f,y1:m,w:1.9,h:2,sill:.8,rec:.34,frame:r0,nx:3,ny:2,lit:.25,sills:ci}),!n){r.mat(ci);for(let g=0;g<=d;g++)r.box(.62,m-f,.5,Math.min(c-.31,Math.max(.31,c/d*g)),(f+m)/2,.14,0)}r.mat(ci).box(c+.4,.5,.8,u,m+.1,.1,.04);let x=[];for(let g=0;g<9;g++)x.push(Et(c/9*g+.55,c/9*(g+1)-.55,m+1,m+3.6,"keel",n?4:8));if(r.mat(Ar).shape(ot(0,m+.3,c,a),x,0,0,{side:!1,rv:.9}),r.mat(z("#5a4d3a",.9,0,P.plaster)).wall(.3,m+.9,c-.3,a-.5,-.9),r.mat(ci).mould([[0,0],[c,0]],a-.3,[[0,0],[.2,.1],[.7,.5],[.7,.95],[0,1]],{closed:!1}),!n)for(let g=0;g<22;g++){let v=c/22*(g+.5);r.box(.62,.9,.34,v,a+1,-.1,.02)}r.mat(Ar);for(let[g,v]of[[0,-1],[c,1]])r.face([[g,0,0],[g,a,0],[g,a,-11],[g,0,-11]],[v,0,0]);r.face([[0,vn,-11],[c,vn,-11],[c,a,-11],[0,a,-11]],[0,0,-1]),r.mat("roof").face([[0,a,0],[c,a,0],[c,a,-11],[0,a,-11]],[0,1,0]),r.mat("white").lathe([[.1,a],[.05,a+9]],6,u,0,-3),Fs(r,u+.06,a+6.6,-3,3.4,2.3),r.pop(),r.mat("lstone").steps(20,0,1.2,u,l+4.4),r.box(20,1.2,4.2,u,.6,l-.1,0);for(let g of[-1,1])r.box(1.2,1.6,4.6,u+g*10.6,.8,l+2.2,.05)}),t.detail(()=>{let r=9,o=()=>(r=r*16807%2147483647)/2147483647;for(let[a,l,u,c,p]of[[-52,9,9,6,3.4],[-22,14,12,6,3],[8,22,10,6,3.6],[38,28,8,5,3]])t.mat(Ar).box(u,p,c,a,vn+.3+p/2,l,.04);t.mat("alu");for(let a=0;a<16;a++){let l=-50+o()*98,u=6+l*.12+o()*6;t.push().move(l,vn+.3,u).ry(o()*6),t.strut([0,0,0],[0,1,0],.04,4),t.push().move(0,1.2,0).rx(-.9),t.lathe([[.05,-.25],[.55,.02],[.62,.12]],10),t.pop().pop()}})}),t.geometry()}var S1=(()=>{let e=[-71.4-zs,163-Os],t=[-44.2-zs,174.3-Os],n=Math.hypot(e[0]-t[0],e[1]-t[1]),i=[(e[0]-t[0])/n,(e[1]-t[1])/n],s=(r,o)=>[t[0]+i[0]*r-i[1]*o,t[1]+i[1]*r+i[0]*o];return{block:[s(0,0),s(0,1.7),s(n,1.7),s(n,0)].flat(),steps:[s(n/2-11.3,1),s(n/2-11.3,6.2),s(n/2+11.3,6.2),s(n/2+11.3,1)].flat()}})(),T1={id:"mogamma",ar:"\u0645\u062C\u0645\u0639 \u0627\u0644\u062A\u062D\u0631\u064A\u0631",en:"The Mogamma",x:zs,z:Os,yaw:0,r:60,clear:[-54,74,-29,67,44,88,22,214,-21,209,-124,186,-182,176],build:w3,dist:[260,3600],shadow:[0,0,1,1],view:{yaw:205,pitch:6,dist:120,ty:24},walls:[Us.flat(),S1.block,{ring:S1.steps,y0:0,y1:1.4}]};var{cos:A1,sin:E1}=Math;function S3(e){let t=new St(e),n=e>0,i=n?.26:.19,s=48,r=z("#8f8378",.5,0,P.fgran),o=z("#5a5049",.4,0,P.fgran),a=z("#a88b7a",.45,0,P.fgran);t.mat(z("#b9ac96",.75,0,P.tile)).lathe([[6.9,i],[0,i]],s),t.mat(r).lathe([[6.95,.05],[6.95,.34],[6.6,.34],[6.6,.1]],s,0,0,0,0,nt,.2),t.mat(z("#4b5530",.9,0,P.grass)).lathe([[6.6,i+.05],[3.7,i+.05]],s),t.mat(z("#46552f",.8,.9,P.bed)).lathe([[5.9,i],[5.9,.55],[5.8,.62],[5.1,.62],[5,.55],[5,i]],s,0,0,0,0,nt,.3),t.mat(r).lathe([[3.8,.1],[3.8,.42],[3.6,.42],[3.6,.1]],s,0,0,0,0,nt,.2),t.detail(()=>{for(let l=0;l<10;l++){let u=l/10*nt;Ei(t,A1(u)*4.35,.2,E1(u)*4.35,.42,.6,44,l)}}),t.flood(.55,6,()=>{for(let[u,c,p]of[[2.7,.16,.5],[2.25,.5,.84],[1.85,.84,1.18]])t.mat(r).box(u*2,p-c,u*2,0,(c+p)/2,0,.04);t.mat(o).box(2.5,.6,2.5,0,1.48,0,.05),t.mat(a);let l=ot(-.95,-.95,.95,.95);if(t.ext(l,1.78,5,{top:!1}),t.mould(l,1.78,[[.22,0],[.22,.14],[.06,.32],[0,.36]]),t.mould(l,4.75,[[0,0],[.05,.04],[.08,.14],[.26,.3],[.26,.48],[.18,.54]]),t.flat(pt(l,.2),5.29),t.mat(o).box(1.6,.22,1.6,0,5.38,0,.04),!n)for(let u=0;u<4;u++)t.push().ry(u*Q/2),t.mat(o).box(1.25,1.9,.06,0,3.4,.96,.02),t.mat(z("#565040",.46,.7,P.sbronze)).box(1,.5,.08,0,3.75,.98,.02),t.pop();t.push().move(0,5.49,0),t.mat(z("#565040",.46,.7,P.sbronze)),Is(t,"gent",3.7),t.pop()}),t.mat("lampW");for(let l=0;l<4;l++){let u=l*Q/2+Q/4;t.box(.22,.14,.22,A1(u)*3.2,.3,E1(u)*3.2,.02)}return t.geometry()}var R1={id:"talaat",ar:"\u0645\u064A\u062F\u0627\u0646 \u0637\u0644\u0639\u062A \u062D\u0631\u0628",en:"Talaat Harb Square",x:270.8,z:-358.2,yaw:-2.2,r:7,build:S3,dist:[70,1600],shadow:[0,0,1,1],view:{yaw:160,pitch:4,dist:15,ty:5},walls:[{ring:Xt(3.75,14).flat(),y0:0,y1:5.2}]};var{cos:Uc,sin:zc,max:Ke,min:Gs,round:cn,hypot:Ir,abs:z1,floor:C1}=Math,qt=(e,t,n)=>e.map(i=>[i[0]-t,i[1]-n]),T3=e=>{let t=[...e].sort((s,r)=>s[0]-r[0]||s[1]-r[1]),n=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),i=s=>{let r=[];for(let o of s){for(;r.length>1&&n(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),r};return[...i(t),...i(t.reverse())]},O1=e=>{let t=e*7919+13;return()=>(t=t*16807%2147483647)/2147483647},To=(e,t)=>e.flatMap((n,i)=>{let s=r=>{let o=Ir(r[0]-n[0],r[1]-n[1]),a=Gs(t,o*.45);return[n[0]+(r[0]-n[0])/o*a,n[1]+(r[1]-n[1])/o*a]};return[s(e[(i+e.length-1)%e.length]),s(e[(i+1)%e.length])]});function hi(e,t,n){let{y0:i,y1:s,m:r,d:o=1.3,ph:a=.95,sl:l=.24,pw:u=.5,wall:c,trim:p=c,pier:f=p,lit:d=.35,wf:h=.74,hf:m=.72,frame:x="#4a4238",nx:g=3,fin:v=.18,fz:b=.05,every:y=1,ac:_=.2}=n,M=u,w=t-u,T=w-M,A=n.n||Ke(1,cn(T/(n.bay||4.2))),S=(s-i)/r,R=T/A,I=e.lod>0;if(I)e.pwall(M,i,w,s,-o,c,A,r,h,m,d);else{let C=O1(e.sd+3);e.mat(c).wall(M,i,w,s,-o);for(let L=0;L<r;L++)for(let E=0;E<A;E++){let N=M+R*(E+.5),F=R*h/2,B=i+S*L+l/2+.04;e.win(N-F,B,N+F,B+S*m,-o+.03,x,g,1,d),_&&C()<_&&e.mat("white").box(.78,.5,.3,N+(C()<.5?-1:1)*(R/2-.55),B+(a>.5?S*.78:.3),-o+.2,0)}}for(let C=0;C<=r;C++){let L=i+S*C-l/2,E=C<r?L+l+a:L+l;e.mat(p).face([[M,L,0],[w,L,0],[w,E,0],[M,E,0]],[0,0,1]),e.face([[M,L,0],[w,L,0],[w,L,-o],[M,L,-o]],[0,-1,0]),e.face([[M,E,0],[w,E,0],[w,E,-.16],[M,E,-.16]],[0,1,0]),!I&&C<r&&(e.face([[M,L+l,-.16],[w,L+l,-.16],[w,E,-.16],[M,E,-.16]],[0,0,-1]),e.face([[M,L+l,-.16],[w,L+l,-.16],[w,L+l,-o],[M,L+l,-o]],[0,1,0]))}e.mat(f);for(let C=1;C<A;C++)if(C%y===0){let L=M+R*C;e.wall(L-v/2,i,L+v/2,s,b);for(let E of[-1,1])e.face([[L+E*v/2,i,b],[L+E*v/2,s,b],[L+E*v/2,s,-o],[L+E*v/2,i,-o]],[E,0,0])}return e.wall(0,i,u,s).wall(t-u,i,t,s),e.face([[u,i,0],[u,s,0],[u,s,-o],[u,i,-o]],[1,0,0]),e.face([[t-u,i,0],[t-u,s,0],[t-u,s,-o],[t-u,i,-o]],[-1,0,0]),e}function Pc(e,t,n,i,s,r,{wf:o=.72,hf:a=.8,lit:l=.4}={}){let u=n.map(([d])=>pt(t,d)),c=t.length,p=Ti(t)>0?1:-1,f=e.cm;for(let d=0;d<c;d++){let h=(d+1)%c,m=Ir(t[h][0]-t[d][0],t[h][1]-t[d][1])||1,x=Ke(1,cn(m/s)),g=(d*7+e.sd)%50*4,v=[(t[h][1]-t[d][1])/m*p,-(t[h][0]-t[d][0])/m*p];for(let b=0;b<n.length-1;b++){let y=u[b][d],_=u[b][h],M=u[b+1][h],w=u[b+1][d],T=n[b][1],A=n[b+1][1],S=n[b+1][0]-n[b][0],R=A-T,I=Ir(S,R);e.cm={...i,r:o,m:a,k:P.lfac,e:l},e.face([[y[0],T,y[1]],[_[0],T,_[1]],[M[0],A,M[1]],[w[0],A,w[1]]],[v[0]*R/I,-S/I,v[1]*R/I],[[g,T/r],[g+x,T/r],[g+x,A/r],[g,A/r]])}}return e.cm=f,e}function Ic(e,t,n,i,s,r){let o=n.map(([u])=>pt(t,u)),a=t.length,l=Ti(t)>0?1:-1;for(let u=0;u<a;u++){let c=(u+1)%a,p=Ir(t[c][0]-t[u][0],t[c][1]-t[u][1])||1,f=[(t[c][0]-t[u][0])/p,(t[c][1]-t[u][1])/p],d=[f[1]*l,-f[0]*l],h=Ke(1,cn(p/i));for(let m=0;m<h;m++){let x=(m+.5)/h,g=o.map((b,y)=>[b[u][0]+(b[c][0]-b[u][0])*x,n[y][1],b[u][1]+(b[c][1]-b[u][1])*x]),v=(b,y,_)=>[b[0]+f[0]*y+d[0]*_,b[1],b[2]+f[1]*y+d[1]*_];for(let b=0;b<g.length-1;b++){let y=g[b],_=g[b+1],M=n[b+1][0]-n[b][0],w=_[1]-y[1],T=Ir(M,w);e.face([v(y,-s/2,r),v(y,s/2,r),v(_,s/2,r),v(_,-s/2,r)],[d[0]*w/T,-M/T,d[1]*w/T]);for(let A of[-1,1])e.face([v(y,A*s/2,0),v(y,A*s/2,r),v(_,A*s/2,r),v(_,A*s/2,0)],[f[0]*A,0,f[1]*A])}}}return e}function qn(e,t,n,{h:i=1.1,t:s=.35,wall:r,junk:o=0,seed:a=5}={}){if(e.mat(r).mould(t,n,[[0,-.2],[0,i],[-s,i],[-s,.1]]),e.mat("roof").flat(pt(t,-s),n+.1),e.lod===0&&o){let l=O1(a),u=t.map(m=>m[0]),c=t.map(m=>m[1]),p=u.reduce((m,x)=>m+x)/t.length,f=c.reduce((m,x)=>m+x)/t.length,d=(Ke(...u)-Gs(...u))*.24,h=(Ke(...c)-Gs(...c))*.24;for(let m=0;m<o;m++){let x=p+(l()-.5)*2*d,g=f+(l()-.5)*2*h;m%3===0?e.mat("alu").box(1.6+l()*2,1.4,1.2+l(),x,n+.85,g,.04):m%3===1?e.mat("greyp").box(2.4+l()*2,2.6,2.2+l()*2,x,n+1.4,g,.04):(e.mat("alu").strut([x,n+.1,g],[x,n+1.2,g],.05,5),e.push().move(x,n+1.5,g).ry(2.4+l()*.5).rx(-.8).lathe([[.05,-.3],[.7,.02],[.8,.16]],10).pop())}}}var nn=(e,t,n,i,s=.3)=>e.mat("glowR").ball(s,t,n,i,6);function u0(e,t,n=7,i=3.6,s=5){let r=s-.9;if(e.win(t-n*.38,.3,t+n*.38,i-.45,.06,"#7a6238",5,2,1),e.lod){e.mat("white").box(n,.5,s-.8,t,i,(s-.8)/2,0);return}e.mat("lstone").box(n+1,.32,s,t,.16,s/2,.04),e.mat("white").box(n,.42,s-.4,t,i,s/2-.2,.05),e.mat("lampW");for(let o=0;o<4;o++)e.box(.34,.05,.34,t+(o-1.5)*n/4,i-.235,s/2,0);e.mat("brass");for(let o of[-1,1])e.cyl(.13,i-.5,t+o*n*.42,.3+(i-.5)/2,r,12,.02);for(let o of[-1,1])e.mat("dstone").box(.9,.8,.9,t+o*(n/2+.9),.4,r-.3,.05),e.mat("leaf").ball(.62,t+o*(n/2+.9),1.25,r-.3,9)}function Yn(e,t,n,i){let{wall:s,trim:r=s,m:o=2,bay:a=5,w:l=.66,h:u=.62,lit:c=.7,rec:p=.45,frame:f="#3b322a",skip:d,door:h,dp:m}=i,x=-1,g=0,v=Ti(t)>0?[...t].reverse():t;v.forEach((b,y)=>{let _=v[(y+1)%v.length],M=Ir(_[0]-b[0],_[1]-b[1]),w=[(b[1]-_[1])/M,(_[0]-b[0])/M],T=h?(w[0]*h[0]+w[1]*h[1])*40+Gs(M,40):-1;T>x&&(x=T,g=y)}),e.sides(t,(b,y,_)=>{let M=Ke(1,cn(y/a)),w=n/o,T=y/M;b.mat(s),y<2.4?b.wall(0,0,y,n):b.grid(y,{n:M,m:o,y0:0,y1:n,w:T*l,h:w*u,sill:w*.16,rec:p,frame:f,nx:3,ny:2,lit:c,skip:d}),h&&_===g&&u0(b,y/2,Gs(8,y*.5),3.6,m)}),e.mat(r).mould(t,n-.5,[[0,0],[.35,.12],[.35,.75],[0,.85]]),o>1&&!e.lod&&e.mould(t,n/o-.15,[[0,0],[.14,.05],[.14,.3],[0,.35]]),qn(e,t,n,{wall:r,h:.9})}var Oc=-344,Bc=-676,B1=qt([[-407,-693],[-410,-691],[-394,-648],[-375,-638],[-365,-641],[-335,-643],[-317,-651],[-309,-670],[-336,-707],[-348,-722],[-349,-726],[-410,-702]],Oc,Bc),A3=qt([[-355.8,-695.2],[-353,-701.4],[-341.6,-702.3],[-336.6,-696.4],[-337.7,-692.1],[-323.2,-672.1],[-321.2,-672.2],[-313.5,-662.4],[-316,-657],[-328.9,-655.7],[-329.5,-657.8],[-353,-654.6],[-356.9,-650.9],[-365.2,-650.1],[-371.2,-658],[-367.6,-666.3],[-364.5,-667.9],[-354.8,-690.7]],Oc,Bc);function E3(e){let t=new St(e),n=e>0;t.sd=21;let i=z("#9c7b57",.88,0,P.concrete),s=z("#b39068",.86,0,P.concrete),r=z("#80634a",.9,0,P.concrete);t.flood(.55,9,()=>Yn(t,B1,11.5,{wall:s,trim:i,m:2,bay:5.4,door:[-.96,.28]}));let o=A3,a=11.5,l=99,u=28,c=(l-a)/u;if(t.flood((p,f)=>f>98?.34:.018+.3*Math.exp(-(f-11)/14),1,()=>{t.sides(o,(p,f)=>{if(f>9)hi(p,f,{y0:a,y1:l,m:u,n:f>20?6:3,d:1.5,ph:1,wall:r,trim:s,pier:i,fin:.34,fz:.14,pw:.6,lit:.36,frame:"#3a3026"});else if(p.mat(i).wall(0,a,f,l),f>5)if(p.box(.7,l-a,.4,.35,(a+l)/2,.12,0).box(.7,l-a,.4,f-.35,(a+l)/2,.12,0),n)p.pwall(1.2,a,f-1.2,l,.04,i,2,u,.42,.5,.3);else for(let d=0;d<u;d++)for(let h of[.36,.64])p.win(f*h-.5,a+c*d+.8,f*h+.5,a+c*d+2.3,.03,"#3a3026",1,1,.3)}),t.mat(i).mould(o,l-.1,[[0,0],[.9,.8],[.9,1.5],[.3,1.6]]),t.sides(pt(o,.3),(p,f)=>{if(p.mat(r).wall(0,l+1.4,f,l+5),f>3){let d=Ke(1,cn(f/3));for(let h=0;h<d;h++)p.win(f/d*h+.14,l+1.5,f/d*(h+1)-.14,l+4.8,.03,"#2c241c",2,1,.85)}}),t.mat(s).mould(o,l+4.9,[[.3,0],[1,.4],[1,5.4],[.6,5.4],[.6,1.2]]),t.mat(i).mould(o,l+6.8,[[1,0],[1.12,.06],[1.12,.5],[1,.56]])}),t.mat("roof").flat(o,l+6.4),t.mat(i).ext(Xt(5.5,12,0,1),l+6.4,110),!n){t.mat("alu");for(let p=0;p<4;p++)t.box(2.2,1.6,1.6,-9+p*5,l+7.2,13,.05)}t.mat("dsteel").lathe([[.12,110],[.05,118]],6,0,0,1),nn(t,0,118.1,1);for(let p of[2,8,13])nn(t,o[p][0],110.4,o[p][1],.25);return t.geometry()}var Bs=-313,Vs=-170,Lc=qt([[-280,-150],[-264,-153],[-235,-152],[-235,-142],[-231,-142],[-227,-101],[-306,-101],[-305,-110],[-313,-113],[-340,-111],[-344,-148],[-350.5,-149],[-351.5,-170],[-351,-191],[-349.5,-192],[-348,-238],[-282,-235],[-283,-213]],Bs,Vs),o0=qt([[-336,-236],[-317,-236],[-317,-207],[-318,-173],[-314,-141],[-310.5,-113.5],[-331,-112.5],[-335.5,-142],[-338,-173],[-337.5,-205]],Bs,Vs),P1=qt([[-329,-208],[-318,-207],[-319,-173],[-315,-141],[-326,-139],[-330,-173]],Bs,Vs);function R3(e){let t=new St(e),n=e>0;t.sd=31;let i=z("#d9ccb0",.84,0,P.plaster),s=z("#e6dcc6",.8,0,P.concrete),r=z("#c9b48e",.86,0,P.stone),o=z("#b7a684",.86,0,P.plaster);t.flood(.6,10,()=>Yn(t,Lc,7.6,{wall:r,trim:s,m:1,bay:5.2,w:.74,h:.6,door:[1,0]})),t.sides(pt(Lc,.1),(c,p)=>{let f=c.pt3(0,0,1),d=c.pt3(0,0,0);if(f[0]-d[0]>.4&&p>8||p>30){c.cm=z("#cbb78f",.35,0,P.glyph,.1);let h=cn(p/1.25);c.face([[0,5.75,.06],[p,5.75,.06],[p,7.1,.06],[0,7.1,.06]],[0,0,1],[[0,0],[h,0],[h,1],[0,1]])}});let a=8.4,l=11,u=a+l*3.18;t.flood((c,p)=>.035+.3*Math.exp(-(p-8)/14),1,()=>{t.sides(o0,(c,p)=>{let f=c.pt3(0,0,1),d=c.pt3(0,0,0);if(z1(f[0]-d[0])>.7)hi(c,p,{y0:a,y1:u,m:l,bay:3.9,d:1.25,ph:.82,sl:.3,wall:o,trim:s,pier:s,fin:.3,fz:.1,pw:.22,wf:.8,hf:.76,lit:.38,ac:0});else{c.mat(i).wall(0,a,p,u),c.cm=z("#cdb88e",.35,0,P.glyph,.06);let h=p/2-3.6,m=p/2+3.6;c.face([[h,a+2,.06],[m,a+2,.06],[m,u-2,.06],[h,u-2,.06]],[0,0,1],[[0,0],[4,0],[4,17],[0,17]]),n||c.mat(s).box(.4,u-a-3,.16,h-.2,(a+u)/2,.06,.03).box(.4,u-a-3,.16,m+.2,(a+u)/2,.06,.03)}}),t.mat(s).mould(o0,u,[[0,0],[.7,.1],[.7,.6],[0,.7]]),qn(t,o0,u+.6,{wall:s,h:1,junk:8,seed:4}),t.sides(P1,(c,p)=>{c.mat(i).grid(p,{n:Ke(2,cn(p/3.9)),m:3,y0:u+.7,y1:u+9.8,w:2.7,h:2,sill:.6,rec:.2,frame:"#5a5044",nx:3,ny:1,lit:.5})}),t.mat(s).ext(pt(P1,.9),u+9.8,u+10.3,{bottom:!0})}),t.mat(o).ext(pt(o0,-.1),7.6,8.5,{bottom:!0}),t.mat(s).ext(qt([[-351,-186],[-363.6,-183],[-365,-170.5],[-363.6,-158],[-350.5,-155]],Bs,Vs),5.1,5.7,{bottom:!0});for(let[c,p]of[[-363,-181.5],[-364.2,-170.5],[-363,-159.5]])t.mat(r).lathe([[.55,0],[.55,.5],[.36,.6],[.34,5.1]],n?6:14,c-Bs,0,p-Vs);if(!n){t.mat("lampW");for(let c of[-181,-174,-167,-160])t.box(.5,.06,.5,-357-Bs,5.07,c-Vs,0);t.mat("lampW")}if(!n)for(let c=0;c<5;c++)t.mat("white").lathe([[.08,0],[.05,9]],6,89,0,22+c*5);return t.geometry()}var ki=-330,ts=170,V1=qt([[-324.6,120.6],[-264.7,211.5],[-270.2,229.9],[-277.8,233.6],[-377,206.8],[-382.8,199.3],[-380,188],[-365.5,178.3],[-376.3,162],[-374.8,147.6],[-377.9,136.4],[-376.2,119.3],[-365.1,113.5],[-345.1,111.2],[-336.1,110.9]],ki,ts),C3=qt([[-339.7,120.3],[-359,116.5],[-374,118.5],[-375.5,133.8],[-366.2,138.9],[-347.6,142.6],[-337.5,125]],ki,ts),Ec=qt([[-321,149.3],[-340.6,121.3],[-347.9,119.8],[-356.1,120.2],[-357.1,134.9],[-334.3,167.6]],ki,ts),Rc=qt([[-332.8,156.9],[-321.1,149],[-309.8,164.6],[-317.2,200.7],[-323.3,204.3],[-339,201.5]],ki,ts),P3=qt([[-332.8,156.9],[-335.9,179.7],[-326.6,182.8],[-311.5,173.1],[-309.8,164.6],[-321.1,149]],ki,ts),I1=qt([[-323.3,204.3],[-325.1,215.5],[-332,213],[-340,208.8],[-339,201.5]],ki,ts);function I3(e){let t=new St(e),n=e>0;t.sd=41;let i=z("#b9967a",.88,0,P.plaster),s=z("#cfae90",.86,0,P.plaster),r=z("#9c7d63",.9,0,P.plaster),o=z("#c9ad8c",.86,0,P.stone);t.flood(.6,9,()=>Yn(t,V1,15.4,{wall:o,trim:s,m:4,bay:5,door:[-.9,-.4],dp:3}));let a=3.4;t.flood((l,u)=>u>92?.12:.018+.3*Math.exp(-(u-15)/14),1,()=>{let l=(p,f,d,h)=>{let m=f+d*a;return t.sides(p,(x,g)=>{if(g>6.5)hi(x,g,{y0:f,y1:m,m:d,bay:4.1,d:1.35,ph:1,wall:r,trim:s,pier:i,fin:.26,fz:.1,pw:.7,lit:.34});else if(x.mat(i).wall(0,f,g,m),!n&&g>3)for(let v=0;v<d;v++)x.win(g/2-.6,f+a*v+.9,g/2+.6,f+a*v+2.5,.03,"#4a4238",2,1,.3)}),t.mat(s).mould(p,m-.1,[[0,0],[.55,.3],[.55,1.6],[.15,1.7]]),qn(t,p,m+.2,{wall:s,h:1.2,junk:h,seed:d}),m};l(C3,15.4,5,6),l(Ec,15.4,13,6),l(I1,15.4,21,0);let u=l(Rc,15.4,23,8),c=l(P3,u+.2,3,6);t.mat(i).ext(qt([[-330,158],[-322,153],[-315,163],[-323,171]],ki,ts),c,109)}),t.mat("dsteel").lathe([[.12,109],[.05,119]],6,8,0,-8),nn(t,8,119,-8);for(let l of[Ec,I1])nn(t,l[2][0],l===Ec?62:89,l[2][1],.22);return nn(t,Rc[3][0],97,Rc[3][1],.25),t.geometry()}var G1=-458,H1=-1e3,a0=qt([[-406,-1106],[-504,-1010],[-512,-1001],[-518,-988],[-519,-975],[-517,-959],[-512,-949],[-503,-939],[-495,-933],[-485,-929],[-474,-927],[-456,-932],[-444,-940],[-434,-949],[-355,-1019],[-381,-1047],[-366,-1060]],G1,H1);function L3(e){let t=new St(e),n=e>0;t.sd=51;let i=z("#c6b99f",.86,0,P.concrete),s=z("#d6cab1",.84,0,P.concrete),r=z("#8e826c",.9,0,P.concrete),o=41.5,a=5.4,l=10,u=(o-a)/l;t.flood((g,v)=>.05+.36*Math.exp(-v/14),1,()=>{t.sides(a0,(g,v)=>{let b=Ke(1,cn(v/4)),y=v/b;g.mat(r).grid(v,{n:b,m:1,y0:0,y1:a,w:y*.7,h:3.4,sill:.8,rec:.5,frame:"#3c3a36",nx:2,ny:2,lit:.5}),g.mat(i),n?g.pwall(0,a,v,o,0,i,b,l,.84,.52,.42):g.grid(v,{n:b,m:l,y0:a,y1:o,w:y*.82,h:u*.5,sill:u*.27,rec:.3,frame:"#55534c",nx:2,ny:1,lit:.42}),g.mat(s);for(let _=0;_<=l;_++)g.box(v+.05,.34,.5,v/2,a+u*_,.1,0);if(!n||b<9)for(let _=0;_<b;_++)g.box(.24,o-a,.62,y*_,(a+o)/2,.12,0)}),t.mat(s).mould(a0,o-.1,[[0,0],[.9,.3],[.9,1.3],[.2,1.4]]),qn(t,a0,o+.2,{wall:s,h:1.1,junk:18,seed:9})}),t.push().move(-1,0,13).ry(-Q/4+Q/2);let c=ot(-9,-23,9,23),p=104,f=17;t.flood((g,v)=>v>98?.22:.035,1,()=>{t.sides(c,(g,v)=>{if(v>25){n?g.pwall(1.2,o,v-1.2,p,0,i,14,f,.66,.5,.4):(g.mat(i),g.grid(v,{n:14,m:f,y0:o,y1:p,w:2.05,h:1.9,sill:.95,rec:.28,frame:"#55534c",nx:2,ny:1,lit:.4,mg:1.2})),g.mat(s).wall(0,o,1.2,p,.05).wall(v-1.2,o,v,p,.05);for(let y=0;y<=14;y++)g.box(.42,p-o,.7,1.2+(v-2.4)/14*y,(o+p)/2,.2,0)}else{g.mat(s).wall(0,o,v,p),g.mat(r);for(let b of[.3,.5,.7])g.box(.8,p-o-4,.12,v*b,(o+p)/2,.02,0)}}),t.mat(s).mould(c,p-.2,[[0,0],[.9,.2],[.9,1.5],[.5,1.6]]),qn(t,c,p+.2,{wall:s,h:1.3}),t.mat(i).ext(ot(-6,-12,6,12),p+.2,p+6.2),t.mat(s).ext(ot(-6.6,-12.6,6.6,12.6),p+6.2,p+6.8,{bottom:!0})});let d=p+6.8,h=8,m=5,x=g=>2.4*(1-g/(h+1.5));for(let g=0;g<h;g++){t.mat(g%2?"white":"red");let v=x(g),b=x(g+1),y=d+g*m,_=y+m;for(let[M,w]of[[-1,-1],[1,-1],[1,1],[-1,1]]){t.strut([M*v,y,w*v],[M*b,_,w*b],.13,5);let T=-w,A=M;t.strut([M*v,y,w*v],[T*b,_,A*b],.07,4),n||t.strut([T*v,y,A*v],[M*b,_,w*b],.07,4)}}if(t.mat("white").lathe([[.22,d+h*m],[.1,d+h*m+9]],6),nn(t,0,d+h*m+9,0,.35),nn(t,2.4,d+20,2.4,.2),!n){t.mat("alu");for(let g=0;g<6;g++)t.push().move(-3+g%2*6,p+8.6,-10+g*4).ry(g).rx(-.9),t.lathe([[.1,-.6],[1.1,0],[1.4,.35]],12).pop()}return t.pop(),t.along([-54,52],[-34,70],(g,v)=>u0(g,v/2,12,5)),t.geometry()}var l0=-558.9,c0=-1226.5,So=Math.atan2(38,14.3)-Q/2,Qi=20,L1=Uc(So),N1=zc(So),Mo=[[-602,-1247],[-574,-1258],[-542,-1269],[-519,-1207],[-532,-1202],[-568,-1188],[-578,-1184],[-590,-1215]].map(([e,t])=>[(e-l0)*L1-(t-c0)*N1,(e-l0)*N1+(t-c0)*L1]);function N3(e){let t=new St(e),n=e>0;t.sd=61;let i=z("#dcd2bd",.82,0,P.concrete),s=z("#e8dfcb",.8,0,P.concrete),r=z("#cdbb98",.86,0,P.stone),o=z("#5d5a52",.5,0,P.plaster);t.flood(.62,14,()=>{let c=pt(Mo,-4.2);Yn(t,c,18.6,{wall:r,trim:s,m:5,bay:4,w:.56,h:.56,lit:.3,door:[-1,.2]}),t.mat(s).ext(Mo,18.6,20,{bottom:!0}),t.mat(s).mould(Mo,18.6,[[0,0],[.4,.2],[.4,1.6],[-.4,1.6]]),t.sides(pt(Mo,-1),(p,f)=>{let d=Ke(1,cn(f/5));p.mat(i);for(let h=0;h<=d;h++)n?p.wall(f/d*h-.45,0,f/d*h+.45,18.6,.4):p.lathe([[.62,0],[.62,.5],[.44,.6],[.42,17.4],[.9,18.6]],14,f/d*h,0,0)})});let a=To(ot(-14,-14,14,14),5),l=[[0,20],[0,60],[0,104],[.35,112],[1.2,119],[2.7,126],[4.6,132],[6.4,137]],u=3.35;t.flood((c,p)=>p>100?.06+.4*Gs(1,(p-100)/28):.05+.24*Math.exp(-(p-26)/14),1,()=>{if(Pc(t,a,l,o,2.3,u,{wf:.9,hf:.74,lit:.26}),t.mat(i),Ic(t,a,l,2.35,.62,.95),!n){t.mat(i);for(let c=20+u;c<104;c+=u)t.mould(a,c,[[.02,-.32],[.34,-.32],[.34,.32],[.02,.32]])}t.mat(s).mould(a,136.6,[[6.2,0],[7.4,.5],[7.4,2],[6.9,2.1]]),t.sides(pt(a,7.3),(c,p)=>{let f=Ke(1,cn(p/5));for(let d=0;d<f;d++)c.mat(s).shape(Et(p/f*d+.12,p/f*(d+1)-.12,138.2,140,"keel",n?5:10,1.15),[],0,.5)}),t.mat("roof").flat(pt(a,6.9),138.4),t.mat(i).ext(ot(-7,-7,7,7),138.4,142.6)}),t.mat("white").lathe([[.14,142.6],[.07,153]],6),Fs(t,.08,150.6,0,3.6,2.4),nn(t,0,153.1,0);for(let c of[0,2,4,6])nn(t,a[c][0]*1.45,143,a[c][1]*1.45,.22);return t.geometry()}var d0=-1040,p0=-1406,Nc=qt([[-1083,-1326],[-1083,-1299],[-1013,-1297],[-1012,-1325]],d0,p0),Dc=qt([[-1077,-1514],[-1077,-1488],[-1005,-1486],[-1004,-1512]],d0,p0),Rr=qt([[-1045,-1370],[-1046,-1330],[-1012,-1329],[-1011,-1365],[-995,-1364],[-995,-1389],[-1e3,-1389],[-999,-1423],[-994,-1423],[-993,-1446],[-1019,-1446],[-1019,-1482],[-1043,-1483],[-1043,-1448],[-1048,-1448],[-1050,-1370]],d0,p0);function D3(e){let t=new St(e),n=e>0;t.sd=71;let i=z("#b98f70",.88,0,P.plaster),s=z("#cfa688",.86,0,P.plaster),r=z("#946f55",.9,0,P.plaster),o=z("#d3a06c",.86,0,P.plaster),a=z("#eadfc9",.82,0,P.plaster);for(let l of[Nc,Dc])t.flood((u,c)=>.02+.3*Math.exp(-c/14),1,()=>{Yn(t,l,6.4,{wall:s,trim:a,m:1,bay:5.2,lit:.7}),t.sides(pt(l,-1),(c,p)=>hi(c,p,{y0:6.4,y1:62.8,m:18,bay:4.1,d:1.3,wall:r,trim:s,pier:i,fin:.24,fz:.08,pw:p>40?.8:5,lit:.35,ac:0})),t.mat(s).mould(pt(l,-1),62.7,[[0,0],[.6,.3],[.6,1.8],[.2,1.9]]),qn(t,pt(l,-1),63,{wall:s,h:1.4,junk:8,seed:3});let u=[(l[0][0]+l[2][0])/2,(l[0][1]+l[2][1])/2];t.mat(i).ext(ot(u[0]-9,u[1]-4,u[0]+9,u[1]+4),63,67),nn(t,u[0],67.6,u[1],.25)});return t.flood(.75,9,()=>{t.sides(Rr,(l,u)=>{let c=Ke(1,cn(u/3.9)),p=u/c;if(l.mat(o),n||u<5)l.pwall(0,0,u,16.4,0,o,c,3,.42,.6,.5);else{let f=[];for(let d=0;d<c;d++){let h=p*(d+.5);f.push(Et(h-1.1,h+1.1,.9,3.6,"round",8),Et(h-.85,h+.85,6.6,8.9,"keel",8),ot(h-.7,12.2,h+.7,14.6))}l.shape(ot(0,0,u,16.4),f,0,0,{side:!1,rv:.4});for(let d=0;d<c;d++){let h=p*(d+.5);l.win(h-1.1,.9,h+1.1,4.75,-.38,"#6b4a2c",2,3,.7),l.win(h-.85,6.6,h+.85,10.3,-.38,"#6b4a2c",2,3,.5),l.win(h-.7,12.2,h+.7,14.6,-.38,"#6b4a2c",2,2,.4),l.mat(a).box(2.2,.16,.34,h,6.4,.1,.02).box(1.8,.14,.3,h,12.05,.08,.02),l.box(.42,16,.24,p*d+.01,8,.05,.02)}}}),t.mat(a).mould(Rr,5.4,[[0,0],[.22,.08],[.22,.4],[0,.48]]).mould(Rr,11.1,[[0,0],[.22,.08],[.22,.4],[0,.48]]).mould(Rr,16.1,[[0,0],[.3,.15],[.75,.5],[.75,.95],[.1,1.05]]),qn(t,Rr,16.6,{wall:a,h:1.3,junk:9,seed:6})}),t.along([46,17],[46,-17],(l,u)=>{l.mat(a);let c=7,p=u/c;for(let f=0;f<=c;f++)l.lathe([[.22,0],[.22,.4],[.12,.5],[.1,4],[.24,4.4]],8,p*f,0,3.6);for(let f=0;f<c;f++)l.shape([[p*f,4.4],[p*f,5.8],[p*(f+1),5.8],[p*(f+1),4.4],...Et(p*f+.15,p*(f+1)-.15,4.4,4.4,"keel",n?4:10,.62).slice(2)],[],3.7,.16);l.box(u+1,.3,4.4,u/2,5.95,1.7,0),u0(l,u/2,6,3.4)}),t.geometry()}var F3=-1067.6,U3=628.4;function z3(e){let t=new St(e),n=e>0;t.sd=81;let i=z("#b59a76",.86,0,P.concrete),s=z("#cdb390",.84,0,P.concrete),r=z("#8f7759",.88,0,P.concrete);t.flood(.6,9,()=>Yn(t,Xt(23.5,n?12:18,0,0,.2),7,{wall:s,trim:i,m:1,bay:4.2,w:.76,h:.6,lit:.8,door:[1,0]}));let o=Xt(18.2,n?16:32),a=7.4+27*3.36;return t.flood((l,u)=>u>94?.3:.018+.3*Math.exp(-(u-7)/16),1,()=>{t.sides(o,(l,u)=>hi(l,u,{y0:7.4,y1:a,m:27,n:n?2:1,d:1.55,ph:.95,wall:r,trim:s,pier:i,fin:.3,pw:.17,wf:.8,lit:.36})),t.mat(i).mould(o,a,[[-1.55,0],[1.1,.2],[1.1,1],[0,1.1]]),t.sides(pt(o,-1.6),(l,u)=>l.win(.1,a+1,u-.1,a+4.2,0,"#5b4b38",n?2:1,1,.9)),t.mat(s).mould(o,a+4.2,[[-1.6,0],[.9,.1],[.9,1.6],[.5,1.6],[.5,.4]])}),t.mat("roof").flat(pt(o,.5),a+4.6),t.mat(i).ext(Xt(6.5,12),a+4.6,a+8.4),t.mat("dsteel").lathe([[.12,a+8.4],[.05,a+16]],6),nn(t,0,a+16,0),t.geometry()}var O3=-1510,B3=-1278;function V3(e){let t=new St(e),n=e>0;t.sd=91;let i=z("#98907f",.92,0,P.concrete),s=z("#6f685b",.94,0,P.concrete),r=Xt(17.7,n?12:26);t.sides(r,(o,a)=>hi(o,a,{y0:5,y1:160,m:49,n:n?2:1,d:1.7,ph:.55,sl:.32,wall:s,trim:i,pier:i,fin:.4,pw:.28,wf:.84,hf:.74,lit:.015,ac:0,frame:"#4d483e"})),t.mat(s).ext(Xt(16,16),0,5.2),t.mat(i).mould(r,159.8,[[-1.7,0],[.3,.1],[.3,1.2],[-.2,1.2],[-.2,.3]]),t.mat("roof").flat(pt(r,-.2),160.2),t.mat(i).ext(Xt(7,12),160.2,166),nn(t,0,166.4,0,.35);for(let o of[0,2.1,4.2])nn(t,Uc(o)*17.8,161.4,zc(o)*17.8,.25);return t.geometry()}var G3=-759.5,H3=-1913;function W3(e){let t=new St(e),n=e>0;t.sd=101;let i=z("#cbb68f",.86,0,P.stone),s=z("#dccba6",.84,0,P.stone),r=z("#6a7274",.4,0,P.plaster),o=[[-2.5,-29],[2.5,29]];for(let[a,l]of o)t.at(a,0,l,()=>{let u=To(To(ot(-16.5,-16.5,16.5,16.5),8),2.6),c=[[0,13],[0,118]],p=3.6;t.flood(.5,9,()=>Yn(t,pt(u,.6),13,{wall:i,trim:s,m:3,bay:5.4,door:[-1,0]})),t.flood((f,d)=>d>112?.32:.03+.26*Math.exp(-(d-13)/14),1,()=>{if(Pc(t,u,c,r,2.5,p,{wf:.86,hf:.7,lit:.3}),t.mat(i),Ic(t,u,c,5,1.5,.8),!n)for(let d=13+p;d<117;d+=p)t.mat(s).mould(u,d,[[0,-.4],[.3,-.4],[.3,.4],[0,.4]]);t.mat(s).mould(u,117.8,[[0,0],[1.4,.8],[1.4,3],[0,3.1]]);let f=pt(u,-3);Pc(t,f,[[0,120.8],[0,129]],r,3,4,{wf:.8,hf:.8,lit:.7}),t.mat(i),Ic(t,f,[[0,120.8],[0,129]],4,1,.8),t.mat("roof").flat(u,120.8),t.mat(s).mould(f,128.8,[[0,0],[1.4,.6],[1.4,2.2],[0,2.3]]),t.mat("roof").flat(f,131),t.mat(s).ext(Xt(6,12),131,135)}),nn(t,0,135.6,0)});return t.geometry()}function Fc(e,t,n,i,{W:s,T:r,R:o,D:a},l=20){let u=e.lod>0;e.flood((c,p)=>p>n-14?.36:.02+.26*Math.exp(-(p-l)/18),1,()=>{e.sides(t,(p,f)=>{f>7||t.length>9?hi(p,f,{y0:l,y1:n-13,m:i,bay:4.4,d:1,ph:.75,wall:a,trim:s,pier:r,fin:.9,fz:.22,pw:1.4,wf:.78,lit:.36,ac:0,every:u?2:1}):u?p.pwall(0,l,f,n-13,0,r,1,i,.6,.62,.4):p.mat(r).grid(f,{n:1,m:i,y0:l,y1:n-13,w:f*.62,h:2.1,sill:.55,rec:.25,frame:"#4a4238",nx:2,ny:1,lit:.4})}),e.mat(o).mould(t,n-27,[[.24,0],[.5,.1],[.5,1.4],[.24,1.5]]).mould(t,n-13.2,[[0,0],[1,.5],[1,2],[0,2.1]]);let c=pt(t,-1.2);e.sides(c,(p,f)=>{let d=Ke(1,cn(f/3.4));p.mat(s).grid(f,{n:d,m:2,y0:n-11.2,y1:n-4,w:f/d*.6,h:2.5,sill:.6,rec:.3,frame:"#4a4238",nx:2,ny:1,lit:.7})}),e.mat("roof").flat(pt(t,.8),n-11.3).flat(c,n-4),e.mat(r),u||e.sides(t,(p,f)=>{let d=Ke(1,cn(f/3.6));for(let h=0;h<d;h++)p.box(.7,5.4,.7,f/d*(h+.5),n-3.4+.6,-.5,0)}),e.mould(t,n-1.2,[[0,0],[.7,.1],[.7,1.2],[-1.6,1.2],[-1.6,0],[0,0]])}),nn(e,(t[0][0]+t[C1(t.length/2)][0])/2,n+.4,(t[0][1]+t[C1(t.length/2)][1])/2)}var Cr=-757,Pr=-2045,W1=qt([[-787,-2028],[-790,-1993],[-723,-1987],[-714,-2094],[-793,-2101],[-803,-2098],[-808,-2089],[-806,-2077],[-783,-2068],[-773,-2057],[-775,-2036]],Cr,Pr);function X3(e){let t=new St(e),n=e>0;t.sd=111;let i=z("#cdb893",.86,0,P.stone),s=z("#dfd0ae",.84,0,P.stone),r=z("#a9714f",.86,0,P.plaster),o=z("#a8947a",.88,0,P.plaster);t.flood(.6,10,()=>Yn(t,W1,20,{wall:i,trim:s,m:4,bay:5,door:[-1,.1]}));let a=(l,u,c)=>Fc(t,l,u,c,{W:i,T:s,R:r,D:o});return a(qt([[-779,-2100],[-734,-2095],[-737,-2067],[-782,-2071]],Cr,Pr),136,31),a(Xt(14.4,n?10:18,-794-Cr,-2086.6-Pr),125,28),a(qt([[-762,-2020],[-741,-2018],[-737.5,-2064],[-716,-2062],[-723,-1987],[-764,-1991]],Cr,Pr),126,28),a(qt([[-787,-2022],[-763,-2020],[-765,-1991],[-790,-1993]],Cr,Pr),101,22),t.geometry()}var Vc=(e,t,n,i,s,r)=>{let o=qt(i,t,n);return{P:o,build(a){let l=new St(a);l.sd=r.sd||7;let u=z(r.w,.87,0,P.plaster),c=z(r.t,.85,0,P.plaster),p=z(r.d,.9,0,P.plaster),f=r.g||5.4;l.flood(.55,9,()=>Yn(l,o,f,{wall:c,trim:c,m:1,bay:4.8,w:.7,h:.58,lit:.75,door:r.door}));let d=pt(o,-.5);return l.flood((h,m)=>.02+.28*Math.exp(-(m-f)/10),1,()=>{l.sides(d,(h,m)=>{m>8?hi(h,m,{y0:f,y1:s,m:r.m,bay:r.bay||4,d:r.dp||1.2,ph:r.ph??.95,wall:p,trim:c,pier:u,fin:r.fin||.22,fz:.08,pw:.7,lit:.36,wf:r.wf||.74,ac:r.ac??.2}):h.mat(u).wall(0,f,m,s)}),l.mat(c).mould(d,s-.1,[[0,0],[.5,.2],[.5,1],[0,1.1]]),qn(l,d,s+.2,{wall:c,h:1.1,junk:10,seed:r.sd||7})}),r.top?.(l,d,s,{W:u,T:c,D:p}),l.geometry()}}},D1=Vc("borg",-885,-8,[[-921,30],[-907,43],[-884,10],[-859,14],[-847,-37],[-842,-65],[-891,-62],[-904,6],[-914,19]],8.6,{w:"#cbbfa6",t:"#ddd3bd",d:"#a59a84",m:1,bay:4.2,sd:17,door:[1,.3],top(e,t,n,{W:i,T:s,D:r}){let o=qt([[-876,4],[-865,-48],[-850,-45],[-861,7]],-885,-8),a=42;e.sides(o,(l,u)=>{u>30?hi(l,u,{y0:n,y1:a,m:10,bay:4,d:1.1,wall:r,trim:s,pier:i,fin:.24,fz:.08,pw:.8,lit:.34}):(l.mat(i).wall(0,n,u,a),l.pwall(u*.3,n+1,u*.7,a-1,.03,i,2,10,.5,.5,.3))}),e.mat(s).mould(o,a-.1,[[0,0],[.5,.2],[.5,1.2],[0,1.3]]),qn(e,o,a+.2,{wall:s,h:1.2,junk:8,seed:17}),e.mat(s).ext(qt([[-869,-14],[-866,-28],[-857,-26],[-860,-12]],-885,-8),a,a+3.6)}}),F1=Vc("shep",-370,246,[[-392.5,216],[-397.8,277.5],[-366,285],[-367,246],[-341,254],[-336,232]],33.6,{w:"#b98f7c",t:"#cfa793",d:"#8f6c5c",m:9,bay:3.8,sd:27,door:[-1,0],top(e,t,n,{T:i}){e.mat(i).ext(ot(-24,-12,-6,20),n,n+3.4)}}),U1=Vc("gcity",-485,628,[[-475,602],[-501,620],[-521,643],[-516,651],[-509,648],[-491,647],[-471,650],[-453,657],[-447,651]],43.4,{w:"#c8b18c",t:"#dfcfae",d:"#9c8768",m:12,bay:4,sd:37,door:[-1,0],top(e,t,n,{T:i}){e.mat(i).ext(ot(-10,-6,12,12),n,n+4)}}),Gc=-253,Hc=-21,wo=qt([[-299,-32],[-273,-33],[-274,-52],[-209,-55],[-207,0],[-224,1],[-226,-29],[-260,-27],[-258,4],[-270,4],[-270,11],[-290,12],[-290,9],[-297,9]],Gc,Hc);function q3(e){let t=new St(e),n=e>0;t.sd=121;let i=z("#d8c8a6",.86,0,P.stone),s=z("#e6dabf",.84,0,P.plaster),r=17;t.flood(.8,11,()=>{t.sides(wo,(o,a)=>{let l=Ke(1,cn(a/3.6)),u=a/l;if(o.mat(i),n)o.pwall(0,0,a,r,0,i,l,2,.5,.68,.5);else if(a<4)o.wall(0,0,a,r);else{let c=[];for(let p=0;p<l;p++){let f=u*(p+.5);c.push(ot(f-.95,1.1,f+.95,4.3),Et(f-.95,f+.95,6.2,12.4,"point",10))}o.shape(ot(0,0,a,r),c,0,0,{side:!1,rv:.45});for(let p=0;p<l;p++){let f=u*(p+.5);o.win(f-.95,1.1,f+.95,4.3,-.42,"#5a4a38",2,2,.5),o.win(f-.95,6.2,f+.95,14,-.44,"#5a4a38",3,6,.6),o.mat(s).box(2.3,.3,.3,f,9.6,-.2,.02),o.box(.4,r-5.6,.3,u*p,11,.08,.03)}}}),t.mat(s).mould(wo,5.1,[[0,0],[.25,.1],[.25,.5],[0,.6]]).mould(wo,r-.2,[[0,0],[.4,.2],[.9,.6],[.9,1.1],[.1,1.2]]),qn(t,wo,r+.3,{wall:s,h:1.2,junk:8,seed:12}),t.along([52,20],[52,-26],(o,a)=>{if(u0(o,a/2,10,4.6),!n){o.mat("white");for(let l=0;l<10;l++){let u=2.5+l*4.6;z1(u-a/2)>7&&o.lathe([[.06,0],[.04,8]],6,u,0,2.4)}}})});{let o=qt([[-273.4,-51],[-272.6,-28],[-210,-30.6],[-210.6,-54]],Gc,Hc),a=30;t.flood((l,u)=>.06+.3*Math.exp(-(u-r)/8),.2,()=>{t.sides(o,(l,u)=>{let c=Ke(2,cn(u/3.5));if(l.mat(i).grid(u,{n:c,m:4,y0:r,y1:a,w:1.5,h:2,sill:.7,rec:.3,frame:"#5a4a38",nx:2,ny:2,lit:.4}),!n){l.mat(s);for(let p=0;p<=c;p++)l.box(.4,a-r,.3,Gs(u-.2,Ke(.2,u/c*p)),(r+a)/2,.1,0)}}),t.mat(s).mould(o,a-.2,[[0,0],[.7,.4],[.7,1.1],[0,1.2]]),qn(t,o,a+.2,{wall:s,h:1.1,junk:9,seed:12})}),t.mat("white").lathe([[.08,a],[.05,a+8]],6,10,0,-20)}return t.geometry()}var h0=-597,f0=908,X1=qt([[-592,920],[-588,900],[-577,868],[-583,849],[-591,840],[-612,846],[-623,886],[-623,915],[-617,966],[-614,976],[-594,971],[-587,961]],h0,f0);function Y3(e){let t=new St(e);t.sd=141;let n={W:z("#c4ab84",.86,0,P.stone),T:z("#dbc9a3",.84,0,P.stone),R:z("#8f7350",.86,0,P.plaster),D:z("#9d8767",.88,0,P.plaster)};return t.flood(.6,10,()=>Yn(t,X1,18,{wall:n.W,trim:n.T,m:3,bay:5,door:[-1,0]})),Fc(t,qt([[-585,868],[-591,851],[-606,853],[-614,886],[-612,902],[-595,900]],h0,f0),118,28,n,18),Fc(t,qt([[-612,912],[-607,964],[-597,962],[-596,914]],h0,f0),104,24,n,18),t.geometry()}var Z3=-783,K3=1064;function J3(e){let t=new St(e),n=e>0;t.sd=131;let i=z("#c3b08d",.86,0,P.concrete),s=z("#d8c7a5",.84,0,P.concrete),r=z("#7f8a8c",.6,0,P.plaster);t.push().ry(.2),t.flood(.5,10,()=>Yn(t,ot(-34,-26,34,26),12,{wall:i,trim:s,m:2,bay:5.4}));let o=[[-26,-8],[-10,-12],[10,-12],[26,-8],[26,8],[10,12],[-10,12],[-26,8]],a=124;return t.flood((l,u)=>u>118?.36:.02,1,()=>{t.sides(o,(l,u,c)=>{if(u>18){j3(l,u,12,a,r,8,37),l.mat(s);for(let f=0;f<=37;f+=1)l.box(u,.5,.4,u/2,12+(a-12)/37*f,.1,0)}else hi(l,u,{y0:12,y1:a,m:37,bay:4,d:1.3,wall:z("#a18e6f",.88),trim:s,pier:i,pw:.8,lit:.35})}),t.mat(s).mould(o,a,[[0,0],[.8,.4],[.8,2.4],[.2,2.5]])}),t.mat("roof").flat(o,a+1),t.mat(i).ext(Xt(5,12),a,130),t.flood(.8,60,()=>{t.mat(s).lathe([[4,128],[13.5,130.4],[13.5,131.4]],32),t.sides(Xt(13.2,n?12:24),(l,u)=>l.win(.06,131.3,u-.06,134.4,0,"#6d6250",2,1,.95)),t.mat(s).lathe([[13,134.3],[14,134.6],[14,135.6],[6,137],[6,139.6],[0,139.6]],32)}),t.mat("dsteel").lathe([[.15,139.6],[.05,148]],6),nn(t,0,148,0),t.pop(),t.geometry()}var j3=(e,t,n,i,s,r,o)=>e.pwall(0,n,t,i,0,s,r,o,.9,.74,.36),en=(e,t,n,i,s,r={})=>({id:e,x:t,z:n,yaw:0,hide:!0,keepOut:!0,r:40,clear:T3(i).flatMap(o=>[+(o[0]+t).toFixed(1),+(o[1]+n).toFixed(1)]),build:s,dist:[300,9e3],shadow:[0,1,1,1],view:{yaw:230,pitch:6,dist:190,ty:50},walls:[{ring:i.flat(),y0:0,y1:40}],...r}),Xn={ar:"\u0641\u0646\u062F\u0642 \u0639 \u0627\u0644\u0646\u064A\u0644",en:"Hotel on the Nile"},Cc={hide:!1},Wc=[en("tritower",Oc,Bc,B1,E3,Xn),en("longhotel",Bs,Vs,Lc,R3,{...Xn,view:{yaw:120,pitch:6,dist:130,ty:20}}),en("riverblock",ki,ts,V1,I3,{...Xn,view:{yaw:300,pitch:6,dist:190,ty:50}}),en("maspero",G1,H1,a0,L3,{ar:"\u0645\u0627\u0633\u0628\u064A\u0631\u0648",en:"Maspero, Radio and TV",...Cc}),en("foreign",l0,c0,To(ot(-Qi,-Qi,Qi,Qi),4),N3,{ar:"\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629",en:"Foreign Ministry",...Cc,yaw:0}),en("palacehotel",d0,p0,[...Nc,...Dc],D3,{...Xn,keepOut:!1,clear:[-1100,-1520,-980,-1520,-980,-1293,-1100,-1293],walls:[Nc,Dc,Rr].map(e=>({ring:e.flat(),y0:0,y1:40}))}),en("roundhotel",F3,U3,Xt(23.5,14),z3,Xn),en("baretower",O3,B3,Xt(18,12),V3,{ar:"\u0627\u0644\u0628\u0631\u062C \u0627\u0644\u0644\u064A \u0645\u0627 \u062E\u0644\u0635\u0634",en:"The Tower Nobody Finished",view:{yaw:230,pitch:6,dist:260,ty:80}}),en("banktowers",G3,H3,ot(-19,-46,19,46),W3,{ar:"\u0623\u0628\u0631\u0627\u062C \u0627\u0644\u0628\u0646\u0643",en:"Bank Towers",walls:[[-2.5,-29],[2.5,29]].map(([e,t])=>({ring:To(ot(e-17,t-17,e+17,t+17),8).flat(),y0:0,y1:60}))}),en("stonetowers",Cr,Pr,W1,X3,Xn),en("rodatower",Z3,K3,ot(-34,-26,34,26),J3,Xn),en("gardentowers",h0,f0,X1,Y3,Xn),en("elborg",-885,-8,D1.P,D1.build,{...Xn,view:{yaw:140,pitch:8,dist:130,ty:14}}),en("oldhotel",-370,246,F1.P,F1.build,Xn),en("gardencity",-485,628,U1.P,U1.build,Xn),en("league",Gc,Hc,wo,q3,{ar:"\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u062F\u0648\u0644 \u0627\u0644\u0639\u0631\u0628\u064A\u0629",en:"League of Arab States",...Cc,view:{yaw:230,pitch:8,dist:110,ty:9}})];{let e=Wc.find(i=>i.id==="foreign");e.yaw=So,e.walls=[{ring:pt(Mo,-4.2).flat(),y0:0,y1:60}];let t=Uc(So),n=zc(So);e.clear=ot(-Qi-1,-Qi-1,Qi+1,Qi+1).flatMap(([i,s])=>[l0+i*t+s*n,c0-i*n+s*t])}var bn=`
uniform float uTime,uNight,uWet,uFlow;
uniform vec3 uCam,uSunDir,uSunCol; uniform vec4 uWind; // xy dir, z strength, w gust
uniform sampler2D uNoise;
`,m0=`
uniform sampler2D uCityMap,uLampMap; uniform vec4 uCM; // min x, min z, 1/width, 1/depth
vec2 cityUV(vec2 p){return (p-uCM.xy)*uCM.zw;}
float roofH(vec2 p){return textureLod(uCityMap,cityUV(p),0.).r*200.;}
// how much of the sky a point sees between the houses (1 = open square, .2 = narrow street)
float skyOpen(vec3 p,vec3 n){vec4 c=textureLod(uCityMap,cityUV(p.xz+n.xz*3.),0.);float h=c.b*200.;return mix(c.g,1.,smoothstep(0.,1.,p.y/max(h,4.))*.9);}
// the light of all street lamps, baked on the map: rgb, for any point and normal
vec3 lampLight(vec3 p,vec3 n){vec3 l=textureLod(uLampMap,cityUV(p.xz+n.xz*1.2),0.).rgb;float y=p.y;float k=exp(-sq(max(y-4.5,0.)/4.5));return l*l*4.*k*(n.y>.5?1.:.62+.3*n.y);}
// what a mirror ray meets: 0 = sky, 1 = houses. Short march over the roof height map
float cityHit(vec3 p,vec3 r,out float hh){float l=max(length(r.xz),1e-3);vec2 d=r.xz/l;float s=r.y/l;float t=5.;hh=0.;for(int i=0;i<7;i++){float h=roofH(p.xz+d*t);float y=p.y+s*t;if(h>y+.5){hh=sat(y/max(h,1.));return 1.;}t*=1.62;}return 0.;}
`,x0=`
uniform sampler2DShadow uShadow; uniform mat4 uShM[4]; uniform vec4 uShW; // world width of each cascade
uniform float uShTexel; uniform int uShN; // looks per pixel, spread over the frames by the temporal filter
// beyond the shadow maps the sun ray is marched over the roof heights
float farShadow(vec3 p){vec2 l=uSunDir.xz/max(length(uSunDir.xz),1e-3);float s=uSunDir.y/max(length(uSunDir.xz),1e-3);float t=7.,o=1.;for(int i=0;i<9;i++){float h=roofH(p.xz+l*t);o=min(o,smoothstep(3.,-3.,h-(p.y+1.+s*t)));if(o<.02)break;t*=1.5;}return o;}
float cloudShadow(vec3 p){vec2 q=p.xz-uSunDir.xz*(900.-p.y)/max(uSunDir.y,.16); float n=textureLod(uNoise,q/1700.+uTime*vec2(.0016,.0006),0.).r; float m=textureLod(uNoise,q/620.+uTime*vec2(.0016,.0006),1.).r; return 1.-.22*smoothstep(.50,.66,n*.70+m*.30);}
int cascadeOf(vec3 p,out vec3 q){for(int c=0;c<4;c++){q=(uShM[c]*vec4(p,1.)).xyz;vec2 e=abs(q.xy-.5);if(max(e.x,e.y)<.488&&q.z<1.&&q.z>0.)return c;}return -1;}
uniform float uShK;
float tap(int c,vec2 uv,float z){vec2 q=clamp(uv,vec2(.002),vec2(.998))*.5+vec2(float(c&1),float(c>>1))*.5;q.y*=uShK;return textureLod(uShadow,vec3(q,z),0.);}
float sunShadow(vec3 p,vec3 n,float rnd){
 float cs=1.;
 float nl=dot(n,uSunDir); vec3 q; int c=cascadeOf(p,q); if(c<0)return farShadow(p+n*.5);
 float w=uShW[c],tx=w*uShTexel,Rw=max(.04+float(c)*.045,tx*1.15); q=(uShM[c]*vec4(p+n*(tx*1.25+Rw*1.2*sqrt(max(0.,1.-nl*nl))),1.)).xyz;
 float r=Rw/w,s=0.; float a0=rnd*6.2831853;
 for(int i=0;i<8;i++){if(i>=uShN)break;float fi=float(i);float a=a0+fi*2.39996323;float rr=sqrt((fi+.5)/float(uShN))*r;s+=tap(c,q.xy+vec2(cos(a),sin(a))*rr,q.z-.00022);}
 return cs*s/float(uShN);
}
float sunShadow1(vec3 p){vec3 q;int c=cascadeOf(p,q);return c<0?1.:tap(c,q.xy,q.z-.0006);}
`,q1=`
vec3 atmosphere(vec3 rd,vec3 sd){
 const float Re=6371e3,Ra=6451e3; const vec3 bR=vec3(5.6e-6,12.6e-6,29.5e-6),bO=vec3(.65e-6,1.88e-6,.085e-6); const vec3 bM=vec3(1.9e-5,1.72e-5,1.46e-5);
 vec3 ro=vec3(0.,Re+80.,0.); float b=dot(ro,rd),c=dot(ro,ro)-Ra*Ra; float t1=-b+sqrt(max(b*b-c,0.));
 float cg=dot(ro,ro)-Re*Re,dg=b*b-cg; if(rd.y<0.&&dg>0.)t1=min(t1,-b-sqrt(dg));
 float mu=dot(rd,sd),pR=.0596831*(1.+mu*mu); const float g=.78; float pM=.1193662*((1.-g*g)*(1.+mu*mu))/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5));
 vec2 od=vec2(0.);float oz=0.;vec3 sR=vec3(0.),sM=vec3(0.),ms=vec3(0.);float tp=0.;
 for(int i=0;i<14;i++){float f=(float(i)+1.)/14.;float t=t1*f*f;float ds=t-tp;vec3 p=ro+rd*(tp+ds*.5);tp=t;float h=max(length(p)-Re,0.);
  vec2 d=vec2(exp(-h/8000.),exp(-h/1300.))*ds;float o=max(0.,1.-abs(h-25e3)/15e3)*ds;od+=d;oz+=o;
  float sb=dot(p,sd),sc=dot(p,p)-Ra*Ra,st=-sb+sqrt(max(sb*sb-sc,0.));vec2 ol=vec2(0.);float ool=0.;float hit=1.;
  float gb=sb*sb-(dot(p,p)-Re*Re); if(sb<0.&&gb>0.)hit=smoothstep(3e10,0.,gb);
  for(int j=0;j<5;j++){float fj=(float(j)+.5)/5.;vec3 q=p+sd*st*fj*fj;float hh=max(length(q)-Re,0.);float w=st*2.*fj/5.;ol+=vec2(exp(-hh/8000.),exp(-hh/1300.))*w;ool+=max(0.,1.-abs(hh-25e3)/15e3)*w;}
  vec3 tau=bR*(od.x+ol.x)+bM*1.1*(od.y+ol.y)+bO*(oz+ool);vec3 a=exp(-tau)*hit;sR+=d.x*a;sM+=d.y*a;ms+=exp(-(bR*od.x+bM*od.y))*(d.x*bR+d.y*bM);}
 float day=smoothstep(-.18,.25,sd.y);
 return 10.*(sR*bR*pR+sM*bM*pM)+ms*vec3(.30,.36,.46)*day*.55;
}`,g0=`
uniform sampler2D uSkyLut;
vec2 skyUV(vec3 d){float e=asin(clamp(d.y,-1.,1.))/(PI*.5);return vec2(atan(d.x,d.z)/(2.*PI)+.5,.5+.5*sign(e)*sqrt(abs(e)));}
vec3 skyLut(vec3 d){return textureLod(uSkyLut,skyUV(d),0.).rgb;}
`,Xc=`
uniform sampler2D uDomeA,uDomeB; uniform float uDomeK,uSunVis,uDust; uniform vec3 uMoonDir,uRealSun;
vec4 domeAt(vec3 d){vec2 u=hemiE(d);return mix(textureLod(uDomeA,u,0.),textureLod(uDomeB,u,0.),uDomeK);}
// the moon stands opposite to the sun
vec4 moon(vec3 d){vec3 P=uMoonDir,R=normalize(cross(vec3(0.,1.,0.),P)),V=cross(P,R);if(dot(d,P)<.9)return vec4(0.);vec2 q=vec2(dot(d,R),dot(d,V))/.0135;float r=length(q);if(r>1.)return vec4(vec3(.5,.6,.8)*.05*exp(-(r-1.)*.6),0.);float n=textureLod(uNoise,q*.16+.3,0.).r*.6+textureLod(uNoise,q*.05+.7,0.).r*.6;return vec4(vec3(1.,.95,.84)*(.9+.0*r)*mix(.55,1.1,smoothstep(.42,.72,n)),smoothstep(1.,.93,r));}
vec3 stars(vec3 d){vec3 s=vec3(0.);for(int k=0;k<2;k++){float sc=k==0?90.:170.;vec3 a=abs(d);vec2 uv=a.x>a.y&&a.x>a.z?d.yz/d.x:a.y>a.z?d.xz/d.y:d.xy/d.z;uv=uv*sc+float(k)*37.+(a.x>a.y&&a.x>a.z?0.:a.y>a.z?100.:200.);
  vec2 i=floor(uv),f=fract(uv)-.5;vec3 h=hash32(i);vec2 o=(h.xy-.5)*.7;float m=pow(h.z,k==0?14.:9.);float tw=.75+.25*sin(uTime*(1.5+3.*h.x)+h.y*40.);s+=mix(vec3(1.,.82,.62),vec3(.66,.8,1.),h.x)*m*tw*smoothstep(.13,.0,length(f-o))*(k==0?2.2:.7);}
 float mw=textureLod(uNoise,d.xz*.55+d.y*.3,0.).r;float band=exp(-sq(dot(d,normalize(vec3(.5,.55,-.67)))*3.2));s+=band*vec3(.05,.06,.095)*smoothstep(.3,.75,mw)*1.6;return s;}
vec3 skyFull(vec3 d,float rnd,bool detail){
 vec3 c=skyLut(d); vec4 cl=d.y>-.02?domeAt(d):vec4(0.,0.,0.,1.);if(detail&&d.y>.0){vec2 cp=d.xz/(d.y+.22);float n=textureLod(uNoise,cp*.55+uTime*.0006,0.).r*.62+textureLod(uNoise,cp*1.7-uTime*.0009,0.).r*.38;float e=4.*cl.a*(1.-cl.a);float T2=sat(cl.a+(n-.5)*1.15*e*e*smoothstep(.0,.12,d.y));cl.rgb*=(1.-T2)/max(1.-cl.a,.04);cl.a=T2;} vec3 ext=vec3(0.);
 float hz=smoothstep(.0,.35,d.y);
 if(uNight>.01){if(detail)ext+=stars(d)*uNight*.35*hz;c+=uNight*mix(vec3(.080,.046,.026),vec3(.012,.016,.030),smoothstep(-.05,.42,d.y))*.42;if(detail){vec4 m=moon(d);ext=mix(ext,m.rgb*1.6,m.a)+m.rgb*(1.-m.a);}}
 c+=ext*uNight;
 if(detail){float m=dot(d,uRealSun);float dsk=smoothstep(.99965,.99978,m);c+=uSunVis*vec3(1.,.86,.66)*(dsk*60.+pow(sat(m),900.)*2.2+pow(sat(m),90.)*.22);}
 vec3 sk=c*cl.a+cl.rgb;
 // khamaseen: the sky is a glowing orange wall, brighter towards the sun
 if(uDust>.004){float L=dot(uSunCol,vec3(.25,.55,.20))*.52+uNight*.022;float b=textureLod(uNoise,d.xz/(abs(d.y)+.45)*.30+uTime*.0035,0.).r*.6+textureLod(uNoise,d.xz/(abs(d.y)+.45)*.95-uTime*.005,0.).r*.4;vec3 du=mix(vec3(1.,.50,.19),vec3(1.,.66,.36),smoothstep(-.05,.8,d.y))*L*(.72+.55*b)*(1.+.9*pow(sat(dot(d,uSunDir)),5.));sk=mix(sk,du,uDust*mix(1.,.80,smoothstep(.2,1.,d.y)));}
 return sk;
}
`,qc=`
uniform sampler2D uEnv; uniform vec4 uFogP; // density, height falloff, base height, mist
float fogOD(vec3 ro,vec3 rd,float t){float k=uFogP.y;float a=exp(-(ro.y-uFogP.z)*k);float y=rd.y*k;float I=abs(y)>1e-4?(1.-exp(-min(t*y,60.)*1.))/y:t; if(t*y<-30.)I=(exp(30.)-1.)/-y; return uFogP.x*min(a*I,9e3)+t*.000085;}
vec3 fogCol(vec3 rd){vec3 d=normalize(vec3(rd.x,max(rd.y,.0)*.6+.07,rd.z));return textureLod(uEnv,octE(d),4.5).rgb;}
float hgP(float mu,float g){return (1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.0795775;}
`;{let e=mn.prototype.computeBoundingSphere;mn.prototype.computeBoundingSphere=function(){let t=this.attributes.position;if(t&&!t.array&&!t.isGLBufferAttribute){this.boundingSphere=new Si(new H,50);return}return e.call(this)}}var es={},vt=(e,t)=>es[e]||={value:t};vt("uTime",0);vt("uNight",0);vt("uWet",0);vt("uFlow",0);vt("uCam",new H);vt("uSunDir",new H(0,1,0));vt("uSunCol",new H(3,3,3));vt("uWind",new pn(.8,.6,1,0));vt("uNoise",null);vt("uShadow",null);vt("uShN",8);vt("uCM",new pn(-2e3,-2300,1/3600,1/3300));var Y1=(...e)=>{let t=new ys(new Uint8Array(e),1,1);return t.needsUpdate=!0,t};vt("uCityMap",Y1(0,255,0,0));vt("uLampMap",Y1(0,0,0,0));vt("uShM",[new ye,new ye,new ye,new ye]);vt("uShW",new pn(24,70,200,620));vt("uShTexel",1/2048);vt("uShK",1);vt("uSkyLut",null);vt("uDomeA",null);vt("uDomeB",null);vt("uDomeK",0);vt("uSunVis",1);vt("uDust",0);vt("uMoonDir",new H(.5,.5,.3).normalize());vt("uRealSun",new H(0,1,0));vt("uEnv",null);vt("uFogP",new pn(.0011,.016,0,0));vt("uVol",null);vt("uRock",null);vt("uSoil",null);vt("uGroundCol",new H(.2,.17,.13));vt("uCover",.5);vt("uRain",0);vt("uHero",new H(0,-999,0));vt("uRes",new Wt(1,1));vt("uRX",new H);vt("uRY",new H);vt("uRZ",new H);vt("uVP",new ye);vt("uNF",new Wt(.1,9e3));vt("uFrame",0);vt("tG0",null);vt("tG1",null);vt("tG2",null);vt("tD",null);vt("tHalf",null);vt("tHdr",null);vt("tAmb",null);vt("uPlayer",new H);var Fw=new ho(-1,1,1,-1,0,1),Z1=new mn;Z1.setAttribute("position",new oe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var $3=new ro(Z1);$3.frustumCulled=!1;var Lr=`uniform sampler2D tD; uniform vec2 uNF,uRes; uniform vec3 uRX,uRY,uRZ; uniform mat4 uVP;
float linZ(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
vec3 rayAt(vec2 uv){vec2 n=uv*2.-1.;return uRZ+uRX*n.x+uRY*n.y;}
`;var Uw=bn+m0+x0+Lr+`uniform sampler2D tG1; uniform float uFrame; uniform vec2 uHRes; uniform float uAOq; out vec4 o;
void main(){ivec2 ip=ivec2(gl_FragCoord.xy)*2;float d=texelFetch(tD,ip,0).r;vec2 uv=(vec2(ip)+.5)/uRes;vec3 ray=rayAt(uv);float z=linZ(d);
 float rnd=ign(gl_FragCoord.xy+5.588238*mod(uFrame,64.));float rnd2=fract(rnd*7.13+.37);float ao=1.;vec3 V0=normalize(ray);
 if(d<1.){vec3 P=uCam+ray*z;vec3 N=texelFetch(tG1,ip,0).xyz;N=dot(N,N)>.01?normalize(N):vec3(0.,1.,0.);vec3 V=-V0;P+=N*z*.0012;
  float R=min(1.7,z*.35)+z*.004;float pr=clamp(R/z/length(uRY)*.5,.004,.16);vec3 X=normalize(uRX),Y=normalize(uRY);float vis=0.;
  for(int s=0;s<2;s++){float ph=(float(s)+rnd)*PI*.5;vec2 om=vec2(cos(ph),sin(ph));vec3 sd=X*om.x+Y*om.y;vec3 od=sd-V*dot(sd,V);vec3 ax=normalize(cross(sd,V));vec3 pn=N-ax*dot(N,ax);float pl=max(length(pn),1e-4);
   float cn=clamp(dot(pn,V)/pl,-1.,1.);float n=(dot(od,pn)>=0.?1.:-1.)*acos(cn);vec2 sv=vec2(om.x*uRes.y/uRes.x,om.y)*pr;
   for(int k=0;k<2;k++){float sg=float(k)*2.-1.;float ch=-1.;for(int j=0;j<4;j++){float f=(float(j)+rnd2)/4.;f=f*f+.012;vec2 su=uv+sv*sg*f;if(su.x<0.||su.y<0.||su.x>1.||su.y>1.)break;
      float sz=linZ(textureLod(tD,su,0.).r);vec3 D=uCam+rayAt(su)*sz-P;float l=length(D);float w=sat(1.6-l/R*1.3);ch=max(ch,mix(-1.,dot(D,V)/max(l,1e-4),w));}
     float h=n+clamp(sg*acos(clamp(ch,-1.,1.))-n,-PI*.5,PI*.5);vis+=pl*(cn+2.*h*sin(n)-cos(2.*h-n))*.25;}}
  ao=sat(vis*.5);ao=mix(1.,ao,smoothstep(420.,160.,z));}
 float T=min(d<1.?z*length(ray):900.,320.);float s=0.,w=0.;
 for(int i=0;i<12;i++){float f=(float(i)+rnd)/12.;float t=T*f*f;float ww=f*exp(-t*.006);s+=sunShadow1(uCam+V0*t)*ww;w+=ww;}
 o=vec4(ao,s/max(w,1e-4),min(z,6e4),1.);}`,zw=bn+m0+x0+g0+Xc+qc+Lr+`
uniform sampler2D tG0,tG1,tG2,tHalf,tAmb,tRefl; uniform float uFrame,uContact,uSSR; out vec4 o;
vec3 amb(vec3 n){vec3 q=n*n;return texelFetch(tAmb,ivec2(n.x>0.?0:1,0),0).rgb*q.x+texelFetch(tAmb,ivec2(n.y>0.?2:3,0),0).rgb*q.y+texelFetch(tAmb,ivec2(n.z>0.?4:5,0),0).rgb*q.z;}
float ggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
float vis(float nl,float nv,float a){float k=a*.5+.0001;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
void main(){ivec2 ip=ivec2(gl_FragCoord.xy);float d=texelFetch(tD,ip,0).r;vec3 ray=rayAt(vUv);float rl=length(ray);vec3 rd=ray/rl;float rnd=ign(gl_FragCoord.xy+5.588238*mod(uFrame,64.));
 vec3 c;float t;vec4 hf;
 {vec2 hp=gl_FragCoord.xy*.5-.5;ivec2 b=ivec2(floor(hp));vec2 f=fract(hp);float z=linZ(d);vec4 s=vec4(0.);float W=0.;ivec2 mx=ivec2(uRes*.5)-1;
  for(int i=0;i<4;i++){ivec2 of=ivec2(i&1,i>>1);vec4 h=texelFetch(tHalf,clamp(b+of,ivec2(0),mx),0);vec2 bw=mix(1.-f,f,vec2(of));float w=(bw.x*bw.y+.004)/(.002+abs(min(z,6e4)-h.b)/min(z,6e4));s+=h*w;W+=w;}hf=s/W;}
 if(d>=1.){t=60000.;c=skyFull(rd.y>.004?rd:normalize(vec3(rd.x,.004,rd.z)),rnd,true);}
 else{float z=linZ(d);t=z*rl;vec3 P=uCam+ray*z;vec4 g0=texelFetch(tG0,ip,0),g1=texelFetch(tG1,ip,0),g2=texelFetch(tG2,ip,0);
  vec3 alb=g0.rgb*g0.rgb,N=normalize(g1.xyz),V=-rd,L=uSunDir;float ro=clamp(g1.a,.05,1.),me=sat(fract(g2.a)/.9);float tr=g0.a;
  float nl=dot(N,L),nv=min(abs(dot(N,V))+1e-4,1.);
  float sh=0.;if(nl>0.||tr>.05){sh=sunShadow(P,N,rnd);if(uShN>7&&floor(g2.a+.01)==1.)sh=(sh+sunShadow(P,N,rnd+.5))*.5;/* things that drive have a short memory in the temporal filter: twice the looks, else half shade boils on them */sh*=cloudShadow(P);
   if(uContact>.5&&t<80.&&sh>.01){float len=.22+t*.012;vec3 q0=P+N*(.004+t*.0009);float oc=0.;for(int i=0;i<7;i++){vec3 q=q0+L*len*(float(i)+rnd+.15)/7.;vec4 h=uVP*vec4(q,1.);vec2 su=h.xy/h.w*.5+.5;if(su.x<0.||su.y<0.||su.x>1.||su.y>1.)break;float dz=h.w-linZ(textureLod(tD,su,0.).r);if(dz>.006+t*.0007&&dz<.26+t*.01){oc=1.;break;}}sh*=1.-oc*.8*smoothstep(80.,45.,t);}}
  float big=skyOpen(P,N);
  vec3 H=normalize(L+V);float a=ro*ro;vec3 F0=mix(vec3(.04),alb,me);float vh=sat(dot(V,H));vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  vec3 dif=alb*(1.-me);float wrap=tr>.05?sat((nl+.45)/1.45):sat(nl);
  vec3 dir=dif*wrap*(1.-F*.5);dir+=F*ggx(sat(dot(N,H)),a)*vis(sat(nl),nv,a)*sat(nl)*PI*.9;
  if(tr>.05){float bk=pow(sat(dot(rd,L)*.5+.5),5.)*1.5+.25;dir+=alb*vec3(1.15,1.05,.45)*tr*bk*sat(.55-nl*.55);}
  float ao=hf.r;vec3 aoc=pow(vec3(ao),mix(vec3(1.35),vec3(1.05,1.2,1.4),1.-luma(alb)));
  // light that comes back from sunlit walls and streets (warm), next to the light of the open sky
  vec3 lamp=lampLight(P,N)*uNight;vec3 bounce=uSunCol*vec3(.255,.205,.145)*(1.-big*.85)*(.62+.38*sat(1.-abs(N.y)))*(.7+.3*sat(N.y*.5+.5))*smoothstep(-.02,.3,uSunDir.y);
  vec3 am=amb(N)*mix(.30,1.,big)+bounce;vec3 A=dif*(am+lamp)*aoc;
  vec3 R=reflect(rd,N);float lod=ro*5.2;vec3 env=textureLod(uEnv,octE(R),lod).rgb;float so=sat(pow(nv+ao,exp2(-12.*ro-1.))-1.+ao);
  if(ro<.55&&t<260.){float hh;float hit=cityHit(P,R,hh);if(hit>0.){vec3 wall=vec3(.42,.35,.27)*(amb(-normalize(vec3(R.x,.01,R.z)))*.8+uSunCol*.22*sat(-dot(normalize(R.xz),normalize(uSunDir.xz))+.25))+uNight*vec3(1.,.62,.28)*(.05+.35*step(.72,hash12(floor(R.xz/max(length(R.xz),.01)*26.)+floor(R.y*22.))))*.6;env=mix(env,wall,smoothstep(.55,.35,ro)*smoothstep(1.02,.8,hh));}}
  if(uSSR>.5){vec4 rf=textureLod(tRefl,vUv,0.);env=mix(env,rf.rgb,rf.a);}
  vec3 Fa=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);A+=env*Fa*so*mix(.35,1.,big)*sat(1.15-ro*.45);
  c=uSunCol*dir*sh+A;
  c+=g2.rgb;}
 float od=fogOD(uCam,rd,d<1.?t:9000.);float T=exp(-od*(d<1.?1.:.62));float mu=dot(rd,uSunDir);vec3 fc=fogCol(rd)*(.62+.38*hf.g)+uSunCol*(hgP(mu,.72)*.9+.02)*hf.g;fc+=uNight*vec3(.050,.030,.016)*.55;c=c*T+fc*(1.-T);
 o=vec4(max(c,0.),1.);}`;var Ow=bn+Lr+`uniform sampler2D tG0,tG1,tG2; flat in vec4 vA; flat in vec4 vB; out vec4 o;
void main(){ivec2 ip=ivec2(gl_FragCoord.xy);float d=texelFetch(tD,ip,0).r;if(d>=1.)discard;vec3 ray=rayAt(gl_FragCoord.xy/uRes);vec3 P=uCam+ray*linZ(d);vec3 D=vA.xyz-P;float r2=dot(D,D);float R2=vA.w*vA.w;if(r2>R2)discard;
 vec4 g0=texelFetch(tG0,ip,0),g1=texelFetch(tG1,ip,0),g2=texelFetch(tG2,ip,0);vec3 alb=g0.rgb*g0.rgb,N=normalize(g1.xyz),L=D/sqrt(r2),V=-normalize(ray);float me=sat(fract(g2.a)/.9);float ro=clamp(g1.a,.12,1.);
 float w=sq(sat(1.-sq(r2/R2)))/(r2+.35);float nl=dot(N,L);vec3 H=normalize(L+V);float a=ro*ro,a2=a*a,nh=sat(dot(N,H)),dd=nh*nh*(a2-1.)+1.;float s=a2/(dd*dd)*.08;
 float df=sat(nl)+g0.a*.35*sat(-nl);if(vB.a>.5)df*=smoothstep(.30,.75,-L.y*-1.);
 o=vec4(vB.rgb*w*(alb*(1.-me)*df+mix(vec3(.05),alb,me)*s*sat(nl))*1.,0.);}`,Bw=bn+Lr+`uniform sampler2D tG1,tPrev; uniform mat4 uPVP; uniform float uFrame,uOff; out vec4 o;
void main(){ivec2 ip=ivec2(gl_FragCoord.xy)*2;float d=texelFetch(tD,ip,0).r;o=vec4(0.);if(d>=1.||uOff>.5)return;vec4 g1=texelFetch(tG1,ip,0);float ro=g1.a;if(ro>.40)return;vec2 uv=(vec2(ip)+.5)/uRes;vec3 ray=rayAt(uv);float z=linZ(d);if(z>160.)return;vec3 P=uCam+ray*z,V=normalize(ray),N=normalize(g1.xyz);
 float r1=ign(gl_FragCoord.xy+5.588238*mod(uFrame,64.)),r2=fract(r1*7.13+.37);vec3 T=normalize(cross(N,abs(N.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))),B=cross(N,T);float a=ro*ro*.8,ph=6.2831853*r2,ct=sqrt((1.-r1*.9)/(1.+(a*a-1.)*r1*.9)),st=sqrt(max(0.,1.-ct*ct));vec3 H=normalize(T*cos(ph)*st+B*sin(ph)*st+N*ct),R=reflect(V,H);if(dot(R,N)<.03)R=reflect(V,N);
 vec3 p=P+N*(.015+z*.0022),pp=p;float h=.07+z*.010,k=0.;p+=R*h*r2;vec2 su;for(int i=0;i<30;i++){pp=p;p+=R*h;h*=1.19;vec4 q=uVP*vec4(p,1.);if(q.w<.12)break;su=q.xy/q.w*.5+.5;if(su.x<0.||su.y<0.||su.x>1.||su.y>1.)break;float sz=linZ(textureLod(tD,su,0.).r);if(q.w>sz){if(q.w-sz>h*1.3+.18)continue;vec3 A=pp,C=p;for(int j=0;j<5;j++){vec3 m=(A+C)*.5;vec4 mq=uVP*vec4(m,1.);if(mq.w>linZ(textureLod(tD,mq.xy/mq.w*.5+.5,0.).r))C=m;else A=m;}p=C;k=1.;break;}}
 if(k<.5)return;vec4 b=uPVP*vec4(p,1.);vec2 hu=b.xy/b.w*.5+.5;if(b.w<=0.||hu.x<0.||hu.y<0.||hu.x>1.||hu.y>1.)return;vec2 e=smoothstep(vec2(0.),vec2(.09),su)*smoothstep(vec2(0.),vec2(.09),1.-su);o=vec4(min(textureLod(tPrev,hu,0.).rgb,vec3(24.)),e.x*e.y*smoothstep(.40,.26,ro)*smoothstep(160.,110.,z));}`,Vw=Lr+`uniform sampler2D tCur,tHist,tG2; uniform mat4 uPVP,uCVP; uniform vec3 uCam; uniform float uReset,uAl; out vec4 o;
vec3 yc(vec3 c){return vec3(.25*c.r+.5*c.g+.25*c.b,.5*c.r-.5*c.b,-.25*c.r+.5*c.g-.25*c.b);} vec3 cy(vec3 c){float t=c.x-c.z;return vec3(t+c.y,c.x+c.z,t-c.y);}
vec3 tm(vec3 c){return c/(1.+luma(c));} vec3 itm(vec3 c){return c/max(1.-luma(c),1e-3);}
vec3 cat(vec2 uv){vec2 p=uv*uRes,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2;vec2 t0=(c-1.)/uRes,t3=(c+2.)/uRes,t12=(c+w2/w12)/uRes;
 vec4 r=vec4(textureLod(tHist,vec2(t12.x,t0.y),0.).rgb,1.)*(w12.x*w0.y)+vec4(textureLod(tHist,vec2(t0.x,t12.y),0.).rgb,1.)*(w0.x*w12.y)+vec4(textureLod(tHist,t12,0.).rgb,1.)*(w12.x*w12.y)+vec4(textureLod(tHist,vec2(t3.x,t12.y),0.).rgb,1.)*(w3.x*w12.y)+vec4(textureLod(tHist,vec2(t12.x,t3.y),0.).rgb,1.)*(w12.x*w3.y);return max(r.rgb/r.a,0.);}
void main(){ivec2 ip=ivec2(gl_FragCoord.xy),mx=ivec2(uRes)-1;vec3 m1=vec3(0.),m2=vec3(0.),cur=vec3(0.);float dm=1.;ivec2 dp=ip;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 q=clamp(ip+ivec2(x,y),ivec2(0),mx);vec3 c=yc(tm(min(texelFetch(tCur,q,0).rgb,vec3(400.))));if(x==0&&y==0)cur=c;m1+=c;m2+=c*c;float d=texelFetch(tD,q,0).r;if(d<dm){dm=d;dp=q;}}
 m1/=9.;vec3 sd=sqrt(max(m2/9.-m1*m1,0.));float fl=floor(texelFetch(tG2,dp,0).a+.01);if(texelFetch(tD,dp,0).r>=1.)fl=0.;
 vec2 duv=(vec2(dp)+.5)/uRes;vec3 P=uCam+rayAt(duv)*min(linZ(dm),4e4);vec4 a=uCVP*vec4(P,1.),b=uPVP*vec4(P,1.);vec2 vel=a.xy/a.w*.5-b.xy/b.w*.5;if(fl>=2.)vel=vec2(0.);vec2 hu=vUv-vel;
 float al=.075;if(fl>=2.)al=.12;else if(fl>=1.)al=.3;float vl=length(vel*uRes);al=max(al,sat(vl*.012)*.18);al=1.-pow(1.-al,uAl);/* at 30 pictures a second the memory would last twice as long: smear */
 if(hu.x<0.||hu.y<0.||hu.x>1.||hu.y>1.||uReset>.5)al=1.;
 vec3 h=yc(tm(cat(hu)));float g=fl>=2.?1.2:fl>=1.?.9:max(mix(1.35,1.,sat(vl*.05)),mix(2.6,1.,sat(vl*1.6)));/* where the picture stands still the memory may be wider: thin railings, balconies and kerbs shimmered */vec3 lo=m1-sd*g,hi=m1+sd*g;vec3 ce=.5*(lo+hi),ex=.5*(hi-lo)+1e-5;vec3 v=h-ce,vu=abs(v/ex);float mu=max(vu.x,max(vu.y,vu.z));if(mu>1.)h=ce+v/mu;
 o=vec4(itm(max(cy(mix(h,cur,al)),0.)),1.);}`;var Gw=Lr+`uniform sampler2D tS; uniform vec4 uDof; uniform float uFrame; out vec4 o; // focus, range, max px, tilt
float coc(float z,vec2 uv){float c=sat((abs(z-uDof.x)-uDof.y)/(uDof.x*.9+uDof.y));return c*uDof.z;}
void main(){float z=linZ(textureLod(tD,vUv,0.).r);float r=coc(z,vUv);vec3 c=textureLod(tS,vUv,0.).rgb;float w=1.;float a0=ign(gl_FragCoord.xy)*6.283;
 for(int i=1;i<30;i++){float f=sqrt(float(i)/30.);float a=float(i)*2.39996+a0;vec2 q=vUv+vec2(cos(a),sin(a))*f*uDof.z/uRes;float zz=linZ(textureLod(tD,q,0.).r);float rr=coc(zz,q);if(zz>z)rr=min(rr,r*1.6);float k=smoothstep(f*uDof.z-1.,f*uDof.z+1.,max(rr,.0));vec3 s=min(textureLod(tS,q,0.).rgb,vec3(40.));k*=1.+luma(s)*.4;c+=s*k;w+=k;}
 o=vec4(c/w,1.);}`,Hw=bn+`uniform sampler2D tS,tBloom,tExp,tMask; uniform vec2 uOut,uSrc; uniform float uSharp,uFade,uExpK,uSat,uVig,uFrame; uniform vec3 uMaskCol; uniform float uMaskOn; out vec4 o;
vec3 aces(vec3 v){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=A*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return sat(B*(a/b));}
vec3 tl(vec3 c){return c/(1.+luma(c));} vec3 it(vec3 c){return c/max(1.-luma(c),1e-3);}
void main(){vec2 px=1./uSrc;vec3 c=textureLod(tS,vUv,0.).rgb;
 vec3 a=tl(textureLod(tS,vUv+vec2(px.x,0.),0.).rgb),b=tl(textureLod(tS,vUv-vec2(px.x,0.),0.).rgb),d=tl(textureLod(tS,vUv+vec2(0.,px.y),0.).rgb),e=tl(textureLod(tS,vUv-vec2(0.,px.y),0.).rgb),k=tl(c);
 vec3 mn=min(min(a,b),min(d,min(e,k))),mx=max(max(a,b),max(d,max(e,k)));vec3 sh=k+(k*4.-a-b-d-e)*uSharp;c=it(clamp(sh,mn-(mx-mn)*.12,mx+(mx-mn)*.12));c=max(c,0.);
 vec3 bl=textureLod(tBloom,vUv,0.).rgb;c=mix(c,bl,.055+.05*uNight);
 float ex=textureLod(tExp,vec2(.5),0.).r*uExpK;c*=ex;
 vec2 q=vUv-.5;float vg=1.-dot(q,q)*uVig;c*=vg;
 c=aces(c*1.28);
 float l=luma(c);c=mix(vec3(l),c,uSat);c=mix(c,c*c*(3.-2.*c),.12);c=mix(c*vec3(.965,1.,1.05),c*vec3(1.035,1.,.955),smoothstep(.05,.75,l));
 c=pow(max(c,0.),vec3(1./2.2));
 if(uMaskOn>.5){float m=textureLod(tMask,vUv,0.).r,s=0.;for(int i=0;i<12;i++){float g=float(i)*.5236;s=max(s,textureLod(tMask,vUv+vec2(cos(g),sin(g))*2.4/uOut,0.).r);}float ed=sat(s-m);c=mix(c,uMaskCol,ed*.95);c=mix(c,uMaskCol,m*.07);}
 c*=uFade;c+=(hash12(gl_FragCoord.xy+mod(uFrame,61.)*3.7)-.5)/255.;o=vec4(c,1.);}`;var Ww=q1+"uniform vec3 uRealSun; out vec4 o; void main(){float az=(vUv.x-.5)*2.*PI;float v=vUv.y*2.-1.;float e=sign(v)*v*v*PI*.5;vec3 d=vec3(sin(az)*cos(e),sin(e),cos(az)*cos(e));o=vec4(atmosphere(d,uRealSun),1.);}",Xw=bn+g0+Xc+"uniform vec3 uGroundCol; out vec4 o; void main(){vec3 d=octD(vUv);vec3 c;if(d.y>0.){c=skyFull(d,.5,false);}else{vec3 h=skyFull(normalize(vec3(d.x,.02,d.z)),.5,false);c=mix(h*.8,uGroundCol,smoothstep(.0,-.28,d.y));}o=vec4(min(c,vec3(60.)),1.);}";var qw=bn+g0+`uniform sampler3D uVol; uniform float uCover; uniform vec4 uTile; uniform vec3 uAmbTop,uSunHi; uniform float uDs,uSeed; out vec4 o;
const float R=300000.,H0=1100.,H1=2700.;
float hgP2(float mu,float g){return (1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.0795775;}
float shell(vec3 d,float h){float b=R*d.y;return -b+sqrt(b*b+2.*R*h+h*h);}
float dens(vec3 p,bool hi){float r=length(vec2(p.x,p.z));float alt=p.y+dot(p.xz,p.xz)/(2.*R);float h=(alt-H0)/(H1-H0);if(h<0.||h>1.)return 0.;vec3 q=p+vec3(uTime*7.,0.,uTime*2.5);
 float w=textureLod(uNoise,q.xz/21000.,0.).r*.62+textureLod(uNoise,q.xz/6900.+.4,0.).r*.38;w-=.20*h*h;float cov=smoothstep(.63-uCover*.36,.80-uCover*.18,w);if(cov<.01)return 0.;
 vec4 n=textureLod(uVol,q/vec3(2600.,2100.,2600.),0.);float sh=n.r*.72+n.g*.28;float prof=smoothstep(0.,.09,h)*smoothstep(1.,.25+.5*w,h);float dd=sat((sh*prof-(1.-cov*.88))/.30);if(dd<=0.||!hi)return dd;
 vec4 m=textureLod(uVol,q/vec3(610.,520.,610.),0.);float er=m.g*.6+m.b*.4;return sat(dd-er*.42*(1.-dd));}
void main(){vec2 uv=gl_FragCoord.xy/uDs;vec3 rd=hemiD(uv);if(rd.y<.012){rd=normalize(vec3(rd.x,.012,rd.z));}
 float t0=shell(rd,H0),t1=shell(rd,H1);float st=(t1-t0)/46.,t=t0;float rn=fract(ign(gl_FragCoord.xy)+uSeed);float T=1.;vec3 S=vec3(0.);float mu=dot(rd,uSunDir);float ph=mix(hgP2(mu,.72),hgP2(mu,-.2),.42);float wd=0.,wt=0.;st=min(st,190.+t0*.012);t+=st*rn;
 for(int i=0;i<92;i++){if(t>t1)break;vec3 p=rd*t;float d=dens(p,true);if(d<=.004){t+=st*1.7;continue;}{float od=0.;for(int j=1;j<=4;j++){od+=dens(p+uSunDir*float(j*j)*46.,false)*float(2*j-1)*46.;}
   float alt=p.y+dot(p.xz,p.xz)/(2.*R);float h=sat((alt-H0)/(H1-H0));float be=max(exp(-od*.014),.55*exp(-od*.0035));float pw=1.-exp(-d*st*.03-.25);vec3 L=uSunHi*(be*ph*pw*9.)+uAmbTop*(.42+.75*h);
   float a=1.-exp(-d*st*.016);S+=T*a*L;T*=1.-a;wd+=t*a;wt+=a;if(T<.01)break;}t+=st*.9;}
 float D=wt>0.?wd/wt:t0;float hz=1.-exp(-D/26000.);vec3 sk=skyLut(rd);S=mix(S,sk*(1.-T),hz);o=vec4(S,T);}`;var Yc=`float h2(vec2 p,float P){p=mod(p,P);return hash12(p+.37);} vec2 g2(vec2 p,float P){float a=h2(p,P)*6.2831853;return vec2(cos(a),sin(a));}
float pn(vec2 p,float P){vec2 i=floor(p),f=fract(p),w=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(dot(g2(i,P),f),dot(g2(i+vec2(1.,0.),P),f-vec2(1.,0.)),w.x),mix(dot(g2(i+vec2(0.,1.),P),f-vec2(0.,1.)),dot(g2(i+1.,P),f-1.),w.x),w.y);}
float fb(vec2 p,float P,int o){float s=0.,a=.5;for(int i=0;i<o;i++){s+=a*pn(p,P);p*=2.;P*=2.;a*=.5;}return s;}
vec3 wo(vec2 p,float P){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 c=mod(i+g,P);vec2 o=hash22(c+.5);float d=length(g+o-f);if(d<a){b=a;a=d;id=hash12(c+3.1);}else if(d<b)b=d;}return vec3(a,b,id);}
`,Yw=Yc+"out vec4 o; void main(){float a=fb(vUv*8.,8.,7);float w=wo(vUv*16.,16.).x*.62+wo(vUv*37.,37.).x*.25+wo(vUv*80.,80.).x*.13;float c=fb(vUv*32.+3.,32.,4);o=vec4(a*.86+.5,w*1.05,c*.9+.5,hash12(gl_FragCoord.xy));}",Zw=Yc+`out vec4 o; void main(){vec2 p=vUv;vec2 w=vec2(fb(p*6.,6.,4),fb(p*6.+7.,6.,4))*.11;vec3 a=wo((p+w)*7.,7.),b=wo((p+w*1.6)*19.,19.);float cr=smoothstep(.0,.11,a.y-a.x),cr2=smoothstep(.0,.16,b.y-b.x);
 float h=.42+a.z*.26+fb(p*10.,10.,6)*.42;h*=mix(.80,1.,cr);h*=mix(.9,1.,cr2);h+=.06*b.z;h+=abs(fb(p*5.+2.,5.,6))*.32;o=vec4(h,cr*cr2,a.z,1.);}`,Kw=Yc+"out vec4 o; void main(){vec2 p=vUv;vec3 a=wo(p*22.+fb(p*8.,8.,3)*.6,22.),b=wo(p*51.,51.);float peb=smoothstep(.46,.12,a.x)*step(.55,a.z);float peb2=smoothstep(.42,.1,b.x)*step(.5,b.z);float s=fb(p*12.,12.,7)*.5+.5;float h=s*.42+peb*.45+peb2*.2;o=vec4(h,max(peb,peb2*.7),a.z,1.);}";var K1=`
vec3 towerGlow(float y){float t=y*.0034-uTime*.022;vec3 c=.5+.5*cos(6.2832*(t+vec3(.0,.34,.67)));c=c*c*(1.6-.6*c);float w=.70+.30*sin(y*.085-uTime*1.15);return c*w+vec3(.035,.02,.05);}
float an2(vec3 n){return abs(n.y);}
float boxAA(float d,float w){return clamp(d/max(w,1e-4)+.5,0.,1.);}
// Leaf shaped lattice of the Cairo Tower. q = (cells around, rows up); half rib width h in cells. Returns 1 on a rib
float leafRib(vec2 q,float h,vec2 dq){float f=fract(q.y),s=.5*(floor(q.y)+f-.62*sin(6.2832*f)/6.2832);float a=abs(fract(q.x-s+.5)-.5),b=abs(fract(q.x+s+.5)-.5);float w=dq.x+dq.y*.5;float r=max(boxAA(h-a,w),boxAA(h-b,w));return mix(r,min(1.,h*3.6),smoothstep(.45,1.1,w));}
float gly(vec2 q,float h){vec2 p=q-.5;float k=floor(h*9.);if(k<1.)return length(p)-.30;if(k<2.)return max(abs(p.x)-.36,abs(abs(p.y-.05*sin(p.x*26.))-.10)-.045);if(k<3.)return max(abs(p.x)-.07-.10*smoothstep(-.3,.35,p.y),abs(p.y)-.38);if(k<4.)return max(abs(p.x)*.9+p.y*.52-.17,-p.y-.33);if(k<5.)return abs(length(p*vec2(.8,1.5))-.26)-.055;if(k<6.)return max(abs(p.x)-.34,abs(p.y)-.30)-.0*p.x-step(.0,p.y)*step(.0,p.x)*.0;if(k<7.)return min(max(abs(p.x)-.36,abs(p.y+.25)-.07),max(abs(p.x+.1)-.08,abs(p.y)-.33));if(k<8.)return min(length(p-vec2(0.,.17))-.15,max(abs(p.x)-.055,abs(p.y+.1)-.27));return max(abs(length(p)-.27)-.06,-p.y-.02);}
void lsurf(int k,vec3 p,vec3 w,vec3 ng,vec4 col,vec3 mt,vec2 uv0,vec2 dU,vec2 uv,float dist,float n1,float n2,float n3,float near,float up,inout vec3 N,inout vec3 al,inout float ro,inout float me,inout vec3 em,inout float tr){
 float st=smoothstep(.48,.74,textureLod(uNoise,vec2(uv.x*.32,uv.y*.028),0.).r)*(1.-up);
 if(k==40){ // window: uv0 = number + u, v; rough byte = panes across, metal byte = panes up, glow = share of lit rooms
  float sd=floor(uv0.x);vec2 q=vec2(fract(uv0.x),uv0.y);float h=hash11(sd*.7317+.17),h2=hash11(sd*1.371+3.1),h3=hash11(sd*2.113+7.7);
  vec2 n=max(vec2(1.),floor(mt.xy*255.+.5)),f=.5-abs(fract(q*n)-.5);vec2 dd=dU*n;float fr=max(boxAA(.05-f.x,dd.x),boxAA(.05-f.y,dd.y));fr=mix(fr,.22,smoothstep(.4,1.2,max(dd.x,dd.y)));
  float cu=step(h2,.62)*smoothstep(-.015,.015,abs(q.x-.5)-.5+.10+.40*h3),bl=step(.80,h2)*step(1.-q.y,.25+.6*h3),cv=max(cu,bl);
  vec3 cc=mix(vec3(.46,.40,.31),vec3(.32,.20,.13),step(.62,h))*(.85+.22*sin(q.x*64.)*near);vec3 g=mix(vec3(.016,.021,.024),cc*.5,cv*.75);
  float lit=step(1.-col.a,h);vec3 lc=mix(vec3(1.,.58,.25),vec3(.78,.90,1.),step(.80,h3));em=uNight*lit*lc*(.35+.75*h2)*mix(.45+.9*sq(q.y),.62,cv)*(1.-fr);
  al=mix(g,al*(.8+.3*n1),fr);ro=mix(.07,.6,fr);me=0.;}
 else if(k==41){ // a whole wall of windows painted on one face: uv0 = (bays, floors); rough, metal = window width and height as a share of the bay
  vec2 c=floor(uv0),f=.5*mt.xy-abs(fract(uv0)-.5);float h=hash12(c+.5),h2=hash12(c+31.7);float wi=boxAA(f.x,dU.x)*boxAA(f.y,dU.y);wi=mix(wi,mt.x*mt.y,smoothstep(.5,1.3,max(dU.x,dU.y)));
  al*=.88+.24*n1;al*=1.-.28*st;float lit=step(1.-col.a,h);em=uNight*lit*wi*mix(vec3(1.,.58,.25),vec3(.78,.90,1.),step(.80,h2))*(.30+.7*h2);
  float sh=sat((fract(uv0.y)-.5+.5*mt.y)/max(mt.y,.01));vec3 g=mix(vec3(.030,.036,.040),vec3(.24,.20,.15),step(.62,h2)*.45)*mix(1.25,.55,smoothstep(.55,1.,sh));al=mix(al,g,wi);ro=mix(.86,.16,wi);me=0.;}
 else if(k==42||k==43){ // Cairo Tower: 42 = lattice painted on the far model, 43 = near ribs and core. glow = how much of the coloured light the part gets
  al*=.84+.26*n1;al*=1.-.22*st;float r=1.;vec3 b=al;if(k==42){r=leafRib(uv0,mt.x,dU);al*=mix(.17,1.,r);ro=.9;me=0.;}
  em=uNight*towerGlow(p.y)*(k==42?b*mix(.24,1.,r)*(col.a*2.2):al*col.a*2.2);}
 else if(k==44){ // glass mosaic: small tiles in big soft figures
  vec2 q=uv/.055,i=floor(q);vec2 f=abs(fract(q)-.5);float id=hash12(i);vec2 c=vec2(sin(i.x*.045),fract(i.y*.0125)*6.28);float g=.5+.22*c.x*sin(c.y)+.16*sin(i.x*.11+2.*sin(i.y*.06))+.10*sin(i.y*.19)+.06*id;float s=fract(g*1.9);
  vec3 a=s<.18?vec3(.55,.36,.08):s<.36?vec3(.03,.22,.26):s<.52?vec3(.62,.52,.34):s<.68?vec3(.03,.09,.26):s<.84?vec3(.40,.09,.04):vec3(.09,.25,.12);a*=.6+.8*id;
  float jo=max(smoothstep(.42,.47,f.x),smoothstep(.42,.47,f.y))*smoothstep(26.,8.,dist);al=mix(a,vec3(.22,.19,.15),jo);ro=mix(.18,.8,jo);me=s<.18?.7:0.;em=al*uNight*col.a;}
 else if(k==45){ // coloured tile band with signs that look like old writing
  vec2 q=uv0,i=floor(q);float h=hash12(i+3.),h2=hash12(i+17.3);vec2 f=fract(q);float d=gly(f,h);float aa=max(dU.x,dU.y);float g=boxAA(-d,aa);vec3 bg=h2<.42?al:h2<.62?vec3(.05,.24,.30):h2<.80?vec3(.50,.30,.07):vec3(.42,.36,.24);vec3 fg=h2<.42?(h<.5?vec3(.04,.16,.30):vec3(.45,.11,.05)):vec3(.62,.54,.38);al=mix(bg,fg,mix(g,.4,smoothstep(.4,1.2,aa)))*(.8+.3*n2);vec2 jf=.5-abs(f-.5);al*=1.-.5*boxAA(.02-min(jf.x,jf.y),aa)*step(aa,.3);ro=.35;me=0.;em=al*uNight*col.a;}
 else if(k==46){ // flag of Egypt: uv0 = 0..1 over the cloth
  float y=uv0.y;al=y>.6667?vec3(.55,.012,.02):y>.3333?vec3(.82,.80,.76):vec3(.012);vec2 e=(uv0-.5)*vec2(1.5,1.);float g=max(length(e*vec2(1.,.72))-.075,0.);g=min(g,max(abs(e.x)-.10+abs(e.y+.0)*.6,abs(e.y)-.06));if(g<.004)al=vec3(.52,.33,.06);al*=.85+.3*n1;ro=.85;tr=.35;me=0.;em=al*uNight*.05;}
 else if(k==47){ // water in a basin
  vec2 q=w.xz;float t=uTime;float a=textureLod(uNoise,q*.23+t*vec2(.021,.013),0.).r-textureLod(uNoise,q*.23+vec2(.02,0.)+t*vec2(.021,.013),0.).r,b=textureLod(uNoise,q*.31-t*vec2(.017,.024),0.).b-textureLod(uNoise,q*.31+vec2(0.,.02)-t*vec2(.017,.024),0.).b;N=normalize(vec3(a*1.4,1.,b*1.4));al=mix(vec3(.018,.050,.052),vec3(.05,.12,.12),n1*.5);ro=.05;me=0.;em=uNight*col.a*vec3(.02,.16,.20)*(.6+.8*n1);}
 else if(k==48){ // jets of a fountain: streaks that run up and fall
  float s=textureLod(uNoise,vec2(uv0.x*.9+.13,uv0.y*.35-uTime*.55),0.).r,s2=textureLod(uNoise,vec2(uv0.x*2.7,uv0.y*1.1-uTime*1.3),0.).b;if(s*.6+s2*.5<.44+.26*uv0.y)discard;al=vec3(.80,.84,.86);ro=.4;me=0.;tr=.7;em=uNight*col.a*vec3(.45,.75,.95)*(1.-.6*uv0.y);}
 else if(k==49){ // turned-wood or stone screen with holes, uv0 in cells
  vec2 f=fract(uv0)-.5;float o=max(max(abs(f.x),abs(f.y)),(abs(f.x)+abs(f.y))*.7071);float hole=.36-o;float aa=max(dU.x,dU.y);if(aa<.35){if(hole>0.)discard;}else al*=.45;al*=.82+.3*n1;}
 else if(k==50){ // courses of light and red stone. rough = height of a course / 2 m, metal = strength of the second colour
  float H=max(mt.x*2.,.05);float c=uv.y/H;float d=fwidth(c);float s=clamp((abs(fract(c*.5)-.5)-.25)/max(d,.001)+.5,0.,1.);s=mix(s,.5,smoothstep(.4,1.,d));vec3 b=vec3(.36,.145,.085);al=mix(al,b,s*mt.y*step(ng.y,.5));al*=.84+.28*n1;al*=1.-.28*st;float jo=smoothstep(.5-.03-d,.5-.01,abs(fract(c)-.5))*step(d,.2);al*=1.-.3*jo;al=mix(al,vec3(.46,.38,.26),up*.35);ro=.86;me=0.;}
 else if(k==51){ // neat rows of hedge or flowers seen from above and the side
  al*=.45+1.*n2;float fl=smoothstep(.62,.70,textureLod(uNoise,uv*1.7+.21,0.).b);al=mix(al,mix(vec3(.55,.05,.09),vec3(.75,.45,.05),step(.5,n1)),fl*mt.y*near);tr=.5;ro=.8;me=0.;}
 else if(k==52){ // old bronze statue: dark, brown where hands and rain polish it, green streaks that run down
  float a=textureLod(uNoise,vec2(uv.x*.9+p.y*.1,uv.y*.10+.3),0.).r,b=textureLod(uNoise,p.xz*.7+p.y*.5,0.).r;float g=smoothstep(.50,.70,a*.65+b*.38)*(.45+.55*up)+.35*smoothstep(.1,.9,up);al=mix(al*(.75+.5*n2),vec3(.105,.165,.125)*(.8+.5*n2),g*.62);me=mix(.75,.15,g);ro=mix(.40,.72,g)+.12*(n2-.5);}
 else if(k==53){ // granite with a fine grain, cut in big blocks
  float g=textureLod(uNoise,uv*2.3,0.).b,g2=textureLod(uNoise,uv*5.1+.4,0.).b;float gr=mix(.5,smoothstep(.34,.66,g*.6+g2*.4),near);al*=.80+.30*gr+.14*(n1-.5);al*=1.-.26*st;vec2 q=vec2(uv.x/1.9+.37*floor(uv.y/.95),uv.y/.95),f=abs(fract(q)-.5);float jo=max(smoothstep(.5-.006,.5-.002,f.x),smoothstep(.5-.012,.5-.004,f.y))*step(an2(ng),.5)*smoothstep(60.,20.,dist);al*=1.-.34*jo;al=mix(al,vec3(.42,.34,.23),up*.18);ro+=.10*(n1-.5);me=0.;}
 else if(k==54){ // red granite with cut signs in upright lines: uv0 = (0..1 across the face, rows)
  float g0=textureLod(uNoise,uv*2.3,0.).b,g2=textureLod(uNoise,uv*5.1+.4,0.).b;al*=.80+.30*mix(.5,smoothstep(.34,.66,g0*.6+g2*.4),near)+.16*(n1-.5);al*=1.-.24*st;float fx=fract(uv0.x);float lane=floor(fx*3.);vec2 q=vec2(fract(fx*3.),fract(uv0.y*(lane==1.?1.:1.35)));float row=floor(uv0.y*(lane==1.?1.:1.35));float h=hash12(vec2(lane+3.*floor(uv0.x/7.),row));float d=gly((q-.5)*vec2(1.12,1.12)+.5,h);float aa=max(dU.x*3.,dU.y*1.2);float c=boxAA(-d-.02,aa*1.2);float ln=boxAA(.012-abs(fx*3.-floor(fx*3.+.5))*.33,dU.x)*step(.06,fx)*step(fx,.94);float ed=step(.05,fx)*step(fx,.95);float k0=max(c,ln)*ed;k0=mix(k0,.32,smoothstep(.35,1.1,aa));al*=1.-.46*k0;ro=mix(ro,.8,k0);float seam=smoothstep(.03,.0,abs(p.y-9.1-.35*sin(p.x*2.+p.z*3.)))+smoothstep(.03,.0,abs(p.y-13.6+.3*sin(p.x*3.-p.z*2.)));al*=1.-.35*sat(seam)*near;me=0.;em=al*uNight*col.a*vec3(1.,.72,.42)*mix(1.1,.30,sat((p.y-3.)/16.));}
}
`,J1="em+=al*uNight*uv0.x*mix(vec3(1.,.66,.34),vec3(.82,.92,1.),uv0.y)*(.72+.28*sat(.5-N.y))*(1.-me*.6);";var Zc="layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; layout(location=2) out vec4 o2;";es.uSigns||={value:null};var Kc=`
uniform sampler2D uRock,uSoil,uSigns; uniform float uFrame;
vec2 planar(vec3 p,vec3 n){vec3 a=abs(n);return a.y>a.x&&a.y>a.z?p.xz:a.x>a.z?vec2(p.z,p.y):vec2(p.x,p.y);}
vec3 detailN(vec3 N,vec3 ng,vec2 d){vec3 a=abs(ng);vec3 t=a.y>a.x&&a.y>a.z?vec3(d.x,0.,d.y):a.x>a.z?vec3(0.,d.y,d.x):vec3(d.x,d.y,0.);return normalize(N+t);}
${K1}// ng = geometric normal in the frame of p. col = sqrt colour + glow. mt = rough, metal, kind
void surf(vec3 p,vec3 w,vec3 ng,float edge,vec4 col,vec3 mt,vec2 uv0,float dist,inout vec3 N,out vec3 al,out float ro,out float me,out vec3 em,out float tr){
 al=col.rgb*col.rgb;ro=mt.x;me=mt.y;em=vec3(0.);tr=0.;int k=int(mt.z+.5);bool fl=k>=64&&k<128;if(fl)k-=64;vec2 dU=fwidth(uv0);vec3 an=abs(ng);vec2 uv=planar(p,ng);float near=smoothstep(70.,18.,dist);
 float n1=textureLod(uNoise,uv*.21+p.y*.013,0.).r,n2=textureLod(uNoise,uv*.93+.3,0.).b,n3=textureLod(uNoise,uv*.045+.7,0.).r;
 float up=smoothstep(.5,.9,ng.y);
 if(k==0){al*=.93+.14*n1;float dust=up*.45+smoothstep(1.2,.0,p.y)*.35*smoothstep(.3,.6,n1);al=mix(al,vec3(.42,.34,.23),dust*.55);ro=mix(ro,.75,dust*.7);float chip=smoothstep(.62,.52,n2+(1.-edge)*.55-.06*n1)*near;al=mix(al,al*.55+.05,chip*.6);}
 else if(k==1||k==21||k==17){ro+=.16*(n1-.45);al*=.8+.36*n1;if(k==1){float ru=smoothstep(.62,.76,n3*.6+n2*.45)*.45;al=mix(al,vec3(.17,.085,.04),ru);me*=1.-ru*.7;ro=mix(ro,.8,ru);}if(k==21){float pa=smoothstep(.42,.66,n1*.6+n3*.5)*(.35+.65*up);al=mix(al,vec3(.12,.21,.17),pa*.75);me*=1.-pa*.6;ro=mix(ro,.7,pa);}al=mix(al,vec3(.42,.34,.23),up*.18);}
 else if(k==2){al*=.7+.6*n2;}
 else if(k==3){vec4 r=texture(uRock,uv*.17);al*=.78+.34*n1+.12*n2;al*=mix(1.,.80,smoothstep(.55,.7,n3));N=detailN(N,ng,(r.xy-.5)*.16);if(an.y<.5){float st=smoothstep(.50,.74,textureLod(uNoise,vec2(uv.x*.55,uv.y*.035),0.).r);al*=1.-.30*st;}}
 else if(k==4){float H=.42;float row=floor(uv.y/H);vec2 q=vec2(uv.x/(.95)+hash11(row)*.7,uv.y/H);vec2 f=abs(fract(q)-.5);float aa=.006+dist*.0011;float jo=max(smoothstep(.5-.012-aa,.5-.004,f.x),smoothstep(.5-.028-aa*2.,.5-.008,f.y))*smoothstep(150.,40.,dist)*step(an.y,.5);float id=hash12(floor(q));al*=.86+.22*id*near+.10*(1.-near);al*=.84+.30*n1;al*=1.-.38*jo;float st=smoothstep(.50,.76,textureLod(uNoise,vec2(uv.x*.35,uv.y*.03+.2),0.).r)*(1.-up);al*=1.-.30*st;vec4 r=texture(uRock,uv*.31);N=detailN(N,ng,(r.xy-.5)*.22*near);al=mix(al,vec3(.46,.38,.26),up*.35);}
 else if(k==5){al*=.86+.26*n1;float st=smoothstep(.48,.74,textureLod(uNoise,vec2(uv.x*.42,uv.y*.032),0.).r)*(1.-up);al*=1.-.34*st;float fl=smoothstep(.70,.735,n3*.55+n2*.35+n1*.15)*near;al=mix(al,vec3(.36,.31,.25),fl*.8);al=mix(al,al*vec3(.62,.55,.47),smoothstep(1.6,.0,p.y)*smoothstep(.35,.6,n1)*.55);al=mix(al,vec3(.46,.38,.26),up*.4);vec4 r=texture(uRock,uv*.55);N=detailN(N,ng,(r.xy-.5)*.09*near);}
 else if(k==6){vec2 q=vec2(uv.x*4.,uv.y*13.);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5);float fad=smoothstep(60.,16.,dist);float jo=max(smoothstep(.45,.49,f.x),smoothstep(.36,.46,f.y))*fad;float id=hash12(floor(q));al*=mix(.86,.62+.6*id,fad);al=mix(al,vec3(.36,.31,.25),max(jo,(1.-fad)*.22)*.85);al*=.75+.45*n1;al=mix(al,vec3(.46,.38,.26),up*.4);}
 else if(k==7){vec3 V=normalize(uCam-w);ro=.06;vec2 cell=floor(vec2(uv.x/1.6,p.y/3.2));float h=hash12(cell+floor(p.x*.03));float cur=smoothstep(.30,.36,fract(uv.x/1.6+h*.3))*step(.35,h);al=mix(al*.7,vec3(.42,.36,.27),cur*.35*step(.4,h));float lit=step(.62,fract(h*7.31+.11));em=uNight*lit*mix(vec3(1.,.62,.28),vec3(.85,.92,1.),step(.86,h))*(.35+.75*h)*(.55+.45*cur);al=mix(al,vec3(.42,.34,.23),.10+.12*n1);}
 else if(k==8){em=al*al*mix(.10,7.5,uNight);ro=.35;}
 else if(k==9){em=al*al*(1.1+5.5*uNight)*(.3+col.a);ro=.35;}
 else if(k==10){vec4 r=texture(uSoil,uv*.13);al*=.70+.5*n1;al=mix(al,vec3(.30,.26,.20),smoothstep(.55,.72,n3)*.55);al*=.86+.28*r.z;N=detailN(N,ng,(r.xy-.5)*.30*near);}
 else if(k==11){vec2 q=uv/.4;vec2 f=abs(fract(q)-.5);float aa=.02+dist*.004;float jo=smoothstep(.5-.03-aa,.5-.01,max(f.x,f.y))*smoothstep(45.,14.,dist);float id=hash12(floor(q));al*=mix(.95,.82+.3*id,near);al*=1.-.35*jo;al*=.80+.36*n1;}
 else if(k==12){float g=textureLod(uNoise,vec2(uv.x*2.6,uv.y*.17),0.).r;al*=.55+.85*g;float pl=smoothstep(.47,.5,abs(fract(uv.x*4.)-.5))*near;al*=1.-.55*pl;}
 else if(k==13){float s=smoothstep(.485,.5,abs(fract(uv.x*.5)-.5));al*=.88+.24*n1-.12*s;tr=.35;}
 else if(k==14){vec2 g=abs(fract(uv*(dist<22.?7.:3.5))-.5);if(max(g.x,g.y)<.36&&dist<70.)discard;}
 else if(k==15){al*=.55+.9*n2;al*=vec3(1.05,1.,.8);tr=.6;ro=.75;}
 else if(k==16||k==19){float v=abs(textureLod(uNoise,uv*.12+n1*.12,0.).r-.5)*7.;if(k==16)al*=mix(.72,1.,smoothstep(.0,.35,v));else al*=.6+.9*smoothstep(.35,.7,textureLod(uNoise,uv*3.1,0.).b);ro+=.12*n1;al=mix(al,vec3(.42,.34,.23),up*.2);}
 else if(k==18){vec4 s=texture(uSigns,uv0);al=s.rgb*s.rgb;em=al*(col.a*uNight*5.);al*=.75+.25*n1;ro=.5;if(s.a<.35)discard;}
 else if(k==20){tr=.25;al*=.95+.1*n1;}
 else if(k==23){al*=.55+.8*n1+.3*(n2-.5);al=mix(al,vec3(.23,.18,.09),smoothstep(.52,.70,n3)*.65);tr=.3;}
 else if(k==24){vec4 r=texture(uSoil,uv*.21);al*=.62+.62*r.z*.7+.35*n1;N=detailN(N,ng,(r.xy-.5)*.6*near);}
 else if(k==25){float s=fract(uv.y*11.);float fad=smoothstep(45.,12.,dist);al*=mix(.72,.45+.75*smoothstep(.1,.5,s),fad);if(an.y<.5)N=normalize(N+vec3(0.,(s-.4)*.9*fad,0.));al*=.85+.3*n1;}
 else if(k>=40)lsurf(k,p,w,ng,col,mt,uv0,dU,uv,dist,n1,n2,n3,near,up,N,al,ro,me,em,tr);
 if(fl){${J1}}
 if(uWet>0.&&k<7){al*=1.-.3*uWet;ro=mix(ro,.2,uWet*.6*up);}
}`,t8=bn+`in vec3 position; in vec4 aN,aC,aM; in vec2 aU; uniform mat4 modelMatrix,viewMatrix,projectionMatrix; out vec3 vP,vW,vN; flat out vec3 vNo; out float vE; out vec4 vC; flat out vec3 vM; out vec2 vU;
void main(){vP=position;vNo=aN.xyz;vN=mat3(modelMatrix)*aN.xyz;vE=max(aN.w,0.);vC=aC;vM=vec3(aM.x/255.,aM.y/255.,aM.z);vU=aU;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,e8=bn+Kc+"in vec3 vP,vW,vN; flat in vec3 vNo; in float vE; in vec4 vC; flat in vec3 vM; in vec2 vU;"+Zc+"void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 al,em;float ro,me,tr;surf(vP,vW,vNo,vE,vC,vM,vU,length(vW-uCam),N,al,ro,me,em,tr);o0=vec4(sqrt(sat(al)),tr);o1=vec4(N,sat(ro));o2=vec4(em,sat(me)*.9);}";var n8=bn+"in vec3 position; in vec4 aN,aC,aM; in vec2 aU; in vec4 iA,iB; uniform mat4 viewMatrix,projectionMatrix; vec3 rt(vec3 v){float c=cos(iB.x),s=sin(iB.x);return vec3(v.x*c+v.z*s,v.y,-v.x*s+v.z*c);}";var{cos:c8,sin:h8,max:f8,min:u8,round:d8,hypot:k3,atan2:p8,floor:m8}=Math,j1=(e,t)=>[(t-31.2357)*96371,-(e-30.0444)*110850],tx=[-500,60];var ex=5600;var x8=ex/k3(...j1(29.976,31.131).map((e,t)=>e-tx[t]));var g8=[[29.985,31.256],[29.998,31.2625],[30.01,31.2685],[30.018,31.2725],[30.0245,31.279],[30.0285,31.288],[30.032,31.298],[30.036,31.309],[30.046,31.322]].map(e=>j1(...e));var v8=["#c9b795","#bfa88a","#b59d80","#cdbfa5","#a99a86","#bb9a83","#b3a998","#a98d6d"].map(e=>z(e,.88,0,P.plaster));var{cos:ns,sin:Li,max:th,min:nx,round:$1,hypot:S8}=Math,ix=z("#c99a45",.3,.9,P.gold);function Ws(e,t,n,i=1.5,s=1.5,r=.3){e.sides(t,(o,a)=>{let l=th(1,$1(a/i)),u=a/l;if(o.lod){o.wall(0,n,a,n+s*.55,0),o.face([[0,n,-r],[a,n,-r],[a,n+s*.55,-r],[0,n+s*.55,-r]],[0,0,-1]),o.face([[0,n+s*.55,0],[a,n+s*.55,0],[a,n+s*.55,-r],[0,n+s*.55,-r]],[0,1,0]);return}for(let c=0;c<l;c++){let p=u*(c+.5),f=u*.5;o.shape([[p-f,n],[p+f,n],[p+f,n+s*.22],[p+f*.72,n+s*.22],[p+f*.72,n+s*.46],[p+f*.46,n+s*.46],[p+f*.46,n+s*.72],[p+f*.2,n+s*.72],[p,n+s],[p-f*.2,n+s*.72],[p-f*.46,n+s*.72],[p-f*.46,n+s*.46],[p-f*.72,n+s*.46],[p-f*.72,n+s*.22],[p-f,n+s*.22]],[],0,r,{back:!0})}})}function Ao(e,t,n,i,s=1.2,r=1.9){let o=e.lod?1:4;for(let l=0;l<o;l++){let u=t+s*l/o,c=t+s*(l+1)/o,p=n+r*l/o,f=n+r*(l+1)/o;if(e.lathe([[u,p],[c-.06,f-.06],[c,f]],i,0,0,0,0,nt,.2),!e.lod)for(let d=0;d<i;d++){let h=(d+l%2*.5)/i*nt;e.push().ry(h).box(.2,r/o*.8,.22,0,(p+f)/2,u+.1,0).pop()}}let a=t+s;return e.lathe([[a,n+r],[a+.12,n+r+.05],[a+.12,n+r+.28],[a-.05,n+r+.3],[a-.05,n+r+1.25],[a-.2,n+r+1.25],[a-.2,n+r+.3],[t,n+r+.3]],i,0,0,0,0,nt,.2),n+r+.3}function eh(e,t,n=1){e.mat(ix),e.lathe([[.1*n,t-.4*n],[.09*n,t],[.34*n,t+.3*n],[.09*n,t+.62*n],[.24*n,t+.9*n],[.07*n,t+1.15*n],[.05*n,t+1.7*n]],10),e.push().move(0,t+2.2*n,0).rx(Q/2),e.torus(.5*n,.085*n,0,0,0,e.lod?10:20,6,nt*.82,Q*.5+nt*.59),e.pop()}function jc(e,t,n,i,s,{stone:r,lead:o,n:a=32,win:l=16,ribs:u=0,fin:c=1}={}){if(e.mat(r).lathe([[t*1.06,n],[t*1.06,n+i-.5],[t*1.14,n+i-.3],[t*1.14,n+i],[t,n+i+.1]],a,0,0,0,0,nt,.3),!e.lod)for(let d=0;d<l;d++)e.push().ry((d+.5)/l*nt),e.win(-t*.1,n+i*.22,t*.1,n+i*.8,t*1.06+.03,"#6a5a42",1,2,.9),e.mat(r).box(t*.06,i,.3,t*.2,n+i/2,t*1.03,0).pop();let p=[],f=e.lod?5:12;for(let d=0;d<=f;d++){let h=d/f;p.push([d===f?.02:t*(1+.05*Li(h*Q))*ns(h*Q/2)**.92,n+i+.1+s*(Li(h*Q/2)*.94+.06*h)])}if(e.mat(o).lathe(p,a),u&&!e.lod)for(let d=0;d<u;d++){let h=d/u*nt;e.pipe(p.slice(0,-1).map(([m,x])=>[ns(h)*(m+.02),x,Li(h)*(m+.02)]),t*.022,5,.1,!1)}eh(e,n+i+s+.3,c*t*.16)}function Eo(e,t,n,i,s,r,o,a,l=.7){let u=(t+n)/2,c=(n-t)/2;if(e.lod){e.cm=z("#4d4434",.7),e.face([[t,i,r+.02],[n,i,r+.02],[n,s,r+.02],[t,s,r+.02]],[0,0,1]),e.face([[t,s,r+.02],[n,s,r+.02],[u,s+c*1.5,r+.02]],[0,0,1]);return}e.mat(a);for(let p of[Et(t-.3,n+.3,i-.3,s,"point",16)]){let f=Et(t,n,i,s,"point",16);for(let d=1;d<p.length-1;d++)e.face([[p[d][0],p[d][1],r+.14],[p[d+1][0],p[d+1][1],r+.14],[f[d+1][0],f[d+1][1],r+.14],[f[d][0],f[d][1],r+.14]],[0,0,1])}}var Q1=999,k1=-1709,$c=.768,sx=[[927,-1693],[961,-1691],[961,-1666],[1024,-1666],[1036,-1716],[1055,-1744.5],[1081,-1767],[1084,-1834],[1080,-1846],[1016.5,-1785]],Jc=([e,t])=>{let n=ns($c),i=Li($c),s=e-Q1,r=t-k1;return[s*n-r*i,s*i+r*n]};function rx(e){let t=new St(e),n=e>0;t.sd=151;let i=z("#d8c7a2",.84,0,P.stone),s=z("#e8dcc0",.8,0,P.stone),r=z("#dccaa6",.84,.42,P.ablaq),o=z("#b9ad95",.7,0,P.stone),a=ot(-22,-22,22,22),l=19.5;t.flood((c,p)=>.3+.62*Math.exp(-p/20),14,()=>{t.mat(z("#a58f6d",.6,0,P.granite)).ext(ot(-26,-28,26,26),0,1.2);for(let d=0;d<1;d++)t.push().ry(Q).mat("lstone").steps(18,0,1.2,0,31.6).pop();t.sides(a,(d,h,m)=>{let g=h/5,v=[...Array(5)].map((y,_)=>[g*_+2.1,g*(_+1)-2.1]),b=d.pt3(0,0,1)[2]<d.pt3(0,0,0)[2]-.5;if(d.mat(r),n){d.wall(0,1.2,h,l),v.forEach(([y,_])=>Eo(d,y,_,3,10.5,0,i,s));return}d.shape(ot(0,1.2,h,l),v.map(([y,_])=>Et(y,_,2.6,10.8,"point",16)),0,0,{side:!1,rv:.9}),v.forEach(([y,_],M)=>{Eo(d,y,_,2.6,10.8,0,i,s);let w=(y+_)/2;d.mat(i).wall(y,2.6,_,17,-.9),b&&M===2?d.win(w-1.7,1.3,w+1.7,6.6,-.86,"#5a3b20",4,4,1):d.win(w-1.25,3.2,w+1.25,6.4,-.86,"#5a4a34",3,3,.8),d.win(w-1.25,7.6,w+1.25,11.8,-.86,"#5a4a34",3,4,.8),d.cm=z("#7f9d8a",.6,0,P.screen,.3),d.face([[w-1.3,7.5,-.8],[w+1.3,7.5,-.8],[w+1.3,11.9,-.8],[w-1.3,11.9,-.8]],[0,0,1],[[0,0],[6,0],[6,10],[0,10]])}),d.mat(s);for(let y=0;y<=5;y++)d.box(.7,l-1.2,.5,nx(h-.35,th(.35,g*y)),(l+1.2)/2,.12,.04)}),t.mat(s).mould(a,1.2,[[.5,0],[.5,.5],[.15,.8],[0,.8]]).mould(a,l-2.4,[[0,0],[.3,.15],[.3,.7],[0,.85]]).mould(a,l-.4,[[0,0],[.4,.3],[.9,.8],[.9,1.3],[.2,1.4]]),t.mat("roof").flat(pt(a,-.3),l+.6),t.mat(s),Ws(t,pt(a,.3),l+1,1.7,1.9,.35),t.mat(i).ext(Xt(13.4,8,0,0,Q/8),l+.6,l+4),jc(t,10.4,l+4,5.4,11.6,{stone:s,lead:o,ribs:24,win:24,fin:1.15});for(let[d,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.at(d*16.4,0,h*16.4,()=>{t.mat(i).ext(Xt(4.2,8,0,0,Q/8),l+.6,l+1.8),jc(t,3.3,l+1.8,2.4,3.9,{stone:s,lead:o,n:20,win:10,ribs:16,fin:1.4})});t.push().move(-27,0,-24);let c=n?8:16,p=ot(-4.4,-4.4,4.4,4.4);t.mat(r).ext(p,0,40),t.sides(p,(d,h)=>{for(let[m,x]of[[4,11],[15,22],[26,33]])Eo(d,2.6,h-2.6,m,x,0,i,s),n||d.win(h/2-.7,m+1,h/2+.7,x,.04,"#5a4a34",1,4,.8)}),t.mat(s).mould(p,12.6,[[0,0],[.25,.1],[.25,.6],[0,.7]]).mould(p,23.8,[[0,0],[.25,.1],[.25,.6],[0,.7]]).mould(p,35.6,[[0,0],[.25,.1],[.25,.6],[0,.7]]),t.mat(s);let f=Ao(t,4.7,39.2,8,1.9,2.8);if(t.mat(i).lathe([[4,f],[3.8,74]],8,0,0,0,Q/8,nt+Q/8,.2),!n)for(let d=0;d<8;d++){t.push().ry(d/8*nt),t.mat(s).box(.4,28,.3,1.42,57.5,3.55,0);for(let h of[47,56,65])t.win(-.5,h,.5,h+4.6,3.66,"#5a4a34",1,3,.8);t.pop()}if(t.mat(s).lathe([[4.05,54],[4.25,54.2],[4.25,54.9],[4,55.1]],8,0,0,0,Q/8,nt+Q/8,.2),f=Ao(t,3.8,73.4,c,1.7,2.6),t.mat(i).lathe([[2.95,f],[2.75,101.8]],c),!n){t.mat(s);for(let d=0;d<16;d++){let h=d/16*nt;t.strut([ns(h)*2.95,f,Li(h)*2.95],[ns(h+.8)*2.8,101.4,Li(h+.8)*2.8],.13,5)}t.mat("glowG"),t.torus(3.05,.07,0,f+1.6,0,24,5),t.torus(2.9,.07,0,100.4,0,24,5)}t.mat(s),f=Ao(t,2.75,101.2,c,1.4,2.2),t.mat(s);for(let d=0;d<8;d++){let h=d/8*nt;t.lathe([[.24,f],[.2,f+7.4]],n?6:10,ns(h)*1.9,0,Li(h)*1.9)}if(t.mat(i).lathe([[.9,f],[.9,f+7.4]],10),t.mat(s).lathe([[1.6,f+7.2],[2.5,f+7.6],[2.9,f+8.4],[2.9,f+8.8],[1.8,f+9.2],[1.6,f+10.4],[2.35,f+12.2],[2.2,f+14],[1.3,f+16],[.42,f+17.4],[.3,f+21]],c),eh(t,f+21.3,1.9),t.mat("glowR").ball(.22,.5,f+21.4,0,6),!n){t.mat("lampW");for(let d=0;d<8;d++)t.box(.3,.12,.3,ns(d*.785)*3.4,f+.1,Li(d*.785)*3.4,0)}t.pop()});let u=sx.map(Jc);t.mat(z("#b7a78a",.75,0,P.tile)).flat(u,n?.5:.19),t.mat(z("#8f7f68",.6,0,P.granite)).mould(u,.16,[[.02,0],[.02,.16],[-.35,.16],[-.35,.02]]);{let c=[[1058,-1757],[1076,-1773],[1078,-1828],[1032,-1786]].map(Jc);t.mat(z("#4c5f2a",.9,0,P.grass)).flat(pt(c,-2.5),n?.8:.26),t.mat("lstone").mould(pt(c,-2.2),.18,[[0,0],[0,.22],[-.3,.22],[-.3,0]]);let p=3;for(let f of[[958,-1719],[983,-1745],[1008,-1770],[1046,-1779],[1066,-1806],[1064,-1770]]){let[d,h]=Jc(f);Ri(t,d,.2,h,7+p*37%10/4,p++,p%3===0)}}return t.geometry()}var Qc=-163,kc=134,Hs=[[-159.8,109.4],[-140,129.2],[-158.6,147.7],[-160.4,146.2],[-175.1,160.6],[-186.1,148.5],[-178.1,140.6],[-181.1,130.4],[-171.3,121.3],[-174.5,116.1],[-172.6,110.2],[-166.7,108.3]].map(e=>[e[0]-Qc,e[1]-kc]);function ox(e){let t=new St(e),n=e>0;t.sd=161;let i=z("#d5c49f",.84,0,P.stone),s=z("#e6dabd",.8,0,P.stone),r=z("#d9c7a2",.84,.38,P.ablaq),o=z("#c9bb9b",.75,0,P.stone),a=12;return t.flood((l,u)=>.34+.6*Math.exp(-u/14),.35,()=>{t.sides(Hs,(c,p)=>{if(c.mat(r),p<5.5){c.wall(0,0,p,a),!n&&p>3&&c.win(p/2-.5,2.4,p/2+.5,6,.04,"#5a4a34",1,3,.7);return}let f=th(1,$1(p/4.6)),d=p/f,h=[...Array(f)].map((m,x)=>[d*x+1.3,d*(x+1)-1.3]);if(n){c.wall(0,0,p,a),h.forEach(([m,x])=>Eo(c,m,x,1.6,6.6,0,i,s));return}c.shape(ot(0,0,p,a),h.map(([m,x])=>Et(m,x,1.4,6.8,"point",14)),0,0,{side:!1,rv:.55}),h.forEach(([m,x])=>{Eo(c,m,x,1.4,6.8,0,i,s);let g=(m+x)/2;c.mat(i).wall(m,1.4,x,9.6,-.55),c.win(g-.72,1.7,g+.72,4,-.5,"#5a4a34",2,3,.7),c.win(g-.72,4.8,g+.72,7.6,-.5,"#5a4a34",2,4,.7)})}),t.mat(s).mould(Hs,0,[[.25,0],[.25,.7],[0,.95]]).mould(Hs,a-1.6,[[0,0],[.16,.08],[.16,.4],[0,.5]]).mould(Hs,a-.3,[[0,0],[.25,.2],[.55,.5],[.55,.8],[.1,.9]]),t.mat("roof").flat(pt(Hs,-.2),a+.4),t.mat(s),Ws(t,pt(Hs,.1),a+.6,1.1,1.2,.25),t.at(5,0,-4,()=>{t.mat(i).ext(Xt(6,8,0,0,Q/8),a+.4,a+1.6),jc(t,4.4,a+1.6,2.8,5.6,{stone:s,lead:o,ribs:20,win:14,n:28,fin:1.3})}),t.push().move(-12.6,0,3.4).ry(Q/4);let l=ot(-2,-2,2,2);if(t.mat(r).ext(l,0,17),t.mat(s).mould(l,16.6,[[0,0],[.2,.15],[.2,.5],[0,.6]]),t.mat(i).lathe([[2.05,17],[1.75,18.6],[1.65,26]],8,0,0,0,Q/8,nt+Q/8,.2),!n)for(let c=0;c<8;c++)t.push().ry(c/8*nt).win(-.26,20,.26,23.6,1.6,"#5a4a34",1,3,.7).pop();t.mat(s);let u=Ao(t,1.65,25.6,8,.95,1.5);t.mat(i).lathe([[1.15,u],[1.05,33]],n?8:16),t.mat(s),u=Ao(t,1.05,32.6,n?8:16,.75,1.1);for(let c=0;c<6;c++)t.lathe([[.12,u],[.1,u+2.7]],6,ns(c*nt/6)*.8,0,Li(c*nt/6)*.8);t.lathe([[.7,u+2.6],[1.1,u+2.9],[1.1,u+3.2],[.6,u+3.4],[.95,u+4.4],[.6,u+5.6],[.12,u+6.4],[.1,u+6.8]],n?8:16),eh(t,u+7,.75),t.pop(),t.along([-2,-21],[-10,-21.6],(c,p)=>{c.mat("lstone").box(9,.3,5,p/2,.15,1.2,.04),c.win(p/2-1.4,.3,p/2+1.4,4.4,.3,"#5a3b20",4,4,1)})}),t.geometry()}var ax=(e,t,n)=>[e-n,t-n,e+n,t-n,e+n,t+n,e-n,t+n],tu=[{id:"fath",ar:"\u0645\u0633\u062C\u062F \u0627\u0644\u0641\u062A\u062D",en:"Al-Fath Mosque",x:Q1,z:k1,yaw:$c,r:32,clear:[924,-1690,960,-1690,960,-1664,1030,-1664,1040,-1718,1060,-1745,1088,-1766,1092,-1838,1082,-1856,1012,-1792],keepOut:!0,build:rx,dist:[260,9e3],shadow:[0,1,1,1],view:{yaw:200,pitch:6,dist:120,ty:48},walls:[{ring:[-26,-28,26,-28,26,26,-26,26],y0:0,y1:40},{ring:[-31.4,-28.4,-22.6,-28.4,-22.6,-19.6,-31.4,-19.6],y0:0,y1:100}]},{id:"makram",ar:"\u0645\u0633\u062C\u062F \u0639\u0645\u0631 \u0645\u0643\u0631\u0645",en:"Omar Makram Mosque",x:Qc,z:kc,yaw:0,r:26,clear:ax(Qc,kc,27),keepOut:!0,build:ox,dist:[170,4e3],shadow:[0,0,1,1],view:{yaw:160,pitch:6,dist:52,ty:13},walls:[{ring:Hs.flat(),y0:0,y1:30}]}];var{cos:is,sin:ss,max:Ni,min:Fr,round:y0,hypot:L8,abs:N8}=Math,Ur=(e,t,n)=>e.map(i=>[i[0]-t,i[1]-n]);function rs(e,t,n,i,s,r,o,a,{wall:l,vous:u,kind:c="point",rec:p=.5,frame:f="#5a4632",nx:d=2,ny:h=4,lit:m=.5,back:x=null}={}){if(e.lod){e.mat(l).wall(t,i,n,s),e.cm=z("#4a4032",.7);for(let[g,v]of r){let b=(g+v)/2,y=(v-g)/2;e.face([[g,o,.02],[v,o,.02],[v,a,.02],[g,a,.02]],[0,0,1]).face([[g,a,.02],[v,a,.02],[b,a+y*1.45,.02]],[0,0,1])}return}e.mat(l).shape(ot(t,i,n,s),r.map(([g,v])=>Et(g,v,o,a,c,8)),0,0,{side:!1,rv:p});for(let[g,v]of r){let b=(g+v)/2,y=(v-g)/2;if(x&&e.mat(x).wall(g,o,v,a+y*1.6,-p),e.win(g,o,v,a+y*1.5,-p+.03,f,d,h,m),u){let _=Et(g-y*.28,v+y*.28,o,a,c,8),M=Et(g,v,o,a,c,8);for(let w=2;w<_.length-1;w++)e.mat(w%2?u:l),e.face([[_[w][0],_[w][1],.06],[_[w+1][0],_[w+1][1],.06],[M[w+1][0],M[w+1][1],.06],[M[w][0],M[w][1],.06]],[0,0,1])}}}var eu=1082,nu=-2087.7,Nr=Ur([[1e3,-2e3],[969,-2056],[1155.7,-2154],[1178,-2110],[1236,-2141],[1243,-2128]],eu,nu);function lx(e){let t=new St(e),n=e>0;t.sd=171;let i=z("#dcc9a0",.84,.62,P.ablaq),s=z("#d7c49d",.84,0,P.stone),r=z("#e8dcc0",.8,0,P.stone),o=z("#9a5238",.85,0,P.stone),a=z("#54504a",.6,.2,P.roof),l=12.5;t.flood((u,c)=>.22+.5*Math.exp(-c/12),.1,()=>{t.sides(Nr,(u,c)=>{let p=u.pt3(0,0,1),f=u.pt3(0,0,0),d=p[2]-f[2]>.6&&c>100,h=(M,w,T,A)=>{let S=Ni(1,y0((w-M)/T)),R=(w-M)/S,I=[],C=[];for(let L=0;L<S;L++){let E=M+R*(L+.5);I.push([E-R*.27,E+R*.27]),C.push([E-R*.25,E-R*.03],[E+R*.03,E+R*.25])}if(rs(u,M,w,0,6.6,I,.4,3.7,{wall:i,vous:o,lit:.8,nx:3,ny:3}),rs(u,M,w,6.6,A,C,7.6,9.6,{wall:i,vous:null,lit:.5,nx:1,ny:3,rec:.35}),!n){u.mat(r);for(let L=0;L<=S;L++)u.box(.5,A,.36,Fr(w-.25,Ni(M+.25,M+R*L)),A/2,.1,.04)}};if(!d){h(0,c,6.6,l);return}let m=c/2;h(0,m-21,6.6,l),h(m+21,c,6.6,l),u.push().move(m-21,0,3.2);let x=42,g=19.5;u.mat(i);let v=Et(x/2-5.2,x/2+5.2,0,8.4,"point",n?8:20),b=[[4.2,7],[9.4,12.2],[x-12.2,x-9.4],[x-7,x-4.2]];if(n){u.wall(0,0,x,g),u.cm=z("#4a4032",.7),u.shape(v,[],.04,0);for(let[M,w]of b)u.face([[M,1,.03],[w,1,.03],[w,10,.03],[M,10,.03]],[0,0,1])}else{u.shape(ot(0,0,x,g),[v,...b.map(([T,A])=>Et(T,A,.8,4.6,"point",12)),...b.map(([T,A])=>Et(T,A,8.6,12.4,"point",12))],0,0,{side:!1,rv:1.3});let M=Et(x/2-6.9,x/2+6.9,0,8.4,"point",24),w=Et(x/2-5.2,x/2+5.2,0,8.4,"point",24);for(let T=1;T<M.length;T++){let A=(T+1)%M.length;u.mat(A&&T>1&&T%2?o:r).face([[M[T][0],M[T][1],.12],[M[A][0],M[A][1],.12],[w[A][0],w[A][1],.12],[w[T][0],w[T][1],.12]],[0,0,1])}u.mat(s).wall(x/2-5.3,0,x/2+5.3,16,-1.3),u.win(x/2-4.6,5.6,x/2+4.6,14.6,-1.26,"#6b4a2c",8,6,.9);for(let T=0;T<4;T++)u.win(x/2-4.7+T*2.4,.1,x/2-2.6+T*2.4,4.4,-1.24,"#6b4a2c",2,3,1);u.mat(r).box(10.4,.5,2.4,x/2,5,-.2,.05);for(let[T,A]of b)u.win(T,.8,A,6.6,-1.2,"#6b4a2c",2,4,.7),u.win(T,8.6,A,14.6,-1.2,"#6b4a2c",2,4,.6)}u.mat(r);for(let M of[.6,13.6,x-13.6,x-.6])u.box(1.2,g,.7,M,g/2,.2,.05);u.mat(i);for(let[M,w]of[[0,-1],[x,1]])u.face([[M,0,0],[M,g,0],[M,g,-14],[M,0,-14]],[w,0,0]);u.face([[0,l,-14],[x,l,-14],[x,g,-14],[0,g,-14]],[0,0,-1]),u.mat("roof").face([[0,g,0],[x,g,0],[x,g,-14],[0,g,-14]],[0,1,0]);let y=ot(0,-14,x,0);u.mat(r).mould(y,g-.6,[[0,0],[.35,.2],[.8,.6],[.8,1.1],[0,1.2]]),Ws(u,pt(y,.2),g+.6,1.5,1.7,.3),u.mat("lstone").box(26,.36,5,x/2,.18,2.2,.04),u.pop();let _=(M,w,T,A,S)=>{u.push().move(M,0,w);let R=ot(-T/2,-T/2,T/2,T/2);u.mat(i).ext(R,0,A-8.6,{top:!1}),u.mat("roof").flat(R,A-.3),u.sides(R,(I,C)=>{if(rs(I,0,C,A-8.6,A-.4,[[C*.2,C*.44],[C*.56,C*.8]],A-7.6,A-3.6,{wall:r,vous:o,nx:1,ny:3,rec:.3,lit:.6}),S&&(I.mat(r).cylZ(C*.3,.3,C/2,A-12.2,.1,n?14:32,.04),I.mat(z("#f4ecd8",.5,0,P.lamp,.4)).cylZ(C*.25,.1,C/2,A-12.2,.3,n?14:32,.01),I.mat("black").box(.14,C*.19,.06,C/2,A-12.2+C*.09,.38,0),I.push().move(C/2,A-12.2,.38).rz(-1.9).box(.12,C*.15,.06,0,C*.07,0,0).pop(),!n))for(let L=0;L<12;L++){let E=L/12*nt;I.box(.1,.3,.05,C/2+ss(E)*C*.215,A-12.2+is(E)*C*.215,.37,0)}}),u.mat(r).mould(R,A-.5,[[0,0],[.3,.2],[.8,.7],[.8,1.2],[0,1.3]]),Ws(u,pt(R,.2),A+.7,1.1,1.3,.25),u.pop()};_(m-25.4,-1.6,8,30,!0),_(4.6,-4,9.4,17.5,!1),_(c-4.6,-4,9.4,17.5,!1)}),t.mat(r).mould(Nr,6.4,[[0,0],[.2,.08],[.2,.4],[0,.5]]).mould(Nr,l-.5,[[0,0],[.3,.2],[.65,.6],[.65,1],[0,1.1]]),t.mat(r),Ws(t,pt(Nr,.1),l+.6,2.5,1.7,.28)}),t.mat("roof").flat(pt(Nr,-.4),l+.4),t.push().ry(Math.atan2(88.4,168.1));for(let u of[-2,-18]){let c=n?6:14,p=7.4;for(let f=0;f<c;f++){let d=Q*f/c,h=Q*(f+1)/c,m=(d+h)/2;t.mat(f>c*.3&&f<c*.7?"glass":a).face([[-84,l+.4+ss(d)*p*.75,u+is(d)*p],[84,l+.4+ss(d)*p*.75,u+is(d)*p],[84,l+.4+ss(h)*p*.75,u+is(h)*p],[-84,l+.4+ss(h)*p*.75,u+is(h)*p]],[0,ss(m),is(m)])}for(let f of[-84,84]){t.mat("dgrey");let d=Array.from({length:c+1},(h,m)=>[is(Q*m/c)*p,ss(Q*m/c)*p*.75]);for(let h=0;h<c;h++)t.face([[f,l+.4,u],[f,l+.4+d[h][1],u+d[h][0]],[f,l+.4+d[h+1][1],u+d[h+1][0]]],[Math.sign(f),0,0])}}return t.pop(),t.geometry()}var iu=348,su=-920,Dr=Ur([[292.3,-926.8],[292.8,-915.3],[300.8,-915.3],[332.3,-897],[323.5,-883.9],[294.1,-903.4],[294.8,-894.4],[346.8,-857.9],[375.9,-896.3],[411.2,-900.9],[407.8,-955.9],[342.8,-977]],iu,su);function cx(e){let t=new St(e),n=e>0;t.sd=181;let i=z("#cdb88f",.86,0,P.stone),s=z("#dfcfab",.84,0,P.stone),r=23,o=(a,l,u)=>{let c=l/u,p=4.2;a.mat(i).wall(0,0,l,r,-p);for(let f=0;f<u;f++)for(let[d,h]of[[4.2,4.2],[11,3.4],[16.4,2.6]])a.win(c*(f+.5)-1.05,d,c*(f+.5)+1.05,d+h,-p+.04,"#4e4234",2,4,.4);a.mat(s);for(let f=0;f<=u;f++)a.column(.98,r-6.9,Fr(l-1.2,Ni(1.2,c*f)),3.1,-1.3,"doric",n?8:20);a.mat(i).box(l,3.1,p+1,l/2,1.55,-p/2+.4,0),a.mat(s).box(l+.3,1.3,3.1,l/2,r-3.15,-1.3,.05),a.box(l+1,.5,3.9,l/2,r-2.3,-1.1,.05),a.mat(i).box(l,2.1,2.7,l/2,r-1,-1.3,.04),a.mat("dconcrete").face([[0,r-3.8,0],[l,r-3.8,0],[l,r-3.8,-p],[0,r-3.8,-p]],[0,-1,0]);for(let[f,d]of[[0,1],[l,-1]])a.mat(i).face([[f,0,0],[f,r,0],[f,r,-p],[f,0,-p]],[d,0,0]);a.mat("lstone").steps(Fr(l-6,26),0,3.1,l/2,7,.34,.17)};return t.flood((a,l)=>.16+.5*Math.exp(-l/12),.1,()=>{t.sides(Dr,(a,l,u,c,p)=>{let f=a.pt3(0,0,1)[0]-a.pt3(0,0,0)[0];if(l>50&&f>.9){a.push().move(9,0,0),o(a,l-18,9),a.pop();for(let d of[0,l-9])a.push().move(d,0,0),a.mat(i).grid(9,{n:2,m:4,y0:0,y1:r,w:1.7,h:3.2,sill:1.5,rec:.4,frame:"#4e4234",nx:2,ny:3,lit:.4,sills:s}),a.pop()}else if(l<5)a.mat(i).wall(0,0,l,r);else{let d=Ni(1,y0(l/4.1));if(a.mat(i).grid(l,{n:d,m:4,y0:0,y1:r,w:1.7,h:3.2,sill:1.5,rec:.4,frame:"#4e4234",nx:2,ny:3,lit:.4,sills:s}),!n){a.mat(s);for(let h=0;h<=d;h++)a.box(.8,r-5,.4,Fr(l-.4,Ni(.4,l/d*h)),r/2+1.6,.1,.04)}}}),t.mat(s).mould(Dr,4.4,[[0,0],[.3,.1],[.3,.55],[0,.65]]).mould(Dr,r-.4,[[0,0],[.4,.2],[.9,.6],[.9,1.1],[0,1.2]]),t.mat(i).mould(Dr,r+.7,[[0,0],[0,1.2],[-.4,1.2],[-.4,0]]),t.mat("roof").flat(pt(Dr,-.3),r+.8,[])}),t.mat("white").lathe([[.1,r+.8],[.05,r+10]],6,52,0,-8),Fs(t,52.06,r+7.6,-8,3.4,2.3),t.geometry()}var nh=-1123,ih=201,hx=-.605,fx=Ur([[-1124.9,261.1],[-1088.3,236.1],[-1061,213.5],[-1057.1,179.9],[-1080.1,146.4],[-1097.9,158.5],[-1114.6,134.1],[-1165.4,168.8],[-1191.6,221.3],[-1183.3,233.3],[-1161.4,265.4]],nh,ih);function ux(e){let t=new St(e),n=e>0;t.sd=191;let i=z("#e3d9c3",.82,0,P.plaster),s=z("#efe7d6",.78,0,P.concrete),r=z("#cbbb9a",.84,0,P.stone),o=z("#d9cdb2",.6,0,P.plaster),a={wall:i,vous:null,kind:"point",rec:1.1,frame:"#6a5a44",nx:3,ny:6,lit:.85},l=(u,c,p,f,d,h=5.2,m=0)=>{t.push().move(u,0,c);let x=ot(-p/2,-f/2,p/2,f/2);t.sides(x,(g,v)=>{let b=Ni(1,y0(v/h)),y=v/b;if(rs(g,0,v,0,d,[...Array(b)].map((_,M)=>[y*M+y*.2,y*(M+1)-y*.2]),m+(m?1.6:.6),m+(d-m)*.52,m?{...a,rec:.6,ny:4}:a),!n){g.mat(s);for(let _=0;_<=b;_++)g.box(.5,d-.6,.5,Fr(v-.25,Ni(.25,y*_)),d/2,.12,.05)}}),t.mat(s).mould(x,d-.9,[[0,0],[.45,.15],[.45,.9],[0,1]]),t.mat(s).mould(x,d,[[0,0],[0,1.1],[-.4,1.1],[-.4,0]]),t.mat("roof").flat(pt(x,-.3),d+.1),t.pop()};return t.flood((u,c)=>.2+.6*Math.exp(-c/11),.2,()=>{t.mat(r).ext(ot(-44,-31,53,40),0,.5),l(0,4,78,62,13),l(-4,-6,46,40,22,5.2,13),l(-4,-10,30,26,31,5.2,22),l(41,22,22,26,9,4.4),l(-42,24,20,24,9,4.4);let u=(c,p,f,d,h)=>t.at(c,0,p,()=>{t.mat(i).ext(Xt(d*1.25,8,0,0,Q/8),f,f+1.2);let m=[],x=n?5:12;t.mat(s).lathe([[d*1.08,f+1.2],[d*1.08,f+2.4],[d,f+2.5]],32);for(let g=0;g<=x;g++){let v=g/x*Q/2;m.push([g===x?.02:is(v)*d,f+2.5+ss(v)*h])}t.mat(o).lathe(m,32),t.mat(z("#c99a45",.3,.9,P.gold)).lathe([[.2,f+2.4+h],[.45,f+3+h],[.1,f+3.7+h],[.03,f+5.4+h]],8)});u(-4,-10,31,10.5,9.5),u(41,22,9,7,5.4),u(-42,24,9,6.6,5.2),u(28,-16,13,6,4.8),u(-31,26,13,5,4),t.push().move(-13,0,35.2),rs(t,-14,40,0,12,[[-9,-1],[2,10],[13,21]].map(([c,p])=>[c+7,p+7]),.5,5.6,{...a,rec:3.4,lit:1}),t.mat(s).box(54.6,1,4.6,13,12.2,-1.4,.06),t.mat("lstone").steps(34,0,.5,13,4.2),t.pop()}),t.geometry()}var v0=80,b0=196,Xs=Ur([[58.8,209],[40.9,204.5],[36.9,220.3],[116,239.8],[119.3,223.9],[85.2,215.9],[92.7,186.1],[118.3,192.5],[124.4,168.1],[63,152.6],[56.8,176.8],[66.4,179.2]],v0,b0);function dx(e){let t=new St(e),n=e>0;t.sd=201;let i=z("#dcc79c",.85,.5,P.ablaq),s=z("#d8c59c",.85,0,P.stone),r=z("#e8dbbd",.82,0,P.stone),o=z("#a25b40",.85,0,P.stone),a=15.5;t.flood((f,d)=>.18+.5*Math.exp(-d/11),.1,()=>{t.sides(Xs,(f,d)=>{let h=Ni(1,y0(d/4.8)),m=d/h,x=g=>[...Array(h)].map((v,b)=>[m*(b+.5-g),m*(b+.5+g)]);if(rs(f,0,d,0,5.4,x(.24),.7,3.1,{wall:i,vous:o,nx:2,ny:3}),rs(f,0,d,5.4,10.8,x(.22),6.2,8.4,{wall:s,vous:o,nx:2,ny:3}),rs(f,0,d,10.8,a,x(.2),11.6,13,{wall:s,vous:null,nx:2,ny:2,rec:.35}),!n){f.mat(r);for(let g=0;g<=h;g++)f.box(.42,a-.4,.28,Fr(d-.2,Ni(.2,m*g)),a/2,.08,.03);if(d>24)for(let g of[.3,.7]){let v=m*(Math.floor(h*g)+.5);f.mat(xn.wood).box(2.6,3.8,1.1,v,7.9,.55,.04),f.cm=z("#5a3a20",.8,0,P.screen),f.face([[v-1.2,6.2,1.14],[v+1.2,6.2,1.14],[v+1.2,9.6,1.14],[v-1.2,9.6,1.14]],[0,0,1],[[0,0],[12,0],[12,17],[0,17]]),f.mat(xn.wood).box(3,.3,1.5,v,9.95,.7,.03).box(2.8,.3,1.3,v,5.9,.6,.03)}}}),t.mat(r).mould(Xs,5.2,[[0,0],[.2,.08],[.2,.4],[0,.5]]).mould(Xs,10.6,[[0,0],[.2,.08],[.2,.4],[0,.5]]).mould(Xs,a-.4,[[0,0],[.3,.2],[.7,.6],[.7,1],[0,1.1]]),t.mat(r),Ws(t,pt(Xs,.1),a+.6,2.8,1.6,.26)}),t.mat("roof").flat(pt(Xs,-.3),a+.4);let l=f=>Ur(f,v0,b0),u=[29.5,217],c=[42.5,151],p=l([[31,214],[39,203],[53,203],[55,178],[59,155],[43.6,152]]);t.mat(z("#c2b394",.75,0,P.tile)).flat(l([[28.6,220],[37,221],[40,206],[59,210],[68,180],[58,177],[64,151],[42,149]]),n?.4:.185),t.mat(z("#4c5f2a",.9,0,P.grass)).flat(p,n?.6:.25),t.mat("lstone").mould(p,.16,[[.02,0],[.02,.26],[-.28,.26],[-.28,.06]]),t.along(l([u])[0],l([c])[0],(f,d)=>{let m=d/11;f.mat(s).box(d,.8,.45,d/2,.5,0,.03),f.mat(r).box(d,.12,.6,d/2,.95,0,.02);for(let x=0;x<=11;x++)f.mat(s).box(.8,2.7,.8,m*x,1.4,0,.04),f.mat(r).box(1,.22,1,m*x,2.85,0,.04);f.mat("iron");for(let x of[1.25,2.35])f.box(d,.07,.07,d/2,x,0,0);if(!n)for(let x=0;x<d/.24;x++)x*.24%m>.5&&f.wall(x*.24-.02,1.05,x*.24+.02,2.6,0)});{let f=5;for(let[d,h]of[[38,198],[47,160]]){let m=l([[d,h]])[0];Ri(t,m[0],.22,m[1],7.4+f*31%10/5,f++,f%2===0)}}return t.geometry()}var ru=[{id:"station",ar:"\u0645\u062D\u0637\u0629 \u0645\u0635\u0631",en:"Ramses Station",x:eu,z:nu,yaw:0,r:90,clear:[1014,-1972,1190,-2034,1250,-2126,1238,-2146,1200,-2126,1158,-2166,962,-2062,992,-2002],keepOut:!1,build:lx,dist:[260,5e3],shadow:[0,0,1,1],view:{yaw:155,pitch:6,dist:110,ty:12},walls:[{ring:Nr.flat(),y0:0,y1:20}]},{id:"court",ar:"\u062F\u0627\u0631 \u0627\u0644\u0642\u0636\u0627\u0621 \u0627\u0644\u0639\u0627\u0644\u064A",en:"The High Court",x:iu,z:su,yaw:0,r:60,clear:[290,-979,412,-979,447,-948,486,-938,486,-888,408,-880,352,-856,290,-856],keepOut:!1,build:cx,dist:[220,4e3],shadow:[0,0,1,1],view:{yaw:250,pitch:6,dist:90,ty:11},walls:[{ring:Dr.flat(),y0:0,y1:26}]},{id:"opera",ar:"\u062F\u0627\u0631 \u0627\u0644\u0623\u0648\u0628\u0631\u0627 \u0627\u0644\u0645\u0635\u0631\u064A\u0629",en:"Cairo Opera House",x:nh,z:ih,yaw:hx,r:66,clear:fx.flatMap(e=>[e[0]+nh,e[1]+ih]),keepOut:!0,build:ux,dist:[260,5e3],shadow:[0,0,1,1],view:{yaw:160,pitch:8,dist:120,ty:14},walls:[{ring:[-40,-28,40,-28,40,36,-40,36],y0:0,y1:30}]},{id:"univ",ar:"\u0642\u0635\u0631 \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0642\u062F\u064A\u0645",en:"The Old University Palace",x:v0,z:b0,yaw:0,r:50,clear:[24,146,63,146,63,152,125,166,125,241,36,241,18,222],keepOut:!0,build:dx,dist:[180,3600],shadow:[0,0,1,1],view:{yaw:300,pitch:8,dist:80,ty:8},walls:[{ring:Xs.flat(),y0:0,y1:18},{ring:Ur([[29.1,217],[29.9,217.1],[42.9,151.1],[42.1,150.9]],v0,b0).flat(),y0:0,y1:2.9}]}];var{cos:sh,sin:rh,max:O8,min:px,round:mx}=Math,Ro=z("#d9c7a1",.84,0,P.plaster),os=z("#e9dec5",.8,0,P.plaster),ou=z("#77827c",.5,.15,P.bronze),xx=z("#c99a45",.3,.9,P.gold),gx=(e,t,n,i)=>s=>{let r=new St(s),o=s>0,a=4.5,l=(t-a)/n,u=i?14:10;r.sd=211+mx(t);let c=Xt(e,u,0,0,Q/u);return r.flood((p,f)=>.1+.34*Math.exp(-(f-4)/9)+(f>t?.3:0),.05,()=>{r.mat(Ro).lathe([[e*.3,a-1.9],[e*.62,a-1.3],[e*.92,a-.5],[e+.12,a-.2],[e+.12,a+.1]],u*2,0,0,0,0,nt,.5),r.sides(c,(_,M)=>{for(let w=0;w<n;w++){let T=a+l*w,A=px(1.2,M*.56),S=(M-A)/2,R=S+A,I=T+.55,C=w===n-1||w%2?"round":"seg",L=Et(S,R,I,T+l-1.25,C,8,C==="seg"?.6:1);if(o)_.mat(Ro).wall(0,T,M,T+l),_.win(S,I,R,T+l-.8,.02,"#5d5a4c",2,3,.45);else if(_.mat(Ro).shape(ot(0,T,M,T+l),[L],0,0,{side:!1,rv:.3}),_.win(S,I,R,T+l-.55,-.28,"#5b6552",2,4,.5),_.mat(os).box(A+.4,.16,.3,M/2,I-.08,.1,0),_.box(.3,.42,.24,M/2,T+l-.52,.1,0),w<n-1){_.mat("iron");for(let E=0;E<=5;E++)_.wall(S-.1+(A+.2)*E/5-.02,I,S-.1+(A+.2)*E/5+.02,I+.95,.42);_.box(A+.3,.05,.05,M/2,I+.96,.42,0).box(A+.3,.04,.04,M/2,I+.06,.42,0),_.mat(os).box(A+.5,.14,.55,M/2,I-.06,.26,.03)}}o||_.mat(os).box(.26,t-a-.3,.26,0,(t+a)/2,.02,.03)}),r.mat(os);for(let _=1;_<n;_++)r.lathe([[e,a+l*_-.22],[e+.16,a+l*_-.1],[e+.16,a+l*_+.08],[e,a+l*_+.12]],u*2);if(r.lathe([[e,t-.9],[e+.2,t-.7],[e+.3,t-.2],[e+.85,t+.3],[e+.9,t+.7],[e+.2,t+.8],[e-.4,t+.8]],u*2,0,0,0,0,nt,.4),!o)for(let _=0;_<u*3;_++)r.push().ry(_/(u*3)*nt).box(.2,.34,.5,0,t-.06,e+.42,0).pop();let p=e*.82,f=i?4.6:3.6,d=i?12:8,h=t+.8;r.mat(Ro).lathe([[p+.3,h],[p+.3,h+.7],[p+.05,h+.8]],u*2,0,0,0,0,nt,.3),r.sides(Xt(p*.86,d,0,0,Q/d),(_,M)=>{_.mat(Ro).wall(0,h+.7,M,h+f),_.win(M*.22,h+1,M*.78,h+f-.4,.03,"#5b6552",2,3,.85)}),r.mat(os);for(let _=0;_<d;_++){let M=(_+.5)/d*nt+Q/d;r.lathe([[.34,h+.75],[.34,h+.95],[.2+e*.015,h+1.05],[.17+e*.015,h+f-.3],[.34,h+f-.15],[.34,h+f]],o?6:12,sh(M)*p,0,rh(M)*p)}r.lathe([[p-.3,h+f],[p+.3,h+f+.05],[p+.42,h+f+.4],[p+.75,h+f+.6],[p+.75,h+f+.85],[p*.98,h+f+.95]],u*2,0,0,0,0,nt,.4);let m=h+f+.95,x=p*1.22,g=o?5:12,v=[];for(let _=0;_<=g;_++){let M=_/g*Q/2*.93;v.push([sh(M)*p*.98,m+rh(M)*x])}if(r.mat(ou).lathe(v,u*2),!o){for(let _=0;_<u;_++){let M=_/u*nt;r.pipe(v.map(([w,T])=>[sh(M)*(w+.03),T,rh(M)*(w+.03)]),.075,5,.1,!1)}for(let _=0;_<4;_++)r.push().ry(_*Q/2+Q/u).move(0,m+x*.42,p*.86),r.mat(os).cylZ(.62,.5,0,0,0,14,.06),r.win(-.36,-.42,.36,.42,.27,"#5b6552",2,2,.9),r.pop()}let b=v[g][1],y=v[g][0];r.mat(os).lathe([[y+.15,b-.1],[y+.25,b+.1],[y*.8,b+.2],[y*.8,b+1.5],[y+.2,b+1.6],[y+.2,b+1.75]],12,0,0,0,0,nt,.3),r.mat(ou).lathe([[y+.1,b+1.75],[y*.7,b+2.3],[.08,b+2.7]],12),r.mat(xx).lathe([[.06,b+2.6],[.2,b+2.9],[.05,b+3.2],[.03,b+4.4]],8)}),r.geometry()};function vx(e){let t=new St(e),n=e>0;t.sd=231;let i=z("#caa86a",.2,0,P.mosaic,.3);return t.flood(.5,6,()=>{t.mat(i).shape(ot(-3.4,0,3.4,5.6),[Et(-1.7,1.7,.3,3.1,"seg",n?5:14)],0,2.4,{rv:1.2}),t.mat("bgranite").box(6.9,.5,.3,0,.25,.02,.03),t.win(-1.7,.3,1.7,3.8,-.9,"#8a6a34",4,3,1),t.mat("brass");for(let s of[-.12,.12])t.box(.05,1.3,.07,s,1.5,-.82,.01);if(t.mat(os).mould([[-3.4,0],[3.4,0]],5.4,[[0,0],[.2,.1],[.45,.4],[.45,.75],[0,.8]],{closed:!1}),t.mat("brass").box(4.6,.12,1.7,0,4.35,.8,.03),!n){for(let s=0;s<9;s++)t.bar([0,5.1,.05],[-2.2+s*.55,4.42,1.6],.035,.035,0);t.mat("lamp");for(let s of[-1,1])t.ball(.17,s*2.7,3.2,.34,10),t.mat("brass").strut([s*2.7,2.9,0],[s*2.7,3.05,.3],.03,5),t.mat("lamp");t.mat("marble").box(3.6,.16,1.2,0,.08,.4,.03).box(3.4,.3,1.4,0,.15,-.7,.02)}}),t.geometry()}var au=(e,t,n,i,s,r,o,a={})=>({id:e,hide:!0,ar:"\u0645\u064A\u062F\u0627\u0646 \u0637\u0644\u0639\u062A \u062D\u0631\u0628",en:"Talaat Harb Square",x:t,z:n,yaw:0,r:0,clear:[0,0,0,0,0,0],build:gx(i,s,r,o),dist:[130,2600],shadow:[0,0,1,1],view:{yaw:220,pitch:4,dist:44,ty:s*.7},walls:[],...a}),lu=[au("corner-n",296.4,-332.2,3.1,24.5,5,!1),au("corner-e",310,-356.4,4.6,32.3,7,!0),{id:"teahouse",hide:!0,ar:"\u0628\u0627\u0628 \u0627\u0644\u0645\u0642\u0647\u0649 \u0627\u0644\u0642\u062F\u064A\u0645",en:"The Old Tea House",x:230.6,z:-355.2,yaw:Q/2,r:0,clear:[0,0,0,0,0,0],build:vx,dist:[90,700],shadow:[0,0,1,-1],view:{yaw:180,pitch:3,dist:13,ty:2.8},walls:[]}];var ah=[Qf,...l1,f1,M1,T1,R1,...Wc,...tu,...ru,...lu],Fe=[1,.66,.36],oh=[.75,.88,1],bx=[["tower",0,5.6,-16,17,11,Fe],["tower",-7,3.2,-18,10,6,Fe],["tower",7,3.2,-18,10,6,Fe],["museum",0,5.5,7,20,15,Fe],["museum",-9,3,6,11,7,Fe],["museum",9,3,6,11,7,Fe],["museum",-30,3.4,5,15,8,Fe],["museum",30,3.4,5,15,8,Fe],["museum",1.6,1.6,32,9,4,oh],["mogamma",11,5,-1.5,18,13,Fe],["makram",-6,4.2,-26,13,7,Fe],["fath",0,5,-33,19,10,oh],["station",43.7,5.5,32,20,11,Fe],["station",28,9,38,14,7,Fe],["court",69,5.5,-8,20,10,Fe],["opera",0,5,43,20,10,Fe],["league",57,4.6,-3,13,7,Fe],["teahouse",0,3.4,2.6,8,5,Fe],["talaat",0,3,3.6,11,7,Fe],["talaat",0,3,-3.6,11,7,Fe],...[0,1,2,3].map(e=>["tahrir",Math.cos(e*1.5708)*11.8,2.4,Math.sin(e*1.5708)*11.8,13,7,oh]),...["wn","ws","en","es"].map(e=>["lion-"+e,0,3.4,-4.2,9,6,Fe])],nS=bx.map(([e,t,n,i,s,r,o])=>{let a=ah.find(c=>c.id===e),l=Math.cos(a.yaw||0),u=Math.sin(a.yaw||0);return{id:e,x:a.x+t*l+i*u,y:n+(a.y||0),z:a.z-t*u+i*l,r:s,k:r,c:o,l:{x:t,y:n,z:i,r:s,k:r,c:o}}});var iS=[...$a,...n0];var sS=z("#5b523c",.42,.7,P.sbronze);var mt={paint1:40,paint2:41,coat:42,lamp:43,decal:44,glass:45,plastic:46,chrome:47,tyre:48,check:49,trim:50,duo:60,shirt:51,skin:52,rim:53,gap:54,fur:55,neon:56,band:57,pants:58,rust:59},Co={head:0,tail:1,brake:2,indL:3,indR:4,rev:5,cabin:6,sign:7,bar1:8,bar2:9,neon:10,plate:11},bt=(e,t,n,i,s=0)=>({c:on(e).map(Math.sqrt),r:t,m:n,k:i,e:s}),Ft={p1:bt("#ffffff",.16,0,mt.paint1),p2:bt("#ffffff",.16,0,mt.paint2),duo:bt("#ffffff",.16,0,mt.duo),gap:bt("#0b0b0c",.8,0,mt.gap),plastic:bt("#1d1e20",.55,0,mt.plastic),gplastic:bt("#55585b",.55,0,mt.plastic),chrome:bt("#e6e8ea",.1,.95,mt.chrome),rubber:bt("#101113",.7,0,mt.plastic),tyre:bt("#1a1a1b",.86,0,mt.tyre),rim:bt("#b9bdc0",.34,.75,mt.rim),rimd:bt("#6d7072",.5,.6,mt.rim),rimw:bt("#d6d3c8",.4,0,mt.rim),dark:bt("#0c0c0d",.9,0,mt.trim),lining:bt("#8f8674",.85,0,mt.trim),floor:bt("#26231f",.95,0,mt.trim),dash:bt("#232325",.7,0,mt.trim),seat:bt("#4a3a30",.8,0,mt.trim),seatG:bt("#51565c",.85,0,mt.trim),seatR:bt("#7a2a22",.7,0,mt.trim),vinyl:bt("#1b1b1c",.5,0,mt.trim),fur:bt("#8c1f24",.95,0,mt.fur),furB:bt("#27407c",.95,0,mt.fur),glass:bt("#0d1512",.05,0,mt.glass),glassO:bt("#0a0f10",.06,0,mt.coat),skin:bt("#ffffff",.6,0,mt.skin),shirt:bt("#ffffff",.85,0,mt.shirt),pants:bt("#ffffff",.85,0,mt.pants),hair:bt("#15110e",.8,0,mt.trim),uni:bt("#e6e4dc",.85,0,mt.trim),uniC:bt("#15181d",.7,0,mt.trim),band:bt("#ffffff",.2,0,mt.band),check:bt("#ffffff",.22,0,mt.check),decal:bt("#ffffff",.35,0,mt.decal),canvas:bt("#17171a",.62,0,mt.plastic),gold:bt("#c9962e",.3,.6,mt.coat),white:bt("#e9e6dc",.2,0,mt.coat),black:bt("#0e0e10",.2,0,mt.coat),red:bt("#a5211a",.2,0,mt.coat),blue:bt("#1d4e96",.2,0,mt.coat),yellow:bt("#e3aa16",.25,0,mt.coat),green:bt("#1f7a46",.25,0,mt.coat),orange:bt("#d8641c",.25,0,mt.coat),steel:bt("#8e9396",.4,.85,mt.chrome),iron:bt("#2a2a2a",.6,.4,mt.plastic),rust:bt("#5a3524",.9,.1,mt.rust),wood:bt("#7a5432",.8,0,P.wood),dwood:bt("#4b3220",.8,0,P.wood)};for(let[e,t,n]of[["head","#f4f1e6",0],["tail","#b3120c",1],["brake","#c4140d",2],["indL","#e8820c",3],["indR","#e8820c",4],["rev","#e8e6de",5],["cabin","#fff0cc",6],["sign","#f5d23c",7],["bar1","#d01818",8],["bar2","#1a3cd8",9],["neon","#ffffff",10]])Ft["l_"+e]=bt(t,.12,0,mt.lamp,n/255);var Pt=(e,t=.2,n=0,i=mt.coat)=>bt(e,t,n,i),Z=(...e)=>{let t=e.length,n=[];for(let r=0;r<t-1;r++)n.push((e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]));let i=[],s=[];for(let r=0;r<t;r++)if(r===0)i.push(0),s.push(n[0]);else if(r===t-1)i.push(n[t-2]),s.push(0);else if(e[r][2])i.push(n[r-1]),s.push(n[r]);else{let o=n[r-1],a=n[r],l=o*a<=0?0:2*o*a/(o+a);i.push(l),s.push(l)}return r=>{if(r<=e[0][0])return e[0][1];if(r>=e[t-1][0])return e[t-1][1];let o=0;for(;r>e[o+1][0];)o++;let a=e[o+1][0]-e[o][0],l=(r-e[o][0])/a,u=l*l,c=u*l;return e[o][1]*(2*c-3*u+1)+a*s[o]*(c-2*u+l)+e[o+1][1]*(3*u-2*c)+a*i[o+1]*(c-u)}},Rt=(e,t,n)=>{let i=Math.min(1,Math.max(0,(n-e)/(t-e)));return i*i*(3-2*i)},fi=(e,t,n)=>e+(t-e)*n,q=(e,t,n)=>Array.from({length:n+1},(i,s)=>fi(e,t,s/n));function it(e,t=.05,n=4){let i=[],s=e.length;for(let r=0;r<s;r++){let o=e[r],a=e[(r+s-1)%s],l=e[(r+1)%s],u=o[2]??t,c=a[0]-o[0],p=a[1]-o[1],f=l[0]-o[0],d=l[1]-o[1],h=Math.hypot(c,p),m=Math.hypot(f,d),x=Math.min(u,h*.48,m*.48);if(x<.002){i.push([o[0],o[1]]);continue}let g=[o[0]+c/h*x,o[1]+p/h*x],v=[o[0]+f/m*x,o[1]+d/m*x];for(let b=0;b<=n;b++){let y=b/n,_=1-y;i.push([g[0]*_*_+2*o[0]*_*y+v[0]*y*y,g[1]*_*_+2*o[1]*_*y+v[1]*y*y])}}return i}var st=(e,t,n,i,s=.03,r=4)=>it([[e-n/2,t-i/2],[e+n/2,t-i/2],[e+n/2,t+i/2],[e-n/2,t+i/2]],s,r),ae=(e,t,n,i=20,s=n)=>Array.from({length:i},(r,o)=>[e+Math.cos(o/i*6.28318)*n,t+Math.sin(o/i*6.28318)*s]);function Di(e,t=.12,n=!0){let i=[],s=e.length;for(let r=0;r<(n?s:s-1);r++){let o=e[r],a=e[(r+1)%s],l=Math.max(1,Math.round(Math.hypot(a[0]-o[0],a[1]-o[1])/t));for(let u=0;u<l;u++)i.push([fi(o[0],a[0],u/l),fi(o[1],a[1],u/l)])}return n||i.push(e[s-1]),i}var lh=(e,t,n)=>{let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++)e[s][1]>n!=e[r][1]>n&&t<(e[r][0]-e[s][0])*(n-e[s][1])/(e[r][1]-e[s][1])+e[s][0]&&(i=!i);return i},ch=e=>{let t=1e9,n=-1e9,i=1e9,s=-1e9;for(let r of e)t=Math.min(t,r[0]),n=Math.max(n,r[0]),i=Math.min(i,r[1]),s=Math.max(s,r[1]);return[(t+n)/2,(i+s)/2,(n-t)/2,(s-i)/2]},zr=class extends br{constructor(t=0){super(t),this.cm=Ft.p1,this.gl=null}mat(t){if(this.cm=typeof t=="string"?Ft[t]||xn[t]:t,!this.cm)throw new Error("mat "+t);return this}tri(t,n,i){let s=this.p,r=this.n,o=t*3,a=n*3,l=i*3,u=s[a]-s[o],c=s[a+1]-s[o+1],p=s[a+2]-s[o+2],f=s[l]-s[o],d=s[l+1]-s[o+1],h=s[l+2]-s[o+2],m=c*h-p*d,x=p*f-u*h,g=u*d-c*f;if(m*m+x*x+g*g<1e-16)return;let v=t*4,b=n*4,y=i*4;m*(r[v]+r[b]+r[y])+x*(r[v+1]+r[b+1]+r[y+1])+g*(r[v+2]+r[b+2]+r[y+2])<0?this.ix.push(t,i,n):this.ix.push(t,n,i)}quad(t,n,i,s){this.tri(t,n,i),this.tri(t,i,s)}as(t,n){let i=this.pt;return this.pt=t,n(this),this.pt=i,this}mirror(t){return t(1),this.push().scale(-1,1,1),t(-1),this.pop()}vt(t,n){return n&&(this.cm=n),this.v(t.p[0],t.p[1],t.p[2],t.n[0],t.n[1],t.n[2])}strip(t,n,{closed:i=!1,c:s=null,caps:r=!1,uv:o=null}={}){let a=t.length,l=[];if(a<2)return this;let u=0,c=n.map((p,f)=>{let d=n[Math.max(0,f-1)],h=n[Math.min(n.length-1,f+1)],m=Math.hypot(h[0]-d[0],h[1]-d[1])||1;return[(h[1]-d[1])/m,-(h[0]-d[0])/m]});for(let p=0;p<a;p++){let f=t[i?(p+a-1)%a:Math.max(0,p-1)].p,d=t[i?(p+1)%a:Math.min(a-1,p+1)].p,{p:h,n:m}=t[p],x=d[0]-f[0],g=d[1]-f[1],v=d[2]-f[2],b=g*m[2]-v*m[1],y=v*m[0]-x*m[2],_=x*m[1]-g*m[0],M=Math.hypot(b,y,_)||1;if(b/=M,y/=M,_/=M,!u&&(u=1,s)){let w=0;for(let T of t){w+=(T.p[0]-s[0])*b+(T.p[1]-s[1])*y+(T.p[2]-s[2])*_;break}(h[0]-s[0])*b+(h[1]-s[1])*y+(h[2]-s[2])*_<0&&(u=-1)}b*=u,y*=u,_*=u,l.push(n.map((w,T)=>{let A=c[T],S=this.v(h[0]+m[0]*w[0]+b*w[1],h[1]+m[1]*w[0]+y*w[1],h[2]+m[2]*w[0]+_*w[1],m[0]*A[0]+b*A[1],m[1]*A[0]+y*A[1],m[2]*A[0]+_*A[1]);return o&&(this.u[S*2]=o(p/(a-1),T/(n.length-1))[0],this.u[S*2+1]=o(p/(a-1),T/(n.length-1))[1]),S}))}for(let p=0;p<(i?a:a-1);p++){let f=l[p],d=l[(p+1)%a];for(let h=0;h<n.length-1;h++)this.quad(f[h],f[h+1],d[h+1],d[h])}if(r&&!i)for(let p of[0,a-1]){let f=t[p?p-1:1].p,d=t[p].p,h=[d[0]-f[0],d[1]-f[1],d[2]-f[2]],m=Math.hypot(...h)||1,x=l[p].map(y=>[this.p[y*3],this.p[y*3+1],this.p[y*3+2]]),g=this.m;this.m=[1,0,0,0,0,1,0,0,0,0,1,0];let v=[g[0]*h[0]+g[1]*h[1]+g[2]*h[2],g[4]*h[0]+g[5]*h[1]+g[6]*h[2],g[8]*h[0]+g[9]*h[1]+g[10]*h[2]].map(y=>y/m),b=x.map(y=>this.v(...y,...v));for(let y=1;y<b.length-1;y++)this.tri(b[0],b[y],b[y+1]);this.m=g}return this}zip(t,n,i){i&&(t=[...t,{i:t[0].i,t:t[0].t+6.283185}],n=[...n,{i:n[0].i,t:n[0].t+6.283185}]);let s=0,r=0,o=t.length-1,a=n.length-1;for(;s<o||r<a;)r>=a||s<o&&t[s+1].t<n[r+1].t?(this.tri(t[s].i,t[s+1].i,n[r].i),s++):(this.tri(t[s].i,n[r].i,n[r+1].i),r++)}surfUV(t,n,i,s=[0,0,0],r=null){let a=n.map(l=>i.map(u=>{let c=t(l,u),p=t(l+.001,u),f=t(l-.001,u),d=t(l,u+.001),h=t(l,u-.001),m=p[0]-f[0],x=p[1]-f[1],g=p[2]-f[2],v=d[0]-h[0],b=d[1]-h[1],y=d[2]-h[2],_=x*y-g*b,M=g*v-m*y,w=m*b-x*v;_*(c[0]-s[0])+M*(c[1]-s[1])+w*(c[2]-s[2])<0&&(_=-_,M=-M,w=-w);let T=this.v(...c,_,M,w);if(r){let A=r(l,u);this.u[T*2]=A[0],this.u[T*2+1]=A[1]}return T}));for(let l=0;l<n.length-1;l++)for(let u=0;u<i.length-1;u++)this.quad(a[l][u],a[l+1][u],a[l+1][u+1],a[l][u+1]);return this}blob(t,n,i,s=0,r=0,o=0,a=3.2,l=0){let u=this.lod>1?1:l?this.lod?Math.min(l,3):l:this.lod?2:4,c=(p,f,d)=>{let h=1/Math.pow(Math.abs(p)**a+Math.abs(f)**a+Math.abs(d)**a,1/a);return[s+p*h*t/2,r+f*h*n/2,o+d*h*i/2]};for(let[p,f]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){let d=q(-1,1,u);this.surfUV((h,m)=>{let x=[Math.tan(h*.7854),Math.tan(m*.7854)],g=p===0?[f,x[0],x[1]]:p===1?[x[0],f,x[1]]:[x[0],x[1],f];return c(...g)},d,d,[s,r,o])}return this}limb(t,n,i,s,r=7){let o=new H(...t),a=new H(...n),l=a.clone().sub(o),u=l.length();l.normalize();let c=Math.abs(l.y)>.9?new H(1,0,0):new H(0,1,0);c.addScaledVector(l,-c.dot(l)).normalize();let p=l.clone().cross(c);this.lod&&(r=this.lod>1?3:5);let f=this.lod?[0,1]:[-.5,0,.5,1,1.5];return this.surfUV((d,h)=>{let m=d*6.283185,x,g;h<0?(x=i*Math.cos(-h*Math.PI),g=-i*Math.sin(-h*Math.PI)*.7):h>1?(x=s*Math.cos((h-1)*Math.PI),g=u+s*Math.sin((h-1)*Math.PI)*.7):(x=fi(i,s,h),g=h*u);let v=Math.cos(m)*x,b=Math.sin(m)*x;return[o.x+l.x*g+c.x*v+p.x*b,o.y+l.y*g+c.y*v+p.y*b,o.z+l.z*g+c.z*v+p.z*b]},q(0,1,r),f,o.clone().add(a).multiplyScalar(.5).toArray()),this}pipe(t,n=.08,i=10,s=.3,r=!0){if(!this.lod)return super.pipe(t,n,i,s,r);let o=this.lod>1?3:4,a=t.map(p=>new H(...p)),l=a.length,u=null,c=null;for(let p=0;p<l;p++){let f=a[Math.min(p+1,l-1)].clone().sub(a[Math.max(0,p-1)]).normalize();u||(u=Math.abs(f.y)>.9?new H(1,0,0):new H(0,1,0)),u=u.clone().addScaledVector(f,-u.dot(f)).normalize();let d=f.clone().cross(u),h=[];for(let m=0;m<o;m++){let x=(m+.5)/o*6.283185,g=Math.cos(x),v=Math.sin(x),b=u.x*g+d.x*v,y=u.y*g+d.y*v,_=u.z*g+d.z*v;h.push(this.v(a[p].x+b*n,a[p].y+y*n,a[p].z+_*n,b,y,_))}if(c)for(let m=0;m<o;m++){let x=(m+1)%o;this.quad(c[m],c[x],h[x],h[m])}c=h}return this}geometry(){let t=new mn,n=this.p.length/3;t.setAttribute("position",new An(this.p,3));let i=new Int16Array(n*4),s=new Uint8Array(n*4),r=new Uint8Array(n*4);for(let o=0;o<n*4;o++)i[o]=Math.max(-1,Math.min(1,this.n[o]/127))*32767,s[o]=Math.min(255,Math.max(0,Math.round(this.c[o]))),r[o]=Math.min(255,Math.max(0,Math.round(this.a[o])));for(let o=0;o<n;o++)r[o*4+2]===mt.lamp&&s[o*4+3]===Co.indL&&this.p[o*3]>0&&(s[o*4+3]=Co.indR);return t.setAttribute("aN",new oe(i,4,!0)),t.setAttribute("aC",new oe(s,4,!0)),t.setAttribute("aM",new oe(r,4,!1)),t.setAttribute("aU",new An(this.u,2)),t.setIndex(n>65535?new ri(this.ix,1):new si(this.ix,1)),t.userData.tris=this.ix.length/3,t}},yx=[.42,.7853],qs=class{constructor(t){Object.assign(this,{rs:.06,rt:.06,rf:.08,rr:.08,...t}),this.zm??=(this.front(.6,0)+this.rear(.6,0))/2,this.ym??=.5,this.R=Math.max(2.2,Math.abs(this.front(.6,0)-this.zm)+.5,Math.abs(this.rear(.6,0)-this.zm)+.5)}g(t,n,i){let s=t<0?-t:t,r=0,o=1+(s-this.side(n,i))/this.rs;return o>0&&(r+=o*o),o=1+(n-this.top(i,s))/this.rt,o>0&&(r+=o*o),o=1+(this.front(n,s)-i)/this.rf,o>0&&(r+=o*o),o=1+(i-this.rear(n,s))/this.rr,o>0&&(r+=o*o),Math.sqrt(r)-1}cast(t,n,i,s,r,o,a=0){let l=Math.hypot(s,r,o);s/=l,r/=l,o/=l;let u=0,c=Math.abs(o)>.9?this.R:2.2,p=-1,f=1;for(let M=c>2.3?-2:0;M<12;M++){let w=(u+c)/2,T=this.g(t+s*w,n+r*w,i+o*w);T>0?(c=w,f=T):(u=w,p=T)}let d=u+(c-u)*(p<0&&f>p?-p/(f-p):.5),h=t+s*d,m=n+r*d,x=i+o*d,g=.002,v=this.g(h+g,m,x)-this.g(h-g,m,x),b=this.g(h,m+g,x)-this.g(h,m-g,x),y=this.g(h,m,x+g)-this.g(h,m,x-g),_=1/(Math.hypot(v,b,y)||1);return v*=_,b*=_,y*=_,{p:[h+v*a,m+b*a,x+y*a],n:[v,b,y]}}P(t,n,i,s=0){return t==="side"?this.cast(0,i,n,1,0,0,s):t==="front"?this.cast(n,i,this.zm,0,0,-1,s):t==="rear"?this.cast(n,i,this.zm,0,0,1,s):t==="top"?this.cast(n,this.ym,i,0,1,0,s):this.wrap(n,i,s)}zf(t){return Math.max(this.front(t,0),this.front(t,this.xc(t,this.front(t,0)+.35)))+this.rf}zr(t){return Math.min(this.rear(t,0),this.rear(t,this.xc(t,this.rear(t,0)-.35)))-this.rr}xc(t,n){return Math.max(.02,this.side(t,n)-this.rs)}yc(t){return this.top(t,Math.max(.02,this.side(this.top(t,0)-this.rt,t)-this.rs))-this.rt}wrap(t,n,i=0){let s=this.zf(n),r=this.zr(n),o=this.xc(n,s),a=this.xc(n,r),l=(this.rf+this.rs)*.785,u=(this.rr+this.rs)*.785,c=r-s;if(t<=o)return this.cast(t,n,s,0,0,-1,i);if(t-=o,t<l){let p=t/l*1.5708;return this.cast(o,n,s,Math.sin(p),0,-Math.cos(p),i)}if(t-=l,t<c)return this.cast(0,n,s+t,1,0,0,i);if(t-=c,t<u){let p=t/u*1.5708;return this.cast(a,n,r,Math.cos(p),0,Math.sin(p),i)}return t-=u,this.cast(Math.max(0,a-t),n,r,0,0,1,i)}wlen(t){let n=this.zf(t),i=this.zr(t);return this.xc(t,n)+(this.rf+this.rs)*.785+i-n+(this.rr+this.rs)*.785+this.xc(t,i)}sideS(t,n){return this.xc(n,this.zf(n))+(this.rf+this.rs)*.785+t-this.zf(n)}path(t,n,i=.08,s=!1,r=0){return Di(n,i,s).map(o=>this.P(t,o[0],o[1],r))}build(t,n){let i=this,s=t.lod,r=n.fan||(s?[.7853]:yx),o=n.top===!1,a=n.y0??this.y0??.2,l=n.y1??this.y1??1.4,u=[...r.slice().reverse().map(x=>({e:0,f:-x})),{e:0,f:0},...n.cols.map(x=>({c:x})),{e:1,f:0},...r.map(x=>({e:1,f:x}))],c=[...n.rows.map(x=>({v:x,th:0})),...o?[]:r.map(x=>({v:1,th:x}))],p=n.rowsF?[...n.rowsF.map(x=>({v:x,th:0})),...r.map(x=>({v:1,th:x}))]:c,f=(x,g)=>{let v=i.zf(g),b=i.zr(g);if(x.e===0)return v;if(x.e===1)return b;let y=Array.isArray(x.c)?fi(x.c[0],x.c[1],Math.min(1.2,Math.max(-.2,(g-a)/(l-a)))):x.c;return Math.min(b-.004,Math.max(v+.004,y))},d=(x,g)=>{let v=Array.isArray(x.c)?x.c[0]:x.c??(x.e?i.zr(.6):i.zf(.6)),b=.6;for(let y=0;y<5;y++)b=fi(i.bot(v),o?i.y1:i.yc(v),g),v=f(x,b);return[v,b]},h=x=>{let g=[...x.map(v=>({x:v})),{e:1,f:0},...r.map(v=>({e:1,f:v}))];return[...g.slice().reverse().filter(v=>v.x!==0).map(v=>({...v,s:-1})),...g.map(v=>({...v,s:1}))]},m={side:{A:u,B:c,at(x,g){let[v,b]=d(x,g.v);return[i.xc(b,v),b,v,1,Math.tan(g.th),Math.tan(x.f||0)]},ab:x=>[x[2],x[1]]},front:{A:h(n.xf||[0,.3]),B:p,at(x,g){let[v,b]=d({e:0},g.v),y=i.xc(b,v);return[x.s*(x.e?y:Math.min(x.x,y-.004)),b,v,x.s*Math.tan(x.f||0),Math.tan(g.th),-1]},ab:x=>[x[0],x[1]]},rear:{A:h(n.xr||n.xf||[0,.3]),B:p,at(x,g){let[v,b]=d({e:1},g.v),y=i.xc(b,v);return[x.s*(x.e?y:Math.min(x.x,y-.004)),b,v,x.s*Math.tan(x.f||0),Math.tan(g.th),1]},ab:x=>[x[0],x[1]]},top:o?null:{A:u,B:h(q(0,1,n.nx||4).slice(0,-1).map(x=>x)).map(x=>x.x!==void 0?{...x,u:x.x}:x),at(x,g){let[v,b]=d(x,1),y=i.xc(b,v);return[g.s*(g.e?y:g.u*y),b,v,g.s*Math.tan(g.f||0),1,Math.tan(x.f||0)]},ab:x=>[x[0],x[2]]}};for(let x of["side","front","rear","top"]){let g=m[x];if(!g||n.only&&!n.only.includes(x))continue;let v=g.A.length,b=g.B.length,y=[];for(let A=0;A<v;A++){y.push([]);for(let S=0;S<b;S++){let R=i.cast(...g.at(g.A[A],g.B[S]));R.ab=g.ab(R.p),y[A].push(R)}}let _=new Uint8Array(v*b),M=(A,S)=>[y[A][S].ab,y[A+1][S].ab,y[A+1][S+1].ab,y[A][S+1].ab],w=[];for(let A of n.holes||[])if(A.ch===x){let S=ch(A.poly);if(A.flat||s>1){for(let D=0;D<v-1;D++)for(let V=0;V<b-1;V++){let G=M(D,V),tt=(G[0][0]+G[1][0]+G[2][0]+G[3][0])/4,dt=(G[0][1]+G[1][1]+G[2][1]+G[3][1])/4;lh(A.poly,tt,dt)&&(_[D*b+V]=A.fill?2:1,w.push({flat:A.fill,i:D,j:V}))}continue}let R=99,I=-1,C=99,L=-1;for(let D of A.poly){let V=!1;for(let G=0;G<v-1&&!V;G++)for(let tt=0;tt<b-1;tt++)if(lh(M(G,tt),D[0],D[1])){R=Math.min(R,G),I=Math.max(I,G+1),C=Math.min(C,tt),L=Math.max(L,tt+1),V=!0;break}if(!V){let G=1e9,tt=0,dt=0;for(let Tt=0;Tt<v-1;Tt++)for(let Ut=0;Ut<b-1;Ut++){let $=M(Tt,Ut),et=Math.hypot(($[0][0]+$[2][0])/2-D[0],($[0][1]+$[2][1])/2-D[1]);et<G&&(G=et,tt=Tt,dt=Ut)}R=Math.min(R,tt),I=Math.max(I,tt+1),C=Math.min(C,dt),L=Math.max(L,dt+1)}}if(I<0){console.warn("hole outside",A.n||x);continue}for(let D=R;D<I;D++)for(let V=C;V<L;V++)_[D*b+V]&&console.warn("holes overlap",A.n||x,D,V),_[D*b+V]=1;let E=[];for(let D=R;D<I;D++)E.push(y[D][C]);for(let D=C;D<L;D++)E.push(y[I][D]);for(let D=I;D>R;D--)E.push(y[D][L]);for(let D=L;D>C;D--)E.push(y[R][D]);let N=D=>{let V=Math.atan2((D[1]-S[1])/S[3],(D[0]-S[0])/S[2]);return V<0?V+6.283185:V},F=D=>D.sort((V,G)=>V.t-G.t),B=Di(s&&A.poly.length>12?A.poly.filter((D,V)=>V%2===0):A.poly,s?.5:A.d||.1).map(D=>{let V=i.P(x,D[0],D[1]);return V.ab=D,V});w.push({A:F(E.map(D=>({e:D,t:N(D.ab)}))),B:F(B.map(D=>({e:D,t:N(D.ab)}))),closed:!0,c:S})}if(x==="side")for(let A of n.arches||[]){let S=A.poly||q(-.16,Math.PI+.16,s?s>1?6:8:20).map(D=>[A.z-Math.cos(D)*A.r,A.y+Math.sin(D)*A.r*(A.k||1)]).map(D=>[D[0],Math.max(D[1],i.bot(D[0])+.001)]);A.out=S;let R=99,I=-1,C=0;for(let D of S)for(let V=0;V<v-1;V++)for(let G=0;G<b-1;G++)lh(M(V,G),D[0],D[1]+.002)&&(R=Math.min(R,V),I=Math.max(I,V+1),C=Math.max(C,G+1));if(I<0)continue;for(let D=R;D<I;D++)for(let V=0;V<C;V++)_[D*b+V]=1;let L=D=>{let V=Math.atan2(D[1]-A.y,A.z-D[0]);return V<-1.6?V+6.283185:V},E=[];for(let D=0;D<C;D++)E.push(y[R][D]);for(let D=R;D<I;D++)E.push(y[D][C]);for(let D=C;D>=0;D--)E.push(y[I][D]);let N=S.map(D=>{let V=i.P("side",D[0],D[1]);return V.ab=D,V}),F=s?null:S.map(D=>{let V=(A.r+(A.fl||.05))/A.r,G=[A.z+(D[0]-A.z)*V,D[1]<=i.bot(D[0])+.004?i.bot(D[0])+.001:A.y+(D[1]-A.y)*V],tt=i.P("side",G[0],G[1]);return tt.ab=G,tt}),B=D=>D.map(V=>({e:V,t:L(V.ab)})).sort((V,G)=>V.t-G.t);F?(w.push({A:B(E),B:B(F),c:[A.z,A.y]}),w.push({A:B(F),B:B(N),c:[A.z,A.y]})):w.push({A:B(E),B:B(N),c:[A.z,A.y]})}let T=A=>{let S=new Map,R=(E,N,F)=>{let B=S.get(E);B||S.set(E,B=[]);for(let V of B)if(V[0]===N&&V[1]===F)return V[2];t.cm=N,t.pt=F;let D=t.v(...E.p,...E.n);if(n.uv){let V=n.uv(x,E.ab[0],E.ab[1],E.p);t.u[D*2]=V}return B.push([N,F,D]),D},I=t.pt,C=t.cm,L=(E,N,F)=>{let B=n.mat?n.mat(x,E,N,F,A):"p1";return B?(typeof B=="string"&&(B=Ft[B]||xn[B]),B):null};for(let E=0;E<v-1;E++)for(let N=0;N<b-1;N++){if(_[E*b+N])continue;let F=[y[E][N],y[E+1][N],y[E+1][N+1],y[E][N+1]],B=(F[0].ab[0]+F[1].ab[0]+F[2].ab[0]+F[3].ab[0])/4,D=(F[0].ab[1]+F[1].ab[1]+F[2].ab[1]+F[3].ab[1])/4,V=L(B,D,F[0].p);if(!V)continue;let G=n.part?n.part(x,B,D,A):I;t.quad(...F.map(tt=>R(tt,V,G)))}for(let E of w){if(E.flat!==void 0||!E.A){if(E.flat){let{i:G,j:tt}=E,dt=Ft[E.flat]||E.flat;t.quad(...[y[G][tt],y[G+1][tt],y[G+1][tt+1],y[G][tt+1]].map(Tt=>R(Tt,dt,I)))}continue}let N=E.closed?[...E.A,{e:E.A[0].e,t:E.A[0].t+6.283185}]:E.A,F=E.closed?[...E.B,{e:E.B[0].e,t:E.B[0].t+6.283185}]:E.B,B=0,D=0,V=(G,tt,dt)=>{let Tt=(G.ab[0]+tt.ab[0]+dt.ab[0])/3,Ut=(G.ab[1]+tt.ab[1]+dt.ab[1])/3,$=L(Tt,Ut,G.p);if(!$)return;let et=n.part?n.part(x,Tt,Ut,A):I;t.tri(R(G,$,et),R(tt,$,et),R(dt,$,et))};for(;B<N.length-1||D<F.length-1;)D>=F.length-1||B<N.length-1&&N[B+1].t<F[D+1].t?(V(N[B].e,N[B+1].e,F[D].e),B++):(V(N[B].e,F[D].e,F[D+1].e),D++)}t.pt=I,t.cm=C};x==="side"?t.mirror(T):T(0)}return this}seam(t,n,i,s=.007,r=!1,o="gap"){if(t.lod>1||t.lod&&s<.009)return this;let a=this.path(n,i,.16,r);return t.mat(o).strip(a,[[.0011,-s*.45],[.0011,s*.45]],{closed:r}),this}window(t,n,i,{frame:s="rubber",fw:r=.018,off:o=-.012,tint:a="glass",depth:l=.03,part:u=t.pt,rings:c=3,uv:p=null,slim:f=!1}={}){if(t.lod>1)return this;let d=ch(i),h=Di(t.lod&&i.length>12?i.filter((S,R)=>R%2===0):i,t.lod?.4:.16),m=h.map(S=>this.P(n,S[0],S[1])),x=this.P(n,d[0],d[1]).p,g=t.pt;t.pt=u,!t.lod&&f?t.mat(s).strip(m,[[-l,.002],[.007,r*.4],[0,r]],{closed:!0,c:x}):t.lod?r&&t.mat(s).strip(m,[[.012,-.004],[.009,r*1.1]],{closed:!0,c:x}):t.mat(s).strip(m,[[-l,.002],[.003,.001],[.008,r*.35],[.006,r*.8],[0,r]],{closed:!0,c:x}),t.pt=g;let v=t.gl||t,b=v.pt,y=v.cm;v.pt=u,v.m=t.m.slice(),v.mat(a);let _=t.lod?1:c,M=[];for(let S=0;S<_;S++){let R=1-S/_;M.push(h.map(I=>{let C=d[0]+(I[0]-d[0])*R,L=d[1]+(I[1]-d[1])*R,E=this.P(n,C,L,o),N=v.v(...E.p,...E.n),F=p?p(C,L):[(C-d[0])/d[2],(L-d[1])/d[3]];return v.u[N*2]=F[0],v.u[N*2+1]=F[1],N}))}let w=this.P(n,d[0],d[1],o),T=v.v(...w.p,...w.n),A=h.length;for(let S=0;S<_;S++)for(let R=0;R<A;R++){let I=(R+1)%A;S<_-1?v.quad(M[S][R],M[S][I],M[S+1][I],M[S+1][R]):v.tri(M[S][R],M[S][I],T)}return v.pt=b,v.cm=y,this}lens(t,n,i,s,{off:r=.004,dome:o=.012,rings:a=3,rim:l=null,rw:u=.012}={}){t.lod&&(r+=.014);let c=ch(i),p=c[2]>.34,f=n==="wrap"&&c[2]>.2,d=t.lod?p||f?Di(i.filter((v,b)=>b%2===0),f?.16:.3):i.length>14?i.filter((v,b)=>b%2===0):i:Di(i,.07),h=d.length;t.lod&&(a=p||f?2:1,n==="wrap"&&(r+=r>.029?.022:.012)),l&&t.lod<2&&t.mat(l).strip(d.map(v=>this.P(n,v[0],v[1])),t.lod?[[r+.003,0],[.01,u*1.15]]:[[-.004,-.002],[r+.005,u*.25],[0,u]],{closed:!0,c:this.P(n,c[0],c[1]).p}),t.mat(s);let m=[];for(let v=0;v<a;v++){let b=1-v/a;m.push(d.map(y=>{let _=c[0]+(y[0]-c[0])*b,M=c[1]+(y[1]-c[1])*b,w=this.P(n,_,M,r+o*(1-b*b)),T=t.v(...w.p,...w.n);return t.u[T*2]=(_-c[0])/c[2],t.u[T*2+1]=(M-c[1])/c[3],T}))}let x=this.P(n,c[0],c[1],r+o),g=t.v(...x.p,...x.n);for(let v=0;v<a;v++)for(let b=0;b<h;b++){let y=(b+1)%h;v<a-1?t.quad(m[v][b],m[v][y],m[v+1][y],m[v+1][b]):t.tri(m[v][b],m[v][y],g)}return this}decal(t,n,i,s,r,o,a,{off:l=.0016,m:u="decal",skew:c=0}={}){if(t.lod>1)return this;t.lod&&(l+=.01);let p=Math.max(1,Math.round(Math.abs(r-s)/(t.lod?.4:.12))),f=Math.max(1,Math.round(Math.abs(a-o)/(t.lod?.4:.12)));t.mat(u);let d=q(0,1,p).map(h=>q(0,1,f).map(m=>{let x=fi(o,a,m),g=this.P(n,fi(s,r,h)+c*m,x,l),v=t.v(...g.p,...g.n);return t.u[v*2]=fi(i.u0,i.u1,h),t.u[v*2+1]=fi(i.v0,i.v1,m),v}));for(let h=0;h<p;h++)for(let m=0;m<f;m++)t.quad(d[h][m],d[h+1][m],d[h+1][m+1],d[h][m+1]);return this}rail(t,n,i,s,r,o,{d:a=.09,ch:l="wrap",caps:u=!0,uv:c=null}={}){t.lod&&o.length>4&&(o=o.filter((h,m)=>m%2===0||m===o.length-1));let p=Math.max(2,Math.round(Math.abs(s-i)/(t.lod>1?.8:t.lod?.3:a))),f=q(i,s,p).map(h=>this.P(l,h,typeof r=="function"?r(h):r)),d=f[0].p[1];return t.mat(n).strip(f,o,{c:[f[0].p[0],d-5,f[0].p[2]],caps:u,uv:c}),this}};var _x=384,Mx=16,wx=40,Sx=32,cu=(e,t)=>{let n=new ys(new Float32Array(e*t*4),e,t,fo,Ha);return n.minFilter=n.magFilter=mr,n.needsUpdate=!0,n},Tx=cu(Mx,_x),Ax=cu(Sx*2,wx);es.uVeh={value:Tx};es.uTyp={value:Ax};es.uDecal={value:null};var O={body:0,wFL:1,wFR:2,wRL:3,wRR:4,wheel:5,dFL:6,dFR:7,slide:8,boot:9,bumpF:10,bumpR:11,driver:12,paxA:13,paxB:14,hang:15,wipe:16,fork:17,forkW:18,arms:19,sail:20,leg0:21,leg1:22,leg2:23,leg3:24,shin0:25,shin1:26,shin2:27,shin3:28,head:29,tail:30,paxC:31},Ex=`in vec3 position; in vec4 aN,aC,aM; in vec2 aU; in float iId; uniform highp sampler2D uVeh,uTyp; uniform mat4 viewMatrix,projectionMatrix; uniform float uTime;
int gI,gT; vec4 veh(int k){return texelFetch(uVeh,ivec2(k,gI),0);} vec4 typ(int p,int k){return texelFetch(uTyp,ivec2(p*2+k,gT),0);}
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
vec3 rx3(vec3 v,vec3 a,float t){float c=cos(t),s=sin(t);return v*c+cross(a,v)*s+a*dot(a,v)*(1.-c);}
float gDent; vec4 gT0;
void place(inout vec3 p,inout vec3 n){
 gI=int(iId+.5);vec4 t0=veh(0);gT0=t0;gT=int(t0.w+.5);int pt=int(aM.w+.5);gDent=0.;vec4 t5=veh(5);
 if(pt==0||(pt>=6&&pt<=11)){for(int i=0;i<4;i++){vec4 d=veh(8+i);if(d.w<=0.)continue;vec3 q=p-d.xyz;float r2=.10+d.w*1.1;float w=exp(-dot(q,q)/r2)*d.w;if(w<.002)continue;vec3 dir=-normalize(vec3(d.x*1.4,d.y>1.05?1.2:.0,d.z*.55)+1e-4);float cr=.75+.5*sin(p.y*23.+p.z*17.+float(i))*sin(p.x*19.-p.z*11.);p+=dir*w*cr;n=normalize(n+dir*0.+(2.*w/r2)*dot(dir,n)*(q-n*dot(q,n))*1.6);gDent+=w*3.;}}
 if(pt==0)return;
 vec4 pv=typ(pt,0),ax=typ(pt,1);vec3 o=pv.xyz;
 if(pt<=4){vec4 sp=veh(4),su=veh(6);float s=pt==1?sp.x:pt==2?sp.y:pt==3?sp.z:sp.w,h=pt==1?su.x:pt==2?su.y:pt==3?su.z:su.w;p-=o;p=rx3(p,vec3(1.,0.,0.),-s);n=rx3(n,vec3(1.,0.,0.),-s);if(pt<=2){float a=t5.x*ax.w;p=rx3(p,vec3(0.,1.,0.),a);n=rx3(n,vec3(0.,1.,0.),a);}p+=o;p.y+=h;if(pv.w>.5){vec4 f0=typ(17,0),f1=typ(17,1);p-=f0.xyz;p=rx3(p,f1.xyz,t5.x*f1.w);n=rx3(n,f1.xyz,t5.x*f1.w);p+=f0.xyz;}return;}
 float a=0.;
 if(pt==5)a=t5.x*ax.w;
 else if(pt<=9){vec4 d=veh(7);float k=pt==6?d.x:pt==7?d.y:pt==8?d.z:d.w;if(pv.w>.5){float e=smoothstep(0.,.18,k);p+=vec3(.075*e*sign(o.x),0.,0.)+ax.xyz*ax.w*k;return;}a=k*ax.w;}
 else if(pt==10||pt==11){vec4 b=veh(13);float k=pt==10?b.y:b.z;a=k*.30;p.y-=k*.06;}
 else if(pt==12||pt==13||pt==14||pt==31||pt==19){vec4 d=veh(12);int m=int(d.y+.5);bool on=pt==12||pt==19?d.x>.5:pt==13?(m&1)>0:pt==14?(m&2)>0:(m&4)>0;if(!on){p=vec3(0.,-50.,0.);return;}float br=sin(uTime*1.7+t5.z*40.)*.004;p.y+=br;if(pt==19){a=t5.x*ax.w;}else{p.x+=d.z*.10*max(p.y-o.y,0.);p.z+=d.w*.10*max(p.y-o.y,0.);if(pt==14){a=sin(uTime*2.1+t5.z*9.)*.05;}}}
 else if(pt==15){vec4 d=veh(12);float ph=aC.a*37.;vec3 q=p;float l=aU.y;p.x+=(d.z*.55+sin(uTime*3.1+ph+p.z*3.)*.07*(.3+abs(d.w)))*l;p.z+=(d.w*.55+cos(uTime*2.7+ph+p.x*3.)*.05*(.3+abs(d.z)))*l;return;}
 else if(pt==16)a=veh(13).w*ax.w;
 else if(pt==17||pt==18)a=t5.x*ax.w;
 else if(pt==20)a=veh(14).z*ax.w;
 else if(pt<=28){vec4 g=veh(14);int l=(pt-21)&3;float ph=g.x*6.2831853+(l==0||l==3?0.:3.14159);float A=min(g.y*.42,.62);if(pt>=25){vec4 k0=typ(pt,0),k1=typ(pt,1);float b=max(0.,cos(ph))*A*1.7*k1.w;p-=k0.xyz;p=rx3(p,k1.xyz,b);n=rx3(n,k1.xyz,b);p+=k0.xyz;pv=typ(pt-4,0);ax=typ(pt-4,1);o=pv.xyz;}a=sin(ph)*A*ax.w;}
 else if(pt==29)a=(sin(veh(14).x*12.566)*.05*min(veh(14).y,1.5)+sin(uTime*.9+t5.z*20.)*.05)*ax.w;
 else if(pt==30)a=sin(uTime*2.3+t5.z*30.)*.18*ax.w;
 p-=o;p=rx3(p,ax.xyz,a);n=rx3(n,ax.xyz,a);p+=o;
}`,mS=Rx()+Ex+`out vec3 vP,vW,vN; flat out vec3 vNo; out vec4 vC; flat out vec4 vM; out vec2 vU; flat out vec4 vA,vB,vS,vO; out float vD; flat out float vBr,vMv;
void main(){vec3 p=position,n=aN.xyz;place(p,n);vMv=veh(14).y<.12?0.:veh(5).y>2047.5?2.:1.;vP=position;vNo=aN.xyz;vC=aC;vM=vec4(aM.x/255.,aM.y/255.,aM.z,aM.w);vU=aU;vD=gDent;vA=veh(2);vB=veh(3);vS=veh(5);vO=veh(15);
 int br=int(veh(13).x+.5);int c=(position.z<0.?0:2)+(position.x>0.?1:0);vBr=float((br>>c)&1);
 vec4 q=veh(1);vec3 w=qr(q,p)+gT0.xyz;vN=qr(q,n);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;function Rx(){return""}var Cx="vec3 skinTone(float h){return h<.3?vec3(.36,.20,.115):h<.65?vec3(.45,.27,.165):h<.88?vec3(.27,.145,.08):vec3(.54,.35,.23);} vec3 shirtCol(float h){h=fract(h*7.77);return h<.2?vec3(.62,.61,.57):h<.36?vec3(.12,.22,.42):h<.5?vec3(.36,.08,.06):h<.64?vec3(.16,.17,.18):h<.78?vec3(.42,.52,.60):h<.9?vec3(.50,.36,.14):vec3(.10,.28,.18);}",xS=bn+Kc.replaceAll("uNight*lit","uNight*0.*lit")+Cx+"uniform sampler2D uDecal,uEnv; uniform mat4 viewMatrix; in vec3 vP,vW,vN; flat in vec3 vNo; in vec4 vC; flat in vec4 vM; in vec2 vU; flat in vec4 vA,vB,vS,vO; in float vD; flat in float vBr,vMv;"+Zc+`
vec3 lampState(int ch,out float on){int b=int(vS.y+.5);on=float((b>>ch)&1);return vec3(1.);}
void main(){
 vec3 N=normalize(vN);bool back=!gl_FrontFacing;if(back)N=-N;int k=int(vM.z+.5);vec3 al,em=vec3(0.);float ro=vM.x,me=vM.y,tr=0.;vec3 p=vP,ng=vNo;float dist=length(vW-uCam);vec3 V=normalize(uCam-vW);
 if(k<40){surf(vP,vW,vNo,max(0.,0.),vC,vM.xyz,vU,dist,N,al,ro,me,em,tr);if(k==9)em=al*vC.a*(1.+4.*uNight);}
 else{
  vec3 c=vC.rgb*vC.rgb;al=c;float dirt=vA.w,wear=vB.w,seed=vS.z;vec2 uv=planar(p,ng);float near=smoothstep(40.,10.,dist);
  float n1=textureLod(uNoise,uv*.23+seed*7.,0.).r,n2=textureLod(uNoise,uv*1.1+seed*3.,0.).r,n3=textureLod(uNoise,uv*3.7+seed,0.).g;float up=smoothstep(.35,.9,ng.y);
  if(k==60){float w=max(fwidth(vU.x),1e-4);al=mix(vA.rgb,vB.rgb,smoothstep(-w,w,vU.x));}bool pnt=k==40||k==41||k==42||k==57||k==49||k==44||k==60;
  if(k==40)al=vA.rgb*c;else if(k==41)al=vB.rgb*c;
  if(k==40&&int(vO.w+.5)==int(vM.w+.5)&&vO.w>.5)al=vO.rgb;
  if(back&&pnt){al=vec3(.16,.145,.125);ro=.9;pnt=false;}
  if(k==44){vec2 q=vU;float a=vC.a*255.;if(a>.5){float nn=floor(a/16.),st=1./8.;q.x+=floor(fract(seed*91.7)*nn)*st;}vec4 s=texture(uDecal,q);if(s.a<.45||back)discard;al=s.rgb*s.rgb;ro=.38;al*=.86+.2*n2;}
  if(k==49){vec2 g=vU/.052;vec2 f=fwidth(g);vec2 t=abs(fract(g*.5)-.5)*2.;vec2 s=smoothstep(.5-f,.5+f,t);float x=abs(s.x-s.y);al=mix(vec3(.80,.79,.75),vec3(.012),x);if(vU.y<0.||vU.y>.104)al=vec3(.8,.79,.75);}
  if(pnt){
   float fine=smoothstep(.0012,.0,abs(fract(n2*3.+uv.x*.35+uv.y*.9)-.5)*.02)*0.;
   float low=smoothstep(.80,.12,p.y),film=dirt*(.10+.42*low+.24*up)*(.72+.5*smoothstep(.30,.70,n1))+dirt*.22*smoothstep(.50,.74,n2)*low;
   float run=smoothstep(.55,.72,textureLod(uNoise,vec2(uv.x*1.3,uv.y*.06)+seed,0.).r)*(1.-up)*dirt;
   al*=.95+.1*n1;float chip=smoothstep(.71,.74,n2*.62+n3*.26+wear*.13)*wear*near;float rus=smoothstep(.64,.70,n1*.42+n2*.38+wear*.16-.10*smoothstep(.2,.7,p.y))*wear;
   al=mix(al,vec3(.33,.31,.29),chip*.8);al=mix(al,mix(vec3(.17,.075,.03),vec3(.09,.045,.025),n3),rus*.9);ro=mix(ro,.8,max(rus,chip*.7));
   float scr=vD*smoothstep(.35,.62,n2+.25*n3);al=mix(al,vec3(.24,.23,.22),sat(scr*.85));ro=mix(ro,.55,sat(vD*1.4));
   ro+=.07*wear+.05*n1;al=mix(al,vec3(.40,.33,.235),sat(film*.62));al*=1.-.16*run;ro=mix(ro,.72,sat(film*1.05));
  }
  else if(k==43){float on;int ch=int(vC.a*255.+.5);lampState(ch,on);float r=length(vU);vec2 q=vU;
   // a bowl behind the lens: the normal leans inwards, flutes of the glass break the picture
   float fl=ch==0?abs(fract(q.x*5.)-.5)*2.:max(abs(fract(q.x*7.)-.5),abs(fract(q.y*7.)-.5))*2.;vec3 TX=normalize(cross(vec3(0.,1.,0.),N)+1e-4),TY=cross(N,TX);
   if(ch==0||ch==5){N=normalize(N-TX*q.x*.75-TY*q.y*.75+TX*(fl-.5)*.22*near);me=.92;ro=.11;al=vec3(.86,.87,.85)*(.55+.45*smoothstep(1.,.35,r));al=mix(al,vec3(.95,.93,.86),smoothstep(.26,.2,r));float dv=smoothstep(.97,.86,max(abs(q.x),abs(q.y)));al*=mix(.35,1.,dv);}
   else{N=normalize(N+TX*(fract(q.x*7.)-.5)*.35*near+TY*(fract(q.y*7.)-.5)*.35*near);al*=.55+.6*fl;ro=.14;}
   if(vBr>.5&&ch<7){on*=.0;float cr=step(.46,textureLod(uNoise,q*.31+seed,0.).g);al*=mix(.18,.75,cr);me*=cr;ro=mix(.7,ro,cr);}
   if(ch==2)on=max(on,.0);float blink=(ch==3||ch==4)?step(.5,fract(uTime*1.45+seed*3.)):1.;if(ch==8)blink=step(.5,fract(uTime*2.3))*step(.25,fract(uTime*9.2));if(ch==9)blink=step(.5,fract(uTime*2.3+.5))*step(.25,fract(uTime*9.2));on*=blink;
   float core=exp(-r*r*(ch==0?3.2:1.1));vec3 lc=c;float pw=ch==0?9.+16.*uNight:ch==5?6.:ch==7?1.2+2.2*uNight:ch==6?1.6:ch>=8?9.+10.*uNight:ch==1?.9+1.6*uNight:3.2+4.5*uNight;if(ch==0)lc=mix(vec3(1.,.80,.48),vec3(.86,.93,1.),step(.62,fract(seed*5.3)));
   if(ch==10){lc=.5+.5*cos(6.283*(vU.x*.7+vec3(0.,.33,.67))+uTime*2.4+seed*9.);lc*=lc;on=sat(on);}
   em=lc*pw*on*(.25+1.3*core);if(on>.5)me*=.4;}
  else if(k==45){al=vec3(.02,.03,.03);ro=.05;}
  else if(k==46||k==50||k==54||k==59){al*=.8+.4*n1;float d=(k==54?.10:.32)*dirt*(up+.35+.5*smoothstep(.7,.1,p.y));if(k==50)d*=.4;al=mix(al,vec3(.36,.29,.20),sat(d));if(k==46)al*=.9+.25*n3;if(k==59)al=mix(al,vec3(.20,.10,.05),n2);}
  else if(k==47){float pit=smoothstep(.60,.72,n2*.6+n3*.3+wear*.18)*wear;al*=.92+.1*n1;al=mix(al,vec3(.16,.08,.04),pit);me*=1.-pit;ro=mix(ro+.05*dirt,.8,pit);float d=dirt*(.12+.4*up+.25*smoothstep(.6,.1,p.y))*smoothstep(.3,.6,n1);al=mix(al,vec3(.40,.33,.235),sat(d));me*=1.-sat(d);ro=mix(ro,.7,sat(d));}
  else if(k==48){float tread=1.-abs(ng.x);if(tread>.55){float g=smoothstep(.12,.2,abs(fract(vU.x*4.)-.5))*smoothstep(.10,.18,abs(fract(vU.y*34.+floor(vU.x*4.)*.5)-.5));al*=mix(.30,1.,mix(1.,g,near));N=normalize(N);}al*=.8+.4*n2;al=mix(al,vec3(.30,.245,.175),sat(dirt*(.08+.26*n1)));}
  else if(k==53){al*=.85+.25*n1;float d=dirt*(.35+.6*smoothstep(.35,.65,n2));al=mix(al,vec3(.30,.23,.16),sat(d));me*=1.-sat(d);ro=mix(ro,.8,sat(d));}
  else if(k==51){al=shirtCol(seed+vC.a*3.);float st=step(.6,fract(seed*13.+vC.a))*step(.5,fract(p.y*14.));al=mix(al,al*.55+.18,st);al*=.8+.35*n2;tr=.12;}
  else if(k==58){al=mix(vec3(.05,.065,.10),vec3(.09,.075,.055),step(.5,fract(seed*17.)));al*=.8+.4*n2;}
  else if(k==52){al=skinTone(fract(seed*23.7+vC.a*5.));tr=.22;ro=.55;}
  else if(k==55){float f=textureLod(uNoise,vec2(uv.x*6.,uv.y*6.),0.).g;al*=.45+1.1*f;N=normalize(N+(vec3(f,n3,n2)-.5)*.9);tr=.2;ro=.95;}
  else if(k==56){float on;lampState(10,on);vec3 lc=c;float run=.55+.45*sin(uTime*5.+vU.x*18.);em=lc*(.4+7.*uNight)*on*run;al=c*.5;}
  if(uWet>0.){al*=1.-.2*uWet*up;ro=mix(ro,min(ro,.12),uWet*.6);}
 }
 o0=vec4(sqrt(sat(al)),tr);o1=vec4(N,clamp(ro,.05,1.));/* for the temporal filter: 0 = stands on the street, 1 = drives, 2 = the car of the player, it stays where it is on the screen */ o2=vec4(em,sat(me)*.9+vMv);}`;var Px={m:1e3,cg:.52,zc:0,F:5200,P:5e4,top:33,rev:8,br:9.5,mu:.98,muR:1.04,stiff:8.5,hz:1.75,damp:.42,bump:.11,droop:.1,arb:.35,roll:.45,steer:.6,rate:3.2,drive:"r",yawK:2.6,slide:.4,drag:.42,help:1};function hu(e){let t=e.ph={...Px,...e.ph},n=e.wheels,i=n.length;t.n=i,t.wx=n.map(m=>m.x),t.wz=n.map(m=>m.z),t.wr=n.map(m=>m.r);let s=0,r=0,o=0,a=0,l=(Math.min(...t.wz)+Math.max(...t.wz))/2;t.front=t.wz.map(m=>m<l),t.wz.forEach((m,x)=>{t.front[x]?(s+=m,o++):(r+=m,a++)}),s/=o||1,r/=a||1,t.nf=o||1,t.nr=a||1,t.wb=Math.max(.6,r-s),t.zf=s,t.zr=r;let u=(t.zc-s)/t.wb;t.share=t.wz.map((m,x)=>t.front[x]?(1-u)/o:u/a);let c=t.hz*6.2832;t.k=t.share.map(m=>m*t.m*c*c),t.c0=9.81/(c*c),t.d=t.share.map(m=>2*t.damp*m*t.m*c),t.drv=t.wz.map((m,x)=>t.drive==="a"||t.drive==="f"===t.front[x]?1:0);let p=t.drv.reduce((m,x)=>m+x,0)||1;t.drv=t.drv.map(m=>m/p),t.pair=t.wz.map((m,x)=>t.wz.findIndex((g,v)=>v!==x&&Math.abs(g-m)<.05&&t.wx[v]*t.wx[x]<0));let f=e.len,d=e.wid,h=e.h;return t.Ix=t.m/12*(h*h*.7+f*f)*.95,t.Iy=t.m/12*(f*f+d*d)*(t.iy||1),t.Iz=t.m/12*(h*h+d*d)*1.25,t.hx=d/2,t.hz2=f/2,t.rad=Math.hypot(t.hx,t.hz2),t}var vS=new Float64Array(9);var _0=2048,Ix=256,ge=(e,t,n,i)=>({u0:(e+1.5)/_0,u1:(e+n-1.5)/_0,v0:1-(t+i-1.5)/_0,v1:1-(t+1.5)/_0}),Or=(e,t=128)=>ge(0,e,Ix,t),U={platePriv:Or(0,96),plateTaxi:Or(96,96),plateTruck:Or(192,96),plateBus:Or(288,96),platePolice:Or(384,96),taxiNo:Or(480,96),st:Array.from({length:16},(e,t)=>ge(t*128,576,128,128)),w:Array.from({length:28},(e,t)=>ge(t%4*512,704+(t>>2)*96,512,96)),taxi:ge(0,1376,512,128),police:ge(512,1376,512,128),policeE:ge(1024,1376,512,128),route:ge(1536,1376,512,128),orn:ge(0,1504,512,64),orn2:ge(0,1568,512,64),busNo:ge(512,1504,256,128),deliv:ge(768,1504,256,128),busTxt:ge(1024,1504,512,128),water:ge(1536,1504,512,128),sitt:ge(0,1632,512,128),party:ge(512,1632,512,128),boat:ge(1024,1632,512,128),stripes:ge(1536,1632,512,128),flames:ge(0,1760,512,128),kilim:ge(512,1760,512,128),tuk:ge(1024,1760,512,128),eyes:ge(1536,1760,512,128),folkA:ge(0,1888,1024,160),folkB:ge(1024,1888,1024,160)};var W=(e,t,n)=>e+(t-e)*n,M0=128/255;function jt(e,t,n,i,s=0,r=0,o=0,a=!1){if(e.lod>1)return;let l=e.cm;e.cm={...Ft.decal,e:a?M0:0};let u=[[-1,-1,t.u0,t.v0],[1,-1,t.u1,t.v0],[1,1,t.u1,t.v1],[-1,1,t.u0,t.v1]].map(([c,p,f,d])=>{let h=e.v(s+c*n/2,r+p*i/2,o,0,0,1);return e.u[h*2]=f,e.u[h*2+1]=d,h});e.quad(...u),e.cm=l}var ne=(e,t,n,i,s,r,o,a,l)=>e.decal(t,"side",i,s+n*r/2,s-n*r/2,o,a,l);function _t(e,t,n,i,s,r,o=.35,a=0){e.lod>1||(e.push().move(n,i,s),r||e.ry(Math.PI),e.rx(a),e.mat("steel").box(o,o*.5,.008,0,0,0,.002),jt(e,t,o-.008,o*.5-.008,0,0,.0052,!0),e.pop())}function ui(e,t,n,i="steel",s={}){let r=e.lod,o=r?9:22,a=s.rim??t*.6,l=n/2,u=Math.min(.03,t*.09);if(e.push().rz(-Math.PI/2),r>1){e.mat("tyre").lathe([[0,l*.78],[t,l*.78],[t,-l]],12),e.mat(s.m||(i==="cover"?"rim":"rimd")).lathe([[0,l*.92],[a,l*.92]],12),e.pop();return}let c=e.p.length/3;e.mat("tyre").lathe(r?[[a*.98,l*.9],[(a+t)/2,l*1.03],[t-u*.3,l*.7],[t-u*.3,-l*.95]]:[[a*.98,l*.82],[a+.012,l*.99],[(a+t)/2,l*1.04],[t-u,l*.92],[t-u*.12,l*.66],[t-u*.12,-l*.66],[t-u,-l*.92],[a+.012,-l]],r?20:o,0,0,0,0,Math.PI*2,.2);{let h=e.p.length/3,m=e.m;for(let x=c;x<h;x++){let g=Math.atan2(e.p[x*3+2]-m[11],e.p[x*3+1]-m[7])/6.28318+.5;e.u[x*2]=(e.p[x*3]-m[3])/n*(m[1]>0?1:-1)+.5,e.u[x*2+1]=g}}let p=s.m||"rim",f=s.dish??.035,d=r?18:o;if(r&&(i==="steel"||i==="truck"||i==="cover")){e.mat(p).lathe([[a,l*.9],[a*.84,l*(i==="cover"?1.02:.34)],[a*.4,l*(i==="cover"?1.08:.64)],[0,l*(i==="cover"?1.12:.64)]],d),i!=="cover"&&e.mat(s.cap===0?"rimd":s.capm||"chrome").lathe([[a*.4,l*.64],[a*.28,l*.96],[0,l*1.02]],12),e.pop();return}if(i==="steel"||i==="truck"){if(e.mat(p).lathe([[a,l*.86],[a*.985,l*.93],[a*.93,l*.9],[a*.9,l*.55],[a*.82,l*.3],[a*.66,l*.36],[a*.5,l*.62],[a*.3,l*.66],[0,l*.64]],d,0,0,0,0,6.28318,.3),!r){e.mat("dark");let h=s.holes||10;for(let m=0;m<h;m++){let x=m/h*6.28318;e.push().ry(x).move(a*.735,l*.355,0).rz(-.1),e.lathe([[0,.003],[a*.078,.003]],6),e.pop()}}if(s.cap!==0?e.mat(s.capm||"chrome").lathe([[a*.4,l*.64],[a*.38,l*.8],[a*.24,l*.98],[0,l*1.04]],r?12:18,0,0,0,0,6.28318,.2):e.mat("rimd").lathe([[a*.22,l*.6],[a*.2,l*1.02],[0,l*1.06]],10),!r&&(i==="truck"||s.cap===0)){e.mat("iron");let h=i==="truck"?6:5;for(let m=0;m<h;m++){let x=m/h*6.28318;e.cyl(.012,.02,Math.cos(x)*a*.34,l*.7,Math.sin(x)*a*.34,6,0)}}}else if(i==="cover"){if(e.mat(p).lathe([[a,l*.88],[a*.985,l*.98],[a*.9,l*1.02],[a*.6,l*1.08],[a*.3,l*1.06],[a*.16,l*1.12],[0,l*1.13]],d,0,0,0,0,6.28318,.2),!r){let h=s.holes||12;e.mat("dark");for(let m=0;m<h;m++){let x=m/h*6.28318;e.push().ry(x).move(a*.78,l*1.052,0).rz(-.13),e.box(a*.22,.004,a*.16,0,0,0,0),e.pop()}for(let m=0;m<4;m++){let x=m/4*6.28318+.4;e.cyl(.01,.006,Math.cos(x)*a*.26,l*1.08,Math.sin(x)*a*.26,6,0)}}}else if(i==="alloy"){e.mat("rimd").lathe([[a*.92,l*.2],[0,l*.2]],d),e.mat(p).lathe([[a,l*.86],[a*.99,l*.98],[a*.93,l*.96],[a*.9,l*.4]],d,0,0,0,0,6.28318,.3);let h=s.spokes||5;for(let m=0;m<h;m++){e.push().ry(m/h*6.28318);for(let x of r?[0]:[-1,1])e.bar([a*.12,l*.88,x*a*.1],[a*.93,l*.84,x*a*.17],r?a*.34:a*.15,.022,0);e.pop()}e.lathe([[a*.26,l*.78],[a*.22,l*.98],[0,l*1]],12)}else{e.mat(p).lathe([[a,l*.7],[a*.95,l*.6],[a*.93,0],[a*.95,-l*.6],[a,-l*.7]],d,0,0,0,0,6.28318,.3),e.mat("steel").lathe([[0,l*1.1],[a*.16,l*1.1],[a*.16,-l*1.1],[0,-l*1.1]],10);let h=i==="wire"?r?8:18:5;for(let m=0;m<h;m++){let x=m/h*6.28318,g=x+(m&1?.35:-.35)*(i==="wire"?1:0),v=i==="wire"?(m&1?1:-1)*l*.8:0;i==="wire"?e.strut([Math.cos(x)*a*.15,v,Math.sin(x)*a*.15],[Math.cos(g)*a*.94,0,Math.sin(g)*a*.94],.0025,4):e.bar([Math.cos(x)*a*.12,0,Math.sin(x)*a*.12],[Math.cos(x)*a*.95,0,Math.sin(x)*a*.95],a*.2,.03,.006)}}e.pop()}function ue(e,t,n,i){t.forEach((s,r)=>{s&&e.as(O.wFL+r,()=>{let o=e.lod>1&&Math.abs(s.x)>.3&&e.def?Math.sign(s.x)*(Math.min(e.def.wid,e.def.wid0||9)/2-s.w/2+.012):s.x;if(e.push().move(o,s.y,s.z),s.x<0&&e.scale(-1,1,1),ui(e,s.r,s.w,s.style||n,{...i,...s.o}),s.twin&&!e.lod){let a=e.lod;e.lod=1,e.push().move(-s.w*1.12,0,0),ui(e,s.r,s.w,n,i),e.pop(),e.lod=a}e.pop()})})}var hh=e=>{let t=e.def;return!!t&&!t.boat&&!t.animal&&!t.bike&&t.cls!=="tuktuk"&&t.pose!=="bike"};function Ue(e,t,n,i,s=.5,r="seat",o=.56,a={}){e.mat(r);let l=e.lod;if(!(l>1)){if(l&&hh(e)){e.box(s*.96,.15,.5,t,n+.06,i,0).box(s*.92,o,.13,t,n+.1+o/2,i+.3,0);return}e.push().move(t,n,i),e.push().rx(-.08),e.blob(s,.17,.52,0,.06,0,5,l?2:3),e.pop(),e.push().move(0,.1,.25).rx(.2+(a.rec||0)),e.blob(s*.96,o,.15,0,o/2,0,5,l?2:3),a.head!==0&&e.blob(s*.5,.15,.09,0,o+.07,-.005,4,l?1:3),e.pop(),e.pop()}}function Lx(e,t,n,i,s=.19,r=.55,o=0){e.lod>1||e.lod&&hh(e)||(e.as(O.wheel,()=>{e.push().move(t,n,i).rx(-r),e.mat(o?"fur":"vinyl").push().rx(Math.PI/2),e.torus(s,o?.021:.013,0,0,0,e.lod?12:22,6),e.pop(),e.mat("vinyl"),e.bar([-s,0,0],[s,0,0],.028,.014,.004),e.bar([0,0,0],[0,-s,0],.028,.014,.004),e.cylZ(.045,.03,0,0,.008,12,.008),e.pop()}),e.mat("dash").strut([t,n,i],[t,n-.18,i-.3],.022,6))}function yn(e,t=0){let n=e.def.seats[0],i=e.def.wheel;Lx(e,n.x+(i.x||0),n.y+i.y,n.z+i.z,i.r,-i.tilt*Math.PI/180,t)}function Mt(e,t,n,i,s={}){let r=e.lod;(s.far||hh(e))&&r<2&&(e.lod=r+1),Nx(e,t,n,i,s),e.lod=r}function Nx(e,t,n,i,s){let r=e.lod,o=s.v??.1,a=s.uni??e.def?.cls==="police",l=(c,p)=>{e.cm=a&&(c==="shirt"||c==="pants")?Ft.uni:{...Ft[c],e:p}};if(e.push().move(t,n,i).scale(s.s||1),s.yaw&&e.ry(s.yaw),l("shirt",o),r>1){e.blob(.4,.56,.24,0,.3,.03,3,2),l("skin",o),e.blob(.17,.23,.2,0,.71,-.02,2.4,2),e.pop();return}if(e.push().rx(.1),e.blob(.41,.52,.235,0,.29,.02,2.7),e.blob(.47,.16,.2,0,.485,.01,2.6),l("skin",o),e.limb([0,.53,0],[0,.64,-.012],.052,.05),e.blob(.152,.215,.19,0,.735,-.02,2.35),!r){e.blob(.03,.045,.035,0,.73,-.122,2,2);for(let c of[-1,1])e.blob(.018,.05,.035,c*.078,.735,-.01,2,2);e.mat("hair");for(let c of[-1,1])e.blob(.022,.012,.012,c*.034,.757,-.112,2,2)}if(s.hat||a?(l(a?"uniC":s.hat,.3),e.blob(.18,.09,.21,0,.83,-.01,2.6),e.blob(.15,.018,.1,0,.8,-.13,3)):(e.mat("hair"),e.blob(.166,.13,.195,0,.8,.012,2.4),r||e.blob(.075,.016,.02,0,.69,-.112,2.2)),e.pop(),s.legs!==0){l("pants",.2);for(let c of[-1,1])e.limb([c*.1,.05,0],[c*.12,.1,-.4],.085,.066),e.limb([c*.12,.1,-.4],[c*.12,-.3,-.5],.062,.045)}let u=c=>{for(let p of[-1,1]){let f=s.hands?s.hands[p<0?0:1]:[p*.13,.2,-.34],d=s.elbow?s.elbow[p<0?0:1]:[p*.29,.2,-.08];l("shirt",o),e.limb([p*.215,.47,0],d,.056,.046),l(s.sleeve?"shirt":"skin",o),e.limb(d,f,.038,.03),l("skin",o),e.blob(.07,.05,.09,f[0],f[1],f[2]-.02,2.3,3)}};(!r||!s.far)&&u(),e.pop()}function Ys(e,t,n,i,s,r,o,a="chrome",l=7,u=null){let c=e.lod,p=c?.012:.0105,f=c?3:4;if(e.mat(a),c>1){e.box(n-t,.03,s-i,(t+n)/2,r+o*.5,(i+s)/2,0);return}if(c){let m=(x,g)=>e.strut(x,g,.012,3);for(let x of[t-.04,n+.04])m([x,r+o,i-.04],[x,r+o,s+.04]);for(let x of[i-.04,s+.04])m([t-.04,r+o,x],[n+.04,r+o,x]);for(let x of[i,(i+s)/2,s])for(let[g,v]of[[t,-1],[n,1]])m([g,r-.06,x],[g+v*.04,r+o,x]);for(let x of[.2,.5,.8])m([W(t,n,x),r,i],[W(t,n,x),r,s]);return}let d=(m,x)=>e.pipe([[t-x,m,(i+s)/2],[t-x,m,i-x],[n+x,m,i-x],[n+x,m,s+x],[t-x,m,s+x],[t-x,m,(i+s)/2+.001]],p,f,.1,!1);d(r,0),c||d(r+o*.55,.02),d(r+o,.04);let h=c?2:5;c&&(l=3);for(let m=0;m<=h;m++){let x=W(i+.06,s-.06,m/h);for(let[g,v]of[[t,-1],[n,1]])e.strut([g,r,x],[g+v*.04,r+o,x],p*.8,3)}for(let m=0;m<=2;m++){let x=W(t+.08,n-.08,m/2);for(let[g,v]of[[i,-1],[s,1]])e.strut([x,r,g],[x,r+o,g+v*.04],p*.8,3)}for(let m=0;m<l;m++){let x=W(t,n,(m+.5)/l);e.strut([x,r,i],[x,r,s],p*.8,3)}for(let m of[W(i,s,.16),W(i,s,.84)])if(e.mat(a).box(n-t+.02,.018,.03,0,r-.008,m,.004),u)for(let x of[-1,1]){let g=u(x,m);e.bar([x*(n-.02),r-.01,m],g,.035,.012,.003),e.mat("rubber").box(.05,.015,.06,g[0],g[1],g[2],.004),e.mat(a)}}function de(e,t,n,i,s="plastic",r={}){if(e.lod>1)return;let o=r.arm??.1;if(e.mat(s),e.lod){e.box(o,.025,.03,t+o*.4,n,i,0).blob(r.w||.15,r.h||.105,.07,t+o,n+.035,i,4,2);return}e.bar([t-.02,n-.03,i],[t+o*.7,n+.02,i],.035,.02,.006),e.push().move(t+o,n+.035,i).ry(.16),e.blob(r.w||.15,r.h||.105,.07,0,0,0,3.6,3),e.mat("chrome"),e.box((r.w||.15)*.86,(r.h||.105)*.82,.004,0,0,.0345,.001),e.pop()}function Ht(e,t,n,i,s="chrome"){if(t.lod>1)return;let r=e.P("side",n,i);if(t.lod){t.mat(s).box(.022,.024,.15,r.p[0]+.014,i+.008,n,0);return}t.mat("gap").box(.02,.05,.16,r.p[0]-.008,i,n,.004),t.mat(s).box(.014,.022,.15,r.p[0]+.018,i+.008,n,.006);for(let o of[-1,1])t.box(.03,.018,.018,r.p[0]+.006,i+.008,n+o*.062,0)}function Ct(e,t,n,i,s,r,o=O.wipe){e.lod||e.as(o,()=>{let a=t.P("front",n,s,.015),l=t.P("front",i,r,.014),u=t.P("front",W(n,i,.55),W(s,r,.55),.026);e.mat("plastic").pipe([a.p,u.p,l.p],.0045,5,.1);let c=t.P("front",W(n,i,.3),W(s,r,.3),.008),p=t.P("front",i+(i-n)*.16,W(s,r,1.16),.008);e.bar(c.p,p.p,.006,.012,0)})}function Me(e,t,n,i,s=1){e.lod||e.as(O.hang,()=>{let r=(o,a)=>{let l=e.p.length/3;o();for(let u=l;u<e.p.length/3;u++)e.u[u*2+1]=Math.max(0,n-e.p[u*3+1]),e.c[u*4+3]=40};for(let o=0;o<s;o++)r(()=>{let a=t+o*.03;e.mat("gold"),e.strut([a,n,i],[a,n-.17,i],.0015,3),e.mat(o?"l_tail":"blue");for(let l=0;l<6;l++)e.blob(.019,.019,.019,a,n-.02-l*.021,i,2,2);e.mat("red"),e.blob(.012,.05,.012,a,n-.19,i,2,2)})})}function In(e,t){let n=e.lod,i=t.W/2,s=t.arch||t.r+.055,[r,o]=t.ax,a=t.gh,l=t.bot||(()=>.23),u=new qs({side:t.side,top:t.top,front:t.front,rear:t.rear,bot:l,rs:t.rs??.055,rt:t.rt??.05,rf:t.rf??.07,rr:t.rr??.07,zm:0,ym:.5}),c=$=>Math.max(0,Math.min(1.1,($-a.y0)/(a.y1-a.y0))),p=(a.f1+a.r1)/2,f=(a.r1-a.f1)/2+.2,d=a.barrel??.018,h=new qs({side:($,et)=>{let ht=c($),gt=(et-(a.f0+a.r0)/2)/((a.r0-a.f0)/2);return W(a.w0,a.w1,ht)+d*4*ht*(1-ht)-(a.pinch??.025)*gt*gt*(et>0?a.pinchR??1:1)},top:($,et)=>a.y1-(a.long??.035)*(($-p)/f)**2-(a.crown??.035)*(et/a.w1)**2,front:($,et)=>W(a.f0,a.f1,c($))-(a.fb??.02)*4*c($)*(1-c($))+(a.bow??.07)*(et/a.w0)**2,rear:($,et)=>W(a.r0,a.r1,c($))+(a.rb??.02)*4*c($)*(1-c($))-(a.bowR??.05)*(et/a.w0)**2,bot:()=>a.y0-.03,y0:a.y0,y1:a.y1,rs:a.rs??.045,rt:a.rt??.06,rf:a.rf??.045,rr:a.rr??.05,zm:p,ym:a.y0+.1}),m=($,et)=>{$=[...new Set($.map(gt=>+gt.toFixed(3)))].sort((gt,yt)=>gt-yt);let ht=[];for(let gt=0;gt<$.length;gt++)if(ht.push($[gt]),gt<$.length-1){let yt=Math.ceil(($[gt+1]-$[gt])/et);for(let Lt=1;Lt<yt;Lt++)ht.push(W($[gt],$[gt+1],Lt/yt))}return ht},x=s+(n?.05:.085),g=t.doors,v=[{z:r,y:t.r,r:s,k:t.archK},{z:o,y:t.r,r:t.archR||s,k:t.archRK||t.archK,poly:t.archPolyR}],b=(t.archR||s)+(n?.05:.085),y=a.f0+.045+(a.bow??.07)*.5,_=a.r0-.045-(a.bowR??.05)*.5,M=n>1?m([r,g[0],g[1],o,...(o+t.rear(.75,0))/2<_?[_]:[],...(t.cols||[]).filter(($,et,ht)=>!et||$-ht[et-1]>.12)],t.duo&&t.duoZ!==0?1:9):m([r-x,r+x,o-b,o+b,...g,...n?[y,_]:[],...t.cols||[]],n?t.duo&&t.duoZ!==0?.5:.8:.165),w=t.vc??.78,T=n>1?t.rows2||(t.duo&&t.duoZ!==0?[0,w,1]:[0,1]):n?t.duo?[0,.4,w,1]:[0,w,1]:[0,.1,.28,.46,w-.12,w,W(w,1,.5),1],A=($,et)=>Math.abs($)<a.w0-.035&&et>a.f0+(a.bow??.07)*($/a.w0)**2+.045&&et<a.r0-(a.bowR??.05)*($/a.w0)**2-.045,S=($,et)=>n<2&&$>g[0]&&$<g[1]&&et>l($)+.02;u.build(e,{cols:M,rows:T,rowsF:n>1?[0,1]:null,xf:n>1?[0]:t.xf||(n?[0,.45]:[0,.15,.3,.45,.58]),nx:n>1?1:n?3:6,arches:n>1?[]:v,holes:[],mat:($,et,ht,gt,yt)=>$==="top"&&A(et,ht)?null:t.paint?t.paint($,et,ht,u,yt):"p1",uv:t.duo?($,et,ht,gt)=>t.duo($,et,ht,u):null,part:($,et,ht,gt)=>$==="side"&&S(et,ht)?gt>0?O.dFR:O.dFL:0}),n<2&&e.mirror(()=>{for(let $ of v){let et=$.out.filter((gt,yt)=>!n||yt%2===0).map(gt=>u.P("side",gt[0],gt[1])),ht=[i,$.y-.1,$.z];e.mat(t.lip||"p1"),t.lip?e.strip(et,[[-.03,-.008],[.012,-.004],[.016,.022],[0,.045]],{c:ht}):n||e.strip(et,[[-.045,-.012],[-.004,-.01],[.004,.002],[6e-4,.013]],{c:ht}),e.mat("dark").strip(et,[[-.36,0],[-.02,.006]],{c:ht})}});let R=t.win,I=[],C=($,et,ht,gt)=>{for(let yt=0;yt<14&&h.P($,et,ht+.016).n[2]*gt<.44;yt++)ht-=.007;return ht},L=a.w1-.055,E=a.w1-.07,N=C("front",L,a.y1-.075,-1),F=Math.max(N,C("front",0,a.y1-.075,-1)),B=C("rear",E,a.y1-.085,1),D=Math.max(B,C("rear",0,a.y1-.085,1));h.ry=B*.6+D*.4-.012,h.fy=N;let V=($,et,ht)=>ht-et>.006?[[$,et],[0,ht,.4],[-$,et]]:[[$,et],[-$,et]],G=it([[-a.w0+.085,a.y0+.035],[a.w0-.085,a.y0+.035],...V(L,N,F)],.05),tt=t.rwin||it([[-a.w0+.1,a.y0+.055],[a.w0-.1,a.y0+.055],...V(E,B,D)],.06);I.push({ch:"front",poly:G,n:"ws",fill:"glassO"},{ch:"rear",poly:tt,n:"rw",fill:"glassO"});for(let $ of R)I.push({ch:"side",poly:$,n:"side",fill:"glassO"});let dt=a.cols||[];if(h.build(e,{cols:n>1?dt.length>1?dt:[...dt,a.c2??dt[0]+.4]:dt,rows:n>1?[0,1]:n?[0,.5,1]:[0,.14,.5,.86,1],xf:n>1?[0]:n?[0,.35]:[0,.15,.3,.45],nx:n>1?1:n?2:6,holes:I,mat:($,et,ht,gt,yt)=>t.paintG?t.paintG($,et,ht,h,yt):"p1",part:($,et,ht,gt)=>n<2&&$==="side"&&et<g[1]&&et>h.front(ht,0)+.05&&ht<a.y1-.045?gt>0?O.dFR:O.dFL:0}),n<2&&(h.window(e,"front",G,{uv:($,et)=>[$/(a.w0-.09),(et-a.y0-.03)/(a.y1-a.y0-.1)*2-1],frame:t.wframe||"rubber",tint:{...Ft.glass,e:1}}),h.window(e,"rear",tt,{frame:t.wframe||"rubber"}),e.mirror($=>R.forEach((et,ht)=>h.window(e,"side",et,{slim:!0,rings:2,frame:t.sframe||"rubber",fw:.014,part:ht===0?$>0?O.dFR:O.dFL:0})))),n<2){e.mirror(gt=>{let yt=Ot=>u.top(Ot,i)-.012,Lt=t.archR||s;for(let Ot of[g[0],g[1]])u.seam(e,"side",[[Ot,l(Ot)+.035],[Ot,yt(Ot)]]);if(u.seam(e,"side",[[g[0],l(0)+.035],[g[2]??g[1],l(0)+.035]]),g[2]){let Ot=o-Lt-.045,Kt=t.r+Lt*.55;u.seam(e,"side",g[2]>Ot?[[Math.min(Ot,g[2]),l(0)+.035],[Ot,t.r],[o-Lt*.8,t.r+Lt*.62],[Math.min(g[2],o-Lt*.45),t.r+Lt*.96],[g[2],t.r+Lt*1.12],[g[2],yt(g[2])]].filter((Bt,fs,Xr)=>!fs||Math.hypot(Bt[0]-Xr[fs-1][0],Bt[1]-Xr[fs-1][1])>.02):[[g[2],l(0)+.035],[g[2],yt(g[2])]])}if(a.bseam){for(let Bt of a.bseam)h.seam(e,"side",[[Bt,a.y0-.01],[Bt,a.y1-.05]]);let Ot=Math.max(...R.flat().map(Bt=>Bt[1])),Kt=q(h.front(a.y1-.05,0)+.07,a.r1-.12,9).map(Bt=>[Bt,Math.min(a.y1-.045,h.top(Bt,h.side(a.y1-.1,Bt))-.028)]).filter(Bt=>Bt[1]>Ot+.005);Kt.length>2&&h.seam(e,"side",Kt)}});let $=t.hoodX??i-.1,et=t.hoodF??t.front(.7,0)+.05,ht=a.f0-.02;if(u.seam(e,"top",[[-$*.96,ht],[-$,W(et,ht,.5)],[-$,et]]),u.seam(e,"top",[[$*.96,ht],[$,W(et,ht,.5)],[$,et]]),t.hoodLine!==0&&u.seam(e,"top",Di([[-$,et],[$,et]],.1,!1)),u.seam(e,"top",[[-$*.96,ht],[$*.96,ht]]),t.boot!==0){let gt=a.r0+.035,yt=t.rear(.75,0)-.045,Lt=t.bootX??i-.11;u.seam(e,"top",[[-Lt,yt],[-Lt,gt],[Lt,gt],[Lt,yt]]),t.bootLow&&u.seam(e,"rear",[[-Lt,t.bootTop??.84],[-Lt,t.bootLow],[Lt,t.bootLow],[Lt,t.bootTop??.84]])}}let Tt=t.front(.4,0),Ut=t.rear(.4,0);if(n<2&&e.mat("dark").box(t.W-.16,.06,o-r-s*2-.02,0,l(0)+.03,(r+o)/2,0).box(t.W-.56,.06,o-r+.7,0,l(0)+.032,(r+o)/2,0).box(t.W-.84,.06,Ut-Tt-.36,0,l(0)+.035,(Tt+Ut)/2,0),n===1&&e.box(t.W-.5,.3,Ut-Tt-.5,0,.5,(Tt+Ut)/2,0),!n){e.box(t.W-.84,.3,a.f0-Tt-.5,0,.52,(Tt+a.f0)/2+.12,0),e.box(t.W-.84,.28,Math.max(.2,Ut-a.r0-.3),0,.5,(Ut+a.r0)/2-.14,0),e.mat("iron").strut([.32,l(0)-.015,0],[.4,l(0)-.01,Ut+.035],.021,7),e.mat("dark").strut([.402,l(0)-.01,Ut],[.4,l(0)-.01,Ut+.037],.0165,7);for(let $ of[r,o])e.mat("iron").cylX(.035,t.W-.3,0,t.r,$,7,0)}if(n<2){{let Ot=a.f0-.1,Kt=Math.min(a.r0+.1,Ut-.34);e.mat("floor").box(t.W-.14,.03,Kt-Ot,0,l(0)+.08,(Ot+Kt)/2,0)}let $=a.y0-.015,et=a.f0+.06;e.mat("dash"),e.surfUV((Ot,Kt)=>{let Bt=Kt*1.9;return[(Ot*2-1)*(a.w0-.05),$+.03-.19*(1-Math.cos(Bt))*.75,et+.3*Math.sin(Math.min(Bt,1.57))+.02*Bt]},q(0,1,6),q(0,1,n?3:8),[0,$-.4,et-.2]),e.box(a.w0*1.7,.3,.06,0,$-.28,et+.12,.02),n||(e.mat("gplastic").box(.34,.11,.02,-.36,$-.055,et+.325,.01),e.mat("dark").box(.26,.1,.02,.02,$-.09,et+.33,.008),e.mat("steel").strut([0,l(0)+.1,et+.55],[-.03,l(0)+.36,et+.62],.007,5),e.mat("vinyl").ball(.022,-.03,l(0)+.37,et+.62,8),e.mat("dash").blob(.2,.055,.06,0,a.y1-.115,a.f1+.1,3.4),t.furDash&&(e.mat(t.furDash),e.surfUV((Ot,Kt)=>{let Bt=Kt*1.2;return[(Ot*2-1)*(a.w0-.1),$+.045-.19*(1-Math.cos(Bt))*.75-(Kt>.98?.02:0),et+.02+.31*Math.sin(Bt)+.02*Bt]},q(0,1,10),q(0,1,6),[0,$-.4,et-.2])));let ht=e.def.seats[0],gt=Math.abs(ht.x),yt=ht.y-.145,Lt=ht.z;for(let Ot of[-1,1])Ue(e,Ot*gt,yt,Lt,.47,t.seatM||"seat",.54,{head:t.heads??1});if(t.back!==0&&n)Ue(e,0,yt,t.backZ??a.r0-.62,a.w0*1.74,t.seatM||"seat",.54);else if(t.back!==0){let Ot=t.backZ??a.r0-.62;e.mat(t.seatM||"seat"),e.push().move(0,yt,Ot),e.blob(a.w0*1.74,.2,.5,0,.06,0,6,2),e.push().move(0,.12,.24).rx(.32),e.blob(a.w0*1.7,.56,.15,0,.26,0,6,2),e.pop(),e.pop(),t.shelf!==0&&e.mat("dash").box(a.w0*1.75,.02,.34,0,a.y0-.02,a.r0-.18,.005)}yn(e,t.furWheel),e.as(O.driver,()=>Mt(e,-gt,yt+.1,Lt+.06,{hands:[[-.16,e.def.wheel.y+.07,e.def.wheel.z-.02],[.16,e.def.wheel.y+.07,e.def.wheel.z-.02]],elbow:[[-.29,.2,-.12],[.29,.2,-.12]],hat:t.hat})),t.pax!==0&&(e.as(O.paxA,()=>Mt(e,gt,yt+.1,Lt+.08,{v:.37,far:1})),e.as(O.paxB,()=>{Mt(e,-.34,yt+.12,(t.backZ??a.r0-.62)+.02,{v:.52,legs:0,far:1}),Mt(e,.34,yt+.12,(t.backZ??a.r0-.62)+.02,{v:.81,legs:0,s:.95,far:1})}))}return{S:u,G:h,arches:v,dash:[a.y0-.015,a.f0+.06]}}function Gt(e,t,n,i,s,r,o,a){e.as(o,()=>e.mirror(()=>{if(a){let l=t.wlen(i);t.rail(e,n,l,t.sideS(s,i),i,r)}else t.rail(e,n,0,t.sideS(s,i),i,r)}))}var Je=e=>e*e,Br=[[-.02,-.045],[.045,-.05],[.062,-.03],[.068,0],[.062,.03],[.045,.05],[-.02,.045]],Zn=(e,t,n,i,s,r,o=.0014)=>{if(!(t.lod>1||t.lod&&r<.015)){if(t.lod){t.mat(n).strip(e.path(i,s,.5),[[o*2.5,-r/2],[o*2.5,r/2]]);return}t.mat(n).strip(e.path(i,s,.18),[[o*.3,-r/2],[o,-r*.42],[o,r*.42],[o*.3,r/2]])}},pe=Zn;function fh(e,t={}){let i=Z([-2.06,.752],[-1.75,.784],[-1,.806],[0,.81],[1,.806],[1.7,.782],[2.06,.742]),s=Z([.2,.945],[.34,.985],[.52,1],[.685,.996,1],[.72,.98],[.92,.955]),r=Z([-2.06,.772],[-1.5,.826],[-.85,.88],[-.7,.892],[1.2,.905],[1.6,.902],[2.06,.872]),o=t.taxi!==!1,a=e.lod,l=()=>.225,u=x=>W(.225,r(x)-.05-.012,.8),c=[[-1.39,-1],[-1.39,1],[1.035,-1],[1.035,1]].map(([x,g])=>({x:g*.665,y:.295,z:x,r:.295,w:.165})),p={W:1.62,r:.295,arch:.345,ax:[-1.39,1.035],archK:1,bot:l,vc:.8,side:(x,g)=>i(g)*s(x),top:(x,g)=>r(x)-.022*Je(g/.81),front:(()=>{let x=Z([.2,-1.96],[.32,-2.02],[.5,-2.045],[.8,-2.035]);return(g,v)=>x(g)+.035*Je(v/.81)})(),rear:(()=>{let x=Z([.2,1.96],[.35,2.02],[.6,2.045],[.9,2.035]);return(g,v)=>x(g)-.03*Je(v/.81)})(),rs:.05,rt:.045,rf:.05,rr:.05,doors:[-.83,.185,1],hoodX:.7,bootLow:.52,seatM:t.seatM||"seat",furDash:"fur",furWheel:1,sframe:"chrome",paint:o?x=>x==="side"?"duo":"p1":null,duo:o?(x,g,v)=>{let b=u(g)-v,y=-.83-g,_=Math.hypot(g-1.035,v-.295),M=g>1.035?Math.min(g-.9,1):v<.295?g-.602:_<.433?.433-_:g>1?g-1:-Math.min(_-.433,1-g);return Math.min(b,Math.max(y,M))}:null,gh:{y0:.892,y1:1.43,f0:-.8,f1:-.25,r1:.83,r0:1.27,w0:.765,w1:.605,cols:[.185,.8],bseam:[.185],pinch:.02},win:[it([[-.635,.955],[.13,.955],[.13,1.345],[-.262,1.345]],.035),it([[.24,.955],[.775,.955],[.775,1.345],[.24,1.345]],.035),it([[.826,.955],[1.045,.955,.02],[.876,1.318,.03],[.826,1.335,.02]],.02)]},{S:f,G:d}=In(e,p);if(ue(e,c,"steel",{rim:.178,m:t.rim||"rim",holes:12}),a>1){e.mat("chrome").box(1.6,.09,.06,0,.44,-2.09,0).box(1.6,.09,.06,0,.44,2.09,0),e.mat("dark").box(1.3,.2,.02,0,.635,-2.05,0);for(let x of[-1,1])e.mat("l_head").box(.16,.16,.02,x*.585,.635,-2.065,0),e.mat("l_tail").box(.26,.13,.02,x*.6,.665,2.05,0);o&&(Ys(e,-.5,.5,-.12,.78,1.49,.1),e.mat("l_sign").box(.42,.13,.12,0,1.56,-.1,0));return}e.mirror(()=>{o&&Zn(f,e,"gold","side",q(-2,1.99,22).map(x=>[x,u(x)+.004]),.009),Zn(f,e,"chrome","side",[[-1,.272],[.66,.272]],.022,.006),Zn(f,e,"chrome","side",q(-1.98,1.98,20).map(x=>[x,r(x)-.062]),.01,.005)});let h=st(0,.635,1.44,.235,.05,4);if(f.lens(e,"front",h,"plastic",{off:.002,dome:0,rim:"chrome",rw:.016}),!a){e.mat("chrome");for(let x=0;x<7;x++){let g=.548+x*.029;e.strip(f.path("front",[[-.455,g],[.455,g]],.15,!1,.008),[[-.006,-.005],[.006,-.004],[.006,.004],[-.006,.005]])}for(let x of[-.3,-.15,0,.15,.3])e.box(.006,.19,.01,x,.635,f.P("front",x,.635,.012).p[2],.001)}e.mirror(()=>{f.lens(e,"front",ae(.592,.635,.092,a?12:26),"l_head",{off:.012,dome:.03,rim:"chrome",rw:.017,rings:4}),f.lens(e,"front",st(.62,.505,.16,.045,.012,3),"l_indL",{off:.006,dome:.006,rim:"chrome",rw:.008})}),Gt(e,f,"chrome",.425,-1.8,Br,O.bumpF),Gt(e,f,"chrome",.425,1.5,Br,O.bumpR,!0),e.mirror(()=>{e.as(O.bumpF,()=>e.mat("rubber").box(.06,.15,.05,.36,.425,-2.115,.012)),e.as(O.bumpR,()=>e.mat("rubber").box(.06,.15,.05,.4,.425,2.115,.012))}),e.mirror(()=>{f.lens(e,"rear",st(.69,.665,.075,.125,.012,3),"l_indL",{off:.008,dome:.006,rings:1}),f.lens(e,"rear",st(.595,.665,.105,.125,.008,3),"l_tail",{off:.008,dome:.006,rings:1}),f.lens(e,"rear",st(.5,.665+.125/4,.075,.125/2-.004,.006,3),"l_brake",{off:.008,dome:.005,rings:1}),f.lens(e,"rear",st(.5,.665-.125/4,.075,.125/2-.004,.006,3),"l_rev",{off:.008,dome:.005,rings:1}),f.lens(e,"rear",st(.595,.665,.285,.125+.022,.016,3),"dark",{off:.003,dome:0,rim:"chrome",rw:.009,rings:1})});let m=o?U.plateTaxi:U.platePriv;if(_t(e,m,0,.425,-2.145,0),_t(e,m,0,.665,2.062,1),e.mat("chrome").box(.4,.018,.03,0,.765,2.055,.004),e.mirror(()=>{Ht(f,e,.06,.8),Ht(f,e,.86,.8),de(e,.775,.965,-.6,"chrome",{arm:.11,w:.14,h:.095})}),Ct(e,d,.46,.02,.905,1.1),Ct(e,d,-.08,-.52,.905,1.1),e.mat("plastic").box(.9,.012,.05,0,.9,-.845,.003),Me(e,.02,1.31,-.17,2),o){Ys(e,-.5,.5,-.02,.84,1.482,.1,t.rackM||"chrome",8,(x,g)=>{let v=d.P("side",g,1.375);return[x*(v.p[0]+.005),1.372,g]}),e.mat("dark").box(.34,.05,.1,0,1.445,-.16,.01),e.mat("l_sign").blob(.44,.15,.15,0,1.535,-.16,7);for(let x of[0,1])e.push().move(0,1.535,-.16).ry(x*Math.PI),jt(e,U.taxi,.39,.11,0,0,.0765),e.pop();e.mirror(x=>{for(let g of[-.3,.6])f.decal(e,"side",U.taxiNo,g+x*.13,g-x*.13,.745,.875,{m:{...Ft.decal,e:M0}});ne(f,e,x,U.st[x>0?0:1],-1.02,.1,.52,.62),x>0&&ne(f,e,x,U.st[7],-1.02,.11,.38,.49)})}f.decal(e,"rear",U.st[0],.52,.605,.742,.827),f.decal(e,"rear",U.st[11],-.61,-.525,.742,.827),d.decal(e,"rear",U.w[t.wr??0],-.52,.52,d.ry-.15,d.ry,{off:.003}),d.decal(e,"front",U.st[13],.6,.44,.96,1.06,{off:.003}),d.decal(e,"rear",U.st[2],.42,.54,.96,1.08,{off:.003})}function w0(e,t={}){let i=t.taxi!==!1,s=!!t.police,r=e.lod,o=Z([-2.14,.66],[-1.95,.775],[-1.6,.825],[-1,.842],[0,.845],[1,.842],[1.6,.82],[1.95,.775],[2.14,.69]),a=Z([.2,.93],[.36,.985],[.56,1],[.72,.992],[.86,.97],[1,.925]),l=Z([-2.14,.6],[-2.02,.705],[-1.75,.795],[-1.35,.865],[-.98,.912],[-.6,.945],[1.3,1],[1.65,1],[1.95,.965],[2.14,.9]),u=g=>l(g)-.115,c=Z([.2,-1.99],[.3,-2.08],[.46,-2.125],[.6,-2.105],[.72,-2.02],[.85,-1.85]),p=Z([.2,2],[.34,2.1],[.55,2.125],[.75,2.11],[.98,2.06]),f=[[-1.31,-1],[-1.31,1],[1.215,-1],[1.215,1]].map(([g,v])=>({x:v*.725,y:.295,z:g,r:.295,w:.185})),d={W:1.69,r:.295,arch:.345,ax:[-1.31,1.215],bot:()=>.215,vc:.8,side:(g,v)=>o(v)*a(g)+.012*Rt(.46,.36,Math.hypot(v+1.31,g-.295))+.012*Rt(.46,.36,Math.hypot(v-1.215,g-.295)),top:(g,v)=>l(g)-.055*Je(v/.845)-(g<-1?.03*Je(v/.845):0),front:(g,v)=>c(g)+.17*Je(v/.845)+.06*Je(Je(v/.845)),rear:(g,v)=>p(g)-.1*Je(v/.845)-.05*Je(Je(v/.845)),rs:.11,rt:.085,rf:.11,rr:.11,...s?{paint:g=>g==="side"||g==="top"?"duo":"p1",duo:(g,v,b)=>g==="top"?Math.min(.655-Math.abs(v),b+1.94,-.95-b):Math.min(v+.785,(b<.34?.8:b<.66?.8+(b-.34)*.5:W(.96,1.05,Rt(.66,.76,b)))-v)}:{},doors:[-.79,.235,1.06],hoodX:.66,hoodF:-1.93,bootLow:.72,bootTop:.9,bootX:.64,seatM:"seatG",furDash:t.fur,wframe:"rubber",gh:{y0:.945,y1:1.44,f0:-.97,f1:-.13,r1:.8,r0:1.5,w0:.775,w1:.575,cols:[.235,[.955,.735]],bseam:[.235],pinch:.05,bow:.16,bowR:.14,barrel:.03,rs:.06,rt:.08,rf:.06,rr:.07,crown:.045,long:.05},win:[it([[-.625,1],[.188,1.012],[.188,1.348],[-.01,1.346]],.05),it([[.282,1.013],[.905,1.02],[.69,1.325],[.6,1.346],[.282,1.35]],.045),it([[.985,1.022,.03],[1.185,1.03,.03],[.87,1.225,.04]],.02)]},{S:h,G:m}=In(e,d);if(ue(e,f,t.wheel||"cover",{rim:.185,m:"rim",holes:14}),r>1){for(let g of[-1,1])e.mat("l_head").box(.34,.13,.1,g*.56,.64,-2,0),e.mat("l_tail").box(.2,.22,.06,g*.62,.8,2.03,0);e.mat("dark").box(1,.12,.04,0,.36,-2.09,0),s&&fu(e,h),i&&(e.mirror(()=>h.rail(e,"check",h.sideS(-1.5,.8),h.sideS(1.6,.8),g=>.83,[[.022,-.05],[.022,.05]],{caps:!1})),e.mat("l_sign").box(.42,.13,.12,0,1.54,.1,0));return}if(i&&e.mirror(()=>{let g=r?12:44,v=q(-1.72,1.86,g).map(b=>h.P("side",b,u(b)-.055));e.mat("check").strip(v,[[.0016,-.052],[.0018,0],[.0016,.052]],{uv:(b,y)=>[b*3.58,y*.104],c:[0,-9,0]})}),e.mirror(g=>{Zn(h,e,"plastic","side",[[-.92,.5],[.82,.5]],.055,.012);let v=it([[.4,.575],[.72,.575],[1.08,.635],[1.06,.725],[.8,.715],[.46,.655]],.03);h.lens(e,"wrap",v,"l_head",{off:.004,dome:.02,rim:"gap",rw:.01,rings:4}),h.lens(e,"wrap",it([[1.09,.64],[1.24,.668],[1.22,.738],[1.075,.728]],.02),"l_indL",{off:.004,dome:.01,rim:"gap",rw:.008});let b=h.wlen(.8);h.lens(e,"wrap",it([[b-.42,.7],[b-.42,.9],[b-.86,.885],[b-1.02,.83],[b-.98,.74],[b-.7,.69]],.03),"l_tail",{off:.004,dome:.016,rim:"gap",rw:.009}),h.lens(e,"wrap",st(b-.66,.855,.24,.035,.012,3),"l_brake",{off:.02,dome:.006}),h.lens(e,"wrap",st(b-.64,.735,.16,.045,.014,3),"l_rev",{off:.019,dome:.006}),h.lens(e,"wrap",st(b-.84,.735,.15,.045,.014,3),"l_indL",{off:.019,dome:.006}),h.lens(e,"front",st(.6,.325,.15,.065,.03,4),"l_cabin",{off:.004,dome:.008,rim:"plastic",rw:.014})}),h.lens(e,"front",it([[-.3,.6],[.3,.6],[.36,.665],[-.36,.665]],.025),"plastic",{off:.004,dome:0,rim:"chrome",rw:.012}),!r){e.mat("chrome");for(let g of[.617,.633,.649])e.strip(h.path("front",[[-.31,g],[.31,g]],.12,!1,.01),[[-.004,-.003],[.005,-.003],[.005,.003],[-.004,.003]])}if(h.lens(e,"front",it([[-.46,.285],[.46,.285],[.42,.375],[-.42,.375]],.03),"dark",{off:.003,dome:0,rim:"plastic",rw:.012}),!r){e.mat("plastic");for(let g of[.31,.33,.35])e.strip(h.path("front",[[-.42,g],[.42,g]],.12,!1,.006),[[-.004,-.003],[.004,-.003],[.004,.003],[-.004,.003]])}for(let[g,v]of[["wrap",.465]])e.mirror(()=>{h.seam(e,g,q(0,1.15,14).map(y=>[y,v+.03*Rt(.4,1.1,y)]),.006);let b=h.wlen(.5);h.seam(e,g,q(b,b-1.2,14).map(y=>[y,.62]),.006)});e.mirror(()=>Zn(h,e,"plastic","wrap",q(0,1,8).map(g=>[g,.43]),.045,.01));let x=i?U.plateTaxi:s?U.platePolice:U.platePriv;if(_t(e,x,0,.445,c(.445)-.028,0),s&&fu(e,h),_t(e,x,0,.8,2.128,1),e.mat("p1").box(.62,.03,.05,0,.905,2.1,.012),e.mirror(()=>{Ht(h,e,.1,.815,"p1"),Ht(h,e,.92,.825,"p1"),de(e,.8,1.01,-.62,"p1",{arm:.12,w:.19,h:.125})}),Ct(e,m,.5,.05,.965,1.13),Ct(e,m,-.06,-.52,.965,1.13),e.mat("plastic"),e.surfUV((g,v)=>{let b=(g*2-1)*.66,y=-1+.17*Je(b/.8)+v*.09;return[b,h.top(y,Math.abs(b))+.006,y]},q(0,1,8),[0,1],[0,0,-1]),Me(e,.02,1.33,-.02,1),i){Ys(e,-.46,.46,.02,.78,1.495,.075,"plastic",6,(g,v)=>{let b=m.P("side",v,1.37);return[g*(b.p[0]+.005),1.367,v]}),e.mat("dark").box(.34,.05,.1,0,1.458,-.08,.01),e.mat("l_sign").blob(.46,.15,.15,0,1.545,-.08,7);for(let g of[0,1])e.push().move(0,1.545,-.08).ry(g*Math.PI),jt(e,U.taxi,.4,.11,0,0,.0765),e.pop();e.mirror(g=>{h.decal(e,"side",U.taxiNo,-.28+g*.13,-.28-g*.13,.6,.73,{m:{...Ft.decal,e:M0}}),ne(h,e,g,U.st[14],.62,.13,.6,.73)})}s||(h.decal(e,"rear",U.st[3],.225,.385,.81,.895,{off:.002}),m.decal(e,"rear",U.w[t.wr??7],-.47,.47,m.ry-.145,m.ry,{off:.003}),m.decal(e,"rear",U.st[1],-.6,-.48,1,1.12,{off:.003}))}function fu(e,t){if(e.lod>1){e.mat("l_bar1").box(.44,.09,.2,-.26,1.505,.06,0),e.mat("l_bar2").box(.44,.09,.2,.26,1.505,.06,0);return}e.mat("plastic").box(1.06,.035,.2,0,1.505-.055,.06,.012);for(let s of[-1,1])e.box(.05,.05,.12,s*.42,1.505-.085,.06,.01);e.mat("l_bar1").blob(.42,.105,.2,-.31,1.505+.008,.06,7,3),e.mat("l_bar2").blob(.42,.105,.2,.31,1.505+.008,.06,7,3),e.mat("chrome").box(.18,.085,.17,0,1.505,.06,.015),e.mirror(s=>ne(t,e,s,U.police,.06,.74,.6,.785)),t.decal(e,"rear",U.policeE,-.52,-.22,.905,.98,{off:.002}),t.decal(e,"top",U.police,.34,-.34,-1.62,-1.45,{off:.003})}function Kn(e,t){let n=e.lod,i=t.W/2,s=t.arch||t.r+.055,[r,o]=t.ax,a=t.bot||(()=>.26),l=new qs({side:t.side,top:t.top,front:t.front,rear:t.rear,bot:a,rs:.1,rt:.13,rf:.1,rr:.08,ym:1,zm:0,y0:.3,y1:t.H,...t.sh}),u=s+(n?.05:.085),c=(t.archR||s)+(n?.05:.085),p=[...t.noF?[]:[{z:r,y:t.r,r:s,k:t.archK}],...t.noR?[]:[{z:o,y:t.r,r:t.archR||s,k:t.archK}],...t.arch3?[{z:t.arch3,y:t.r,r:s,k:t.archK}]:[]],f=[...new Set([...n>1?[]:[...t.noF?[]:[r-u,r+u],o-c,o+c,...t.arch3?[t.arch3-u,t.arch3+u]:[]],...(t.cols||[]).filter((S,R,I)=>n<2||!R||S-I[R-1]>.12)].filter(S=>S>l.zf(.5)+.02&&S<l.zr(.5)-.02).map(S=>+S.toFixed(3)))].sort((S,R)=>S-R),d=n>1?2.2*Math.max(1,(t.L||4.7)/4):n?.8:.22*Math.max(1,(t.L||4.7)/6),h=[];f.forEach((S,R)=>{if(h.push(S),R<f.length-1){let I=Math.ceil((f[R+1]-S)/d);for(let C=1;C<I;C++)h.push(W(S,f[R+1],C/I))}});let m=l.yc(0),x=S=>(S-a(0))/(m-a(0)),g=n>1?[a(0),t.belt-.02,m]:n?[a(0),.5,t.r+s+.06,t.belt-.02,W(t.belt,m,.5),m]:[a(0),W(a(0),t.r+s+.09,.25),W(a(0),t.r+s+.09,.5),W(a(0),t.r+s+.09,.75),t.r+s+.09,W(t.r+s+.09,t.belt-.05,.5),t.belt-.05,W(t.belt-.05,m,.3),W(t.belt-.05,m,.7),m],v=t.doorF,b=t.slide,y=S=>[...t.win,...(S>0?t.winR:t.winL)||[]].map(R=>({ch:"side",poly:R,fill:"glassO",d:.16})).concat((t.openings||[]).map(R=>({ch:"side",poly:R,fill:"dark",d:.16}))),_=S=>(R,I,C)=>n>1||R!=="side"?0:v&&I>v[0]&&I<v[1]&&C>a(0)+.03&&C<t.H-.16&&I>l.front(C,0)+.16?S>0?O.dFR:O.dFL:b&&S>0&&I>b[0]&&I<b[1]&&C>a(0)+.03&&C<t.H-.16?O.slide:0,M=S=>(R,I,C,L)=>t.paint?t.paint(R,I,C,l,S):"p1";if(n&&t.rowsX){for(let S of t.rowsX)g.some(R=>Math.abs(R-S)<.03)||g.push(S);g.sort((S,R)=>S-R)}let w={cols:h,uv:t.duo?(S,R,I)=>t.duo(S,R,I,l):null,rows:g.map(x),nx:n>1?1:n?2:6,xf:n>1?[0]:n?[0,.4]:[0,.15,.3,.45,.6],...t.fan?{fan:t.fan}:{}};for(let S of[1,-1]){S<0&&e.push().scale(-1,1,1);let R=new Proxy(e,{get(I,C){if(C==="mirror")return E=>(E(S),e);let L=I[C];return typeof L=="function"?L.bind(I):L},set(I,C,L){return I[C]=L,!0}});l.build(R,{...w,only:["side"],arches:n>1?[]:p,holes:y(S),mat:M(S),part:_(S)}),S<0&&e.pop()}if(l.build(e,{...w,only:["front","rear","top"],holes:[t.ws&&{ch:"front",poly:t.ws,fill:"glassO"},t.rw&&{ch:"rear",poly:t.rw,fill:"glassO"}].filter(Boolean),mat:M(0)}),n>1)return{S:l};t.ws&&l.window(e,"front",t.ws,{uv:(S,R)=>[S/(i-.1),(R-t.belt)/(t.H-.2-t.belt)*2-1],tint:{...Ft.glass,e:1},fw:.026}),t.rw&&l.window(e,"rear",t.rw,{fw:.022}),e.mirror(S=>{let R=[...t.win.map(L=>[L,0]),...((S>0?t.winR:t.winL)||[]).map(L=>[L,0])];for(let[L]of R){let E=0;for(let F of L)E+=F[0]/L.length;let N=L[0][1]+.2;l.window(e,"side",L,{part:_(S)("side",E,N),fw:n&&t.L>6?0:t.fw||.018,frame:t.sframe||"rubber",slim:t.L>4,rings:t.L>4?2:3})}for(let L of p){let E=L.out.filter((F,B)=>!n||B%2===0).map(F=>l.P("side",F[0],F[1])),N=[i,L.y-.1,L.z];t.lip?e.mat(t.lip).strip(E,[[-.03,-.008],[.014,-.004],[.02,.03],[0,.055]],{c:N}):n||e.mat(t.paint?t.paint("side",L.z,L.y+L.r+.02,l,S):"p1").strip(E,[[-.045,-.012],[-.004,-.01],[.004,.002],[6e-4,.013]],{c:N}),e.mat("dark").strip(E,[[-.36,0],[-.02,.006]],{c:N})}for(let L of t.openings||[]){let E=L.reduce((N,F)=>[N[0]+F[0]/L.length,N[1]+F[1]/L.length],[0,0]);e.mat("chrome").strip(l.path("side",L,.16,!0),[[-.03,.004],[.004,.002],[.01,.014],[0,.026]],{closed:!0,c:l.P("side",E[0],E[1]).p})}let I=t.H-.15,C=L=>l.front(L,0)+.16;if(v){l.seam(e,"side",[[v[1],a(0)+.03],[v[1],I]]);let L=Math.max(v[0],(r+s+.05<v[1]-.3,v[0]));l.seam(e,"side",q(t.r+s+.05,I,10).map(E=>[Math.max(L,C(E)),E])),l.seam(e,"side",[[Math.max(L,C(I)),I],[v[1],I]]),r+s+.04<v[1]&&l.seam(e,"side",[[Math.max(v[0],r+s+.03),a(0)+.03],[v[1],a(0)+.03]])}b&&S>0&&l.seam(e,"side",[[b[0],a(0)+.03],[b[0],I],[b[1],I],[b[1],a(0)+.03],[b[0],a(0)+.03]]),b&&S>0&&Zn(l,e,"gap","side",[[b[1],t.belt-.1],[Math.min(b[1]+1,l.zr(1)-.1),t.belt-.1]],.03,.004)});let T=t.front(.4,0),A=t.rear(.4,0);if(t.noR)e.mat("dark").box(t.W-.7,.3,A-T-.3,0,a(0)+.1,0,0);else if(t.noF)e.mat("dark").box(t.W-.3,.05,1.55,0,a(0)+.04,.28,0),e.mat("iron").cylX(.035,t.W-.3,0,t.r,o,7,0);else{e.mat("dark").box(t.W-.14,.05,o-r-s*2-.02,0,a(0)+.03,(r+o)/2,0).box(t.W-.6,.05,o-r+.8,0,a(0)+.032,(r+o)/2,0).box(t.W-.4,.05,A-T-.3,0,a(0)+.035,(T+A)/2,0),e.mat("floor").box(t.W-.16,.03,A-T-.6,0,t.floor||a(0)+.16,(T+A)/2+.1,0);for(let S of[r,o])e.mat("iron").cylX(.05,t.W-.3,0,t.r,S,7,0)}return e.mat("iron").strut([.32,a(0)-.02,0],[.4,a(0)-.01,A+.04],.025,7),{S:l,arches:p}}function uu(e,t={}){let n=e.lod,i=.845,s=1.98,r=1.02,o=Z([-2.36,.775],[-2,.825],[-1.3,.842],[0,.845],[1.6,.843],[2.34,.815]),a=Z([.25,.945],[.42,.985],[.75,1],[.98,.992,1],[1.4,.925],[1.9,.805]),l=Z([.25,-2.27],[.36,-2.335],[.62,-2.345],[.98,-2.245,1],[1.8,-1.7],[2,-1.55]),u=Z([.25,2.28],[.42,2.335],[1,2.335],[1.9,2.215]),c=Z([-1.9,1.9],[-1.2,1.955],[0,1.98],[1.4,1.975],[2.3,1.935]),p=[[-1.36,-1],[-1.36,1],[1.23,-1],[1.23,1]].map(([y,_])=>({x:_*.725,y:.315,z:y,r:.315,w:.19})),f=r+.035,d=1.7,h=(y,_)=>it([[y,f],[_,f],[_,d],[y,d]],.05),m={W:1.69,H:s,L:4.72,r:.315,arch:.375,ax:[-1.36,1.23],belt:r,side:(y,_)=>o(_)*a(y),top:(y,_)=>c(y)-.05*Je(_/i),front:(y,_)=>l(y)+.12*Je(_/i)+.05*Je(Je(_/i)),rear:(y,_)=>u(y)-.035*Je(_/i),sh:{rs:.09,rt:.12,rf:.09,rr:.075},cols:[-.93,-.88,.2,.24,1.1,1.14],doorF:[-2,-.93],slide:[-.88,.2],win:[it([[-1.7,f],[-.985,f],[-.985,d],[-1.33,d]],.05),h(.295,1.075),it([[1.17,f],[2.1,f],[2.03,d],[1.17,d]],.05)],winR:[h(-.825,.145)],winL:[h(-.85,.165)],ws:it([[-.735,r+.06],[.735,r+.06],[.625,1.755],[-.625,1.755]],.07),rw:it([[-.66,r+.1],[.66,r+.1],[.58,1.715],[-.58,1.715]],.06)};n>1&&Object.assign(m,{rowsX:[.72,.83,.94],paint:y=>y==="side"?"duo":"p1",duo:(y,_,M)=>Math.min(M-.75,.92-M)});let{S:x}=Kn(e,m);ue(e,p,"steel",{rim:.19,m:"rimw",cap:0,holes:10});let g=[[.875,.085],[.795,.03],[.75,.018]];e.mirror(()=>{for(let[y,_]of n>1?g.slice(0,1):g)Zn(x,e,"p2","side",[[-2.12,y-.02],[-.93,y]],_),Zn(x,e,"p2","side",[[.22,y],[2.24,y]],_)});for(let[y,_]of n>1?[]:g)e.push().scale(-1,1,1),Zn(x,e,"p2","side",[[-.93,y],[.22,y]],_),e.pop(),e.as(O.slide,()=>Zn(x,e,"p2","side",[[-.87,y],[.19,y]],_));if(n>1){e.mat("gplastic").box(1.66,.2,.1,0,.4,-2.36,0).box(1.66,.18,.1,0,.42,2.36,0);for(let y of[-1,1])e.mat("l_head").box(.3,.16,.04,y*.6,.74,-2.32,0),e.mat("l_tail").box(.14,.34,.04,y*.73,.84,2.33,0);return}if(x.lens(e,"front",st(0,.735,1.5,.17,.03,4),"plastic",{off:.003,dome:0,rim:"p1",rw:.012}),!n){e.mat("gplastic");for(let y of[.69,.72,.75,.78])e.strip(x.path("front",[[-.4,y],[.4,y]],.12,!1,.01),[[-.006,-.004],[.006,-.004],[.006,.004],[-.006,.004]])}e.mirror(()=>{x.lens(e,"front",st(.585,.735,.26,.145,.02,4),"l_head",{off:.01,dome:.014,rim:"chrome",rw:.008,rings:4}),x.lens(e,"wrap",st(.885,.735,.19,.13,.016,3),"l_indL",{off:.008,dome:.01,rim:"gap",rw:.006});let y=x.wlen(.85);x.lens(e,"rear",st(.715,.82,.115,.12,.012,3),"l_brake",{off:.01,dome:.006}),x.lens(e,"rear",st(.715,.955,.115,.12,.012,3),"l_indL",{off:.01,dome:.006}),x.lens(e,"rear",st(.715,.7,.115,.085,.012,3),"l_rev",{off:.01,dome:.006}),x.lens(e,"rear",st(.715,.845,.14,.4,.02,3),"l_tail",{off:.004,dome:0,rim:"gap",rw:.006})});let v=[[-.02,-.1],[.055,-.095],[.075,-.06],[.078,.03],[.065,.075],[.03,.092],[-.02,.095]];Gt(e,x,"gplastic",.42,-1.8,v,O.bumpF),Gt(e,x,"gplastic",.42,1.7,v,O.bumpR,!0),_t(e,U.plateBus,0,.42,-2.43,0),_t(e,U.plateBus,0,.7,2.345,1),e.mat("chrome").box(.44,.02,.03,0,.8,2.35,.005),e.mirror(y=>{e.as(y>0?O.dFR:O.dFL,()=>{Ht(x,e,-1.05,.93,"plastic"),de(e,.815,1.18,-1.8,"plastic",{arm:.15,w:.15,h:.24})})}),e.as(O.slide,()=>Ht(x,e,-.76,.93,"plastic")),Ct(e,x,.56,.02,1.05,1.34),Ct(e,x,-.04,-.6,1.05,1.34),e.mirror(()=>{for(let y of[1.92,1.92])e.mat("iron").cylZ(.018,.1,.63,1.05+(y-1.92),2.33,6,0)}),x.seam(e,"rear",[[-.74,.6],[-.74,1.62],[-.64,1.8],[.64,1.8],[.74,1.62],[.74,.6],[-.74,.6]]),Ys(e,-.56,.56,.3,1.95,2.035,.12,"chrome",6,(y,_)=>[y*.6,1.955,_]),e.mat("white").box(.62,.13,.02,0,1.8,-1.6,.004),e.push().move(0,1.8,-1.612).ry(Math.PI),jt(e,U.route,.6,.12,0,0,6e-4),e.pop(),x.decal(e,"rear",U.w[t.wr??1],-.6,.6,1.5,1.66,{off:.004}),x.decal(e,"rear",U.w[(t.wr??1)+8],-.52,.52,.9,1.05,{off:.002}),x.decal(e,"rear",U.st[0],-.56,-.42,1.15,1.29,{off:.004}),x.decal(e,"rear",U.st[2],.42,.56,1.15,1.29,{off:.004}),x.decal(e,"front",U.st[3],.11,-.11,.86,.97,{off:.002}),e.mirror(y=>{ne(x,e,y,U.w[4+(y>0?1:0)],.72,.84,.6,.73),ne(x,e,y,U.st[y>0?8:9],1.85,.2,.56,.7)}),x.decal(e,"front",U.st[12],-.42,-.62,1.1,1.26,{off:.004});let b=.46;e.mat("dash").blob(1.34,.28,.34,0,.97,-1.8,6),n||e.mat("furB").blob(1.28,.05,.32,0,1.115,-1.8,7),yn(e),Ue(e,-.4,.655,-1.3,.5,"seatG",.56),Ue(e,.36,.655,-1.3,.8,"seatG",.56,{head:0});for(let y of[-.42,.36,1.14,1.88])Ue(e,y<1.5?-.16:0,b+.2,y,y<1.5?1.1:1.45,"seatG",.54,{head:0});Me(e,0,1.72,-1.5,2),e.as(O.driver,()=>Mt(e,-.4,.76,-1.32,{hands:[[-.17,.33,-.36],[.17,.33,-.36]]})),e.as(O.paxA,()=>{Mt(e,.32,.76,-1.32,{v:.3,far:1}),Mt(e,-.45,b+.32,-.44,{v:.55,far:1}),Mt(e,.15,b+.32,.34,{v:.72,legs:0,far:1})}),e.as(O.paxB,()=>{Mt(e,.12,b+.32,-.44,{v:.21,legs:0,far:1}),Mt(e,-.48,b+.32,.34,{v:.92,legs:0,far:1}),Mt(e,-.3,b+.32,1.12,{v:.41,legs:0,far:1}),Mt(e,.4,b+.32,1.86,{v:.63,legs:0,far:1})}),e.as(O.paxC,()=>Dx(e,.8,.44,-.38))}function Dx(e,t,n,i){if(e.lod>1)return;let s=(r,o)=>{e.cm={...Ft[r],e:o}};e.push().move(t,n,i).rz(-.16).scale(.92),s("pants",.7);for(let r of[-1,1])e.limb([r*.02,.82,r*.09],[r*.05+.03,.44,r*.1-.03],.082,.062),e.limb([r*.05+.03,.44,r*.1-.03],[r*.02,.06,r*.1],.06,.042),e.mat("dark").blob(.24,.07,.1,.05,.035,r*.1,3,e.lod?1:3),s("pants",.7);s("shirt",.66),e.blob(.23,.56,.4,0,1.09,0,2.7),s("skin",.6),e.limb([0,1.36,0],[.01,1.47,0],.05,.048),e.blob(.19,.215,.155,.02,1.565,0,2.35),e.mat("hair").blob(.2,.12,.165,0,1.635,0,2.4),s("shirt",.66),e.limb([0,1.3,-.2],[-.06,1.5,-.33],.055,.045),s("skin",.6),e.limb([-.06,1.5,-.33],[-.24,1.6,-.3],.038,.03),s("shirt",.66),e.limb([0,1.3,.2],[.2,1.22,.34],.055,.045),s("skin",.6),e.limb([.2,1.22,.34],[.4,1.4,.4],.038,.03),e.blob(.05,.1,.08,.42,1.45,.41,2.4,e.lod?1:3),e.pop()}var S0=e=>e*e;function _n(e,t,{e:n=2.4,seg:i=14,n:s=12,axis:r="z"}={}){e.lod&&(i=e.lod>1?5:8,s=e.lod>1?1:4);let o=t[0][0],a=t[t.length-1][0],l=[1,2,3,4].map(d=>Z(...t.map(h=>[h[0],h[d]??0]))),u=d=>Math.sign(d)*Math.pow(Math.abs(d),2/n),c=(d,h)=>{let m=W(o,a,Math.min(1,Math.max(0,h))),x=d*6.283185,g=l[1](m)/2,v=l[2](m)/2,b=h<0?1+h*8:h>1?1-(h-1)*8:1,y=Math.max(0,b),_=l[3](m)+u(Math.cos(x))*g*y,M=l[0](m)+u(Math.sin(x))*v*y;return r==="z"?[_,M,m]:r==="y"?[_,m,M]:[m,M,_]},p=[-.124,...q(0,1,s),1.124],f=l[0]((o+a)/2);return e.surfUV(c,q(0,1,i),p,r==="z"?[l[3]((o+a)/2),f,(o+a)/2]:r==="y"?[l[3]((o+a)/2),(o+a)/2,f]:[(o+a)/2,f,0])}function T0(e,t,n,i,s,r={}){let o=r.v??.3,a=e.lod,l=e.def?.cls==="police",u=(m,x)=>{e.cm=l&&(m==="shirt"||m==="pants")?Ft.uni:{...Ft[m],e:x}},c=r.lean??.16;e.push().move(0,t,n),u("shirt",o);let p=.5,f=-Math.sin(c)*.5;e.push().rx(-c),e.blob(.36,.5,.23,0,.27,0,2.7),e.blob(.44,.16,.2,0,.47,0,2.6),e.pop();let d=.69,h=f-.06;if(u("skin",o),a<2&&e.limb([0,.52,f],[0,.64,h+.02],.05,.048),e.blob(.15,.21,.185,0,d,h,2.35),!a){e.blob(.03,.045,.035,0,d-.005,h-.1,2,2);for(let m of[-1,1])e.blob(.018,.05,.035,m*.076,d,h+.01,2,2);e.mat("hair").blob(.07,.016,.02,0,d-.045,h-.088,2.2,2);for(let m of[-1,1])e.blob(.022,.012,.012,m*.034,d+.022,h-.09,2,2)}r.helmet?(e.mat(r.helmet).blob(.235,.2,.27,0,d+.055,h+.012,2.3),a||(e.mat("glassO"),e.surfUV((m,x)=>{let g=W(-1.1,1.1,m);return[Math.sin(g)*.121,d-.035+x*.085,h+.005-Math.cos(g)*.139]},q(0,1,6),[0,1],[0,d,h]))):(e.mat("hair").blob(.165,.13,.195,0,d+.065,h+.03,2.4),r.cap&&!a&&(u(r.cap,.2),e.blob(.18,.09,.21,0,d+.09,h+.01,2.6),e.blob(.15,.018,.1,0,d+.06,h-.12,3))),u("pants",.4);for(let m of[-1,1]){let x=[m*(s[0]+.08),(s[1]-t)*.3+.02,s[2]-n-.04];e.limb([m*.09,.02,0],x,.083,.062),e.limb(x,[m*s[0],s[1]-t+.09,s[2]-n+.06],.06,.043),a<2&&(e.mat("dark").blob(.095,.075,.25,m*s[0],s[1]-t+.045,s[2]-n+.02,3,a?1:3),u("pants",.4))}for(let m of[-1,1]){let x=[m*.32,.26,(i[2]-n)*.42+.02];u("shirt",o),e.limb([m*.2,p-.04,f],x,.054,.045),u("skin",o),e.limb(x,[m*i[0],i[1]-t+.02,i[2]-n+.03],.037,.03),a<2&&e.blob(.075,.06,.09,m*i[0],i[1]-t+.015,i[2]-n+.01,2.3,a?1:3)}e.pop()}var Ux=(e,t,n,i,s,r,o,a,l,u)=>{if(e.mat(u).box(o,a,l,i,s,r,.022),!(e.lod>1)){e.mat("plastic").box(o+.012,.03,l+.012,i,s+a/2-.045,r,.008),e.push().move(i,s-.01,r+l/2+.0015),jt(e,t,o*.92,a*.62,0,0,0),e.pop();for(let c of[-1,1])e.push().move(i+c*(o/2+.0015),s-.01,r).ry(c*Math.PI/2),jt(e,n,l*.92,a*.62,0,0,0),e.pop()}};function du(e,t={}){let n=e.lod,i=.235,s=-.66,r=.62;for(let[o,a]of[[O.wFL,s],[O.wRL,r]])e.as(o,()=>{e.push().move(0,i,a),ui(e,i,.1,"alloy",{rim:.145,spokes:5}),n<2&&(e.push().scale(-1,1,1).rz(-Math.PI/2),e.mat("rim").lathe([[.145,.034],[.12,.03],[.05,.042],[0,.045]],n?10:18),e.pop()),e.pop()});e.as(O.fork,()=>{e.mat("steel");for(let o of[-1,1])e.strut([o*.075,i,s],[o*.06,.6,s+.13],.017,6);e.mat("p1"),e.surfUV((o,a)=>{let l=W(.45,2.6,o),u=i+.035;return[(a*2-1)*.075,i+Math.sin(l)*u-.03*S0(a*2-1),s-Math.cos(l)*u]},q(0,1,n?5:10),q(0,1,4),[0,i,s]),_n(e,[[-.6,.955,.2,.15],[-.54,.965,.27,.19],[-.46,.97,.22,.15],[-.4,.975,.12,.08]],{e:2.6,n:6}),e.mat("l_head").blob(.17,.115,.05,0,.955,-.598,3,4),e.mat("iron").pipe([[-.35,1,-.38],[-.2,.985,-.46],[.2,.985,-.46],[.35,1,-.38]],.012,6,.06),e.mat("rubber");for(let o of[-1,1])e.limb([o*.25,.99,-.435],[o*.36,1.002,-.375],.019,.02);if(n<2)for(let o of[-1,1])e.mat("iron").pipe([[o*.22,.99,-.45],[o*.27,1.12,-.47],[o*.31,1.155,-.47]],.006,5,.04),e.mat("plastic").blob(.13,.085,.03,o*.335,1.165,-.475,2.6,3),e.mat("chrome").box(.1,.062,.003,o*.335,1.165,-.458,.001)}),e.mat("p1"),e.surfUV((o,a)=>{let l=W(.3,.93,a),u=W(.17,.215,a)*(1-.35*Rt(.75,1,a));return[(o*2-1)*u,l,W(-.4,-.535,a)-.055+.13*S0(o*2-1)]},q(0,1,n?4:10),q(0,1,n?3:8),[0,.6,0]),e.mat("plastic"),e.surfUV((o,a)=>{let l=W(.3,.92,a),u=W(.165,.21,a)*(1-.35*Rt(.75,1,a));return[(o*2-1)*u,l,W(-.4,-.535,a)-.035+.13*S0(o*2-1)]},q(0,1,n?4:8),q(0,1,n?2:5),[0,.6,-1.4]),e.mat("plastic").box(.34,.05,.46,0,.285,-.16,.012),e.mat("p1"),_n(e,[[.02,.42,.22,.22],[.16,.5,.3,.36],[.42,.56,.3,.3],[.7,.62,.22,.18],[.88,.66,.1,.08]],{e:2.7,n:10}),e.mat("vinyl"),_n(e,[[-.02,.705,.16,.06],[.1,.735,.25,.1],[.34,.745,.28,.1],[.6,.775,.24,.1],[.72,.775,.15,.06]],{e:2.8,n:8}),e.mat("iron").blob(.2,.2,.34,-.05,.27,.46,4,3),e.mat("steel").limb([.13,.26,.4],[.14,.3,.86],.038,.048),n<2&&(e.mat("iron").strut([.1,.25,r],[.1,.56,r+.08],.02,6),e.mat("dark").strut([-.1,.265,.02],[-.2,.1,.2],.008,5),e.mat("p1"),e.surfUV((o,a)=>{let l=W(.35,1.9,o),u=i+.04;return[(a*2-1)*.07,i+Math.sin(l)*u,r+Math.cos(l)*u]},q(0,1,6),q(0,1,3),[0,i,r])),e.mat("l_tail").blob(.13,.06,.04,0,.635,.885,3,3);for(let o of[-1,1])e.mat("l_indL").blob(.035,.04,.06,o*.12,.635,.84,2.4,2);for(let o of[-1,1])e.mat("l_indL").blob(.045,.04,.03,o*.13,.8,-.6,2.4,2);if(e.push().move(0,.5,.885).rx(-.25),_t(e,U.platePriv,0,0,0,1,.2),e.pop(),t.box!==0){if(e.mat("iron").box(.3,.02,.36,0,.815,.7,.004),n<2)for(let o of[-1,1])e.strut([o*.11,.6,.66],[o*.13,.81,.7],.009,5);Ux(e,U.deliv,U.deliv,0,1.045,.72,.46,.44,.46,"red")}e.as(O.driver,()=>T0(e,.8,.16,[.31,1,-.4],[.13,.315,-.17],{helmet:"yellow",lean:.1,v:.12}))}function uh(e,t={}){let n=e.lod,i=.305,s=-.66,r=.64,o=!!t.police;for(let[a,l,u]of[[O.wFL,s,.075],[O.wRL,r,.095]])e.as(a,()=>{e.push().move(0,i,l),ui(e,i,u,"wire",{rim:.235}),n<2&&(e.mat("steel").cylX(.075,u*1.5,0,0,0,12,.01),l>0&&e.cylX(.085,.008,.075,0,0,16,0)),e.pop()});e.as(O.fork,()=>{e.mat("chrome");for(let a of[-1,1])e.strut([a*.085,i,s],[a*.085,.86,s+.24],.017,7),n<2&&e.mat("dark").strut([a*.085,i,s],[a*.085,.5,s+.085],.025,7).mat("chrome");e.mat(o?"white":"p1"),e.surfUV((a,l)=>{let u=W(.6,2.7,a),c=i+.03;return[(l*2-1)*.055,i+Math.sin(u)*c-.02*S0(l*2-1),s-Math.cos(u)*c]},q(0,1,n?5:10),q(0,1,4),[0,i,s]),e.push().move(0,.84,-.5).rx(Math.PI/2),e.mat("chrome").lathe([[.088,-.07],[.085,0],[.06,.07],[0,.1]].map(a=>[a[0],a[1]]),n?10:18),e.pop(),e.push().move(0,.84,-.572).rx(-Math.PI/2),e.mat("l_head").lathe([[.082,0],[.05,.018],[0,.024]],n?10:18),e.pop(),e.mat("chrome").pipe([[-.37,1.02,-.24],[-.24,1.035,-.33],[-.09,.93,-.4],[.09,.93,-.4],[.24,1.035,-.33],[.37,1.02,-.24]],.012,6,.06),e.mat("rubber");for(let a of[-1,1])e.limb([a*.27,1.035,-.31],[a*.38,1.018,-.235],.019,.019);if(n<2){e.mat("dark").cyl(.05,.04,-.055,.965,-.4,12,.006).cyl(.05,.04,.055,.965,-.4,12,.006);for(let a of[-1,1])e.mat("chrome").pipe([[a*.24,1.03,-.32],[a*.29,1.14,-.34],[a*.33,1.17,-.34]],.005,5,.04).blob(.11,.075,.03,a*.345,1.18,-.345,2.4,3),e.mat("l_indL").blob(.04,.04,.05,a*.15,.83,-.46,2.3,2)}if(o){e.mat("white");let a=(l,u)=>(c,p)=>{let f=W(l,u,p),d=(c*2-1)*W(.27,.17,f);return[d,W(.72,1.26,f),-.58-.05*(1-f)+.15*f+1.4*d*d]};if(e.surfUV(a(0,.46),q(0,1,8),q(0,1,4),[0,.9,0]),e.gl&&n<2){let l=e.gl;l.m=e.m.slice(),l.pt=O.fork,l.mat("glass"),l.surfUV(a(.46,1),q(0,1,8),q(0,1,4),[0,.9,0],(u,c)=>[u*1.4-.7,c*1.4-.7]),l.pt=0}for(let l of[-1,1])e.mat(l<0?"l_bar1":"l_bar2").blob(.07,.07,.06,l*.2,1,-.56,2.6,3)}}),e.mat("iron").strut([0,.84,-.38],[0,.42,-.22],.022,6).strut([0,.42,-.22],[0,.36,.22],.02,6).strut([0,.8,-.34],[0,.7,.55],.02,6);for(let a of[-1,1])e.strut([a*.07,.36,.2],[a*.07,i,r],.018,6),n<2&&e.mat("chrome").strut([a*.1,i+.02,r-.02],[a*.11,.66,r-.16],.024,7).mat("iron");if(e.mat("steel").blob(.26,.22,.3,0,.4,.02,4,3),n<2)for(let a=0;a<6;a++)e.box(.17,.01,.16,0,.525+a*.022,-.08,.003);else e.box(.16,.14,.16,0,.58,-.08,0);e.mat(o?"white":"p1"),_n(e,[[-.34,.8,.14,.12],[-.22,.815,.27,.21],[-.02,.8,.27,.19],[.12,.765,.15,.1]],{e:2.5,n:8}),e.mat("vinyl"),_n(e,[[.06,.775,.16,.07],[.22,.775,.25,.09],[.5,.8,.26,.09],[.74,.82,.18,.06]],{e:2.9,n:8}),e.mat(o?"white":"p1");for(let a of[-1,1])e.blob(.04,.17,.24,a*.105,.6,.3,3,3);e.surfUV((a,l)=>{let u=W(.15,1.9,a),c=i+.045;return[(l*2-1)*.065,i+Math.sin(u)*c,r+Math.cos(u)*c]},q(0,1,n?4:8),q(0,1,3),[0,i,r]),e.mat("chrome").pipe([[.07,.52,-.16],[.13,.33,-.2],[.15,.27,.05],[.16,.3,.8]],.022,7,.08),n<2&&e.limb([.16,.285,.28],[.165,.31,.86],.038,.036),e.mat("l_tail").blob(.1,.07,.04,0,.7,.9,3,3);for(let a of[-1,1])e.mat("l_indL").blob(.04,.04,.05,a*.13,.7,.87,2.3,2);if(e.push().move(0,.56,.915).rx(-.22),_t(e,o?U.platePolice:U.platePriv,0,0,0,1,.2),e.pop(),o){for(let a of[-1,1])e.mat("white").blob(.2,.3,.42,a*.25,.6,.68,5,4),n<2&&(e.push().move(a*.3515,.62,.68).ry(a*Math.PI/2),jt(e,U.policeE,.3,.075,0,0,0),e.pop());e.mat("blue").box(.02,.05,.36,.345,.52,.68,.004).box(.02,.05,.36,-.345,.52,.68,.004)}else{e.mat("iron").box(.26,.015,.34,0,.87,.76,.003),e.mat("green");let a=.21,l=.19,u=.885,c=.76;for(let p of[-1,1])for(let f=0;f<(n>1?1:4);f++){let d=u+.035+f*.075,h=n>1?.28:.052;e.box(a*2,h,.012,0,n>1?1.03:d,c+p*l,0).box(.012,h,l*2,p*a,n>1?1.03:d,c,0)}if(n<2){for(let[p,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.box(.03,.3,.03,p*a,u+.15,c+f*l,.004);e.mat("red");for(let p=0;p<9;p++)e.ball(.055,(p%3-1)*.11,1.13+(p&1)*.02,c+(Math.floor(p/3)-1)*.11,6)}}e.as(O.driver,()=>T0(e,.83,.2,[.33,1.03,-.27],[.2,.33,.06],{helmet:o?"white":0,cap:o?0:"shirt",lean:.2,v:o?.02:.5}))}var On=e=>e*e;function Ox(e,t,n,i,s=5,r=3){let o=["seatR","cloth","clothB","seatG","clothG","seat"];for(let a=0;a<s;a++){let l=Math.sin(a*12.9+r)*43758.5,u=l-Math.floor(l),c=W(n,i,(a+.5)/s),p=.18+u*.16;e.mat(o[(a+r)%o.length]).blob(.46+u*.3,p,(i-n)/s*1.02,(a&1?-.2:.22)*(1-u*.4),t+p/2,c,4),a&1&&e.mat(o[(a+r+2)%o.length]).blob(.36,.2,.34,.3,t+.1,c,3.4)}if(!e.lod){e.mat("wood");for(let a of[W(n,i,.3),W(n,i,.7)])e.pipe([[-.56,t,a],[-.36,t+.36,a],[.36,t+.36,a],[.56,t,a]],.007,4,.12,!1)}}function mu(e,t={}){let i=e.lod,s=Z([-2.4,.735],[-2.1,.795],[-1.4,.838],[0,.845],[1.6,.842],[2.4,.8]),r=Z([.2,.94],[.36,.985],[.56,1],[.73,.992],[.95,.955]),o=Z([-2.4,.775],[-2.2,.815],[-1.5,.875],[-.98,.915],[-.8,.93],[2.4,.95]),a=Z([.2,-2.28],[.34,-2.34],[.52,-2.36],[.8,-2.385]),l=Z([.2,2.32],[.36,2.38],[.9,2.385]),u=[[-1.52,-1],[-1.52,1],[1.38,-1],[1.38,1]].map(([h,m])=>({x:m*.71,y:.325,z:h,r:.325,w:.18})),c={W:1.69,r:.325,arch:.375,archRK:.9,ax:[-1.52,1.38],bot:()=>.24,vc:.8,side:(h,m)=>s(m)*r(h),top:(h,m)=>o(h)-.035*On(m/.845),front:(h,m)=>a(h)+.06*On(m/.845),rear:(h,m)=>l(h)-.03*On(m/.845),rs:.065,rt:.055,rf:.06,rr:.06,doors:[-.94,.06,.93],hoodX:.7,boot:0,seatM:"seat",furDash:"furB",furWheel:1,sframe:"chrome",backZ:.72,shelf:0,gh:{y0:.925,y1:1.53,f0:-.92,f1:-.34,r1:2.02,r0:2.33,w0:.795,w1:.635,cols:[.06,.965],bseam:[.06,.965],pinch:.02,long:.03,bow:.1},win:[it([[-.735,.985],[.005,.985],[.005,1.435],[-.345,1.435]],.04),it([[.115,.985],[.905,.985],[.905,1.435],[.115,1.435]],.04),it([[1.025,.985],[2.1,.985],[1.9,1.435],[1.025,1.435]],.05)]},{S:p,G:f}=In(e,c);if(ue(e,u,"steel",{rim:.185,m:"rimw",holes:10}),i>1){e.mat("chrome").box(1.62,.09,.06,0,.46,-2.42,0).box(1.62,.09,.06,0,.46,2.42,0),e.mat("dark").box(.9,.17,.02,0,.66,-2.4,0);for(let h of[-1,1])e.mat("l_head").box(.3,.17,.03,h*.6,.66,-2.38,0),e.mat("l_tail").box(.11,.28,.02,h*.72,.74,2.4,0);e.mat("seatR").box(1,.3,1.7,0,1.78,.85,0);return}if(e.mirror(()=>{pe(p,e,"chrome","side",q(-2.3,2.3,18).map(h=>[h,o(h)-.1]),.012,.005),pe(p,e,"chrome","side",[[-1.1,.285],[.94,.285]],.022,.006)}),p.lens(e,"front",it([[-.4,.575],[.4,.575],[.43,.735],[-.43,.735]],.02),"plastic",{off:.003,dome:0,rim:"chrome",rw:.014}),!i){e.mat("chrome");for(let h=0;h<6;h++){let m=.597+h*.0235;e.strip(p.path("front",[[-.4,m],[.4,m]],.2,!1,.009),[[-.005,-.003],[.005,-.003],[.005,.003],[-.005,.003]])}}e.mirror(()=>{p.lens(e,"front",it([[.455,.575],[.7,.585],[.745,.665],[.69,.755],[.475,.735]],.035),"l_head",{off:.01,dome:.022,rim:"chrome",rw:.015,rings:4}),p.lens(e,"wrap",st(.9,.535,.16,.05,.014,3),"l_indL",{off:.008,dome:.008,rim:"chrome",rw:.007}),p.lens(e,"rear",st(.715,.845,.115,.085,.01,3),"l_indL",{off:.009,dome:.006,rings:1}),p.lens(e,"rear",st(.715,.755,.115,.085,.01,3),"l_brake",{off:.009,dome:.006,rings:1}),p.lens(e,"rear",st(.715,.665,.115,.085,.01,3),"l_tail",{off:.009,dome:.006,rings:1}),p.lens(e,"rear",st(.715,.59,.115,.055,.01,3),"l_rev",{off:.009,dome:.005,rings:1}),p.lens(e,"rear",st(.715,.725,.14,.345,.015,3),"dark",{off:.003,dome:0,rim:"chrome",rw:.008,rings:1})}),Gt(e,p,"chrome",.46,-2.02,Br,O.bumpF),Gt(e,p,"chrome",.46,1.9,Br,O.bumpR,!0);let d=t.taxi?U.plateTaxi:U.platePriv;_t(e,d,0,.46,-2.445,0),_t(e,d,0,.7,2.4,1),e.mat("chrome").box(.42,.02,.04,0,.8,2.395,.005),p.seam(e,"rear",[[-.62,.9],[-.62,.54],[.62,.54],[.62,.9]]),e.mirror(()=>{Ht(p,e,-.08,.8),Ht(p,e,.8,.8),de(e,.8,1,-.72,"chrome",{arm:.12,w:.15,h:.1})}),Ct(e,f,.48,.02,.945,1.16),Ct(e,f,-.06,-.54,.945,1.16),Me(e,.02,1.4,-.24,2),i||(e.mat("seat"),Ue(e,-.34,.44,1.52,.52,"seat",.5,{head:0}),Ue(e,.34,.44,1.52,.52,"seat",.5,{head:0})),Ys(e,-.54,.54,-.1,1.92,1.59,.13,"chrome",8,(h,m)=>{let x=f.P("side",m,1.475);return[h*(x.p[0]+.005),1.472,m]}),t.bags!==0&&Ox(e,1.6,.02,1.8,6,2),f.decal(e,"rear",U.w[4],-.54,.54,f.ry-.155,f.ry,{off:.003}),p.decal(e,"rear",U.st[0],.4,.54,.6,.74),f.decal(e,"rear",U.st[7],-.64,-.5,1,1.14,{off:.003})}var xu=e=>A0(e,{kind:"police"}),gu=e=>A0(e,{kind:"rubbish"});function A0(e,t={}){let i=e.lod,s=Z([-2.37,.755],[-2.1,.795],[-1.5,.822],[0,.83],[2.37,.825]),r=Z([.25,.95],[.42,.985],[.62,1],[.8,.995,1],[.86,.975],[1,.945]),o=Z([-2.37,.8],[-2.2,.845],[-1.4,.925],[-.92,.965],[-.7,.975],[2.4,.975]),a=.56,l=Z([.25,-2.28],[.4,-2.345],[.62,-2.36],[.86,-2.345]),u=Z([.25,2.35],[.9,2.37]),c=[[-1.47,-1],[-1.47,1],[1.3,-1],[1.3,1]].map(([v,b])=>({x:b*.7,y:.335,z:v,r:.335,w:.19})),p={W:1.66,r:.335,arch:.395,ax:[-1.47,1.3],bot:v=>.3,vc:.8,cols:[a-.02,a+.02],side:(v,b)=>s(b)*r(v),top:(v,b)=>o(v)-.03*On(b/.83)*(v<.4?1:0),front:(v,b)=>l(v)+.05*On(b/.83),rear:(v,b)=>u(v),rs:.05,rt:.045,rf:.05,rr:.035,doors:[-.86,.18],hoodX:.72,boot:0,back:0,seatM:"seatR",furDash:"fur",furWheel:1,seatZ:-.12,heads:0,paint:(v,b,y,_)=>v==="top"&&y>a&&Math.abs(b)<.74&&y<2.31?null:i<2&&v==="side"&&Math.abs(b-a)<.018?"dark":v==="side"?"duo":"p1",duo:t.kind==="police"?(v,b,y)=>Math.min(y-.56,.8-y):(v,b,y)=>.53-y,duoZ:0,rows2:t.kind==="police"?[0,.6,1]:null,gh:{y0:.965,y1:1.585,f0:-.88,f1:-.38,r1:.36,r0:.46,w0:.775,w1:.645,cols:[.22],c2:.3,pinch:.015,long:.02,bow:.06,bowR:.02},win:[it([[-.7,1.02],[.165,1.02],[.165,1.5],[-.365,1.5]],.04)],pax:0},{S:f,G:d}=In(e,p);ue(e,c,"steel",{rim:.2,m:"rimw",holes:8,cap:0});let h=a+.02,m=2.33;if(i<2){e.mat("iron").box(1.5,.04,m-h,0,.66,(h+m)/2,0);for(let v of[-1,1])e.mat("p1").box(.03,.33,m-h,v*.752,.815,(h+m)/2,0),e.box(.2,.2,.8,v*.64,.77,1.3,.04);e.mat("p1").box(1.5,.33,.03,0,.815,h+.015,0).box(1.5,.33,.03,0,.815,m-.015,0)}if(t.kind){dh(e,f,i),(t.kind==="police"?Bx:Vx)(e,f,d,h,m),i<2&&pu(e,f,d,t);return}let x=(v,b,y,_,M,w)=>{e.push().move(b,y,_).ry(M),e.mat("wood").box(v,.15,.022,0,0,0,.004),jt(e,w,v-.02,.13,0,0,.0125),e.pop()},g=[1.09,1.33,1.57,1.8];if(i>1){for(let v of[-1,1])e.mat((v>0,"red")).box(.03,.15,m-h,v*.79,1.12,(h+m)/2,0),e.mat("yellow").strut([v*.79,1.79,h],[v*.79,1.79,m],.04,3).strut([v*.79,1.1,m-.04],[v*.79,1.79,m-.04],.035,3);dh(e,f,i);return}for(let v of[-1,1]){e.mat("yellow");for(let b of q(h+.04,m-.04,i?3:5))e.box(.035,.92,.035,v*.79,1.4,b,.006);for(let b of g.slice(1))e.box(.03,.035,m-h,v*.79,b,(h+m)/2,.006);for(let b of[.25,.75])x((m-h)/2-.02,v*.812,1.1,W(h,m,b),v*Math.PI/2,v>0?U.orn:U.orn2)}e.mat("yellow");for(let v of g.slice(1))e.box(1.58,.035,.03,0,v,h+.02,.006);for(let v of[-.4,0,.4])e.box(.03,.92,.03,v,1.4,h+.02,.006);x(1.54,0,1.1,m-.005,0,U.orn),e.mat("red");for(let v of[-1,1])e.push().move(v*.79,1.885,h+.04).rx(0).ball(.035,0,0,0,8).pop();dh(e,f,i),pu(e,f,d,t),f.decal(e,"rear",U.w[t.wr??14],-.1,.6,.68,.85,{off:.003}),e.mirror(v=>{ne(f,e,v,U.flames,-1,.3,.56,.7),ne(f,e,v,U.w[5],1.95,.56,.56,.7),ne(f,e,v,U.st[0],-.34,.13,.6,.73)}),f.decal(e,"top",U.st[12],-.18,.18,-1.45,-1.8,{off:.002}),d.decal(e,"front",U.w[3],.5,-.5,1.4,1.5,{off:.003}),d.decal(e,"rear",U.st[3],-.15,.15,1.36,1.5,{off:.003})}function dh(e,t,n){if(n>1){e.mat("gplastic").box(1.6,.14,.08,0,.47,-2.4,0);for(let r of[-1,1])e.mat("l_head").box(.24,.15,.03,r*.6,.71,-2.36,0),e.mat("l_tail").box(.13,.24,.03,r*.72,.74,2.38,0);return}if(t.lens(e,"front",st(0,.705,1.46,.2,.03,4),"plastic",{off:.003,dome:0,rim:"chrome",rw:.012}),!n){e.mat("gplastic");for(let r of[.645,.685,.725,.765])e.strip(t.path("front",[[-.42,r],[.42,r]],.2,!1,.01),[[-.006,-.005],[.007,-.005],[.007,.005],[-.006,.005]])}e.mirror(()=>{t.lens(e,"front",st(.575,.705,.235,.145,.018,4),"l_head",{off:.01,dome:.014,rim:"chrome",rw:.008,rings:4}),t.lens(e,"wrap",st(.86,.705,.14,.14,.014,3),"l_indL",{off:.008,dome:.008,rim:"gap",rw:.006}),t.lens(e,"rear",st(.725,.82,.12,.08,.01,3),"l_indL",{off:.01,dome:.006,rings:1}),t.lens(e,"rear",st(.725,.735,.12,.08,.01,3),"l_tail",{off:.01,dome:.006,rings:1}),t.lens(e,"rear",st(.725,.65,.12,.08,.01,3),"l_brake",{off:.01,dome:.006,rings:1})}),Gt(e,t,"chrome",.48,-1.96,[[-.02,-.07],[.055,-.07],[.075,-.04],[.075,.04],[.055,.07],[-.02,.07]],O.bumpF),e.as(O.bumpR,()=>e.mat("iron").box(1.6,.1,.1,0,.42,2.42,.015));let s=e.def.cls==="police"?U.platePolice:U.plateTruck;_t(e,s,0,.48,-2.44,0),_t(e,s,-.38,.56,2.4,1),e.mat("rubber");for(let r of[-1,1])e.box(.24,.26,.012,r*.7,.3,1.78,.003)}function pu(e,t,n,i){e.mirror(()=>{Ht(t,e,.06,.86),de(e,.8,1.1,-.66,"chrome",{arm:.16,w:.13,h:.2})}),Ct(e,n,.48,.04,.985,1.2),Ct(e,n,-.06,-.52,.985,1.2),i.kind!=="police"&&Me(e,.02,1.45,-.28,2)}function Bx(e,t,n,i,s){let r=e.lod,o=Pt("#1d4aa0",.3),a=Pt("#25406e",.85,0,50),l=Pt("#ee5a10",.5),u=[i+.06,W(i,s,.35),W(i,s,.68),s-.05],c=.775,p=1.9;if(e.mat(o),r>1)for(let h of[-1,1])e.strut([h*c,.95,u[3]],[h*c,p,u[3]],.04,3);else{for(let h of u)e.pipe([[-c,.97,h],[-c,p-.06,h],[-.55,p+.06,h],[.55,p+.06,h],[c,p-.06,h],[c,.97,h]],.021,r?5:8,.12,!1);for(let h of[-1,1])for(let m of[1.2,1.5,p-.1])e.strut([h*c,m,u[0]],[h*c,m,u[3]],.015,6);for(let h of[-.4,0,.4])e.strut([h,.97,u[0]],[h,p+.05,u[0]],.013,5)}if(e.mat(a).surfUV((h,m)=>{let x=h*2-1,g=W(u[0]-.03,u[3]+.03,m),v=Math.abs(x);return[x*(c+.035),p+.092-.15*Math.pow(v,4)-.018*Math.sin(m*9.42)**2*(1-v*v),g]},q(0,1,r>1?4:r?6:12),q(0,1,r>1?1:r?4:12),[0,1.2,(i+s)/2]),r<2){for(let h of[-1,1])if(e.mat(a).limb([h*(c+.03),p-.1,u[0]],[h*(c+.03),p-.1,u[3]],.055,.055,9),!r){e.mat("white");for(let m of u)e.box(.125,.13,.022,h*(c+.03),p-.1,m+.06,.01)}}if(r<2){for(let h of[-1,1])if(e.mat("seatG").box(.34,.07,s-i-.3,h*.53,.98,(i+s)/2+.02,.02),e.box(.05,.26,s-i-.3,h*.725,1.2,(i+s)/2+.02,.02),!r){e.mat(o);for(let m of[i+.3,s-.3])e.box(.3,.3,.03,h*.53,.84,m,.004)}}if(!r){let h=(m,x,g)=>{e.mat(l).box(.27,.025,.27,m,x+.012,g,.006),e.lathe([[.105,.02],[.028,.44],[0,.445]],14,m,x,g),e.mat("white").lathe([[.083,.125],[.066,.21]],14,m,x,g).lathe([[.055,.275],[.043,.345]],14,m,x,g)};for(let m=0;m<4;m++)h(0,.685+m*.055,i+.3);h(.02,.685,i+.62),e.push().move(0,.69,1.72).rx(-.1);for(let m=0;m<3;m++)e.mat(m&1?"white":l).box(.62,.11,.03,0,.1+m*.14,m*.004,.005);e.mat(o);for(let m of[-1,1])e.box(.035,.52,.035,m*.27,.25,.035,.006);e.pop(),e.mat(o).box(1.4,.03,.2,0,.52,2.5,.008).box(.03,.03,.2,-.6,.46,2.44,.004).box(.03,.03,.2,.6,.46,2.44,.004)}let f=1.665,d=-.02;if(r>1){e.mat("l_bar1").box(.42,.09,.18,-.26,f+.01,d,0),e.mat("l_bar2").box(.42,.09,.18,.26,f+.01,d,0);return}e.mat("plastic").box(1.02,.035,.2,0,f-.045,d,.012),e.mat("l_bar1").blob(.4,.105,.19,-.3,f+.02,d,7,3),e.mat("l_bar2").blob(.4,.105,.19,.3,f+.02,d,7,3),e.mat("chrome").box(.17,.085,.16,0,f+.01,d,.015),e.mirror(h=>{ne(t,e,h,U.police,-.36,.72,.6,.775),ne(t,e,h,U.police,1.42+.55,.52,.61,.755)}),t.decal(e,"rear",U.w[27],-.12,.63,.665,.865,{off:.003}),t.decal(e,"top",U.w[27],.46,-.46,-1.8,-1.54,{off:.003});for(let[h,m,x,g]of[[O.paxA,-1,1.1,.3],[O.paxA,1,1.62,.6],[O.paxB,1,.98,.8],[O.paxB,-1,1.66,.15]])e.as(h,()=>Mt(e,m*.5,1.02,x,{yaw:m*Math.PI/2,v:g,far:1,s:.88}))}function Vx(e,t,n,i,s){let r=e.lod,o=.79,a=(i+s)/2,l=s-i,u=["wood","dwood","lwood"],c=1.8;for(let x of[-1,1]){if(r>1){e.mat("wood").box(.03,.74,l,x*o,1.4,a,0);continue}for(let g=0;g<4;g++)e.mat(u[(g+(x>0?1:0))%3]).box(.022,.165,l-.02-(g===2?.05:0),x*o,1.085+g*.195,a+(g&1?.01:-.01),.004);e.mat("iron");for(let g of q(i+.04,s-.04,r?2:4))e.box(.032,.9,.04,x*(o+.022),1.37,g,.005)}if(r<2)for(let x=0;x<4;x++)e.mat(u[x%3]).box(1.56,.165,.022,0,1.085+x*.195,i+.02,.004);if(r<2)for(let x=0;x<2;x++)e.mat(u[x]).box(1.56,.165,.022,0,1.085+x*.195,s-.01,.004);let p=[Pt("#15171a",.28,0,50),Pt("#e4e2da",.35,0,50),Pt("#1d2126",.3,0,50),Pt("#3a6fa8",.32,0,50),Pt("#16181b",.28,0,50),Pt("#4d8a5a",.35,0,50),Pt("#c9c6bb",.4,0,50)],f=(x,g)=>{let v=Math.sin(x*127.1+g*311.7)*43758.5453;return v-Math.floor(v)},d=(x,g,v,b,y)=>{if(e.mat(p[y%7]),r){e.blob(b*2,b*1.6,b*2,x,g,v,2.6,y<12?1:2);return}let _=f(y,5)*6;e.push().move(x,g,v).ry(_).rx((f(y,6)-.5)*.7).rz((f(y,7)-.5)*.7),e.surfUV((M,w)=>{let T=M*6.2832,A=W(-1.5,1.42,w),S=Math.pow(Math.max(0,Math.cos(A)),.72),R=1+.055*Math.sin(T*7+y)*(w>.3?1:.4)+.035*Math.sin(T*3+A*5);return[Math.cos(T)*S*b*R,Math.sin(A)*b*.86+(w>.9?.02:0),Math.sin(T)*S*b*R*1.05]},q(0,1,12),q(0,1,6),[0,0,0]),e.lathe([[.018,b*.8],[.045,b*1.04],[0,b*1.08]],6),e.pop()},h=0,m=(x,g,v,b,y)=>{for(let _=0;_<b;_++)for(let M=0;M<v;M++)d(W(-y,y,v>1?(M+.5)/v:.5)+(f(h,1)-.5)*.14,x+(f(h,2)-.5)*.14,W(i+.2,s-.22,(_+.5)/b)+(f(h,3)-.5)*.12,g*(.88+f(h,4)*.28),h),h++};r>1?(e.mat(p[0]).blob(1.5,1.2,l-.1,0,1.58,a,3.2,2),e.mat(p[5]).blob(.8,.66,.7,.2,2.32,a+.2,3.4,1),e.mat(p[3]).blob(.6,.5,.6,-.4,2.06,a-.35,2.6,1)):(e.mat(p[0]).box(1.5,.85,l-.08,0,1.12,a,0),m(1.66,.27,3,4,.78),m(1.98,.26,2,3,.56),d(.05,2.2,a+.05,.24,40),e.mat("lwood").push().move(-.52,1.98,i+.34).ry(.4).rz(.25).box(.5,.34,.4,0,0,0,.006).pop(),e.push().move(.48,1.94,s-.3).ry(-.3).rx(.3).box(.44,.3,.36,0,0,0,.006),e.pop(),e.mat("wood").limb([-.7,1.55,s-.02],[-.62,2.62,s-.42],.014,.014,6),e.mat("gold"),e.push().move(-.622,2.58,s-.405).rx(-.35).rz(.07),e.prism([[-.03,0],[.03,0],[.12,.24],[-.12,.24]],.06,0,0,0,.004).mat("red").box(.1,.03,.075,0,.06,0,.004),e.pop(),e.mat("tyre"),e.push().move(o+.1,1.3,.98).rz(Math.PI/2),e.torus(.2,.065,0,0,0,18,8),e.pop(),e.mat("cream"in Ft?"cream":"white").pipe([[-o-.02,1.75,a+.25],[-.55,2.12,a+.22],[0,2.44,a+.1],[.55,2.1,a],[o+.02,1.75,a-.05]],.01,5,.14,!1)),r<2&&(e.push().move(0,.99,s+.018),e.mat("green").box(1.3,.22,.014,0,.17,0,.004),jt(e,U.w[22],1.24,.2,0,.17,.0085),e.pop(),e.mirror(x=>{ne(t,e,x,U.w[22],1.98,.56,.56,.7),ne(t,e,x,U.st[1],-.34,.13,.6,.73)}),n.decal(e,"rear",U.st[3],-.15,.15,1.36,1.5,{off:.003}))}function vu(e,t={}){let i=e.lod,s=.32,r=Z([-2.35,.735],[-2.05,.795],[-1.35,.838],[0,.845],[2.35,.835]),o=Z([.2,.94],[.36,.985],[.56,1],[.73,.992],[.95,.955]),a=Z([-2.35,.775],[-2.15,.815],[-1.45,.875],[-.93,.915],[-.75,.93],[2.35,.935]),l=Z([.2,-2.23],[.34,-2.29],[.52,-2.31],[.8,-2.335]),u=Z([.2,2.33],[.9,2.35]),c={W:1.69,r:.325,arch:.375,archRK:.92,ax:[-1.47,1.38],bot:()=>.25,vc:.8,cols:[s-.02,s+.02],side:(m,x)=>r(x)*o(m),top:(m,x)=>a(m)-.035*On(x/.845)*(m<.2?1:0),front:(m,x)=>l(m)+.06*On(x/.845),rear:(m,x)=>u(m),rs:.065,rt:.045,rf:.06,rr:.035,doors:[-.89,.1],hoodX:.7,boot:0,back:0,seatM:"seat",furDash:"fur",furWheel:1,sframe:"chrome",paint:(m,x,g)=>m==="top"&&g>s&&Math.abs(x)<.75&&g<2.29?null:i<2&&m==="side"&&Math.abs(x-s)<.018?"dark":"p1",gh:{y0:.925,y1:1.52,f0:-.87,f1:-.3,r1:.16,r0:.24,w0:.795,w1:.64,cols:[.12],c2:.16,pinch:.015,long:.02,bow:.1,bowR:.02},win:[it([[-.685,.985],[.055,.985],[.055,1.43],[-.3,1.43]],.04)]},{S:p,G:f}=In(e,c);ue(e,e.def.wheels,"steel",{rim:.185,m:"rimw",holes:10});let d=s+.02,h=2.31;e.mat("iron").box(1.5,.04,h-d,0,.62,(d+h)/2,0);for(let m of[-1,1])e.mat("p1").box(.03,.32,h-d,m*.762,.78,(d+h)/2,0),i<2&&e.box(.2,.2,.8,m*.64,.73,1.38,.04);if(e.mat("p1").box(1.52,.32,.03,0,.78,d+.015,0).box(1.52,.32,.03,0,.78,h-.015,0),i>1){e.mat("chrome").box(1.62,.09,.06,0,.46,-2.37,0),e.mat("dark").box(.9,.17,.02,0,.66,-2.35,0);for(let m of[-1,1])e.mat("l_head").box(.3,.17,.03,m*.6,.66,-2.33,0),e.mat("l_tail").box(.11,.28,.02,m*.72,.74,2.36,0);e.mat("cloth").blob(1.3,.5,1.5,0,.95,1.35,4);return}for(let m of[d+.08,W(d,h,.5),h-.08])e.mat("iron").pipe([[-.79,.92,m],[-.79,1.52,m],[.79,1.52,m],[.79,.92,m]],.017,i?4:7,.16,!1);for(let m of[-1,1])e.strut([m*.79,1.3,d+.08],[m*.79,1.3,h-.08],.013,5);e.mat("clothB").limb([-.7,1.55,d+.12],[.7,1.55,d+.12],.075,.075,9);for(let m=0;m<9;m++){let x=Math.sin(m*7.7+1)*.5+.5;e.mat(["cloth","wood","cloth"][m%3]),m%3===1?e.box(.42,.24,.34,(m%3-1)*.46,.77+(m>5?.22:0),d+.32+Math.floor(m/3)*.56,.008):e.blob(.46,.26,.56,(m%3-1)*.48,.77+x*.06,d+.34+Math.floor(m/3)*.56,3)}if(e.mirror(()=>{pe(p,e,"chrome","side",q(-2.25,2.28,18).map(m=>[m,a(m)-.1]),.012,.005)}),p.lens(e,"front",it([[-.4,.575],[.4,.575],[.43,.735],[-.43,.735]],.02),"plastic",{off:.003,dome:0,rim:"chrome",rw:.014}),!i){e.mat("chrome");for(let m=0;m<6;m++){let x=.597+m*.0235;e.strip(p.path("front",[[-.4,x],[.4,x]],.2,!1,.009),[[-.005,-.003],[.005,-.003],[.005,.003],[-.005,.003]])}}e.mirror(()=>{p.lens(e,"front",it([[.455,.575],[.7,.585],[.745,.665],[.69,.755],[.475,.735]],.035),"l_head",{off:.01,dome:.022,rim:"chrome",rw:.015,rings:4}),p.lens(e,"wrap",st(.9,.535,.16,.05,.014,3),"l_indL",{off:.008,dome:.008,rim:"chrome",rw:.007}),p.lens(e,"rear",st(.73,.8,.1,.08,.01,3),"l_indL",{off:.009,dome:.006,rings:1}),p.lens(e,"rear",st(.73,.715,.1,.08,.01,3),"l_brake",{off:.009,dome:.006,rings:1}),p.lens(e,"rear",st(.73,.63,.1,.08,.01,3),"l_tail",{off:.009,dome:.006,rings:1}),Ht(p,e,-.04,.8),de(e,.8,1,-.67,"chrome",{arm:.12,w:.15,h:.1})}),Gt(e,p,"chrome",.46,-1.97,Br,O.bumpF),e.as(O.bumpR,()=>e.mat("iron").box(1.62,.1,.08,0,.42,2.4,.015)),_t(e,U.plateTruck,0,.46,-2.395,0),_t(e,U.plateTruck,.36,.53,2.372,1),Ct(e,f,.48,.02,.945,1.16),Ct(e,f,-.06,-.54,.945,1.16),Me(e,.02,1.4,-.2,2),p.decal(e,"rear",U.w[2],-.62,.3,.66,.84,{off:.003}),e.mirror(m=>ne(p,e,m,U.w[15],1.98,.56,.52,.66)),f.decal(e,"rear",U.st[0],-.1,.1,1.24,1.42,{off:.003})}function bu(e){let t=e.lod,n=1.03,i=2.42,s=1.42,r=-2.3,o=Z([-.95,.95],[-.6,1.02],[.9,1.03]),a=Z([.48,.96],[.7,.99],[1,1],[1.38,.995,1],[1.9,.95],[2.4,.86]),l=Z([.48,-.9],[.65,-.945],[1.36,-.93,1],[2.1,-.72],[2.42,-.6]);e.push().move(0,0,r);let u={W:2.06,H:i,L:1.9,r:.46,arch:.55,noR:1,ax:[-.05,9],belt:s,bot:()=>.5,side:(f,d)=>o(d)*a(f),top:(f,d)=>i-.05*On(d/n)-.04*On(f/.9),front:(f,d)=>l(f)+.1*On(d/n)+.05*On(On(d/n)),rear:(f,d)=>.9,sh:{rs:.09,rt:.12,rf:.09,rr:.06,ym:1.4},cols:[.56,.62],doorF:[-.8,.6],win:[it([[-.62,1.47],[.52,1.47],[.52,2.07],[-.42,2.07]],.06,3)],ws:it([[-.88,1.45],[.88,1.45],[.78,2.12],[-.78,2.12]],.08),rw:it([[-.45,1.6],[.45,1.6],[.42,2.02],[-.42,2.02]],.06),floor:.92,rowsX:[.78,.98],paint:f=>f==="top"?"p1":"duo",duo:(f,d,h)=>.86-h},{S:c}=Kn(e,u);t<2&&(c.lens(e,"front",st(0,1.02,1.62,.24,.04,3),"plastic",{off:.004,dome:0,rim:"chrome",rw:.014}),e.mirror(f=>{c.lens(e,"front",ae(.64,1.02,.095,t?10:20),"l_head",{off:.014,dome:.025,rim:"chrome",rw:.014,rings:3}),c.lens(e,"wrap",st(1.02,1.02,.13,.13,.02,3),"l_indL",{off:.012,dome:.01,rim:"gap",rw:.008}),de(e,1,1.72,-.78,"plastic",{arm:.17,w:.16,h:.34})}),Ct(e,c,.7,.06,1.44,1.86),Ct(e,c,-.1,-.76,1.44,1.86),e.mat("dash").blob(1.7,.3,.3,0,1.36,-.55,6),c.decal(e,"front",U.w[14],.52,-.52,1.18,1.36,{off:.003}),Me(e,0,2.08,-.45,2)),e.mat("gplastic").box(2,.24,.14,0,.56,-1,.03),t<2&&_t(e,U.plateTruck,0,.56,-1.078,0,.42),e.pop();let p=e.def.seats[0];t<2?(yn(e),Ue(e,p.x,p.y-.145,p.z,.52,"seatR",.6),Ue(e,.4,p.y-.145,p.z,.9,"seatR",.6,{head:0}),e.as(O.driver,()=>Mt(e,p.x,p.y-.04,p.z-.02)),e.as(O.paxA,()=>Mt(e,.42,p.y-.04,p.z,{v:.7,far:1}))):e.mat("l_head").box(.2,.2,.05,-.64,1.02,-3.26,0).box(.2,.2,.05,.64,1.02,-3.26,0),e.mat("iron");for(let f of[-1,1])e.box(.09,.2,4.7,f*.4,.78,.88,0);for(let f of[-2.35,1.55])e.cylX(.06,1.7,0,.46,f,7,0);e.mat("p1"),_n(e,[[-1.22,1.62,1.96,1.26],[-1.12,1.62,2.06,1.36],[3.02,1.62,2.06,1.36],[3.12,1.62,1.96,1.26]],{e:2.7,seg:26,n:t?3:12}),e.mat("p2");for(let f of t>1?[]:[-.75,.55,1.85,2.75])_n(e,[[f-.035,1.62,2.085,1.385],[f+.035,1.62,2.085,1.385]],{e:2.7,seg:26,n:1});if(e.mirror(f=>{e.mat("dark").box(.42,.05,1.2,.82,1,1.55,.01),t<2&&(e.push().move(1.047,1.6,1).ry(Math.PI/2),f>0&&jt(e,U.water,2.35,.56,0,0,0),e.pop(),e.mat("gplastic").box(.05,.1,2,.98,.8,-.35,.01).box(.05,.1,2,.98,.62,-.35,.01),e.mat("rubber").box(.52,.4,.014,.78,.4,2.2,.003))}),t<2){e.push().move(-1.047,1.6,1).ry(-Math.PI/2),jt(e,U.water,2.35,.56,0,0,0),e.pop(),e.mat("steel").lathe([[.24,0],[.24,.1],[.1,.14],[0,.14]],14,0,2.29,.1).lathe([[.24,0],[.24,.1],[.1,.14],[0,.14]],14,0,2.29,1.9),e.mat("blue").blob(.44,.34,.34,0,.98,3.26,4,4),e.mat("rubber").pipe([[-.3,.98,3.26],[-.75,.95,3.25],[-.86,1.5,3.22],[-.5,1.75,3.2],[-.1,1.35,3.2]],.035,t?5:8,.2),e.mat("iron").pipe([[.7,.85,3.17],[.7,2.25,3.17],[.4,2.25,3.17],[.4,.85,3.17]],.014,5,.05,!1);for(let f=1;f<2.2;f+=.26)e.cylX(.012,.3,.55,f,3.17,5,0)}e.as(O.bumpR,()=>{e.mat("iron").box(2,.12,.08,0,.66,3.28,.01)});for(let f of[-1,1])e.mat("l_tail").box(.13,.13,.03,f*.86,.82,3.27,.01),e.mat("l_indL").box(.13,.13,.03,f*.7,.82,3.27,.01),e.mat("l_brake").box(.13,.13,.03,f*.54,.82,3.27,.01);t<2&&_t(e,U.plateTruck,0,.84,3.275,1,.4),ue(e,e.def.wheels,"truck",{rim:.26,m:"rimw",cap:0,holes:8})}var E0=e=>e*e;function Jn(e,t,n=.075,i=.055,s=["red","gold","green","gold"]){e.lod||e.as(O.hang,()=>{Di(t.map(r=>[r[0],r[2],r[1]]),i,!1).forEach((r,o)=>{let a=r[2]??t[0][1];e.mat(s[o%s.length]);let l=e.p.length/3;e.box(.02,n,.012,r[0],a-n/2,r[1],0);for(let u=l;u<e.p.length/3;u++)e.u[u*2+1]=Math.max(0,a-e.p[u*3+1]),e.c[u*4+3]=o*23%200})})}function yu(e,t={}){let n=e.lod,i=.65,s=1.7,r=Z([-1.3,.42],[-1,.5],[-.65,.575],[-.2,.63],[.1,.65],[1.33,.635]),o=Z([.25,.92],[.45,.99],[.8,1],[1.05,.985],[1.62,.9]),a=Z([-1.3,.47],[-.8,.44],[-.62,.3],[-.5,.28],[1.3,.3]),l=Z([.25,-1.12],[.45,-1.24],[.66,-1.235],[.93,-1.06,1],[1.62,-.74]),u=Z([.25,1.24],[.45,1.3],[.92,1.3],[1.62,1.17]),c=Z([-.9,1.6],[-.5,1.665],[.2,1.7],[1,1.685],[1.3,1.62]),p=[{x:0,y:.215,z:-.98,r:.215,w:.1,fork:1},{x:-.55,y:.215,z:.86,r:.215,w:.11},{x:.55,y:.215,z:.86,r:.215,w:.11}],f=it([[-.6,.46],[.36,.46],[.36,1.46],[-.56,1.46],[-.7,1.02]],.06),d={W:1.3,H:s,L:2.65,r:.215,arch:.275,noF:1,ax:[-.98,.86],belt:.97,bot:m=>a(m),side:(m,x)=>r(x)*o(m),top:(m,x)=>c(m)-.07*E0(x/i),front:(m,x)=>l(m)+.2*E0(x/i),rear:(m,x)=>u(m)-.05*E0(x/i),sh:{rs:.07,rt:.08,rf:.08,rr:.07,ym:.9},cols:[-.72,.42],win:[],rowsX:[.55,.69,.84],ws:it([[-.45,1],[.45,1],[.42,1.5],[-.42,1.5]],.06),rw:it([[-.3,1.14],[.3,1.14],[.27,1.4],[-.27,1.4]],.05),openings:[f],paint:(m,x,g,v)=>m==="top"||m!=="side"&&g>.98||m==="side"&&g>.98?"canvas":"duo",duo:(m,x,g)=>m==="side"?Math.min(g-.6,.78-g):m==="front"?Math.min(g-.74,.9-g):-1},{S:h}=Kn(e,d);if(ue(e,p,"steel",{rim:.115,m:"rimw",cap:0,holes:6}),n>1){e.mat("l_head").box(.16,.15,.03,0,.66,-1.27,0);for(let m of[-1,1])e.mat("l_tail").box(.1,.13,.03,m*.5,.62,1.3,0);e.mat("seatR").box(1.1,.5,.3,0,.75,.85,0);return}h.lens(e,"front",ae(0,.665,.088,n?12:24),"l_head",{off:.014,dome:.028,rim:"chrome",rw:.02,rings:3}),e.mirror(()=>{h.lens(e,"front",ae(.27,.6,.04,14),"l_indL",{off:.01,dome:.016,rim:"chrome",rw:.008,rings:2}),h.lens(e,"rear",st(.5,.69,.1,.07,.012,3),"l_indL",{off:.01,dome:.006,rings:1}),h.lens(e,"rear",st(.5,.615,.1,.07,.012,3),"l_tail",{off:.01,dome:.006,rings:1}),h.lens(e,"rear",st(.5,.54,.1,.07,.012,3),"l_brake",{off:.01,dome:.006,rings:1})}),e.as(O.fork,()=>{e.mat("p2"),e.surfUV((m,x)=>{let g=W(.35,2.75,m),v=.262;return[(x*2-1)*.085,.215+Math.sin(g)*v-.035*E0(x*2-1),-.98-Math.cos(g)*v]},q(0,1,n?6:12),q(0,1,4),[0,.215,-.98]),e.mat("iron");for(let m of[-1,1])e.strut([m*.075,.215,-.98],[m*.05,.62,-.86],.016,6);e.strut([0,.55,-.88],[0,1.02,-.7],.026,7),e.mat("chrome").pipe([[-.33,1.06,-.56],[-.2,1.05,-.66],[.2,1.05,-.66],[.33,1.06,-.56]],.013,6,.06),e.mat("rubber");for(let m of[-1,1])e.limb([m*.3,1.058,-.58],[m*.4,1.064,-.51],.019,.019)}),e.mat("floor").box(1.1,.03,1.5,0,.37,.1,0),e.mat("seatR").blob(.62,.13,.34,0,.665,-.18,5,3),e.mat("p1").box(.6,.28,.3,0,.5,-.18,.02),e.mat("seatR").blob(1.12,.16,.46,0,.66,.72,6,3),e.push().move(0,.74,.98).rx(.16),e.blob(1.12,.52,.13,0,.24,0,6,3),e.pop(),e.mat("p1").box(1.12,.3,.4,0,.48,.74,0),e.mat("chrome").strut([-.52,.92,.02],[.52,.92,.02],.013,6);for(let m of[-1,1])e.strut([m*.53,.4,.02],[m*.53,.92,.02],.013,6);if(e.as(O.driver,()=>Mt(e,0,.7,-.14,{hands:[[-.34,.37,-.4],[.34,.37,-.4]],elbow:[[-.33,.24,-.12],[.33,.24,-.12]],s:.96})),e.as(O.paxA,()=>Mt(e,-.26,.73,.74,{v:.47,far:1,s:.95})),e.as(O.paxB,()=>Mt(e,.27,.73,.74,{v:.83,far:1,s:.93})),e.mirror(m=>{let x=g=>[h.P("side",g,1.49).p[0]+.012,1.49,g];Jn(e,[x(-.52),x(-.1),x(.38)]),e.mat("l_neon").strip(q(-.56,1.1,n?4:14).map(g=>h.P("side",g,1.535)),[[.002,-.011],[.012,0],[.002,.011]],{uv:(g,v)=>[g*3,v]}),e.mat("l_neon").strip(q(-.45,.52,n?3:8).map(g=>h.P("side",g,.345)),[[.002,-.01],[.012,0],[.002,.01]],{uv:(g,v)=>[g*2,v]}),de(e,.53,1.12,-.86,"chrome",{arm:.13,w:.13,h:.1}),ne(h,e,m,m>0?U.orn:U.orn2,.8,.84,.8,.905),ne(h,e,m,U.st[m>0?0:1],.74,.15,1.08,1.23),ne(h,e,m,U.st[2],1.02,.13,1.09,1.22)}),Jn(e,[[-.38,1.535,-.8],[.38,1.535,-.8]],.06,.05),!n)for(let m of[-1,1])e.push().move(m*.33,1.02,1.05).rx(-1.75),e.mat("plastic").cyl(.1,.1,0,0,0,14,.01),e.mat("chrome").ring(.08,.092,.012,0,.056,0,14,.003),e.mat("dark").lathe([[.08,.054],[.03,.035],[0,.045]],14),e.pop();h.decal(e,"rear",U.tuk,-.42,.42,.76,.94,{off:.003}),h.decal(e,"rear",U.orn,-.44,.44,.47,.555,{off:.003}),h.decal(e,"front",U.st[4],.1,-.1,.78,.92,{off:.003}),_t(e,U.platePriv,0,.655,1.312,1,.26),Me(e,.1,1.45,-.72,1),Gt(e,h,"chrome",.4,.98,[[-.01,-.03],[.03,-.03],[.045,0],[.03,.03],[-.01,.03]],O.bumpR,!0)}var jn=e=>e*e,Po=(e,t,n,i,s,r={})=>Mt(e,t,n,i,{v:s,legs:0,far:1,...r});function ph(e,t){let n=e.lod,i=t.W/2,s=t.L/2,r=t.H,o=t.belt,a=o+.04,l=r-.52,u=Z([-s,i-.1],[-s+.5,i-.015],[-s+1.1,i],[s-.7,i],[s,i-.07]),c=Z([t.bot,.965],[t.bot+.22,.995],[.9,1],[o,.998],[r-.45,.965],[r,.9]),p=Z([t.bot,-s+.05],[t.bot+.25,-s],[o-.1,-s+.01],[o,-s+.03,1],[r-.35,-s+.2],[r,-s+.34]),f=Z([t.bot,s-.05],[.8,s],[o,s],[r,s-.12]),d=[],h=t.w0,m=n>1?1:t.n,x=(t.w1-t.w0)/m;for(let E=0;E<m;E++)d.push([h+E*x+.045,h+(E+1)*x-.045]);let g=([E,N])=>it([[E,a],[N,a],[N,l],[E,l]],.06,3),v=n>1?[]:t.doors,b=E=>v.some(N=>E[1]>N[0]-.03&&E[0]<N[1]+.03),y=E=>it([[E[0]+.05,t.bot+.2],[E[1]-.05,t.bot+.2],[E[1]-.05,l+.08],[E[0]+.05,l+.08]],.05,3),_=[...d.map(E=>E[0]-.045),t.w1];for(let E of v)for(let N of E)_.some(F=>Math.abs(F-N)<.14)||_.push(N);let M={W:t.W,H:r,L:t.L,r:t.r,arch:t.r+.07,ax:t.ax,belt:o,bot:()=>t.bot,side:(E,N)=>u(N)*c(E),top:(E,N)=>r-.04*jn(N/i)-.05*jn(jn(E/s)),front:(E,N)=>p(E)+.1*jn(N/i)+.06*jn(jn(N/i)),rear:(E,N)=>f(E)-.06*jn(N/i),sh:{rs:.1,rt:.16,rf:.1,rr:.1,ym:1.4},cols:_,win:[],winL:[g([-s+.46,h-.07]),...d.map(g)],winR:[...d.filter(E=>!b(E)).map(g),...v.map(y)],ws:it([[-i+.16,o-.1],[i-.16,o-.1],[i-.22,r-.5],[-i+.22,r-.5]],.1),rw:it([[-i+.34,o+.16],[i-.34,o+.16],[i-.4,r-.52],[-i+.4,r-.52]],.09),floor:t.floor,paint:E=>E==="top"?"p1":"duo",duo:t.duo,rowsX:t.rowsX,fw:.03},{S:w}=Kn(e,M);if(ue(e,t.wheels,"truck",{rim:t.r*.56,m:"rimw",cap:0,holes:8}),n>1)return e.mat("l_head").box(.3,.2,.05,-i+.35,t.bot+.45,-s-.01,0).box(.3,.2,.05,i-.35,t.bot+.45,-s-.01,0),e.mat("l_tail").box(.16,.4,.05,-i+.25,1,s,0).box(.16,.4,.05,i-.25,1,s,0),w;let T=t.bot+.46;w.lens(e,"front",st(0,T,t.W-.3,.27,.05,3),"plastic",{off:.004,dome:0,rim:"chrome",rw:.015}),e.mirror(()=>{w.lens(e,"front",ae(i-.32,T,.095,n?10:20),"l_head",{off:.014,dome:.025,rim:"chrome",rw:.014,rings:3}),w.lens(e,"front",ae(i-.56,T,.08,n?10:18),"l_rev",{off:.014,dome:.02,rim:"chrome",rw:.012,rings:2}),w.lens(e,"wrap",st(i-.02,T,.13,.15,.02,3),"l_indL",{off:.01,dome:.012,rim:"gap",rw:.008}),w.lens(e,"rear",st(i-.22,1.02,.16,.16,.02,3),"l_indL",{off:.012,dome:.008}),w.lens(e,"rear",st(i-.22,.84,.16,.16,.02,3),"l_tail",{off:.012,dome:.008}),w.lens(e,"rear",st(i-.22,.66,.16,.16,.02,3),"l_brake",{off:.012,dome:.008})});let A=[[-.02,-.13],[.06,-.13],[.09,-.08],[.09,.08],[.06,.13],[-.02,.13]];Gt(e,w,"gplastic",t.bot+.13,-s+.62,A,O.bumpF),Gt(e,w,"gplastic",t.bot+.13,s-.5,A,O.bumpR,!0),_t(e,U.plateBus,0,t.bot+.13,-s-.1,0,.42),_t(e,U.plateBus,0,.74,s+.012,1,.42),e.mat("black").box(t.W*.72,.27,.05,0,r-.375,w.P("front",0,r-.375).p[2]-.012,.015),e.push().move(0,r-.375,w.P("front",0,r-.375).p[2]-.0385).ry(Math.PI),t.board?jt(e,t.board,t.W*.58,.21,0,0,0):(jt(e,U.busTxt,t.W*.46,.2,.2,0,0),jt(e,U.busNo,.36,.19,-t.W*.25,0,0)),e.pop(),t.board||(e.push().move(.35,r-.78,s-.03),e.mat("black").box(.44,.24,.03,0,0,0,.01),jt(e,U.busNo,.4,.2,0,0,.016),e.pop()),e.mirror(E=>{if(e.mat("plastic").pipe([[i-.1,r-.3,-s+.3],[i+.16,r-.42,-s-.06],[i+.17,r-.72,-s-.08]],.016,6,.1),e.blob(.2,.4,.09,i+.17,r-.86,-s-.08,4,n?1:3),t.txt&&ne(w,e,E,t.txt,t.txtZ??1.4,t.txtW??1.7,t.txtY??o-.58,(t.txtY??o-.58)+.42*(t.txtW??1.7)/1.7,{off:.003}),!t.bays)for(let N of[t.ax[0]+1.17,t.ax[1]-1.17])ne(w,e,E,U.w[E>0?6:10],N,1.1,.62,.86,{off:.003});for(let[N,F]of t.bays||[])w.seam(e,"side",[[N,.52],[F,.52],[F,1.06],[N,1.06],[N,.52]],.0085),n||e.mat("dark").box(.02,.05,.16,i-.004,.6,(N+F)/2,.004)}),Ct(e,w,.75,.06,o-.06,o+.62),Ct(e,w,-.12,-.82,o-.06,o+.62);for(let E of v){let N=(E[0]+E[1])/2;pe(w,e,"rubber","side",[[N,t.bot+.21],[N,l+.07]],.05,.012);for(let F of[-.06,.06])n||pe(w,e,"chrome","side",[[N+F*3,t.bot+.7],[N+F*3,o+.3]],.022,.02);e.mat("dark").box(.25,.04,E[1]-E[0]-.1,i-.1,t.bot+.16,N,.01)}let S=t.floor;e.mat("gplastic").box(t.W-.22,.5,.34,0,o-.22,-s+.34,.05),yn(e);let R=e.def.seats[0];Ue(e,R.x,R.y-.145,R.z,.5,"seatG",.62),e.mat("clothB");let I=[];for(let E=t.s0;E<s-.6;E+=t.pitch)I.push(E);if(n){e.mat("blue");for(let E of[-1,1])e.box(.82,.5,I[I.length-1]-I[0],E*(i-.52),S+.5,(I[0]+I[I.length-1])/2,0)}else for(let E of I)for(let N of[-1,1]){if(N>0&&v.some(B=>E>B[0]-.35&&E<B[1]+.35))continue;let F=N*(i-.52);e.mat("blue"),e.box(.82,.06,.4,F,S+.44,E,0).box(.82,.52,.05,F,S+.72,E+.2,0),n||e.mat("iron").box(.1,.4,.24,F,S+.21,E,0)}if(!n){e.mat("chrome");for(let E of[-1,1]){e.strut([E*.32,r-.42,-s+1.5],[E*.32,r-.42,s-.5],.014,5);for(let N=0;N<I.length;N+=2)e.strut([E*.32,S,I[N]+.25],[E*.32,r-.42,I[N]+.25],.014,5)}}e.as(O.driver,()=>Mt(e,R.x,R.y-.04,R.z-.02,{hands:[[-.2,e.def.wheel.y+.06,e.def.wheel.z],[.2,e.def.wheel.y+.06,e.def.wheel.z]],v:.02}));let C=(E,N)=>e.as(E,()=>{for(let[F,B]of N){if(n&&F%3||t.bays&&F%3===2)continue;let D=I[F%I.length],V=B<2?-1:1;V>0&&v.some(G=>D>G[0]-.35&&D<G[1]+.35)||Po(e,V*(i-.52)+(B&1?.2:-.2),S+.47,D,(F*37+B*53)%97/97)}}),L=I.length;return C(O.paxA,q(0,L-1,L-1).map(E=>[E,E*7%4])),C(O.paxB,q(0,L-1,L-1).map(E=>[E,(E*5+2)%4])),w}function _u(e){ph(e,{L:10.9,W:2.48,H:3.02,r:.5,bot:.36,ax:[-2.75,2.95],belt:1.46,w0:-3.98,w1:5,n:7,doors:[[-5,-4.02],[.02,1.16],[3.84,4.86]],floor:.86,s0:-3.2,pitch:.82,wheels:e.def.wheels,duo:(t,n,i)=>Math.max(Math.min(i-.92,1.4-i),.56-i),rowsX:e.lod>1?[.74,.97,1.35]:[.5,.74,.97,1.35],txt:U.busTxt,txtZ:-1.2})}function Mu(e){ph(e,{L:6.95,W:2.08,H:2.62,r:.385,bot:.33,ax:[-2.05,1.72],belt:1.28,w0:-1.45,w1:3.05,n:4,doors:[[-1.45,-.42]],floor:.7,s0:-.72,pitch:.8,wheels:e.def.wheels,duo:(t,n,i)=>Math.min(i-.84,1.2-i),rowsX:[.78,1.02,1.24],txt:U.route,txtZ:.5})}function wu(e){let t=n=>1.1+.3*Math.sin(n*.52+1.1);if(ph(e,{L:11.5,W:2.5,H:3.42,r:.5,bot:.34,ax:[-2.95,3.05],belt:1.8,w0:-4.2,w1:5.3,n:6,doors:[[-5.25,-4.32]],floor:1.24,s0:-3.4,pitch:.86,wheels:e.def.wheels,duo:(n,i,s)=>n==="side"?e.lod>1?Math.min(s-.88,1.32-s):Math.max(Math.min(s-t(i)+.22,t(i)+.2-s),.5-s):n==="front"?Math.min(s-.95,1.62-s):Math.min(s-1,1.5-s),rowsX:e.lod>1?[.8,1.1,1.5]:[.5,.8,1.05,1.3,1.55],txt:U.w[26],txtZ:.2,txtW:3.2,txtY:.86,board:U.w[26],bays:[[-1.75,-.65],[-.55,.55],[.65,1.75]]}),!(e.lod>1)&&(e.mat("white").blob(1.7,.24,2.2,0,3.44,.9,7,e.lod?1:4),!e.lod)){e.mat("dark");for(let n=0;n<6;n++)e.box(1.2,.012,.1,0,3.565,.1+n*.3,.002);e.mat("seatR");for(let n=0;n<7;n++)for(let i of[-1,1])e.box(.05,1,.16,i*1.1,2.4,-4.15+n*1.58,.02)}}function Su(e,t={}){let n=e.lod,i=.7,s=1.79,r=1,o=Z([-1.64,.63],[-1.35,.68],[-.8,.697],[1.2,.697],[1.62,.67]),a=Z([.24,.95],[.4,.985],[.72,1],[.97,.992,1],[1.4,.925],[1.75,.83]),l=Z([.24,-1.57],[.36,-1.615],[.62,-1.625],[.95,-1.575,1],[1.62,-1.13],[1.8,-1]),u=Z([.24,1.57],[.4,1.62],[1,1.62],[1.75,1.52]),c=r+.03,p=1.53,f=(v,b)=>it([[v,c],[b,c],[b,p],[v,p]],.045,3),d={W:1.4,H:s,L:3.28,r:.265,arch:.315,ax:[-1,.84],belt:r,bot:()=>.245,side:(v,b)=>o(b)*a(v),top:(v,b)=>s-.035*jn(b/i)-.03*jn(v/1.6),front:(v,b)=>l(v)+.1*jn(b/i),rear:(v,b)=>u(v)-.03*jn(b/i),sh:{rs:.07,rt:.09,rf:.07,rr:.06},cols:[-.62,-.58,.24,.28],doorF:[-1.42,-.62],slide:[-.58,.24],win:[it([[-1.16,c],[-.675,c],[-.675,p],[-.86,p]],.04,3),f(-.53,.19),it([[.335,c],[1.42,c],[1.36,p],[.335,p]],.045,3)],ws:it([[-.6,r+.03],[.6,r+.03],[.52,1.56],[-.52,1.56]],.055),rw:it([[-.54,r+.06],[.54,r+.06],[.48,1.55],[-.48,1.55]],.05)},{S:h}=Kn(e,d);if(ue(e,e.def.wheels,"steel",{rim:.155,m:"rimw",cap:0,holes:8}),n>1){for(let v of[-1,1])e.mat("l_head").box(.2,.15,.03,v*.48,.68,-1.62,0),e.mat("l_tail").box(.1,.28,.03,v*.6,.74,1.61,0);return}e.mirror(()=>{h.lens(e,"front",ae(.47,.68,.085,n?10:20),"l_head",{off:.01,dome:.022,rim:"chrome",rw:.018,rings:3}),h.lens(e,"front",st(.47,.53,.17,.05,.012,3),"l_indL",{off:.008,dome:.006,rim:"gap",rw:.006}),h.lens(e,"rear",st(.605,.84,.085,.09,.01,3),"l_indL",{off:.009,dome:.006}),h.lens(e,"rear",st(.605,.745,.085,.09,.01,3),"l_brake",{off:.009,dome:.006}),h.lens(e,"rear",st(.605,.65,.085,.09,.01,3),"l_tail",{off:.009,dome:.006})}),h.lens(e,"front",st(0,.68,.62,.1,.02,3),"plastic",{off:.004,dome:0,rim:"chrome",rw:.008});let m=[[-.02,-.055],[.035,-.055],[.05,-.03],[.05,.03],[.035,.055],[-.02,.055]];Gt(e,h,"white",.4,-1.36,m,O.bumpF),Gt(e,h,"white",.4,1.25,m,O.bumpR,!0);let x=t.truck?U.plateTruck:U.platePriv;_t(e,x,0,.4,-1.68,0),_t(e,x,0,.6,1.632,1),e.mirror(v=>{de(e,.67,1.1,-1.25,"plastic",{arm:.12,w:.13,h:.17}),e.as(v>0?O.dFR:O.dFL,()=>Ht(h,e,-.75,.9,"plastic")),ne(h,e,v,U.stripes,.5,1.3,.66,.86,{off:.002})}),Ct(e,h,.46,.02,r+.02,1.26),Ct(e,h,-.04,-.5,r+.02,1.26),h.decal(e,"rear",U.w[12],-.46,.46,1.36,1.49,{off:.004}),h.decal(e,"rear",U.st[2],.3,.42,.82,.94,{off:.003}),h.decal(e,"front",U.st[1],.1,-.1,.8,.94,{off:.003}),e.mat("dash").blob(1.1,.22,.24,0,.92,-1.26,6),yn(e);let g=e.def.seats[0];for(let v of[-1,1])Ue(e,v*.32,g.y-.145,g.z,.44,"seatG",.52);for(let v of[.12,.86])Ue(e,0,.5,v,1.12,"seatG",.5,{head:0});Me(e,0,1.53,-1,1),e.as(O.driver,()=>Mt(e,g.x,g.y-.04,g.z-.02,{s:.95})),e.as(O.paxA,()=>{Po(e,.32,g.y-.04,g.z-.02,.4,{s:.93})}),e.as(O.paxB,()=>{Po(e,-.28,.62,.12,.7,{s:.88}),Po(e,.28,.62,.12,.15,{s:.8}),Po(e,0,.62,.86,.5,{s:.85})})}function xh(e,t,n,i="lwoodb"){let s=e.lod,r=s>1?6:s?12:26,o=s>1?3:s?5:10,a=(f,d,h=0)=>{let m=d*1.5708,x=Math.max(.012,t.beam(f)-h),g=t.keel(f)+h*1.3,v=t.sheer(f),b=Math.pow(Math.sin(m),t.full??.72),y=W(g,v,Math.pow(1-Math.cos(m),.9));return[x*b,y,f]};e.mat(n);for(let f of[-1,1]){let d=t.duo?(h,m)=>{let x=a(W(t.z0,t.z1,h),m);return[t.duo(x[2],x[1]),0]}:null;e.surfUV((h,m)=>{let x=a(W(t.z0,t.z1,h),m);return[x[0]*f,x[1],x[2]]},q(0,1,r).map(h=>h*h*.35+h*.65),q(0,1,o),[0,.35,(t.z0+t.z1)/2],d)}let l=q(0,1,o).map(f=>a(t.z1,f));e.mat(n);let u=e.v(0,W(t.keel(t.z1),t.sheer(t.z1),.6),t.z1,0,0,1);for(let f of[-1,1]){let d=l.map(m=>e.v(m[0]*f,m[1],m[2],0,0,1));for(let m=0;m<d.length-1;m++)e.tri(u,d[m],d[m+1]);let h=e.v(0,t.sheer(t.z1),t.z1,0,0,1);e.tri(u,d[d.length-1],h)}if(s>1){e.mat(i).box(t.beam(0)*1.7,.04,(t.z1-t.z0)*.7,0,t.sheer(0)-.15,.2,0);return}let c=(f,d)=>{let h=0,m=1;for(let x=0;x<14;x++){let g=(h+m)/2;a(f,g)[1]<d?h=g:m=g}return Math.max(.01,a(f,h)[0]-.035)};a.inX=c,e.mat(i);for(let f of[-1,1])e.surfUV((d,h)=>{let m=W(t.z0+.25,t.z1-.04,d),x=Math.min(t.floor+.01,t.sheer(m)-.1),g=W(Math.max(x,t.keel(m)+.12),t.sheer(m)-.01,h),v=[c(m,g),g,m];return[v[0]*f,v[1],v[2]]},q(0,1,s?8:18),q(0,1,4),[40*f,.4,0]);let p=t.floor??-.02;e.surfUV((f,d)=>{let h=W(t.z0+.5,t.z1-.04,f);return[(d*2-1)*c(h,p),p,h]},q(0,1,s?6:14),q(0,1,2),[0,p-5,0]),e.mat(t.railM||"dwood");for(let f of[-1,1]){let d=q(0,1,s?10:24).map(h=>{let m=W(t.z0,t.z1,h),x=a(m,1);return{p:[x[0]*f,x[1],m],n:[f,0,0]}});e.strip(d,[[-.07,-.02],[-.07,.035],[.045,.035],[.055,0],[.045,-.035],[0,-.04]],{c:[0,-50,0]})}e.box(t.beam(t.z1)*2,.07,.08,0,t.sheer(t.z1),t.z1-.02,.01);{let f=q(0,1,5).map(d=>[0,a(t.z0,d)[1]+(d===1?.1:0),t.z0+.03+(1-d)*.02]);e.mat(t.railM||"dwood").pipe(f,.05,s?5:8,.1)}if(t.name)for(let f of[-1,1]){e.mat("decal");let d=6,[h,m,x,g,v]=t.name,b=(_,M)=>{let w=W(h,m,_),T=0,A=1,S=W(x,g,M);for(let I=0;I<14;I++){let C=(T+A)/2;a(w,C)[1]<S?T=C:A=C}let R=a(w,T);return[R[0]*f,R[1],w]},y=q(0,1,d).map(_=>q(0,1,2).map(M=>{let w=b(_,M),T=b(_+.02,M),A=b(_,M+.1),S=(T[1]-w[1])*(A[2]-w[2])-(T[2]-w[2])*(A[1]-w[1]),R=(T[2]-w[2])*(A[0]-w[0])-(T[0]-w[0])*(A[2]-w[2]),I=(T[0]-w[0])*(A[1]-w[1])-(T[1]-w[1])*(A[0]-w[0]),C=(S*f<0?-1:1)/(Math.hypot(S,R,I)||1);S*=C,R*=C,I*=C;let L=e.v(w[0]+S*.006,w[1]+R*.006,w[2]+I*.006,S,R,I),E=f>0?1-_:_;return e.u[L*2]=W(v.u0,v.u1,E),e.u[L*2+1]=W(v.v0,v.v1,M),L}));for(let _=0;_<d;_++)for(let M=0;M<2;M++)e.quad(y[_][M],y[_+1][M],y[_+1][M+1],y[_][M+1])}return a}Ft.lwoodb||=Pt("#a5764a",.65);Ft.sail||=Pt("#ece4d0",.9,0,13);Ft.canvasB||=Pt("#2a5fa8",.85,0,13);Ft.canvasR||=Pt("#b8322a",.85,0,13);Ft.canvasW||=Pt("#e8e2d2",.85,0,13);var Xx=(e,t,n,i,s=.2)=>{e.lod>1||(e.mat("rubber"),e.push().move(t,n,i).rz(Math.PI/2),e.torus(s,.07,0,0,0,e.lod?8:14,6),e.pop())},gh=(e,t,n,i,s=.8)=>{e.lod>1||(e.mat("white").strut([t,n,i],[t,n+s,i+.12],.012,5),e.as(O.hang,()=>{for(let r of[1,-1])e.push().move(t+.001*r,n+s-.13,i+.33).ry(r*Math.PI/2),jt(e,U.st[5],.42,.3,0,0,0),e.pop()}))};function Tu(e,t,n,i,s,r,o="canvasB"){let a=e.lod;e.mat("white");for(let u of a>1?[s,r]:[s,W(s,r,.5),r])for(let c of[-1,1])e.strut([c*t,n,u],[c*t*.97,i,u],.02,a?4:7);let l=a>1?1:7;for(let u=0;u<l;u++){e.mat(u&1?"canvasW":o);let c=W(s-.18,r+.18,u/l),p=W(s-.18,r+.18,(u+1)/l);for(let f of[0,.02])e.surfUV((d,h)=>{let m=d*2-1;return[m*(t+.1),i+.2*(1-m*m)-f,W(c,p,h)]},q(0,1,a?4:8),[0,1],[0,f?i+9:i-9,(c+p)/2]);if(!(a>1))for(let f of[-1,1])e.box(.012,.12,p-c,f*(t+.1),i-.06,(c+p)/2,0)}}var mh=(e,t,n)=>{if(!(e.lod>1))for(let i=0;i<n;i++){let s=(i+.5)/n*(t.length-1),r=Math.min(t.length-2,Math.floor(s)),o=s-r,a=[0,1,2].map(u=>W(t[r][u],t[r+1][u],o)),l=e.p.length/3;e.mat("l_neon").blob(.055,.07,.055,a[0],a[1]-.04-.05*Math.sin(s%1*3.14),a[2],2,2);for(let u=l;u<e.p.length/3;u++)e.u[u*2]=i*.17}};function Au(e){let t=e.lod,n={z0:-2.95,z1:2.55,beam:Z([-2.95,.03],[-2.5,.36],[-1.7,.76],[-.6,1],[.8,1.02],[2.55,.84]),sheer:Z([-2.95,1.02],[-1.8,.78],[-.2,.62],[2.55,.66]),keel:Z([-2.95,.55],[-2.6,.02],[-1.9,-.28],[0,-.36],[2.55,-.26]),full:.7,duo:(r,o)=>o-.3,floor:.02,name:[-2.35,-1.25,.4,.66,U.boat]},i=xh(e,n,"duo","lwoodb"),s=e.def.seats[0];if(t<2){e.mat("lwoodb");for(let r of[-1,1])e.box(.38,.05,2.5,r*.7,.36,.85,.01).box(.05,.34,2.5,r*.53,.19,.85,0);e.box(1.3,.05,.34,0,.36,2.15,.01),e.mat("dwood").surfUV((r,o)=>{let a=W(-2.75,-1.45,r);return[(o*2-1)*i.inX(a,n.sheer(a)-.1),n.sheer(a)-.1,a]},q(0,1,5),q(0,1,2),[0,-5,-2]),e.mat("p2").box(.62,.6,.22,s.x,.42,-.98,.03),e.mat("seatR").blob(.5,.12,.42,s.x,s.y-.06,s.z,5,3),e.mat("dwood").box(.44,s.y-.12,.36,s.x,(s.y-.12)/2+.02,s.z,.01),yn(e);for(let[r,o]of[[-1,-.5],[-1,1.2],[1,-.5],[1,1.2]])Xx(e,r*(n.beam(o)+.06),.36,o)}Tu(e,.88,.6,2.02,-.7,2.1),Jn(e,[[-.98,2,-.9],[.98,2,-.9]],.1,.07),t||mh(e,[[-.96,1.98,-.8],[-.96,1.98,.7],[-.96,1.98,2.2]],14),t||mh(e,[[.96,1.98,-.8],[.96,1.98,.7],[.96,1.98,2.2]],14),e.as(O.fork,()=>{e.mat("black").blob(.34,.4,.46,0,.92,2.78,3.4),e.mat("gplastic").box(.14,.8,.2,0,.42,2.8,.03),t<2&&(e.mat("red").box(.345,.05,.4,0,.9,2.78,.01),e.mat("steel").blob(.1,.1,.34,0,-.02,2.86,2.4,3))}),gh(e,-.7,.66,2.45),e.mat("l_tail").blob(.07,.07,.07,0,2.3,2.1,2,2),e.mat("l_head").blob(.09,.09,.06,0,1.08,-2.72,2,2),e.as(O.driver,()=>Mt(e,s.x,s.y-.03,s.z,{cap:1})),e.as(O.paxA,()=>{for(let[r,o,a,l]of[[-.68,.45,1.57,.3],[.68,.95,-1.57,.6],[.68,1.6,-1.57,.15]])Mt(e,r,.42,o,{yaw:r<0?-1.57:1.57,v:l,far:1})}),e.as(O.paxB,()=>{for(let[r,o,a]of[[-.68,1.25,.8],[.68,.25,.45],[-.68,1.9,.05]])Mt(e,r,.42,o,{yaw:r<0?-1.57:1.57,v:a,far:1})})}function Eu(e){let t=e.lod,n={z0:-4.3,z1:4.1,beam:Z([-4.3,.04],[-3.7,.46],[-2.4,1.04],[-.4,1.34],[1.6,1.32],[4.1,.92]),sheer:Z([-4.3,1.35],[-2.8,.92],[0,.68],[4.1,.86]),keel:Z([-4.3,.7],[-3.8,.05],[-2.6,-.34],[0,-.45],[4.1,-.22]),full:.66,duo:(r,o)=>Math.min(o-.16,.34-o),floor:.04,name:[-3.5,-2.2,.42,.74,U.sitt]};xh(e,n,"duo","lwoodb");let i=-1.15;if(e.mat("dwood").limb([0,0,i],[0,6.4,i+.15],.085,.05,t?5:8),t<2){e.mat("clothR");for(let r of[-1,1])e.blob(.52,.14,3.6,r*.95,.44,1.2,6,3),e.mat("lwoodb").box(.52,.3,3.6,r*.95,.22,1.2,0),e.mat("clothR");e.mat("clothB").blob(.9,.05,1.5,0,.56,1.2,6,3),e.mat("dwood").box(.8,.04,1.4,0,.52,1.2,.01),e.as(O.fork,()=>{e.mat("dwood").box(.06,1.15,.62,0,.25,4.38,.02).strut([0,.98,4.3],[0,1.02,3.1],.028,6)})}if(e.as(O.sail,()=>{let r=[0,1.15,-3.3],o=[0,9.7,1.9],a=[0,1.05,3.9],l=f=>{let d=Math.sin(f*3.14159)*.34;return[.1,W(r[1],o[1],f)+d*.5,W(r[2],o[2],f)-d]};e.mat("dwood").pipe(q(0,1,t>1?3:10).map(l),t?.05:.045,t?4:7,.1);let u=f=>(d,h)=>{let m=l(d),x=[0,W(r[1],a[1],1),a[2]],g=h*1,v=[W(m[0],.1,g),W(m[1],W(r[1],a[1],d),g),W(m[2],W(r[2],a[2],d),g)],b=Math.sin(Math.min(1,d*1.02)*3.14)*Math.sin(h*3.14)*.78+.22*Math.sin(h*3.14)*d;return[v[0]+b+f,v[1],v[2]]},c=t>1?4:t?8:18,p=t>1?3:t?6:14;e.mat("sail").surfUV(u(0),q(0,1,c),q(0,1,p),[-6,4,0]),e.surfUV(u(-.012),q(0,1,c),q(0,1,p),[6,4,0]),t<2&&(e.mat("wood"),e.strut([.1,1.05,3.9],[.3,.75,3.6],.01,4))}),!t){e.mat("wood");for(let r of[-1,1])e.strut([0,6.3,i+.15],[r*1.25,.72,i+.9],.009,4)}let s=e.def.seats[0];gh(e,.5,.85,4,1),e.mat("l_head").blob(.1,.14,.1,.12,2.2,i+.2,2,2),e.as(O.driver,()=>Mt(e,s.x,s.y-.03,s.z,{hands:[[-.05,.2,-.1],[.16,.16,.1]]})),e.as(O.paxA,()=>{for(let[r,o,a]of[[-.95,.3,.3],[-.95,1.1,.7],[.95,.9,.5]])Mt(e,r,.52,o,{yaw:r<0?-1.57:1.57,v:a,far:1})})}function Ru(e){let t=e.lod,n={z0:-7,z1:6.3,beam:Z([-7,.05],[-6,.85],[-4.4,1.65],[-2,1.98],[3,2],[6.3,1.7]),sheer:Z([-7,1.55],[-5,1.18],[-2,1],[6.3,1.02]),keel:Z([-7,.6],[-6.2,-.2],[-4.5,-.55],[6.3,-.45]),full:.5,duo:(r,o)=>Math.min(o-.1,.42-o),floor:.52,name:[-5.2,-3,.48,.98,U.party]};xh(e,n,"duo","lwoodb");let i=1.72;e.mat("white").box(i*2+.3,.1,9.6,0,3,.9,.03);for(let r of q(-3.7,5.4,t?3:7))for(let o of[-1,1])e.box(.09,2,.09,o*i,2,r,.01);for(let r of[-1,1])if(e.box(.05,.06,9.2,r*i,1.75,.9,.01),t<2){e.box(.03,.5,9.2,r*i,1.25,.9,0);for(let o=0;o<2;o++){let a=e.p.length/3;e.mat("l_neon").box(.05,.06,9.4,r*(i+.17),o?3.03:1.05,.9,0);for(let l=a;l<e.p.length/3;l++)e.u[l*2]=e.p[l*3+2]*.4+o*.5;e.mat("white")}}e.box(2.4,1.05,1.9,0,3.58,-2.4,.06),e.mat("glassO").box(2.42,.5,1.6,0,3.74,-2.45,.02);for(let r of q(-1,5.4,t?2:6))for(let o of[-1,1])e.mat("chrome").strut([o*i,3.05,r],[o*i,3.95,r],.018,5);for(let r of[-1,1])e.strut([r*i,3.95,-1],[r*i,3.95,5.4],.02,5);if(Tu(e,1.55,3.05,4.9,.4,5,"canvasR"),!t)for(let r of[-1,1])mh(e,[[r*1.65,4.85,.3],[r*1.65,4.85,1.9],[r*1.65,4.85,3.5],[r*1.65,4.85,5.1]],24);if(t<2){for(let r of[-1,1])e.push().move(r*(i+.2),2.45+1.15,2.6).ry(r*Math.PI/2),e.mat("glassO").box(3.4,.86,.04,0,0,0,.02),jt(e,U.party,3.2,.8,0,0,.023),e.pop();e.mat("seatR");for(let r of q(-3,4.6,5))for(let o of[-1,1])e.box(1,.08,.5,o*1,.98,r,.02),e.box(1,.5,.08,o*1,1.25,r+.25,.02)}let s=e.def.seats[0];yn(e),gh(e,0,1.05,6.1,1.3),e.as(O.driver,()=>Mt(e,s.x,s.y-.03,s.z)),e.as(O.paxA,()=>{for(let r=0;r<10;r++)Mt(e,(r&1?1:-1)*(.75+r%3*.22),1.02,-3+(r>>1)*1.52,{v:r*37%97/97,legs:0,far:1})})}for(let[e,t]of Object.entries({ass:"#8d8071",assL:"#d9d1c2",assD:"#4a4038",horse:"#6b3f22",horseD:"#1c120c",horseL:"#e6ddcf",hoof:"#26211c",leather:"#3a2115",brass:"#d0a23e",tomato:"#b8271a",cuc:"#3f6b2a",aub:"#2a1430",orange2:"#d9771c",lettuce:"#6f9a35",potato:"#a6824e",maroon:"#5a1518"}))Ft[e]||=Pt(t,e==="brass"?.3:e==="maroon"?.2:.8,e==="brass"?.85:0,e==="brass"||e==="maroon"?void 0:50);var $n={hipY:.72,kneeY:.4,fz:-.4,rz:.42,x:.125};function Cu(e,t,n,i={}){let s=e.lod,r=i.b||"ass",o=i.l||"assL",a=i.d||"assD",l=i.horse;if(e.push().move(0,0,t).scale(n),e.mat(r),_n(e,[[-.6,.86,.16,.26],[-.46,.83,.3,.42],[-.2,.8,.37,.46],[.12,.79,.41,.48],[.38,.84,.37,.43],[.56,.86,.22,.3],[.63,.86,.1,.16]],{e:2.2,seg:16,n:14}),s<2&&e.mat(o).blob(.3,.16,.8,0,.635,-.02,2.4,4),e.mat(r),l?e.limb([0,.92,-.46],[0,1.33,-.8],.165,.1,9):e.limb([0,.9,-.48],[0,1.2,-.78],.145,.095,9),s<2){e.mat(a);let u=l?[0,1.44,-.76]:[0,1.3,-.76];for(let c=0;c<7;c++){let p=c/6;e.blob(l?.05:.035,l?.22:.11,.13,l?.05*(c&1?1:.4):0,W(1.02,u[1]-.05,p)+(l?0:.04),W(-.36,u[2]+.1,p),2.5,3)}l||e.box(.03,.012,.95,0,1.045,.06,0).box(.52,.012,.03,0,1.03,-.36,0)}e.as(O.head,()=>{let u=l?1.4:1.25,c=l?-.84:-.82;e.mat(r),e.limb([0,u,c],[0,u-.24,c-.33],.115,.068,9),e.mat(o).blob(.125,.115,.13,0,u-.27,c-.37,2.3,4);for(let p of[-1,1])e.mat(r),l?e.limb([p*.055,u+.08,c+.03],[p*.07,u+.22,c+.01],.026,.008):e.limb([p*.05,u+.07,c+.05],[p*.115,u+.33,c+.08],.036,.012),s<2&&(e.mat("hoof").blob(.02,.035,.045,p*.088,u-.045,c-.11,2,3).blob(.018,.022,.02,p*.035,u-.27,c-.43,2,2),e.mat("leather"),e.strut([p*.1,u+.02,c-.02],[p*.078,u-.2,c-.28],.009,4),e.mat(p>0?"red":"blue").blob(.05,.05,.05,p*.11,u+.05,c-.03,2,3));s<2&&(e.mat("leather").push().move(0,u-.17,c-.235).rx(.95),e.torus(.086,.01,0,0,0,12,4),e.pop(),l&&e.mat("horseL").blob(.04,.16,.03,0,u-.05,c-.135,2.4,3),l&&e.mat("red").limb([0,u+.12,c],[0,u+.36,c+.04],.02,.045),e.mat("assD").blob(.05,.1,.05,0,u+.11,c-.04,2.4,3))});for(let u=0;u<4;u++){let c=u<2,p=u&1?1:-1,f=c?$n.fz:$n.rz,d=p*$n.x;e.as(O.leg0+u,()=>{e.mat(r),e.limb([d,$n.hipY+(c?0:.04),f],[d,$n.kneeY,f+(c?0:.06)],c?.078:.115,.046,7)}),e.as(O.shin0+u,()=>{e.mat(l?u===1||u===2?"horseL":a:o),e.limb([d,$n.kneeY,f+(c?0:.06)],[d,.085,f+(c?0:.02)],.042,.03,6),e.mat("hoof").blob(.085,.09,.11,d,.045,f-.012+(c?0:.02),3,3)})}if(e.as(O.tail,()=>{e.mat(l?a:r),e.limb([0,.95,.6],[0,l?.62:.6,.74],l?.035:.024,l?.055:.016),e.mat(a).blob(l?.11:.06,l?.4:.18,l?.1:.06,0,l?.46:.53,.755,2.2,3)}),s<2){e.mat(l?"leather":"red"),e.push().move(0,.9,-.46).rx(1.05),e.torus(.205,.035,0,0,0,16,6),e.pop(),e.mat("blue");for(let p=0;p<9;p++){let f=-1.2+p*.3;e.blob(.03,.03,.03,Math.sin(f)*.2,.8-Math.cos(f)*.12,-.6,2,2)}e.mat("brass").blob(.05,.06,.05,0,.66,-.62,2.4,3);let u=e.p.length/3;e.mat({...Ft.decal,e:0});let c=q(0,1,6).map(p=>q(0,1,3).map(f=>{let d=W(-1.25,1.25,p),h=W(-.24,.2,f),m=e.v(Math.sin(d)*.222,.8+Math.cos(d)*.262,h,Math.sin(d),Math.cos(d),0);return e.u[m*2]=W(U.kilim.u0,U.kilim.u1,p),e.u[m*2+1]=W(U.kilim.v0,U.kilim.v1,f),m}));for(let p=0;p<6;p++)for(let f=0;f<3;f++)e.quad(c[p][f],c[p+1][f],c[p+1][f+1],c[p][f+1]);e.mat("leather");for(let p of[-.22,.19])e.push().move(0,.8,p).rx(Math.PI/2).scale(1,1,1.12),e.torus(.226,.012,0,0,0,18,4),e.pop()}e.pop()}var vh=(e,t,n)=>{let i={},s=(r,o,a)=>[r*t,o*t,e+a*t];for(let r=0;r<4;r++){let o=r<2,a=(r&1?1:-1)*$n.x,l=o?$n.fz:$n.rz;i[O.leg0+r]={p:s(a,$n.hipY,l),a:[1,0,0],k:.82},i[O.shin0+r]={p:s(a,$n.kneeY,l+(o?0:.06)),a:[1,0,0],k:o?-1:-.75}}return i[O.head]={p:s(0,n?1.2:1.08,-.66),a:[1,0,0],k:1},i[O.tail]={p:s(0,.95,.6),a:[0,1,0],k:1.6},i},Yx=(e,t,n,i,s="maroon")=>{let r=e.lod;e.push().rz(-Math.PI/2),e.mat("rubber").lathe([[t,n*.4],[t,-n*.4]],r>1?8:r?14:28),e.mat(s).lathe([[t-.004,n/2],[t-.055,n/2],[t-.055,-n/2],[t-.004,-n/2]],r>1?8:r?14:28,0,0,0,0,6.28318,.2),e.mat("brass").lathe([[0,n*1.3],[.05,n*1.2],[.075,n*.6],[.075,-n*.6],[0,-n]],r>1?4:r?8:14),e.mat(s);for(let o=0;o<(r>1?4:r?8:i);o++){let a=o/(r>1?4:r?8:i)*6.28318;e.strut([Math.cos(a)*.06,0,Math.sin(a)*.06],[Math.cos(a)*(t-.05),0,Math.sin(a)*(t-.05)],.017,r?3:6)}e.pop()};function Pu(e){let t=e.lod,n=.74;if(Cu(e,-1.02,1),e.as(O.wRL,()=>{e.push().move(-.7,.335,.95).scale(-1,1,1),ui(e,.335,.15,"steel",{rim:.19,cap:0,m:"rimd",holes:8}),e.pop()}),e.as(O.wRR,()=>{e.push().move(.7,.335,.95),ui(e,.335,.15,"steel",{rim:.19,cap:0,m:"rimd",holes:8}),e.pop()}),e.mat("iron").cylX(.03,1.3,0,.335,.95,7,0),e.mat("wood"),t>1)e.box(1.25,.06,1.95,0,n,.97,0);else for(let r=0;r<7;r++)e.box(.168,.045,1.95,-.525+r*.175,n,.97,.006);for(let r of[-1,1])e.mat("dwood").limb([r*.5,n-.06,1.6],[r*.27,.7,-1.45],.038,.028,7).box(.07,.1,1.9,r*.42,n-.07,.95,.01),e.mat("p1").box(.035,.24,1.95,r*.625,n+.12,.97,.008),t<2&&(e.push().move(r*.6445,n+.125,.97).ry(r*Math.PI/2),jt(e,r>0?U.orn2:U.orn,1.88,.2,0,0,0),e.pop());e.mat("p1").box(1.28,.24,.035,0,n+.12,1.945,.008),t<2&&(e.push().move(0,n+.125,1.9645),jt(e,U.orn,1.2,.2,0,0,0),e.pop(),e.mat("iron").box(.5,.28,.012,0,n-.22,1.9,.003));let i=(r,o,a,l,u,c,p,f=.16)=>{if(e.mat(r),t){e.blob(l*1.02,f*2.1,u*1.02,o,n+.06,a,2.6,3);return}e.blob(l*.92,f*1.6,u*.92,o,n+.05,a,2.6,3);for(let d=0;d<p;d++){let h=d*2.399,m=Math.sqrt((d+.5)/p),x=Math.cos(h)*m,g=Math.sin(h)*m;e.push().move(o+x*l*.46,n+.06+f*(1-m*m)+c*.4,a+g*u*.46).ry(h*3),r==="cuc"||r==="aub"?e.blob(c*1.1,c*1.1,c*3.2,0,0,0,2.3,2):e.blob(c*2,c*1.8,c*2,0,0,0,2,2),e.pop()}};if(i("tomato",-.3,1.55,.54,.6,.042,40),i("cuc",.3,1.55,.54,.6,.026,34),i("orange2",-.3,.92,.54,.56,.042,38),i("aub",.3,.92,.54,.56,.034,26),i("lettuce",.32,.38,.5,.42,.075,12,.12),t<2){e.mat("lwoodb"in Ft?"lwoodb":"wood");for(let[r]of[[1.235],[.63]])e.box(1.2,.1,.02,0,n+.07,r,0);e.box(.02,.1,1.4,0,n+.07,1.24,0),e.mat("steel").blob(.18,.03,.18,.3,n+.42,1.24,2.4,3).strut([.3,n+.1,1.24],[.3,n+.42,1.24],.012,5)}e.mat("wood").strut([.5,n,.3],[.5,2.02,.42],.016,6);let s=8;for(let r=0;r<s;r++){e.mat(r&1?"canvasW"in Ft?"canvasW":"white":"red");for(let o of[0,-.012])e.surfUV((a,l)=>{let u=(r+a)/s*6.28318,c=l*.86;return[.42+Math.cos(u)*c,2.1-c*c*.34+o,.52+Math.sin(u)*c]},q(0,1,t?1:3),q(0,1,t?2:5),[.42,o?9:-9,.52])}if(t<2){e.mat("leather");for(let r of[-1,1])e.pipe([[r*.07,1.02,-2.1],[r*.2,1.02,-1.45],[-.2+r*.1,1.02,-.3]],.006,4,.1)}e.as(O.driver,()=>Mt(e,-.22,n+.02,.08,{hands:[[-.1,.2,-.36],[.1,.2,-.36]],elbow:[[-.26,.2,-.12],[.26,.2,-.12]],hat:"canvasW"in Ft?"canvasW":"white",v:.05}))}function Iu(e){let t=e.lod;Cu(e,-1.28,1.32,{horse:1,b:"horse",l:"horseL",d:"horseD"});for(let[r,o,a,l]of[[O.wFL,-1,.38,.3],[O.wFR,1,.38,.3],[O.wRL,-1,.5,1.62],[O.wRR,1,.5,1.62]])e.as(r,()=>{e.push().move(o*.7,a,l),o<0&&e.scale(-1,1,1),Yx(e,a,.055,12),e.pop()});e.mat("iron").cylX(.025,1.35,0,.38,.3,7,0).cylX(.025,1.35,0,.5,1.62,7,0);let n=Z([.1,.92],[.28,.66],[.75,.56],[1.15,.62],[1.55,.84],[1.86,1.12]),i=Z([.1,.98],[.3,.94],[.7,.86],[1.05,1],[1.45,1.22],[1.86,1.26]),s=t>1?4:t?8:18;e.mat("p1");for(let r of[-1,1])e.surfUV((o,a)=>{let l=W(.1,1.86,o);return[r*(.5+.09*Math.sin(a*2.4)),W(n(l),i(l),a),l]},q(0,1,s),q(0,1,t?2:6),[0,.9,1]);if(e.surfUV((r,o)=>{let a=W(.1,1.86,r);return[(o*2-1)*.5,n(a),a]},q(0,1,s),[0,1],[0,3,1]),e.surfUV((r,o)=>[(o*2-1)*.56,W(1.12,1.26,r),1.86],[0,1],[0,1],[0,1,0]),t<2)for(let r of[-1,1])e.mat("brass").strip(q(.12,1.84,16).map(o=>({p:[r*.555,i(o),o],n:[r,0,0]})),[[-.02,.014],[.012,.012],[.012,-.012],[-.02,-.014]],{c:[0,-9,0]}),e.strip(q(.2,1.7,14).map(o=>({p:[r*.578,W(n(o),i(o),.5),o],n:[r,0,0]})),[[0,.006],[.008,0],[0,-.006]],{c:[0,-9,0]});e.mat("red").blob(1.04,.16,.5,0,.98,1.34,5,4),e.push().move(0,1.05,1.62).rx(.25),e.blob(1.04,.56,.14,0,.22,0,5,4),e.pop(),e.mat("maroon").box(1,.42,.4,0,.8,1.36,.02),e.mat("leather").blob(1,.12,.36,0,1.24,.3,5,3),e.mat("p1").box(1,.3,.3,0,1.03,.3,.03).box(.92,.04,.42,0,.76,-.06,.01).box(.92,.3,.03,0,.92,-.26,.01),e.mat("leather");for(let r of[0,-.02])e.surfUV((o,a)=>{let l=W(-.15,1.5,o),u=a*3.14159,c=.62+r,p=Math.cos(u)*(.56+r*.5),f=Math.sin(u);return[p,1.2+f*Math.cos(l)*c*1.12+(1-f)*0+Math.cos(l)*.02,1.42+Math.sin(l)*c*(.35+.65*f)+.06]},q(0,1,t?4:9),q(0,1,t?6:14),[0,r?9:1.2,r?-5:1.4]);if(t<2){e.mat("brass");for(let r of[-.15,.4,.95])e.pipe(q(0,1,12).map(o=>{let a=o*3.14159,l=Math.sin(a);return[Math.cos(a)*.57,1.21+l*Math.cos(r)*.705,1.48+Math.sin(r)*.63*(.35+.65*l)]}),.012,5,.05);Jn(e,q(0,1,6).map(r=>{let o=W(.55,2.6,r),a=Math.sin(o);return[Math.cos(o)*.56,1.21+a*.69,1.38]}),.09,.06,["red","gold"])}for(let r of[-1,1]){e.mat("p1");for(let[o,a]of[[.3,.44],[1.62,.56]])e.surfUV((l,u)=>{let c=W(.45,2.6,l);return[r*(.7+(u-.5)*.16),a-.06+Math.sin(c)*a,o-Math.cos(c)*a]},q(0,1,t?4:12),[0,1],[r*.7,.3,o]);e.mat("dwood").limb([r*.42,.62,.15],[r*.36,.92,-1.75],.032,.026,7),t<2&&(e.mat("brass").lathe([[.035,0],[.06,.05],[.06,.2],[.075,.21],[.03,.28],[.02,.33]],10,r*.6,1.05,.12),e.mat("l_head").blob(.085,.13,.085,r*.6,1.17,.12,4,3),e.mat("iron").box(.2,.02,.16,r*.66,.44,.92,.005).strut([r*.58,.62,.92],[r*.66,.45,.92],.012,5))}if(t<2){e.mat("leather");for(let r of[-1,1])e.pipe([[r*.09,1.42,-2.72],[r*.26,1.38,-1.9],[r*.12,1.55,-.12]],.007,4,.1);e.mat("brass").blob(.1,.1,.02,0,1,-.28,2,3)}e.as(O.driver,()=>Mt(e,0,1.31,.28,{hands:[[-.1,.2,-.36],[.1,.2,-.36]],elbow:[[-.26,.2,-.12],[.26,.2,-.12]],hat:"maroon",v:.02})),e.as(O.paxA,()=>Mt(e,-.24,1.07,1.36,{v:.35,far:1})),e.as(O.paxB,()=>Mt(e,.24,1.07,1.36,{v:.75,far:1,s:.95}))}var We=e=>e*e;function Zs(e,t,n,i,{a:s=.085,b:r=.1,r:o=.045}={}){let a=h=>(h-e.y0)/(e.y1-e.y0),l=h=>(W(e.w0,e.w1,a(h))-(e.rs??.045))/e.w0,u=h=>W(e.f0,e.f1,a(h))+(e.bow??.07)*l(h)**2+(e.rf??.045)+s-.03,c=h=>W(e.r0,e.r1,a(h))-(e.bowR??.05)*l(h)**2-(e.rr??.05)-r+.03,p=[],f=t.map(h=>Array.isArray(h)?h:[h,h]),d=[[u(n),u(i)],...f,[c(n),c(i)]];for(let h=0;h<d.length-1;h++){let m=h?.045:0,x=h<d.length-2?.045:0;p.push(it([[d[h][0]+m,n],[d[h+1][0]-x,n],[d[h+1][1]-x,i],[d[h][1]+m,i]],o,4))}return p}var Lu=(e,t,n)=>t.mirror(()=>{e.lens(t,"wrap",it(n.head,.03),"l_head",{off:.004,dome:.018,rim:"gap",rw:.01,rings:4}),e.lens(t,"wrap",it(n.ind,.015),"l_indL",{off:.005,dome:.008,rim:"gap",rw:.006});let i=e.wlen(n.ty);e.lens(t,"wrap",it(n.tail.map(s=>[i-s[0],s[1]]),.03),"l_tail",{off:.004,dome:.016,rim:"gap",rw:.009});for(let[s,r,o,a,l]of n.in)e.lens(t,"wrap",st(i-r,o,a,l,.012,3),s,{off:.02,dome:.006})});function bh(e,t,n,i,s){let r=In(e,t);return ue(e,e.def.wheels,i,s),r}function Nu(e){let n=e.lod,i=Z([-1.99,.66],[-1.8,.785],[-1.45,.838],[-.9,.853],[.2,.855],[1.1,.85],[1.6,.82],[1.99,.7]),s=Z([.2,.93],[.36,.985],[.58,1],[.76,.992],[.9,.965],[1.05,.91]),r=Z([-1.99,.66],[-1.88,.755],[-1.6,.86],[-1.25,.925],[-.98,.965],[-.6,.99],[1.99,1.06]),o=Z([.2,-1.86],[.3,-1.945],[.46,-1.985],[.62,-1.975],[.76,-1.9],[.9,-1.7]),a=Z([.2,1.86],[.34,1.955],[.55,1.985],[.8,1.97],[1.05,1.9]),l={y0:.985,y1:1.49,f0:-1.06,f1:-.2,r1:1.3,r0:1.78,w0:.785,w1:.59,cols:[.235,[1.06,.92]],bseam:[.235],pinch:.05,bow:.17,bowR:.12,barrel:.03,rs:.06,rt:.08,rf:.06,rr:.07,crown:.045,long:.055},u={W:1.71,r:.305,arch:.352,ax:[-1.22,1.3],bot:()=>.205,vc:.8,side:(f,d)=>i(d)*s(f)+.016*Rt(.47,.37,Math.hypot(d+1.22,f-.305))+.018*Rt(.47,.37,Math.hypot(d-1.3,f-.305))+.008*Rt(.05,0,Math.abs(f-.8-d*.03)),top:(f,d)=>r(f)-.06*We(d/.855)-(f<-1?.03*We(d/.855):0),front:(f,d)=>o(f)+.19*We(d/.855)+.07*We(We(d/.855)),rear:(f,d)=>a(f)-.12*We(d/.855)-.06*We(We(d/.855)),rs:.11,rt:.085,rf:.11,rr:.11,doors:[-.8,.235,1.02],hoodX:.67,hoodF:-1.78,boot:0,seatM:"seatG",wframe:"rubber",shelf:1,gh:l,win:Zs(l,[.235,[1.06,.92]],1.045,1.385)},{S:c,G:p}=bh(e,u,0,"alloy",{rim:.215,m:"rim",spokes:5});if(n>1){for(let f of[-1,1])e.mat("l_head").box(.34,.13,.1,f*.56,.72,-1.84,0),e.mat("l_tail").box(.18,.3,.06,f*.64,.92,1.86,0);e.mat("dark").box(.9,.15,.04,0,.42,-1.97,0);return}if(Lu(c,e,{head:[[.38,.66],[.7,.645],[1.12,.735],[1.2,.835],[.92,.815],[.55,.735]],ind:[[1.13,.7],[1.22,.74],[1.24,.82],[1.21,.815]],ty:.92,tail:[[.36,1],[.4,.8],[.66,.79],[.92,.85],[.96,1],[.7,1.05]],in:[["l_brake",.6,.955,.2,.05],["l_indL",.62,.87,.2,.035],["l_rev",.5,.82,.1,.03]]}),c.lens(e,"front",it([[-.5,.305],[.5,.305],[.58,.5],[-.58,.5]],.06),"plastic",{off:.004,dome:0,rim:"p1",rw:.018}),c.lens(e,"front",it([[-.33,.6],[.33,.6],[.4,.655],[-.4,.655]],.02),"plastic",{off:.004,dome:0,rim:"chrome",rw:.01}),!n){e.mat("gplastic");for(let f of[.345,.385,.465])e.strip(c.path("front",[[-.5,f],[.5,f]],.14,!1,.008),[[-.004,-.004],[.006,-.004],[.006,.004],[-.004,.004]])}e.mirror(()=>c.lens(e,"front",ae(.615,.385,.048,14),"l_cabin",{off:.006,dome:.01,rim:"plastic",rw:.018})),c.seam(e,"rear",[[-.6,1.02],[-.6,.62],[.6,.62],[.6,1.02]]),e.mirror(()=>{let f=c.wlen(.55);c.seam(e,"wrap",q(0,1.15,12).map(d=>[d,.54+.03*Rt(.4,1.1,d)]),.006),c.seam(e,"wrap",q(f,f-1.15,12).map(d=>[d,.6]),.006),pe(c,e,"plastic","side",[[-.84,.245],[.9,.245]],.05,.006),Ht(c,e,.1,.845,"p1"),Ht(c,e,.92,.86,"p1"),de(e,.8,1.05,-.66,"p1",{arm:.13,w:.19,h:.13})}),_t(e,U.platePriv,0,.425,o(.425)-.022,0),_t(e,U.platePriv,0,.74,1.985,1),Ct(e,p,.5,.05,1,1.17),Ct(e,p,-.06,-.52,1,1.17),e.mat("plastic").blob(1.02,.03,.16,0,1.475,1.36,5,3),e.mat("dark").limb([.32,1.485,1],[.32,1.56,1.16],.012,.005),p.decal(e,"rear",U.st[1],.4,.52,1.06,1.18,{off:.003}),Me(e,.02,1.37,-.1,1)}function Du(e){let n=e.lod,i=Z([-2.28,.75],[-2.08,.87],[-1.7,.915],[-1,.928],[1.2,.928],[1.8,.9],[2.28,.79]),s=Z([.26,.94],[.42,.985],[.66,1],[.9,.994],[1.05,.965],[1.2,.91]),r=Z([-2.28,.92],[-2.16,.985],[-1.8,1.05],[-1.2,1.09],[-.9,1.11],[2.28,1.15]),o=Z([.26,-2.15],[.4,-2.24],[.6,-2.275],[.9,-2.265],[1.05,-2.16]),a=Z([.26,2.15],[.42,2.25],[.7,2.28],[1.1,2.24],[1.2,2.2]),l={y0:1.1,y1:1.695,f0:-.98,f1:-.22,r1:1.78,r0:2.1,w0:.855,w1:.665,cols:[.18,[1.13,1.1]],bseam:[.18,1.13],pinch:.04,bow:.16,bowR:.1,barrel:.025,rs:.06,rt:.08,rf:.06,rr:.07,crown:.04,long:.05},u={W:1.86,r:.365,arch:.425,ax:[-1.36,1.34],bot:()=>.285,vc:.8,lip:"plastic",side:(f,d)=>i(d)*s(f)+.014*Rt(.55,.44,Math.hypot(d+1.36,f-.365))+.014*Rt(.55,.44,Math.hypot(d-1.34,f-.365))+.008*Rt(.05,0,Math.abs(f-.9)),top:(f,d)=>r(f)-.05*We(d/.93)+(f<-.95?.014*Rt(.45,.55,Math.abs(d))*Rt(.8,.7,Math.abs(d)):0),front:(f,d)=>o(f)+.15*We(d/.93)+.05*We(We(d/.93)),rear:(f,d)=>a(f)-.1*We(d/.93)-.04*We(We(d/.93)),rs:.1,rt:.08,rf:.1,rr:.1,doors:[-.84,.18,1.1],hoodX:.74,hoodF:-2.1,boot:0,seatM:"vinyl",wframe:"rubber",gh:l,win:Zs(l,[.18,[1.13,1.1]],1.165,1.585),paint:(f,d,h)=>(f==="side"||f==="front"||f==="rear")&&h<.45?"plastic":"p1"},{S:c,G:p}=bh(e,u,0,"alloy",{rim:.255,m:"rim",spokes:6});if(n>1){for(let f of[-1,1])e.mat("l_head").box(.36,.13,.1,f*.62,.88,-2.17,0),e.mat("l_tail").box(.16,.34,.06,f*.74,1,2.17,0);e.mat("dark").box(.7,.3,.04,0,.78,-2.28,0);return}if(Lu(c,e,{head:[[.42,.84],[.74,.83],[1.12,.86],[1.16,.95],[.84,.955],[.46,.925]],ind:[[1.17,.865],[1.27,.875],[1.26,.94],[1.18,.945]],ty:1,tail:[[.3,1.09],[.34,.84],[.56,.84],[.86,.92],[.88,1.07],[.56,1.1]],in:[["l_brake",.56,1.03,.22,.05],["l_indL",.58,.955,.2,.035],["l_rev",.46,.89,.12,.035]]}),c.lens(e,"front",it([[-.36,.62],[.36,.62],[.41,.94],[-.41,.94]],.05),"plastic",{off:.004,dome:0,rim:"chrome",rw:.02}),!n){e.mat("chrome");for(let f of[.7,.78,.86])e.strip(c.path("front",[[-.36,f],[.36,f]],.14,!1,.01),[[-.005,-.009],[.008,-.007],[.008,.007],[-.005,.009]])}c.lens(e,"front",st(0,.5,1.1,.1,.03,4),"dark",{off:.004,dome:0,rim:"plastic",rw:.014}),e.mirror(()=>{c.lens(e,"front",ae(.66,.52,.05,14),"l_cabin",{off:.008,dome:.012,rim:"chrome",rw:.01}),Ht(c,e,.05,.955,"p1"),Ht(c,e,.98,.965,"p1"),de(e,.87,1.17,-.62,"p1",{arm:.13,w:.21,h:.16}),e.mat("chrome").pipe([[.6,1.7,-.05],[.6,1.755,.05],[.6,1.755,1.55],[.6,1.7,1.66]],.014,n?4:7,.08),pe(c,e,"plastic","side",[[-.92,.5],[.88,.5]],.1,.012)}),e.mat("steel").box(.9,.05,.06,0,.36,-2.23,.02).box(.9,.05,.06,0,.38,2.24,.02),c.seam(e,"rear",[[-.66,1.1],[-.66,.62],[.66,.62],[.66,1.1]]),_t(e,U.platePriv,0,.6,-2.305,0),_t(e,U.platePriv,0,.76,2.295,1),Ct(e,p,.52,.05,1.12,1.32),Ct(e,p,-.06,-.55,1.12,1.32),e.mat("p1").blob(1.1,.03,.18,0,1.68,1.84,5,3),Me(e,.02,1.56,-.12,1)}function Fu(e){let n=e.lod,i=Z([-2.73,.9],[-2.4,.945],[-1.6,.975],[0,.98],[1.4,.978],[2.3,.955],[2.73,.915]),s=Z([.2,.93],[.36,.985],[.56,1],[.76,.996,1],[.82,.982],[.98,.955]),r=Z([-2.73,.8],[-2.6,.845],[-1.9,.885],[-1.02,.925],[-.8,.94],[1.55,.955],[2,.945],[2.73,.885]),o=Z([.2,-2.6],[.36,-2.68],[.56,-2.7],[.84,-2.735]),a=Z([.2,2.58],[.36,2.68],[.6,2.7],[.95,2.735]),l=(h,m)=>.075*Rt(.9,2.6,h)*Rt(.7,.9,Math.abs(m)),u={y0:.93,y1:1.5,f0:-.98,f1:-.46,r1:1.1,r0:1.62,w0:.855,w1:.665,cols:[.12,[1,.73]],bseam:[.12],pinch:.03,bow:.15,bowR:.1,barrel:.012,long:.03,crown:.03,rt:.055},c={W:1.96,r:.355,arch:.405,archRK:.84,ax:[-1.72,1.52],bot:()=>.235,vc:.8,side:(h,m)=>i(m)*s(h),top:(h,m)=>r(h)-.025*We(m/.98)+l(h,m)+(h<-1?.018*Rt(.72,.86,Math.abs(m)):0),front:(h,m)=>o(h)+.05*We(m/.98),rear:(h,m)=>a(h)-.05*We(m/.98),rs:.06,rt:.05,rf:.05,rr:.05,doors:[-.98,.12,1.12],hoodX:.82,bootX:.74,bootLow:.6,seatM:"seatR",sframe:"chrome",wframe:"chrome",gh:u,win:Zs(u,[.12,[1,.73]],.99,1.41,{r:.035})},{S:p,G:f}=bh(e,c,0,"steel",{rim:.215,m:"rimw",holes:12});if(n<2&&e.def.wheels.forEach((h,m)=>e.as(O.wFL+m,()=>{e.push().move(h.x,h.y,h.z),h.x<0&&e.scale(-1,1,1),e.rz(-Math.PI/2),e.mat("white").lathe([[.225,h.w*.515],[.268,h.w*.53],[.292,h.w*.522]],n?14:28,0,0,0,0,6.28318,.2),e.pop()})),n>1){e.mat("chrome").box(1.9,.12,.08,0,.44,-2.76,0).box(1.9,.12,.08,0,.44,2.76,0).box(1,.16,.03,0,.66,-2.74,0);for(let h of[-1,1])e.mat("l_head").box(.34,.16,.03,h*.7,.66,-2.72,0),e.mat("l_tail").box(.1,.3,.03,h*.84,.8,2.73,0);return}e.mirror(()=>{pe(p,e,"chrome","side",q(-2.62,2.62,22).map(h=>[h,.735-.02*h/2.6]),.03,.01),pe(p,e,"chrome","side",[[-1.27,.275],[1.08,.275]],.035,.008),pe(p,e,"chrome","side",q(-2.6,2.66,20).map(h=>[h,r(h)+l(h,.94)-.055]),.014,.007)}),p.lens(e,"front",st(0,.665,1.74,.205,.05,4),"dark",{off:.003,dome:0,rim:"chrome",rw:.02}),e.mat("chrome");for(let h=0;h<(n?3:7);h++){let m=.59+h*(n?.07:.026);e.strip(p.path("front",[[-.5,m],[.5,m]],.2,!1,.01),[[-.006,-.005],[.007,-.004],[.007,.004],[-.006,.005]])}if(!n)for(let h of q(-.45,.45,8))e.box(.007,.185,.012,h,.665,p.P("front",h,.665,.016).p[2],.001);e.mirror(()=>{for(let h of[.615,.795])p.lens(e,"front",ae(h,.665,.078,n?12:24),"l_head",{off:.012,dome:.026,rim:"chrome",rw:.016,rings:4});p.lens(e,"front",st(.72,.315,.26,.055,.02,3),"l_indL",{off:.008,dome:.008,rim:"chrome",rw:.01}),p.lens(e,"rear",it([[.78,.62],[.875,.62],[.895,.93],[.83,.93]],.02),"l_tail",{off:.01,dome:.016,rim:"chrome",rw:.012,rings:2}),p.lens(e,"rear",ae(.835,.735,.034,12),"l_brake",{off:.026,dome:.01}),p.lens(e,"rear",st(.6,.665,.16,.06,.02,3),"l_indL",{off:.008,dome:.008,rim:"chrome",rw:.008}),p.lens(e,"rear",st(.42,.665,.13,.06,.02,3),"l_rev",{off:.008,dome:.008,rim:"chrome",rw:.008})});let d=[[-.02,-.075],[.05,-.08],[.085,-.05],[.095,0],[.085,.04],[.055,.062],[-.02,.062]];Gt(e,p,"chrome",.45,-2.12,d,O.bumpF),Gt(e,p,"chrome",.45,1.98,d,O.bumpR,!0),e.mirror(()=>{e.as(O.bumpF,()=>e.mat("chrome").blob(.09,.19,.11,.46,.46,-2.8,2.8,4)),e.as(O.bumpR,()=>e.mat("chrome").blob(.09,.19,.11,.46,.46,2.8,2.8,4)),Ht(p,e,-.02,.845),Ht(p,e,.98,.845),de(e,.87,1.02,-.8,"chrome",{arm:.11,w:.13,h:.095})}),_t(e,U.platePriv,0,.45,-2.815,0),_t(e,U.platePriv,0,.5,2.815,1),e.mat("chrome").limb([0,.885,-2.6],[0,.935,-2.42],.014,.02).blob(.03,.05,.14,0,.925,-2.5,2.4,3),Ct(e,f,.52,.03,.95,1.17),Ct(e,f,-.06,-.56,.95,1.17),n||(e.mat("cream"in Ft?"cream":"white").box(u.w0*1.6,.012,.3,0,.945,1.4,.004),e.mat("clothR").blob(.3,.1,.18,.3,.99,1.4,3,3))}var Ee=e=>e*e,Jx=(e,t)=>e.def.wheels.forEach((n,i)=>e.as(O.wFL+i,()=>{e.push().move(n.x,n.y,n.z),n.x<0&&e.scale(-1,1,1),e.rz(-Math.PI/2),t(n.w/2,i),e.pop()})),jx=(e,t)=>[[-.02,-e],[t*.62,-e*1.05],[t*.94,-e*.68],[t,0],[t*.94,e*.62],[t*.62,e*.92],[-.02,e*.92]];function zu(e){let n=e.lod,i=Z([-2.28,.815],[-2.05,.85],[-1.5,.88],[-.9,.892],[1,.893],[1.7,.874],[2.32,.825]),s=Z([.2,.935],[.34,.98],[.52,1],[.7,.997,1],[.75,.984],[.96,.955]),r=Z([-2.28,.845],[-2.1,.88],[-1.5,.92],[-.95,.948],[-.8,.955],[1.35,.966],[1.75,.956],[2.32,.905]),o=Z([.2,-2.18],[.34,-2.245],[.55,-2.265],[.88,-2.25]),a=Z([.2,2.2],[.36,2.285],[.6,2.31],[.95,2.285]),l=(x,g)=>.034*(1-Rt(.2,.44,Math.abs(g)))*(1-Rt(-2.25,-.95,x)),u={y0:.955,y1:1.438,f0:-.92,f1:-.34,r1:.9,r0:1.46,w0:.805,w1:.64,cols:[.19,[.755,.665]],bseam:[.19],pinch:.025,bow:.1,bowR:.07,barrel:.014,rs:.05,rt:.065,rf:.05,rr:.055,crown:.03,long:.03},c={W:1.786,r:.315,arch:.365,ax:[-1.47,1.325],bot:()=>.225,vc:.8,side:(x,g)=>i(g)*s(x),top:(x,g)=>r(x)-.022*Ee(g/.893)+l(x,g),front:(x,g)=>o(x)+.045*Ee(g/.893),rear:(x,g)=>a(x)-.04*Ee(g/.893),rs:.06,rt:.05,rf:.055,rr:.055,doors:[-.86,.19,1.05],hoodX:.74,bootX:.7,bootLow:.6,bootTop:.87,seatM:Pt("#8a6a44",.75,0,50),furDash:"fur",furWheel:1,sframe:"chrome",wframe:"chrome",gh:u,win:Zs(u,[.19,[.74,.67]],1.012,1.348,{r:.035,b:.165})},{S:p,G:f}=In(e,c);if(ue(e,e.def.wheels,"steel",{rim:.195,m:"rim",holes:10}),n>1){e.mat("chrome").box(1.74,.11,.07,0,.435,-2.3,0).box(1.74,.11,.07,0,.435,2.34,0).box(.44,.32,.08,0,.725,-2.28,0),e.mat("dark").box(.36,.25,.02,0,.725,-2.325,0);for(let x of[-1,1])e.mat("l_head").box(.36,.15,.03,x*.56,.705,-2.255,0),e.mat("l_tail").box(.34,.16,.03,x*.62,.705,2.3,0);return}n||Jx(e,x=>{e.mat("p1").lathe([[.118,x*.6],[.114,x*.9],[.075,x*1.05],[0,x*1.1]],n?12:16,0,0,0,0,6.28318,.2),e.mat("chrome").lathe([[.19,x*.8],[.186,x*1],[.168,x*1.02],[.16,x*.82]],n?14:20,0,0,0,0,6.28318,.2).lathe([[.03,x*1.06],[.026,x*1.16],[0,x*1.18]],10)});let d=-2.292;e.mat("chrome").prism([[-.196,.572],[.196,.572],[.212,.846],[.188,.886],[-.188,.886],[-.212,.846]],.08,0,0,d,.016),e.mat("dark").prism([[-.168,.6],[.168,.6],[.181,.838],[.166,.857],[-.166,.857],[-.181,.838]],.012,0,0,d-.038,0),e.mat("chrome");for(let x=0;x<(n?4:9);x++){let g=.622+x*(n?.068:.0275);e.box(.336,n?.012:.008,.012,0,g,d-.047,.002)}e.box(.015,.25,.014,0,.728,d-.051,.003),e.mirror(()=>{p.lens(e,"wrap",st(.515,.705,.485,.19,.06,5),"steel",{off:.004,dome:.004,rim:"chrome",rw:.02,rings:2}),p.lens(e,"wrap",ae(.625,.705,.08,n?12:24),"l_head",{off:.016,dome:.026,rim:"chrome",rw:.008,rings:4}),p.lens(e,"wrap",ae(.415,.705,.064,n?10:20),"l_head",{off:.016,dome:.02,rim:"chrome",rw:.007,rings:3}),p.lens(e,"wrap",st(.845,.705,.145,.17,.03,3),"l_indL",{off:.008,dome:.012,rim:"chrome",rw:.012})}),n||e.mat("dark").strip(p.path("front",[[-.62,.565],[.62,.565]],.14,!1,.001),[[0,-.012],[.002,0],[0,.012]]);let h=jx(.068,.082),m=[[.078,-.018],[.096,-.014],[.096,.014],[.078,.018]];if(Gt(e,p,"chrome",.435,-1.9,h,O.bumpF),Gt(e,p,"rubber",.435,-1.92,m,O.bumpF),Gt(e,p,"chrome",.435,1.78,h,O.bumpR,!0),Gt(e,p,"rubber",.435,1.8,m,O.bumpR,!0),e.mirror(()=>{let x=p.wlen(.7),g=n?0:4;p.lens(e,"wrap",st(x-.665,.705,.47,.185,.022,3),"dark",{off:.003,dome:0,rim:"chrome",rw:.013,rings:1}),p.lens(e,"wrap",st(x-.845,.705,.1,.165,.012,3),"l_indL",{off:.01,dome:.008,rings:1}),p.lens(e,"wrap",st(x-.72,.705,.14,.165,.008,3),"l_tail",{off:.01,dome:.008,rings:1}),p.lens(e,"wrap",st(x-.59,.705,.11,.165,.008,3),"l_brake",{off:.01,dome:.008,rings:1}),p.lens(e,"wrap",st(x-.485,.705,.09,.165,.012,3),"l_rev",{off:.01,dome:.008,rings:1}),e.mat("dark");for(let v=0;v<g;v++){let b=.65+v*.0365;e.strip(p.path("wrap",[[x-.895,b],[x-.44,b]],.09,!1,.0165),[[0,-.0035],[.006,0],[0,.0035]])}}),e.mirror(()=>{for(let[x,g]of[[-1.08,.935],[1.715,2.1]])pe(p,e,"chrome","side",[[x,.515],[g,.515]],.034,.01),pe(p,e,"rubber","side",[[x+.02,.515],[g-.02,.515]],.018,.016);pe(p,e,"chrome","side",[[-1.09,.262],[.94,.262]],.036,.008),pe(p,e,"chrome","side",q(-2.16,2.2,20).map(x=>[x,r(x)-.078]),.009,.005),Ht(p,e,.075,.832),Ht(p,e,.84,.832),de(e,.855,1.035,-.68,"chrome",{arm:.105,w:.155,h:.115})}),e.mat("chrome").box(.012,.01,.62,0,.935,-1.62,.003),e.mat("dark").box(1.1,.008,.11,0,.962,-.965,.002),!n){e.mat("chrome");for(let x=0;x<9;x++)e.box(1.06,.005,.004,0,.968,-1.005+x*.01,0);e.mirror(()=>{let x=g=>f.P("side",g,1.4).p;e.mat("chrome").strip([-.4,-.1,.3,.7,.92].map(g=>f.P("side",g,1.392)),[[.001,-.008],[.01,0],[.001,.008]]),e.mat("dark");for(let g=0;g<4;g++){let v=1.072+g*.021;e.strip([1.035,1.1,1.165].map(b=>f.P("side",v-(b-1.1)*.55,b)),[[.0015,-.005],[.0015,.005]])}})}_t(e,U.platePriv,0,.435,-2.36,0),_t(e,U.platePriv,0,.7,2.318,1),e.mat("chrome").box(.46,.022,.03,0,.8,2.312,.005),Ct(e,f,.5,.04,.985,1.17),Ct(e,f,-.06,-.54,.985,1.17),Me(e,.02,1.33,-.24,1),n||(e.mat("clothR").blob(.26,.09,.15,.3,1.005,1.24,3.4,3),e.mat("white").blob(.05,.05,.04,.3,1.055,1.24,2.4,2),e.mat("gold").box(.16,.1,.1,-.34,1,1.22,.01),e.mat("chrome").limb([.7,.955,1.64],[.74,1.62,1.72],.005,.003)),f.decal(e,"rear",U.w[18],-.51,.51,f.ry-.15,f.ry,{off:.003}),p.decal(e,"rear",U.st[0],-.66,-.54,.795,.905,{off:.002}),f.decal(e,"rear",U.st[3],.4,.58,1.02,1.13,{off:.003})}function yh(e,t={}){let i=e.lod,s=!!t.wedding,r=Z([-2.5,.765],[-2.3,.85],[-1.95,.908],[-1.4,.936],[-.6,.945],[1.2,.945],[1.9,.918],[2.35,.866],[2.55,.8]),o=Z([.2,.935],[.34,.985],[.55,1],[.78,.996],[.95,.972],[1.06,.94]),a=Z([-2.5,.815],[-2.36,.88],[-1.9,.945],[-1.25,.995],[-.95,1.012],[1.6,1.045],[2,1.035],[2.55,.985]),l=Z([.2,-2.38],[.32,-2.475],[.5,-2.505],[.68,-2.495],[.88,-2.455]),u=Z([.2,2.42],[.34,2.525],[.55,2.55],[.82,2.535],[1,2.485]),c={y0:1.02,y1:1.495,f0:-1.06,f1:-.25,r1:.98,r0:1.72,w0:.845,w1:.64,cols:[.2],c2:.85,bseam:[.2],pinch:.035,bow:.14,bowR:.1,barrel:.028,rs:.06,rt:.085,rf:.06,rr:.07,crown:.04,long:.05},p={W:1.89,r:.335,arch:.392,ax:[-1.58,1.46],bot:()=>.205,vc:.8,side:(x,g)=>r(g)*o(x)+.01*Rt(.52,.41,Math.hypot(g+1.58,x-.335))+.01*Rt(.52,.41,Math.hypot(g-1.46,x-.335)),top:(x,g)=>a(x)-.045*Ee(g/.945)+(x<-1?.012*Rt(.62,.7,Math.abs(g))*Rt(.86,.76,Math.abs(g)):0),front:(x,g)=>l(x)+.1*Ee(g/.945)+.05*Ee(Ee(g/.945)),rear:(x,g)=>u(x)-.08*Ee(g/.945)-.05*Ee(Ee(g/.945)),rs:.095,rt:.075,rf:.09,rr:.09,doors:[-.9,.2,1.16],hoodX:.76,hoodF:-2.36,bootX:.74,bootLow:.66,bootTop:.93,seatM:Pt("#6d6457",.6,0,50),wframe:"rubber",sframe:"chrome",gh:c,win:Zs(c,[.2],1.082,1.395,{r:.05,b:.115}),paint:x=>x==="side"?"duo":"p1",duo:(x,g,v)=>.455-v,duoZ:0},{S:f,G:d}=In(e,p);if(ue(e,e.def.wheels,"alloy",{rim:.232,m:"rim",spokes:s?5:8}),i>1){for(let x of[-1,1])e.mat("l_head").box(.4,.17,.08,x*.62,.715,-2.42,0),e.mat("l_tail").box(.44,.2,.06,x*.62,.8,2.47,0);e.mat("chrome").box(.6,.24,.05,0,.725,-2.485,0),e.mat("dark").box(.5,.18,.02,0,.725,-2.515,0),e.mat("p2").box(1.76,.2,.1,0,.42,-2.49,0).box(1.76,.2,.1,0,.42,2.51,0),s&&Uu(e,f,d,a);return}f.lens(e,"front",it([[-.27,.605],[.27,.605],[.315,.845],[-.315,.845]],.035),"dark",{off:.006,dome:0,rim:"chrome",rw:.03}),e.mat("chrome");for(let x=0;x<(i?3:6);x++){let g=.64+x*(i?.07:.034);e.strip(f.path("front",[[-.275,g],[.275,g]],.12,!1,.012),[[-.005,-.006],[.008,-.004],[.008,.004],[-.005,.006]])}e.box(.02,.225,.014,0,.725,f.P("front",0,.725,.02).p[2],.003),e.mirror(()=>{f.lens(e,"wrap",it([[.385,.625],[.8,.615],[.905,.635],[.905,.815],[.8,.825],[.395,.82]],.035),"l_head",{off:.005,dome:.018,rim:"gap",rw:.01,rings:3}),f.lens(e,"wrap",it([[.918,.635],[1.085,.665],[1.085,.8],[.918,.815]],.025),"l_indL",{off:.005,dome:.012,rim:"gap",rw:.008}),f.lens(e,"wrap",st(.66,.4,.2,.06,.018,3),"l_cabin",{off:.074,dome:.006,rim:"plastic",rw:.01})});let h=[[-.02,-.175],[.035,-.17],[.062,-.1],[.07,.02],[.06,.085],[.03,.11],[-.02,.112]],m=[[.06,.05],[.078,.056],[.078,.074],[.054,.08]];if(Gt(e,f,"p1",.425,-2.02,h,O.bumpF),Gt(e,f,"chrome",.425,-2.02,m,O.bumpF),Gt(e,f,"p1",.425,1.9,h,O.bumpR,!0),Gt(e,f,"chrome",.425,1.9,m,O.bumpR,!0),f.lens(e,"front",st(0,.315,.92,.075,.03,4),"dark",{off:.066,dome:0}),e.mirror(()=>{let x=f.wlen(.8),g=v=>it(v.map(([b,y])=>[x-b,y]),.028);if(f.lens(e,"wrap",g([[.345,.7],[.345,.905],[.8,.915],[1.02,.895],[1.02,.72],[.8,.69]]),"l_tail",{off:.005,dome:.016,rim:"gap",rw:.01,rings:2}),f.lens(e,"wrap",st(x-.6,.862,.4,.042,.012,3),"l_brake",{off:.022,dome:.005}),f.lens(e,"wrap",st(x-.905,.8,.16,.06,.014,3),"l_indL",{off:.02,dome:.006}),f.lens(e,"wrap",st(x-.46,.745,.17,.05,.014,3),"l_rev",{off:.021,dome:.005}),!i){e.mat("dark");for(let v=0;v<4;v++){let b=.728+v*.042;e.strip(f.path("wrap",[[x-1,b],[x-.37,b]],.12,!1,.021),[[0,-.0025],[.004,0],[0,.0025]])}}pe(f,e,"chrome","side",[[-1.17,.462],[1.05,.462]],.016,.007),pe(f,e,"chrome","side",[[-2,.462],[-1.985,.462]],.016,.007),Ht(f,e,.09,.872,"p1"),Ht(f,e,.97,.88,"p1"),de(e,.89,1.105,-.74,"p1",{arm:.125,w:.2,h:.135})}),e.mat("chrome").strip(f.path("rear",[[-.6,.955],[.6,.955]],.12,!1,.004),[[-.003,-.01],[.01,-.006],[.01,.006],[-.003,.01]]),_t(e,U.platePriv,0,.425,-2.595,0),_t(e,U.platePriv,0,.79,2.556,1),Ct(e,d,.1,-.52,1.045,1.22),s||Me(e,.02,1.37,-.14,1),i||(e.mat("plastic"),e.surfUV((x,g)=>{let v=(x*2-1)*.72,b=-1.09+.16*Ee(v/.845)+g*.08;return[v,f.top(b,Math.abs(v))+.005,b]},q(0,1,8),[0,1],[0,0,-1]),e.mat("dark").limb([.45,1.475,.92],[.45,1.53,1.05],.012,.005)),s){Uu(e,f,d,a);return}d.decal(e,"rear",U.w[19],-.51,.51,d.ry-.15,d.ry,{off:.003}),d.decal(e,"rear",U.st[4],.5,.6,1.09,1.19,{off:.003})}function Uu(e,t,n,i){let s=e.lod,r=(h,m,x,g,v)=>{if(s>1){e.mat(v).blob(g*2,g*1.5,g*2,h,m,x,2.4,1);return}e.mat(v).blob(g*2,g*1.4,g*2,h,m,x,2.3,s?1:2),s||e.torus(g*.52,g*.3,h,m+g*.5,x,5,3)},o=Pt("#f4f1ea",.55),a=Pt("#d8487f",.55),l=Pt("#f0a9c4",.55),u=Pt("#2f7a3c",.7),c=Pt("#d9a83c",.35,.5),p=(h,m)=>t.P("top",h,m),f=(h,m,x)=>e.mat(x).strip(h,[[.003,-m/2],[.007,0],[.003,m/2]]);for(let h of[-1,1]){let m=s?3:9;if(f(q(0,1,m).map(x=>p(h*W(.03,.7,x),W(-2.36,-1.1,x))),.095,a),s||f(q(0,1,m).map(x=>p(h*W(.03,.56,x),W(-2.36,-1.1,x))),.024,c),s||f(q(0,1,m).map(x=>p(h*W(.62,.05,x),W(1.8,2.42,x))),.095,a),s>1)break}let d=t.top(-1.62,0);if(!s)for(let h=0;h<7;h++){let m=h*.9;e.mat(u).push().move(0,d+.02,-1.62).ry(m).rx(-.12),e.blob(.07,.02,.3,0,.01,-.21,2.2,1),e.pop()}for(let h=0;h<(s>1?1:s?4:11);h++){let m=h*2.4,x=h?.055+.04*Math.sqrt(h):0;r(Math.cos(m)*x,d+.085-x*.22,-1.62+Math.sin(m)*x*1.15,.056,[a,o,l][h%3])}if(s<2){for(let x=s?7:0;x<7;x++){let g=(x-3)*.165;r(g,t.top(1.86,Math.abs(g))+.035,1.86,.066,[o,a,l][x%3]),s||e.mat(u).blob(.16,.03,.1,g+.08,t.top(1.86,Math.abs(g))+.018,1.86+.04,2.2,1)}let m=(x,g,v,b,y)=>{e.push().move(x,g,v).ry(y).scale(b),e.mat(o);for(let _ of[-1,1])e.push().rz(_*.28),e.blob(.2,.13,.06,_*.11,0,0,2.4,s?1:2),e.pop(),e.push().rz(_*.42),e.box(.055,.24,.008,_*.03,-.14,.01,0),e.pop();e.mat(c).blob(.07,.08,.08,0,0,-.01,2.6,1),e.pop()};m(0,.9,t.P("front",0,.84).p[2]-.03,1,Math.PI),s||e.mirror(()=>{let x=t.P("side",.09,.9).p;m(x[0]+.03,.9,.09,.55,Math.PI/2)}),n.decal(e,"rear",U.w[24],-.5,.5,n.ry-.15,n.ry,{off:.004}),t.decal(e,"rear",U.w[25],-.4,.4,.318,.43,{off:.075}),n.decal(e,"rear",U.st[2],-.62,-.52,1.09,1.19,{off:.004}),n.decal(e,"rear",U.st[2],.52,.62,1.09,1.19,{off:.004}),s||e.as(O.hang,()=>{for(let x=0;x<4;x++){let g=(x-1.5)*.22,v=e.p.length/3;e.mat("steel").strut([g,.3,2.56],[g*1.1,.1,2.66+(x&1)*.05],.003,3),e.mat([c,"red","steel","green"][x]).cylX(.033,.1,g*1.1,.075,2.68+(x&1)*.05,9,.004);for(let b=v;b<e.p.length/3;b++)e.u[b*2+1]=Math.max(0,.3-e.p[b*3+1])*.6,e.c[b*4+3]=30+x*50}})}}function Ou(e){let n=e.lod,i=Z([-2.22,.68],[-2.02,.79],[-1.65,.832],[-1,.848],[0,.85],[1.1,.848],[1.7,.826],[2,.778],[2.24,.69]),s=Z([.2,.93],[.36,.985],[.58,1],[.76,.992],[.9,.968],[1.03,.93]),r=Z([-2.22,.69],[-2.1,.775],[-1.8,.858],[-1.35,.92],[-1,.957],[-.7,.978],[1.3,1.03],[1.7,1.035],[2,1.012],[2.24,.945]),o=Z([.2,-2.06],[.3,-2.155],[.46,-2.205],[.6,-2.195],[.74,-2.135],[.9,-1.98]),a=Z([.2,2.08],[.34,2.19],[.55,2.225],[.8,2.21],[1.02,2.14]),l={y0:.975,y1:1.452,f0:-1,f1:-.14,r1:.84,r0:1.54,w0:.785,w1:.585,cols:[.235],c2:.8,bseam:[.235],pinch:.045,bow:.16,bowR:.13,barrel:.028,rs:.06,rt:.08,rf:.06,rr:.07,crown:.045,long:.05},u={W:1.7,r:.305,arch:.355,ax:[-1.32,1.28],bot:()=>.205,vc:.8,side:(f,d)=>i(d)*s(f)+.013*Rt(.47,.37,Math.hypot(d+1.32,f-.305))+.013*Rt(.47,.37,Math.hypot(d-1.28,f-.305)),top:(f,d)=>r(f)-.055*Ee(d/.85)-(f<-1?.03*Ee(d/.85)-.02*(1-Rt(.1,.26,Math.abs(d)))*(1-Rt(-2,-1.1,f)):0),front:(f,d)=>o(f)+.16*Ee(d/.85)+.07*Ee(Ee(d/.85))-.022*(1-Rt(.03,.12,Math.abs(d)))*Rt(.5,.62,f),rear:(f,d)=>a(f)-.1*Ee(d/.85)-.06*Ee(Ee(d/.85)),rs:.105,rt:.08,rf:.105,rr:.105,doors:[-.8,.235,1.05],hoodX:.66,hoodF:-2.02,bootLow:.74,bootTop:.93,bootX:.66,seatM:"seatG",furDash:0,wframe:"rubber",gh:l,win:Zs(l,[.235],1.035,1.355,{r:.045,b:.1})},{S:c,G:p}=In(e,u);if(ue(e,e.def.wheels,"alloy",{rim:.208,m:"rim",spokes:6}),n>1){for(let f of[-1,1])e.mat("l_head").box(.38,.18,.1,f*.52,.715,-2.09,0),e.mat("l_tail").box(.24,.24,.06,f*.62,.85,2.12,0);e.mat("dark").box(1.1,.16,.04,0,.36,-2.19,0);return}if(e.mirror(()=>{if(c.lens(e,"wrap",it([[.3,.628],[.46,.588],[.76,.596],[1.03,.676],[1.1,.785],[.98,.82],[.66,.782],[.36,.712]],.045),"steel",{off:.003,dome:.01,rim:"gap",rw:.01,rings:3}),c.lens(e,"wrap",ae(.745,.695,.08,n?12:26),"l_head",{off:.018,dome:.024,rim:"chrome",rw:.009,rings:4}),c.lens(e,"wrap",ae(.495,.663,.057,n?10:20),"l_head",{off:.018,dome:.018,rim:"chrome",rw:.008,rings:3}),c.lens(e,"wrap",it([[.915,.672],[1.025,.702],[1.065,.776],[.955,.792]],.018),"l_indL",{off:.015,dome:.008}),c.lens(e,"front",it([[.07,.585],[.245,.6],[.235,.69],[.085,.715]],.022),"dark",{off:.003,dome:0,rim:"chrome",rw:.011}),!n){e.mat("gplastic");for(let h of[.622,.652,.682])e.strip(c.path("front",[[.082,h],[.232,h]],.08,!1,.007),[[-.004,-.004],[.006,-.003],[.006,.003],[-.004,.004]])}c.lens(e,"front",ae(.6,.345,.046,14),"l_cabin",{off:.006,dome:.01,rim:"plastic",rw:.02});let f=c.wlen(.85),d=h=>it(h.map(([m,x])=>[f-m,x]),.03);c.lens(e,"wrap",d([[.4,.745],[.36,.945],[.78,.975],[1.06,.93],[.96,.8],[.72,.725]]),"l_tail",{off:.004,dome:.018,rim:"gap",rw:.01}),c.lens(e,"wrap",ae(f-.76,.865,.058,16),"l_brake",{off:.024,dome:.01}),c.lens(e,"wrap",ae(f-.56,.87,.045,14),"l_indL",{off:.024,dome:.008}),c.lens(e,"wrap",st(f-.5,.79,.13,.04,.014,3),"l_rev",{off:.021,dome:.005})}),c.lens(e,"front",it([[-.44,.285],[.44,.285],[.5,.42],[-.5,.42]],.045),"dark",{off:.003,dome:0,rim:"plastic",rw:.014}),!n){e.mat("plastic");for(let f of[.315,.35,.385])e.strip(c.path("front",[[-.45,f],[.45,f]],.14,!1,.006),[[-.004,-.004],[.005,-.003],[.005,.003],[-.004,.004]])}e.mirror(()=>{c.seam(e,"wrap",q(0,1.15,14).map(d=>[d,.515+.035*Rt(.4,1.1,d)]),.006);let f=c.wlen(.6);c.seam(e,"wrap",q(f,f-1.2,14).map(d=>[d,.655]),.006),pe(c,e,"plastic","side",[[-.9,.49],[.86,.49]],.05,.011),pe(c,e,"p1","side",[[-.93,.25],[.9,.25]],.055,.01),Ht(c,e,.105,.838,"p1"),Ht(c,e,.93,.848,"p1"),de(e,.805,1.04,-.64,"p1",{arm:.12,w:.19,h:.125})}),_t(e,U.platePriv,0,.47,o(.47)-.032,0),_t(e,U.platePriv,0,.82,2.222,1),e.mat("p1").box(.6,.028,.05,0,.93,2.19,.011),Ct(e,p,.5,.05,.99,1.16),Ct(e,p,-.06,-.52,.99,1.16),Me(e,.02,1.345,-.04,1),e.mat("plastic"),e.surfUV((f,d)=>{let h=(f*2-1)*.67,m=-1.03+.17*Ee(h/.8)+d*.09;return[h,c.top(m,Math.abs(h))+.006,m]},q(0,1,8),[0,1],[0,0,-1]),n||(e.mat("dark").limb([0,1.44,.74],[0,1.6,.98],.01,.004),e.mat("dark").box(.075,.15,.012,.13,1.045,-.735,.006),e.mat("l_cabin").box(.064,.13,.003,.13,1.045,-.727,0)),p.decal(e,"rear",U.w[20],-.47,.47,p.ry-.145,p.ry,{off:.003}),p.decal(e,"rear",U.st[1],.46,.58,1.01,1.13,{off:.003}),c.decal(e,"rear",U.st[3],-.42,-.27,.95,1.02,{off:.002})}var di=e=>e*e,Qx=e=>({...Pt(e,.12,0,mt.lamp),e:Co.tail/255}),Bu=["#ff3a22","#ffc21e","#25d060","#3a86ff"].map(Qx),Xe=(e,t,n,i,s,r,o,a,l=.0125)=>{e.push().move(s,r,o).ry(a),jt(e,t,n,i,0,0,l),e.pop()};function Vu(e){let t=e.lod,n=-1.74,i=1.06,s=2.62,r=1.64,o="yellow",a="red",l="blue",u="green",c=[o,a,u,l],p=Z([-.88,.93],[-.5,1.03],[.86,1.05]),f=Z([.88,.97],[1.2,1],[1.6,.995,1],[2.1,.955],[2.6,.87]),d=Z([.88,-.84],[1.62,-.84,1],[2.36,-.66],[2.62,-.54]);e.push().move(0,0,n);let h={W:2.12,H:s,L:1.75,r:.5,noR:1,noF:1,ax:[-9,9],belt:r,bot:()=>.9,side:(T,A)=>p(A)*f(T),top:(T,A)=>s-.07*di(A/i)-.05*di(T/.86),front:(T,A)=>d(T)+.06*di(A/i),rear:()=>.86,sh:{rs:.1,rt:.15,rf:.1,rr:.07,ym:1.7},cols:[-.3,.16,.6],doorF:[-.74,.62],win:[it([[-.5,1.7],[.52,1.7],[.52,2.25],[-.36,2.25]],.07,3)],ws:it([[-.84,1.7],[.84,1.7],[.76,2.3],[-.76,2.3]],.09),rw:it([[-.4,1.8],[.4,1.8],[.38,2.18],[-.38,2.18]],.06),floor:1.02,paint:T=>T==="top"?"p1":"duo",duo:(T,A,S)=>1.3-S},{S:m}=Kn(e,h);if(t<2&&(e.mat("p1").box(.045,.62,.05,0,2,-.755,.01),e.mirror(()=>{de(e,.98,2.02,-.7,"chrome",{arm:.24,w:.17,h:.34}),Ht(m,e,.44,1.46),pe(m,e,"chrome","side",[[-.7,1.31],[.78,1.31]],.035,.01)}),Ct(e,m,.66,.1,1.72,2.12),Ct(e,m,-.14,-.7,1.72,2.12),e.mat("dash").blob(1.8,.3,.3,0,1.56,-.52,6),e.mat("furB").blob(1.7,.05,.3,0,1.72,-.52,7,3),Me(e,0,2.24,-.48,2),!t)){Jn(e,[[-.78,2.3,-.6],[.78,2.3,-.6]],.085,.05),e.mat("chrome");for(let T of[-1,1])e.push().move(T*.42,2.69,-.1).rx(-Math.PI/2),e.lathe([[.085,.24],[.05,.14],[.025,0],[.02,-.3],[0,-.31]],14),e.pop()}e.pop();let x=e.def.seats[0];t<2&&(yn(e,1),Ue(e,x.x,x.y-.145,x.z,.56,"seatR",.56),Ue(e,.42,x.y-.145,x.z,.92,"seatR",.56,{head:0}),e.as(O.driver,()=>Mt(e,x.x,x.y-.04,x.z-.02,{hat:"shirt"})),e.as(O.paxA,()=>{Mt(e,.55,x.y-.04,x.z,{v:.7,far:1})})),e.mat("p1"),_n(e,[[-4.02,1.24,.84,.78],[-3.75,1.27,.92,.86],[-3,1.34,1.1,.98],[-2.52,1.4,1.3,1.06]],{e:4.4,seg:24,n:t?4:10});for(let T of[-1,1])e.mat("p2"),e.surfUV((A,S)=>{let R=W(-.1,3.24,A),I=.64+.05*Math.sin(R),C=W(.52,1.19,S),L=.13*di(Math.max(0,S-.62)/.38);return[T*C,.5+Math.sin(R)*(I-L),-3-Math.cos(R)*(I-L)*(R<1.57?1.12:1)]},q(0,1,t>1?3:t?6:16),t>1?[0,1]:q(0,1,t?2:7),[T*.8,.5,-3]),t<2&&(e.mat("p2").box(.44,.06,1.42,T*.97,.6,-1.76,.015),t||(e.mat("dark").box(.34,.012,1.34,T*.97,.637,-1.76,.002),e.mat("p2").box(.3,.05,.4,T*.97,.86,-1.86,.012)));if(e.mat("chrome"),t>1)e.box(.8,.7,.05,0,1.24,-4.1,0);else{e.prism([[-.36,.87],[.36,.87],[.41,1.02],[.41,1.46],[.3,1.61],[-.3,1.61],[-.41,1.46],[-.41,1.02]],.1,0,0,-4.075,.02),e.mat("dark").prism([[-.32,.92],[.32,.92],[.36,1.04],[.36,1.43],[.27,1.56],[-.27,1.56],[-.36,1.43],[-.36,1.04]],.012,0,0,-4.122,0),e.mat("chrome");for(let T=0;T<(t?5:11);T++){let A=W(-.29,.29,T/(t?4:10));e.box(.018,.6-Math.abs(A)*.22,.016,A,1.24,-4.134,.003)}e.box(.7,.02,.02,0,1.24,-4.142,.003)}for(let T of[-1,1])e.push().move(T*.66,1.16,-3.78).rx(-Math.PI/2),t<2&&e.mat("chrome").lathe([[0,-.2],[.06,-.18],[.115,-.06],[.128,.02],[.118,.035]],t?12:22),e.mat("l_head").lathe(t>1?[[.116,.05],[0,.055]]:[[.116,.025],[.075,.048],[0,.055]],t?12:20),e.pop(),t<2&&(e.mat("iron").strut([T*.66,1.04,-3.72],[T*.7,.92,-3.62],.025,6),e.mat("l_indL").blob(.12,.09,.07,T*1.02,1.02,-3.6,2.6,t?1:3));if(e.as(O.bumpF,()=>{if(e.mat("white").box(2.34,.27,.1,0,.66,-4.17,.02),t<2){Xe(e,U.w[16],1.1,.235,0,.66,-4.17,Math.PI,.0515);for(let T of[-1,1])Xe(e,U.stripes,.5,.22,T*.84,.66,-4.17,Math.PI,.0512);_t(e,U.plateTruck,0,.42,-4.19,0,.4);for(let T of[-1,1])e.mat("steel").strut([T*1.1,.78,-4.15],[T*1.13,1.52,-4.17],.01,5),e.mat(T>0?"red":"green").blob(.075,.075,.075,T*1.13,1.55,-4.17,2.1,t?1:2)}}),e.mat("iron"),t===1)e.box(.93,.2,7.7,0,.84,.05,0);else if(!t)for(let T of[-1,1])e.box(.09,.2,7.7,T*.42,.84,.05,0);if(t<2)for(let T of[-3,1.95])e.cylX(.065,1.75,0,.5,T,7,0);if(t<2){if(!t)for(let T of[-1,1])e.box(.08,.1,.5,T*.42,.74,-3.95,0).box(.08,.1,.36,T*.42,.74,3.98,0);e.mat("p2").cylZ(.24,.85,-.86,.74,-.36,16,.02),e.mat("chrome").box(.02,.5,.05,-1.09,.74,-.58,0).box(.02,.5,.05,-1.09,.74,-.14,0),e.mat("blue").box(.44,.4,.8,.86,.74,-.3,.02),Xe(e,U.st[2],.24,.24,1.08,.74,-.3,Math.PI/2,.004),t||e.mat("tyre").lathe([[.26,-.12],[.46,-.12],[.49,-.06],[.49,.06],[.46,.12],[.26,.12]],22,0,.66,3.55),e.mat("iron").strut([.55,.6,-2.4],[.55,.56,1],.045,7)}let g=-.76,v=4.06,b=1.17,y=(g+v)/2,_=v-g;t<2&&e.mat("wood").box(b*2,.1,_,0,1.19,y,0),e.mat(a).box(b*2+.06,.1,_+.04,0,1.12,y,.01);let M=[[1.255,1.485,a],[1.505,2.145,l],[2.165,2.375,o]],w=(T,A,S,R,I)=>{if(e.push().move(A,0,S).ry(R),t>1){e.mat(l).box(T,I?1.36:.89,.035,0,I?1.935:1.7,0,0),I||e.mat(o).box(T,.47,.034,0,2.38,0,0),e.pop();return}for(let[E,N,F]of M)e.mat(F).box(T,N-E,.035,0,(E+N)/2,0,.006);let C=I?1:6;e.mat(o);for(let E=0;E<=C;E++){let N=W(-T/2+.04,T/2-.04,E/C);if(e.mat(c[E%4]).box(.075,1.4,.055,N,1.945,.028,.01),!t){e.mat("chrome");for(let F of[1.37,1.82,2.27,2.55])e.box(.022,.022,.014,N,F,.06,0)}}e.mat(u).box(T,.06,.05,0,2.625,.005,.01);let L=Math.round(t?T/.9:T/.155);for(let E=0;E<L;E++){let N=W(-T/2+.09,T/2-.09,(E+.5)/L);t?e.mat(c[E%4]).box(.03,.22,.024,N,2.485,0,0):e.mat(c[E%4]).lathe([[.012,0],[.025,.115],[.012,.23]],6,N,2.372,0,0,6.28318,.3)}if(I){Xe(e,U.eyes,1.62,.44,0,1.825,.02,0,.0385),Xe(e,U.w[17],1.7,.19,0,2.27,.02,0,.0385);for(let E of[-1,1])Xe(e,U.orn2,.98,.115,E*.53,1.37,.02,0,.0385)}else{for(let E of[-1,1])Xe(e,E>0==R>0?U.folkA:U.folkB,T/2-.05,.62,E*T/4,1.825,0,0,.0185);[U.w[14],U.st[2],U.w[16],U.w[17],U.st[0],U.w[2]].forEach((E,N)=>{let F=N===1||N===4;t&&F||Xe(e,E,F?.18:T/6-.085,.18,-T/2+(N+.5)*T/6,2.27,0,0,.0185)});for(let E=0;E<4;E++)Xe(e,E&1?U.orn:U.orn2,T/4-.04,.185,W(-T/2,T/2,(E+.5)/4),1.37,0,0,.0185)}e.pop()};w(_,b,y,Math.PI/2),w(_,-b,y,-Math.PI/2),w(b*2,0,v,0,1),e.mat(a).box(b*2,1.38,.035,0,1.93,g,0);{let A=q(-1,1,t>1?4:12).map(R=>[R*1.16,3.16+.24*Math.cos(R*1.5)+(t?0:.035*Math.abs(Math.sin(R*9.42)))]),S=[[-1.16,2.72],[1.16,2.72],...A.slice().reverse()];if(e.push().move(0,0,-1.92).rx(.1).move(0,0,0),e.mat(l).prism(S,.05,0,0,0,.012),t<2&&(Xe(e,U.folkB,2.1,.4,0,3.145,0,Math.PI,.0265),Xe(e,U.w[15],1.3,.17,0,2.84,0,Math.PI,.0265),A.forEach(([R,I],C)=>{t&&C&1||e.mat(Bu[C%4]).blob(.055,.055,.04,R*.965,I-.045,-.04,2.2,t?1:2)}),e.mat(o).strip(A.map(R=>({p:[R[0],R[1],0],n:[0,1,0]})),[[-.004,-.034],[.016,-.026],[.016,.026],[-.004,.034]])),e.pop(),e.mat("iron"),t<2)for(let R of[-1,1])e.strut([R*.8,2.62,-1.6],[R*.8,3.05,-1.98],.02,5).strut([R*.95,2.5,g-.02],[R*.95,3.05,-1.98],.018,5)}{let T=Pt("#41729c",.78,0,50),A=(S,R)=>2.58+.6*(1-Math.pow(Math.abs(S),3.2))*(.86+.1*Math.sin(R*2.1+S)+.06*Math.sin(R*4.7))*Rt(-.03,.1,(R-g)/_)*Rt(1.03,.9,(R-g)/_);if(e.mat(T).surfUV((S,R)=>{let I=S*2-1,C=W(g+.04,v-.05,R);return[I*(b-.03),A(I,C),C]},q(0,1,t>1?3:t?6:12),t>1?[0,.1,.92,1]:q(0,1,t?8:22),[0,1.5,y]),t<2){e.mat("cream"in Ft?"cream":"white");let S=t?3:6;for(let R=0;R<S;R++){let I=W(g+.4,v-.4,R/(S-1));e.strip(q(-1,1,t?4:12).map(C=>({p:[C*(b+.005),A(C*.98,I)+.004,I],n:[C*.5,1,0]})),[[0,-.013],[.016,0],[0,.013]])}}}for(let T of[-1,1])for(let[A,S]of t>1?[["l_tail",.95]]:[["l_tail",1.02],["l_indL",.84],["l_brake",.66]])e.mat(A).box(.15,.13,.035,T*S,.98,v+.045,.012),t<2&&e.mat("chrome").box(.175,.155,.02,T*S,.98,v+.03,.004);if(t<2&&e.as(O.bumpR,()=>{e.mat("white").box(2.26,.17,.09,0,.68,v+.06,.012),Xe(e,U.w[11],.8,.15,-.55,.68,v+.06,0,.0465),Xe(e,U.stripes,.55,.15,.78,.68,v+.06,0,.0465)}),t<2){_t(e,U.plateTruck,0,.985,v+.055,1,.42);for(let T of[-1,1])e.mat("rubber").box(.56,.42,.014,T*.9,.4,2.62,.003),Xe(e,U.st[T>0?2:0],.26,.26,T*.9,.42,2.62,0,.009)}if(!t){Jn(e,q(-1,1,1).map(T=>[T*1.1,1.07,v+.02]),.13,.07);for(let T of[-1,1])Jn(e,[[T*(b+.03),1.07,-.6],[T*(b+.03),1.07,1.2]],.1,.075)}if(t<2)for(let T of[-1,1]){let A=t?6:14;for(let S=0;S<A;S++)e.mat(Bu[S%4]).blob(.045,.052,.052,T*(b+.035),2.625,W(g+.15,v-.15,S/(A-1)),2.2,t?1:2);e.mat("l_neon").strip(q(g+.1,v-.1,t?4:12).map(S=>({p:[T*(b+.03),1.12,S],n:[T,0,0]})),[[.002,-.012],[.012,0],[.002,.012]],{uv:(S,R)=>[S*6,R]})}ue(e,e.def.wheels,"truck",{rim:.28,m:Pt("#c9352a",.4),cap:0,holes:8})}function Gu(e){let t=e.lod,n=.29,i=-1.22,s=e.def.wheels;if(e.as(O.wFL,()=>{e.push().move(0,n,i),ui(e,n,.095,"wire",{rim:.215}),t<2&&e.mat("steel").cylX(.08,.13,0,0,0,12,.01),e.pop()}),ue(e,[null,s[1],s[2]],"steel",{rim:.175,m:"rimw",cap:0,holes:8}),e.as(O.fork,()=>{e.mat("chrome");for(let h of[-1,1])e.strut([h*.085,n,i],[h*.085,.9,i+.28],.019,7),t<2&&e.mat("dark").strut([h*.085,n,i],[h*.085,.56,i+.125],.028,7).mat("chrome");e.mat("p1"),e.surfUV((h,m)=>{let x=W(.4,2.75,h),g=n+.035;return[(m*2-1)*.072,n+Math.sin(x)*g-.025*di(m*2-1),i-Math.cos(x)*g]},q(0,1,t?5:12),q(0,1,t?2:4),[0,n,i]),t<2&&(e.push().move(0,.92,i+.2).rx(Math.PI/2),e.mat("chrome").lathe([[.096,-.08],[.092,0],[.06,.08],[0,.1]],t?10:18),e.pop()),e.push().move(0,.92,i+.118).rx(-Math.PI/2),e.mat("l_head").lathe([[.09,0],[.05,.02],[0,.026]],t?10:18),e.pop(),e.mat("chrome").pipe([[-.38,1.05,-.67],[-.25,1.075,-.77],[-.09,.99,-.87],[.09,.99,-.87],[.25,1.075,-.77],[.38,1.05,-.67]],.013,6,.06),e.mat("rubber");for(let h of[-1,1])e.limb([h*.28,1.072,-.75],[h*.39,1.048,-.665],.02,.02);if(t<2){e.mat("dark").cyl(.055,.04,-.06,1.03,-.87,12,.006).cyl(.055,.04,.06,1.03,-.87,12,.006);for(let h of[-1,1])e.mat("chrome").pipe([[h*.25,1.07,-.76],[h*.31,1.2,-.79],[h*.35,1.23,-.79]],.005,5,.04).blob(.12,.08,.03,h*.365,1.24,-.795,2.4,3),e.mat("l_indL").blob(.045,.045,.055,h*.17,.91,i+.24,2.3,2)}Jn(e,[[-.24,1.06,-.8],[.24,1.06,-.8]],.11,.045)}),e.mat("iron").strut([0,.92,-.92],[0,.42,-.62],.026,6).strut([0,.42,-.62],[0,.4,.1],.026,6).strut([0,.84,-.86],[0,.66,.1],.024,6),e.mat("steel").blob(.28,.24,.34,0,.42,-.44,4,t?1:3),t<2){for(let h=0;h<(t?2:6);h++)e.box(.18,.012,.17,0,.565+h*(t?.05:.022),-.52,.003);e.mat("chrome").pipe([[.07,.56,-.6],[.14,.36,-.64],[.17,.27,-.4],[.19,.29,.3]],.024,7,.08);for(let h of[-1,1])e.mat("iron").pipe([[h*.05,.74,-.84],[h*.3,.7,-.8],[h*.32,.36,-.72],[h*.1,.32,-.62]],.014,6,.08);e.mat("iron").cylX(.012,.56,0,.33,-.42,6,0),e.mat("rubber");for(let h of[-1,1])e.cylX(.02,.12,h*.22,.33,-.42,8,0)}e.mat("p1"),_n(e,[[-.8,.865,.15,.13],[-.68,.88,.29,.23],[-.48,.865,.29,.21],[-.34,.83,.16,.11]],{e:2.5,n:8}),e.mat("vinyl"),_n(e,[[-.4,.795,.17,.08],[-.24,.8,.28,.11],[-.02,.81,.3,.11],[.06,.81,.22,.08]],{e:2.9,n:7}),t<2&&e.mat("p1").blob(.05,.2,.3,.13,.62,-.16,3,t?1:3).blob(.05,.2,.3,-.13,.62,-.16,3,t?1:3);let r=.11,o=1.76,a=.63,l=(r+o)/2,u=.62;if(t>1)e.mat("p1").box(a*2,.4,o-r,0,u+.14,l,0);else{e.mat("iron");for(let h of[-1,1])e.box(.05,.08,o-r,h*.36,u-.07,l,0);if(t<2){for(let h of[.35,.95,1.55])e.box(a*2-.1,.04,.05,0,u-.045,h,0);for(let h of[-1,1])for(let m=0;m<(t?1:4);m++)e.box(.05,.012,.62-m*.12,h*.46,.4+m*.014,.95,0)}e.cylX(.04,1.06,0,n,.95,8,0),e.mat("steel").blob(.18,.18,.18,0,n,.95,2.4,t?1:3),e.mat("p2").box(a*2,.03,o-r,0,u,l,0),e.mat("p1");for(let h of[-1,1])e.box(.03,.34,o-r,h*a,u+.17,l,.006);e.box(a*2,.34,.03,0,u+.17,r,.006).box(a*2,.34,.03,0,u+.17,o,.006)}if(t<2){e.mat("p2");for(let h of[-1,1]){e.box(.045,.035,o-r+.04,h*a,u+.355,l,.008);for(let m of[r,l,o])e.box(.05,.36,.05,h*a,u+.17,m,.008);Xe(e,h>0?U.orn:U.orn2,(o-r)/2-.06,.22,h*a,u+.165,W(r,o,.25),h*Math.PI/2,.0162),Xe(e,h>0?U.orn:U.orn2,(o-r)/2-.06,.22,h*a,u+.165,W(r,o,.75),h*Math.PI/2,.0162)}e.box(a*2+.04,.035,.045,0,u+.355,r,.008).box(a*2+.04,.035,.045,0,u+.355,o,.008),Xe(e,U.w[21],1.08,.2,0,u+.2,o,0,.0162),Xe(e,U.w[21],1,.19,0,u+.2,r,Math.PI,.0162),e.mat("dark");for(let h of[-1,1])e.surfUV((m,x)=>{let g=W(.35,2.8,m),v=n+.07;return[h*W(.44,.625,x),n+Math.sin(g)*v,.95-Math.cos(g)*v]},q(0,1,t?4:9),[0,1],[h*.53,n,.95])}for(let h of[-1,1])e.mat("l_tail").box(.1,.085,.035,h*.54,u-.06,o+.02,.01),t<2&&e.mat("l_indL").box(.07,.085,.035,h*.44,u-.06,o+.02,.01),t<2&&e.mat("l_brake").box(.07,.085,.035,h*.355,u-.06,o+.02,.01);t<2&&_t(e,U.platePriv,0,u-.075,o+.025,1,.24);let c=Pt("#8ba4b4",.42,.2),p=Pt("#b9483a",.42,.1),f=["green","red","blue","orange"],d=u+.02;e.as(O.paxA,()=>{let h=(x,g,v,b)=>{e.mat(b%4===1?p:c),e.lathe(t?[[.15,0],[.154,.4],[.05,.55]]:[[.128,0],[.128,.035],[.153,.08],[.154,.4],[.122,.485],[.05,.53],[0,.56]],t?12:11,x,g,v,0,6.28318,.3),t||e.mat("steel").lathe([[.082,.49],[.086,.6],[.078,.6]],8,x,g,v,.5,5.8,.3)};if(t>1){e.mat(c).box(1.05,.46,1.35,0,d+.24,.94,0),e.mat(p).box(.3,.52,.3,.1,d+.27,.6,0);return}let m=0;for(let x of[.3,.63,.96,1.29,1.58])for(let g of[-.42,-.13,.16,.45])m%7!==6&&h(g,d,x,m),m++;t<2&&(e.mat("steel").strut([-.6,1.26,.2],[-.34,1.3,.52],.014,6),e.mat("wood").pipe([[-a,1,.5],[0,1.24,.5],[a,1,.5]],.007,4,.1,!1))}),e.as(O.paxB,()=>{let h=0,m=(x,g,v)=>{let b=f[h%4],y=["orange","red","yellow","green"][(h*3+1)%4];if(h++,e.mat(b),t){e.box(.38,.24,.5,x,g+.12,v,0),e.mat(y).box(.34,.06,.46,x,g+.26,v,0);return}for(let _ of[-1,1])for(let M of[.05,.13,.21])e.box(.38,.055,.014,x,g+M,v+_*.243,0).box(.014,.055,.5,x+_*.183,g+M,v,0);e.box(.36,.015,.48,x,g+.012,v,0);for(let[_,M]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.box(.03,.25,.03,x+_*.178,g+.125,v+M*.237,0);e.mat(y).box(.35,.04,.47,x,g+.2,v,0);for(let _=0;_<3;_++)for(let M=0;M<4;M++)e.blob(.11,.095,.112,x+(_-1)*.11,g+.235+(_*3+M*5)%3*.014,v+(M-1.5)*.115,2.1,1)};if(t>1){e.mat("green").box(1.16,.26,1,0,d+.13,.7,0).mat("orange").box(.8,.28,.9,0,d+.4,.74,0).mat("cloth").box(1,.5,.36,0,d+.3,1.5,0);return}for(let x of[.42,.95,1.48])for(let g of[-.4,0,.4])(!t||g)&&m(g,d,x);for(let x of[.46,1])for(let g of[-.22,.2])m(g,d+.27,x);for(let[x,g,v,b]of[[-.38,1.5,.2,"cloth"],[.02,1.52,-.12,"clothR"],[.4,1.49,.15,"cloth"]])e.push().move(x,d+.48,g).ry(v).rz(v*.4),e.mat(b).blob(.36,.48,.34,0,0,0,3.4,t?1:3),t||e.blob(.13,.1,.09,0,.25,0,2.6,1),e.pop()}),e.as(O.paxC,()=>{let h=Pt("#d2a23c",.32,.55),m=Pt("#b23a5a",.8,0,50),x=Pt("#d8cdb4",.9,0,50);if(e.mat("white").box(.56,1.16,.56,-.3,d+.59,.44,.03),t>1){e.mat(m).box(.52,.95,.4,.3,d+.5,.42,0).mat(x).box(1.1,.34,.88,0,d+.18,1.26,0).mat("clothR").box(1.2,.2,.4,0,d+.45,1.15,0);return}if(t<2&&(e.mat("gplastic").box(.03,.3,.03,-.05,d+.84,.735,.006).box(.52,.012,.57,-.3,d+.72,.445,0),e.mat("steel").box(.03,.22,.03,-.05,d+.5,.735,.006)),e.mat(m).blob(.56,.16,.52,.3,d+.42,.46,5,t?1:3),e.push().move(.3,d+.48,.24).rx(-.12),e.mat(m).blob(.46,.52,.1,0,.3,0,5,t?1:3),t<2){e.mat(h).pipe([[-.26,.02,0],[-.28,.5,0],[0,.68,0],[.28,.5,0],[.26,.02,0]],.024,t?5:7,.14);for(let g of[-1,1])e.pipe([[g*.28,.24,.02],[g*.29,.25,.4],[g*.28,-.02,.44]],.02,6,.06);e.ball(.045,0,.68,0,8)}e.pop(),e.mat(h);for(let[g,v]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.strut([.3+g*.23,d+.36,.46+v*.2],[.3+g*.25,d,.46+v*.23],.02,5);for(let g=0;g<2;g++)if(e.mat(g?"clothB":x).box(1.1,.15,.88,0,d+.1+g*.165,1.26,.04),!t){e.mat(g?x:"clothB");for(let v=-3;v<4;v++)e.box(.035,.152,.882,v*.155,d+.1+g*.165,1.26,.038)}if(e.mat("clothR").limb([-.6,d+.46,1.02],[.62,d+.5,1.1],.105,.105,10),e.mat(x).limb([-.56,d+.46,1.26],[.6,d+.46,1.3],.085,.085,9),t<2){e.push().move(.02,d+.6,1.42).rx(.16),e.mat("red").lathe([[0,0],[.26,0],[.34,.2],[.36,.2],[.355,.185],[.27,-.012],[0,-.012]],t?14:22),e.pop(),e.mat("wood");for(let g of[.95,1.45])e.pipe([[-a,.98,g],[-.45,d+.66,g],[.45,d+.66,g],[a,.98,g]],.008,4,.1,!1)}}),e.as(O.driver,()=>T0(e,.84,-.2,[.34,1.065,-.7],[.21,.34,-.4],{cap:"shirt",lean:.14,v:.36}))}function Hu(e){let t=e.lod,n=.89,i=2.42,s=1.16,r=Pt("#ee6a10",.2),o=Z([-2.46,.78],[-2.1,.855],[-1.4,.885],[0,.89],[1.8,.888],[2.44,.865]),a=Z([.27,.945],[.44,.985],[.8,1],[1.12,.994,1],[1.6,.945],[2.1,.885],[2.42,.8]),l=Z([.27,-2.36],[.38,-2.43],[.62,-2.445],[.9,-2.4],[1.12,-2.16,1],[1.9,-1.62],[2.05,-1.4],[2.42,-1.02]),u=Z([.27,2.38],[.44,2.43],[1.1,2.43],[2.4,2.33]),c=Z([-1.9,1.98],[-1.35,2.14],[-.8,2.38],[-.3,2.42],[1.8,2.42],[2.44,2.38]),p=s+.04,f=1.8,d={W:1.78,H:i,L:4.9,r:.325,arch:.385,ax:[-1.52,1.38],belt:s,side:(v,b)=>o(b)*a(v),top:(v,b)=>c(v)-.06*di(b/n),front:(v,b)=>l(v)+.12*di(b/n)+.06*di(di(b/n)),rear:(v,b)=>u(v)-.035*di(b/n),sh:{rs:.09,rt:.13,rf:.1,rr:.075,ym:1.15},cols:[-1.04,-.99,.16,.2],doorF:[-2.06,-1.04],slide:[-.99,.16],win:[it([[-1.8,p],[-1.1,p],[-1.1,f],[-1.46,f]],.05)],winR:[it([[-.88,p+.12],[.05,p+.12],[.05,f],[-.88,f]],.05)],winL:[it([[-.88,p+.12],[.05,p+.12],[.05,f],[-.88,f]],.05)],ws:it([[-.76,s+.06],[.76,s+.06],[.66,1.84],[-.66,1.84]],.08),rw:it([[-.62,s+.16],[.62,s+.16],[.56,1.78],[-.56,1.78]],.06)};t>1&&Object.assign(d,{rowsX:[.66,.74,.96,1.04],paint:v=>v==="side"?"duo":"p1",duo:(v,b,y)=>Math.min(y-.7,1-y)});let{S:h}=Kn(e,d);ue(e,e.def.wheels,"steel",{rim:.2,m:"rimw",cap:0,holes:10});let m=(v,b,y,_)=>{e.mat(y).blob(b,.13,.2,-.32,v[0],v[1],7,t?2:3),e.mat(_).blob(b,.13,.2,.32,v[0],v[1],7,t?2:3)};if(t>1){e.mat("gplastic").box(1.72,.22,.1,0,.42,-2.45,0).box(1.72,.18,.1,0,.42,2.45,0);for(let v of[-1,1])e.mat("l_head").box(.32,.2,.05,v*.6,.8,-2.4,0),e.mat("l_tail").box(.14,.36,.04,v*.76,.92,2.42,0);e.mat("l_bar1").box(.5,.13,.2,-.32,2.3,-1.12,0),e.mat("l_bar2").box(.5,.13,.2,.32,2.3,-1.12,0);return}if(e.mirror(v=>{let y=(w,T,A,S,R)=>e.as(R,()=>e.mat(r).strip(h.path("side",[[w,(A+S)/2],[T,(A+S)/2]],t?.5:.16),[[.002,(A-S)/2],[.0024,0],[.002,(S-A)/2]],{c:[0,-9,0]})),_=[[-2.1,-1.05,v>0?O.dFR:O.dFL],[-.98,.15,v>0?O.slide:0],[.19,.92,0],[1.84,2.3,0]],M=.23;for(let w=0;w<20;w++){let T=-2.18+w*M,A=T+M;for(let[S,R,I]of _){let C=Math.max(T,S),L=Math.min(A,R);L-C<.03||(w&1?y(C,L,.73,.865,I):y(C,L,.87,1.005,I))}}for(let[w,T,A]of _)y(w,T,1.03,1.052,A),y(w,T,.68,.702,A)}),e.mirror(v=>{ne(h,e,v,U.w[23],1.2,1.9,1.28,1.74,{off:.004}),e.as(v>0?O.dFR:O.dFL,()=>{Ht(h,e,-1.16,1.075,"plastic"),de(e,.86,1.31,-1.92,"plastic",{arm:.16,w:.16,h:.25})}),h.lens(e,"wrap",it([[.4,.7],[.76,.69],[.93,.74],[.93,.94],[.74,.93],[.42,.86]],.04),"l_head",{off:.006,dome:.02,rim:"gap",rw:.01,rings:4}),h.lens(e,"wrap",it([[.945,.75],[1.08,.79],[1.08,.94],[.945,.945]],.025),"l_indL",{off:.006,dome:.012,rim:"gap",rw:.007});for(let[b,y,_]of[["l_indL",1.02,.11],["l_brake",.9,.11],["l_tail",.78,.11],["l_rev",.68,.07]])h.lens(e,"rear",st(.765,y,.11,_,.012,3),b,{off:.01,dome:.006,rings:1});h.lens(e,"rear",st(.765,.855,.135,.46,.02,3),"dark",{off:.004,dome:0,rim:"gap",rw:.006});for(let b of[-.6,.5,1.6]){let y=h.P("side",b,2.2);e.mat("l_bar"+(v>0?2:1)).blob(.05,.075,.16,y.p[0]+.01,2.2,b,4,2)}}),h.lens(e,"front",it([[-.34,.7],[.34,.7],[.38,.88],[-.38,.88]],.04),"plastic",{off:.004,dome:0,rim:"p1",rw:.012}),!t){e.mat("gplastic");for(let v of[.74,.79,.84])e.strip(h.path("front",[[-.33,v],[.33,v]],.12,!1,.01),[[-.006,-.005],[.007,-.004],[.007,.004],[-.006,.005]])}h.decal(e,"front",U.w[23],.5,-.5,.955,1.085,{off:.004}),h.decal(e,"rear",U.w[23],-.46,.46,2.075,2.285,{off:.004});let x=[[-.02,-.12],[.055,-.115],[.08,-.07],[.082,.03],[.065,.08],[.03,.1],[-.02,.102]];if(Gt(e,h,"gplastic",.43,-1.96,x,O.bumpF),Gt(e,h,"gplastic",.43,1.84,x,O.bumpR,!0),_t(e,U.plateBus,0,.43,-2.535,0),_t(e,U.plateBus,0,.72,2.44,1),Ct(e,h,.6,.04,s+.07,1.6),Ct(e,h,-.04,-.62,s+.07,1.6),h.seam(e,"rear",[[-.8,.6],[-.8,2.05],[.8,2.05],[.8,.6],[-.8,.6]]),h.seam(e,"rear",[[0,.6],[0,2.05]]),!t)for(let v of[-1,1])e.mat("dark").box(.03,.16,.03,v*.06,1.05,2.455,.008);e.mat("orange").strip(h.path("rear",[[-.68,.56],[.68,.56]],.2,!1,.003),[[0,-.035],[.001,.035]]),e.mat("plastic").box(1.24,.05,.24,0,2.225,-1.12,.015),m([2.305,-1.12],.56,"l_bar1","l_bar2"),e.mat("white").box(.1,.11,.18,0,2.3,-1.12,.015),e.mat("white").cylX(.05,.3,0,2.27,-1.3,12,.01),e.mat("dash").blob(1.4,.3,.36,0,1.08,-1.86,6),yn(e);let g=e.def.seats[0];for(let v of[-1,1])Ue(e,v*Math.abs(g.x),g.y-.145,g.z,.5,"seatG",.6);t||(e.mat("white").box(.06,1.1,1.8,-.72,1.35,.9,.01),e.mat("orange").blob(.56,.1,1.8,.1,1,.95,6,3),e.mat("steel").strut([-.12,.55,.2],[-.12,.95,.2],.016,5).strut([.32,.55,1.7],[.32,.95,1.7],.016,5).strut([.42,.55,0],[.42,1.85,0],.01,5),e.mat("l_rev").blob(.1,.16,.05,.42,1.76,0,3,2),e.mat("white").blob(.4,.12,.28,.1,1.08,.25,4,3)),e.as(O.driver,()=>Mt(e,g.x,g.y-.04,g.z-.02,{uni:!0,hat:0})),e.as(O.paxA,()=>Mt(e,-g.x,g.y-.04,g.z,{v:.3,far:1,uni:!0})),e.as(O.paxB,()=>Mt(e,-.42,.98,.9,{v:.6,legs:0,far:1,yaw:-1.57,uni:!0}))}var Re=(e,t,n,i,s,r={})=>[[-1,t],[1,t],[-1,n],[1,n]].map(([o,a])=>({x:o*e,y:i,z:a,r:i,w:s,...r})),X=(e,t=1,n="#ffffff")=>({a:on(e),b:on(n),w:t}),we=(e,t,n=.6)=>({[O.dFL]:{p:[-e,n,t],a:[0,1,0],k:-1.12},[O.dFR]:{p:[e,n,t],a:[0,1,0],k:1.12}}),$t=(e,t,n,i,s,r=.185,o=-26,a=0)=>({wheel:{x:a,y:+(i-t).toFixed(3),z:+(s-n).toFixed(3),r,tilt:o}}),Qt=(e,t,n,i=26)=>({[O.wheel]:{p:[e,t,n],a:[0,Math.sin(i*Math.PI/180),Math.cos(i*Math.PI/180)],k:4.5}}),le=(e,t,n,i,s,r,o={})=>({head:[[-e,t,n],[e,t,n]],tail:[[-i,s,r],[i,s,r]],...o}),_h=(e,t,n,i)=>[[-.22,e],[.22,e],[-.22,t],[.22,t]].map(([s,r])=>({x:s,y:n,z:r,r:n,w:i,vx:0})),Mh=(e,t,n,i)=>({m:e,cg:.52,zc:.02,F:t,P:n,top:i,rev:2.5,br:8,mu:.92,muR:.96,hz:2,damp:.38,arb:.4,roll:1,steer:.58,rate:4.6,drive:"r",yawK:4,drag:.32,lean:.2,bump:.09,droop:.08,help:1.2}),Ks={oldtaxi:{name:{ar:"\u062A\u0627\u0643\u0633\u064A \u0623\u0628\u064A\u0636 \u0641\u064A \u0623\u0633\u0648\u062F",en:"Old black-and-white taxi"},price:38e3,cls:"taxi",mass:960,speed:120,plate:"taxi",weight:1,park:.5,len:4.18,wid:1.62,h:1.62,bodyH:1.43,build:e=>fh(e),wheels:Re(.665,-1.39,1.035,.295,.165),seats:[{x:-.367,y:.46,z:-.16},{x:.367,y:.46,z:-.16},{x:-.34,y:.47,z:.68},{x:.34,y:.47,z:.68}],...$t(-.367,.46,-.16,.845,-.4),paints:[X("#121214",1,"#ebe7da")],dirt:[.35,.95],wear:[.35,.95],ph:{m:960,cg:.52,zc:-.12,F:4300,P:47e3,top:33.4,mu:.9,muR:.9,hz:1.35,damp:.3,arb:.22,roll:.3,steer:.62,drive:"r",lean:1.35},parts:{...we(.8,-.83),...Qt(-.367,.845,-.4),[O.arms]:{p:[-.367,.877,-.31],a:[0,.43,.9],k:1}},lamps:le(.592,.635,-2.09,.595,.665,2.06),smoke:[0,.9,-1.45],pax:e=>e<.35?0:e<.7?1:e<.9?2:3},whitetaxi:{name:{ar:"\u062A\u0627\u0643\u0633\u064A \u0623\u0628\u064A\u0636",en:"White taxi"},price:95e3,cls:"taxi",mass:1080,speed:160,plate:"taxi",weight:1.7,park:.4,len:4.28,wid:1.69,h:1.63,bodyH:1.44,build:e=>w0(e),wheels:Re(.725,-1.31,1.215,.295,.185),seats:[{x:-.372,y:.46,z:-.16},{x:.372,y:.46,z:-.16},{x:-.34,y:.47,z:.86},{x:.34,y:.47,z:.86}],...$t(-.372,.46,-.16,.855,-.46),paints:[X("#e9e7e0",1)],dirt:[.15,.7],wear:[.05,.5],ph:{m:1080,cg:.5,zc:-.12,F:5400,P:66e3,top:44,mu:1,muR:1.03,hz:1.6,arb:.35,roll:.45,drive:"f"},parts:{...we(.83,-.79),...Qt(-.372,.855,-.46)},lamps:le(.6,.65,-2.08,.62,.8,2.08),smoke:[0,.95,-1.5],pax:e=>e<.35?0:e<.7?1:e<.9?2:3},microbus:{name:{ar:"\u0645\u064A\u0643\u0631\u0648\u0628\u0627\u0635",en:"Microbus"},price:12e4,cls:"microbus",mass:1550,speed:135,plate:"bus",weight:1.6,park:.35,len:4.86,wid:1.69,h:2.16,bodyH:1.98,build:e=>uu(e),wheels:Re(.725,-1.36,1.23,.315,.19),...$t(-.4,.8,-1.3,1.13,-1.7,.205,-52),seats:[{x:-.4,y:.8,z:-1.3},{x:.36,y:.8,z:-1.3},{x:-.16,y:.78,z:-.42},{x:-.16,y:.78,z:.36},{x:-.16,y:.78,z:1.14}],paints:[X("#e8e5dc",3,"#1c4f9c"),X("#e8e5dc",3,"#b5231c"),X("#e8e5dc",1.5,"#1f7a46"),X("#dfe3e6",1,"#d2761c")],dirt:[.3,.95],wear:[.2,.8],doorsOpen:[0,0,1,0],pax:e=>6+(e>.3?1:0),ph:{m:1650,cg:.74,zc:-.05,F:6200,P:68e3,top:37.5,mu:.88,muR:.92,hz:1.4,damp:.34,arb:.3,roll:.26,steer:.66,drive:"r",lean:1.5,yawK:2.2},parts:{...we(.82,-2,.8),[O.slide]:{p:[.85,1,-.34],a:[0,0,1],k:.98,slide:1},...Qt(-.4,1.13,-1.7,52),[O.paxC]:{p:[.8,.44,-.38],a:[0,0,1],k:1}},lamps:le(.6,.735,-2.33,.715,.845,2.36),smoke:[.2,.9,-2.2]},sedan80:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0645\u0644\u0627\u0643\u064A \u0642\u062F\u064A\u0645\u0629",en:"Old family sedan"},price:45e3,pax:e=>e<.45?0:1,cls:"car",mass:950,speed:135,plate:"private",weight:1,park:1.6,len:4.18,wid:1.62,h:1.43,build:e=>fh(e,{taxi:!1,seatM:"seatG",wr:5}),wheels:Re(.665,-1.39,1.035,.295,.165),seats:[{x:-.367,y:.46,z:-.16},{x:.367,y:.46,z:-.16},{x:-.34,y:.47,z:.68},{x:.34,y:.47,z:.68}],...$t(-.367,.46,-.16,.845,-.4),paints:[X("#8f1d18",2),X("#d9d2bd",3),X("#2d5a86",2),X("#4d6b46",1),X("#b98a3a",1.2),X("#6f7478",1.5),X("#7fa3b5",1.2)],dirt:[.2,.9],wear:[.2,.95],odd:.28,ph:{m:950,cg:.52,zc:-.12,F:4400,P:5e4,top:37.5,mu:.9,muR:.9,hz:1.4,damp:.32,arb:.24,roll:.32,steer:.62,drive:"r",lean:1.3},parts:{...we(.8,-.83),...Qt(-.367,.845,-.4)},lamps:le(.592,.635,-2.09,.595,.665,2.06),smoke:[0,.9,-1.45]},sedan00:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0645\u0644\u0627\u0643\u064A",en:"Common sedan"},price:11e4,pax:e=>e<.55?0:1,cls:"car",mass:1100,speed:175,plate:"private",weight:2.4,park:3,len:4.28,wid:1.69,h:1.44,build:e=>w0(e,{taxi:!1,wheel:"alloy",wr:6}),wheels:Re(.725,-1.31,1.215,.295,.185),seats:[{x:-.372,y:.46,z:-.16},{x:.372,y:.46,z:-.16},{x:-.34,y:.47,z:.86},{x:.34,y:.47,z:.86}],...$t(-.372,.46,-.16,.855,-.46),paints:[X("#a9adb0",3),X("#1b1d20",2),X("#e6e4dd",2),X("#7c1a1c",1.4),X("#23456e",1.4),X("#9a8b6c",1.2),X("#4d5358",1.6)],dirt:[.1,.75],wear:[0,.5],odd:.06,ph:{m:1100,cg:.48,zc:-.1,F:6200,P:82e3,top:48.6,mu:1.04,muR:1.07,hz:1.7,arb:.4,roll:.5,drive:"f"},parts:{...we(.83,-.79),...Qt(-.372,.855,-.46)},lamps:le(.6,.65,-2.08,.62,.8,2.08),smoke:[0,.95,-1.5]},police:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0634\u0631\u0637\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",en:"Traffic police car"},price:0,cls:"police",mass:1100,speed:175,plate:"police",weight:0,park:0,len:4.28,wid:1.69,h:1.56,bodyH:1.44,build:e=>w0(e,{taxi:!1,police:!0}),wheels:Re(.725,-1.31,1.215,.295,.185),seats:[{x:-.372,y:.46,z:-.16},{x:.372,y:.46,z:-.16},{x:-.34,y:.47,z:.86},{x:.34,y:.47,z:.86}],...$t(-.372,.46,-.16,.855,-.46),paints:[X("#eceae4",1,"#1b3f8f")],dirt:[.08,.35],wear:[0,.2],ph:{m:1100,cg:.48,zc:-.1,F:6900,P:98e3,top:51,mu:1.08,muR:1.12,hz:1.7,arb:.4,roll:.5,drive:"f"},parts:{...we(.83,-.79),...Qt(-.372,.855,-.46)},lamps:le(.6,.65,-2.08,.62,.8,2.08,{bar:[.31,1.52,.06]}),smoke:[0,.95,-1.5]},estate:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0633\u0628\u0639\u0629 \u0631\u0627\u0643\u0628",en:"Seven-seat estate"},price:7e4,pax:e=>e<.25?0:e<.6?1:3,cls:"car",mass:1300,speed:145,plate:"private",weight:.8,park:.7,len:4.88,wid:1.69,h:1.95,bodyH:1.55,build:e=>mu(e),wheels:Re(.71,-1.52,1.38,.325,.18),...$t(-.38,.5,-.26,.885,-.5),seats:[{x:-.38,y:.5,z:-.26},{x:.38,y:.5,z:-.26},{x:-.36,y:.43,z:.72},{x:.36,y:.43,z:.72},{x:-.34,y:.48,z:1.52},{x:.34,y:.48,z:1.52}],paints:[X("#e4dfd0",3),X("#9fb4bd",1.2),X("#c9b27c",1.4),X("#5d7787",1),X("#8c2a20",.8)],dirt:[.3,.95],wear:[.2,.8],odd:.12,ph:{m:1380,cg:.58,zc:0,F:5600,P:62e3,top:40.3,mu:.9,muR:.92,hz:1.3,damp:.32,arb:.28,roll:.34,steer:.62,drive:"r",lean:1.3},parts:{...we(.82,-.94),...Qt(-.38,.885,-.5)},lamps:le(.6,.66,-2.42,.715,.74,2.41),smoke:[0,.95,-1.7]},dababa:{name:{ar:"\u062F\u0628\u0627\u0628\u0629 \u0646\u0642\u0644",en:"Dababa pick-up"},price:88e3,cls:"truck",mass:1450,speed:130,plate:"truck",weight:1.1,park:.8,len:4.86,wid:1.66,h:1.9,bodyH:1.6,build:e=>A0(e),wheels:Re(.7,-1.47,1.3,.335,.19),...$t(-.37,.56,-.1,.935,-.35),seats:[{x:-.37,y:.56,z:-.1},{x:.37,y:.56,z:-.1}],paints:[X("#e6e2d6",3,"#b5231c"),X("#2a5f9e",1.5,"#e6e2d6"),X("#a3241c",1.2,"#e8c33a"),X("#d9a521",.8,"#1f7a46")],dirt:[.35,.95],wear:[.25,.85],ph:{m:1500,cg:.6,zc:-.15,F:6400,P:64e3,top:36.1,mu:.9,muR:.86,hz:1.7,damp:.32,arb:.3,roll:.34,steer:.62,drive:"r",lean:1.1},parts:{...we(.81,-.86,.7),...Qt(-.37,.935,-.35)},lamps:le(.575,.705,-2.4,.725,.735,2.4),smoke:[0,1,-1.7]},tuktuk:{name:{ar:"\u062A\u0648\u0643 \u062A\u0648\u0643",en:"Tuk-tuk"},price:32e3,pax:e=>e<.3?0:e<.7?1:3,cls:"tuktuk",mass:390,speed:70,plate:"none",weight:1,park:0,len:2.65,wid:1.3,h:1.71,build:e=>yu(e),wheels:[{x:0,y:.215,z:-.98,r:.215,w:.1,fork:1},{x:-.55,y:.215,z:.86,r:.215,w:.11,steer:0},{x:.55,y:.215,z:.86,r:.215,w:.11,steer:0}],pose:"tuk",wheel:{y:.34,z:-.43,r:.3,tilt:-20},seats:[{x:0,y:.73,z:-.14},{x:-.26,y:.73,z:.74},{x:.27,y:.73,z:.74}],paints:[X("#101113",3,"#e2ab18"),X("#101113",1,"#c22a1c"),X("#123c7a",.7,"#e2ab18")],dirt:[.2,.8],wear:[.1,.6],neon:1,ph:{m:430,cg:.5,zc:.2,F:1700,P:9500,top:19.6,rev:4,br:7.5,mu:.86,muR:.92,hz:1.7,damp:.3,arb:.25,roll:.3,steer:.72,rate:4.4,drive:"r",lean:1.7,yawK:3.2,drag:.5,bump:.09,droop:.08},parts:{[O.fork]:{p:[0,.62,-.86],a:[0,.93,.36],k:1}},lamps:{head:[[0,.665,-1.26]],tail:[[-.5,.6,1.31],[.5,.6,1.31]]},smoke:[0,.5,1.2]},scooter:{name:{ar:"\u0633\u0643\u0648\u062A\u0631 \u062A\u0648\u0635\u064A\u0644",en:"Delivery scooter"},price:28e3,cls:"scooter",bike:1,mass:120,speed:85,plate:"private",weight:1.1,park:.5,len:1.9,wid:.74,h:1.62,build:e=>du(e),wheels:_h(-.66,.62,.235,.1),barX:.31,barY:.21,barZ:-.55,footY:-.46,footZ:-.33,wheel:{y:.21,z:-.55,r:.3,tilt:-10},seats:[{x:0,y:.79,z:.16}],paints:[X("#c4281c",2),X("#1d4f9a",1.5),X("#16181b",1.5),X("#e6e2d6",1),X("#d8a21e",.7)],dirt:[.1,.7],wear:[.05,.6],ph:Mh(165,1050,6400,23.6),parts:{[O.fork]:{p:[0,.95,-.52],a:[0,.97,.24],k:1}},lamps:{head:[[0,.955,-.62]],tail:[[0,.635,.9]]},smoke:[0,.4,.5]},bus:{name:{ar:"\u0623\u062A\u0648\u0628\u064A\u0633 \u0639\u0627\u0645",en:"Public bus"},price:9e5,cls:"bus",mass:10500,speed:78,plate:"bus",weight:.75,park:0,pace:.8,len:11,wid:2.5,h:3.05,build:e=>_u(e),wheels:[[-1.04,-2.75],[1.04,-2.75],[-1.04,2.95],[1.04,2.95]].map(([e,t],n)=>({x:e,y:.5,z:t,r:.5,w:.27,twin:n>1?1:0})),...$t(-.72,1.34,-4.32,1.7,-4.83,.245,-58),seats:[{x:-.72,y:1.34,z:-4.32},{x:.72,y:1.33,z:-1.5}],paints:[X("#e9e5da",3,"#b3211a"),X("#e9e5da",1.2,"#1f5aa6"),X("#e4e2d8",.7,"#1f7a46")],dirt:[.45,.95],wear:[.3,.85],pax:e=>3,cabinLight:1,ph:{m:10500,cg:1.05,zc:.25,F:25e3,P:15e4,top:21.7,rev:4,br:6.4,mu:.8,muR:.86,hz:1.25,damp:.4,arb:.5,roll:.42,steer:.78,rate:1.7,drive:"r",lean:.9,drag:3,bump:.14,droop:.12,yawK:2},parts:{...Qt(-.72,1.7,-4.83,58)},lamps:le(.92,.82,-5.48,1,.84,5.48),smoke:[.6,.9,5.3]},launch:{name:{ar:"\u0644\u0646\u0634",en:"Motor launch"},price:15e4,cls:"boat",boat:1,mass:1400,speed:40,plate:"none",weight:0,park:0,len:5.9,wid:2.1,h:2.35,build:e=>Au(e),wheels:[],pose:"boat",...$t(-.32,.62,-.42,.88,-.86,.17,-30),seats:[{x:-.32,y:.62,z:-.42},{x:-.68,y:.45,z:.8},{x:.68,y:.45,z:.8}],paints:[X("#1f5aa6",1,"#eeeae0"),X("#b3211a",1,"#eeeae0"),X("#1f7a46",1,"#efe6c8"),X("#e8e2d2",1,"#2b8fb8")],dirt:[.1,.5],wear:[.2,.7],neon:1,pax:e=>e<.3?0:e<.7?1:3,ph:{m:1400,F:5400,top:11.2,steer:.85,plane:.075,sway:1},parts:{...Qt(-.32,.88,-.86,30),[O.fork]:{p:[0,.6,2.7],a:[0,1,0],k:-1}},lamps:{head:[[0,1.08,-2.8]],tail:[[0,2.3,2.1]]}},motorbike:{name:{ar:"\u0645\u0648\u062A\u0648\u0633\u064A\u0643\u0644",en:"Light motorbike"},price:24e3,cls:"scooter",bike:1,mass:130,speed:95,plate:"private",weight:.9,park:.5,len:2.04,wid:.78,h:1.66,build:e=>uh(e),wheels:_h(-.66,.64,.305,.09),barX:.33,barY:.21,barZ:-.46,footY:-.49,footZ:-.13,wheel:{y:.21,z:-.46,r:.3,tilt:-10},seats:[{x:0,y:.82,z:.2}],paints:[X("#a3180f",2),X("#15171a",2),X("#1d3f8a",1.4)],dirt:[.3,.9],wear:[.2,.8],ph:Mh(170,1250,8200,26.4),parts:{[O.fork]:{p:[0,.85,-.42],a:[0,.92,.39],k:1}},lamps:{head:[[0,.84,-.6]],tail:[[0,.7,.92]]},smoke:[0,.5,.1]},policebike:{name:{ar:"\u0645\u0648\u062A\u0648\u0633\u064A\u0643\u0644 \u0645\u0631\u0648\u0631",en:"Police motorbike"},price:0,cls:"police",bike:1,mass:190,speed:130,plate:"police",weight:0,park:0,len:2.04,wid:.8,h:1.7,build:e=>uh(e,{police:!0}),wheels:_h(-.66,.64,.305,.09),barX:.33,barY:.21,barZ:-.46,footY:-.49,footZ:-.13,wheel:{y:.21,z:-.46,r:.3,tilt:-10},seats:[{x:0,y:.82,z:.2}],paints:[X("#eceae4",1)],dirt:[.05,.3],wear:[0,.2],ph:Mh(230,2400,24e3,37),parts:{[O.fork]:{p:[0,.85,-.42],a:[0,.92,.39],k:1}},lamps:{head:[[0,.84,-.6]],tail:[[0,.7,.92]],bar:[.2,1,-.56]},smoke:[0,.5,.1]},minivan:{name:{ar:"\u0641\u0627\u0646 \u0635\u063A\u064A\u0631",en:"Small van"},price:62e3,cls:"van",mass:820,speed:110,plate:"private",weight:1.1,park:1,len:3.36,wid:1.4,h:1.79,build:e=>Su(e),wheels:Re(.6,-1,.84,.265,.145),...$t(-.32,.72,-.84,1.03,-1.17,.18,-50),seats:[{x:-.32,y:.72,z:-.84},{x:.32,y:.72,z:-.84},{x:-.28,y:.64,z:.12},{x:.28,y:.64,z:.12}],paints:[X("#e9e6dc",4),X("#9fb4c4",1),X("#c9b27c",.7),X("#2f6a8f",.8)],dirt:[.25,.9],wear:[.15,.8],pax:e=>e<.4?0:e<.7?1:3,exitZ:-.95,ph:{m:900,cg:.66,zc:-.05,F:3300,P:31e3,top:30.6,mu:.86,muR:.9,hz:1.6,damp:.34,arb:.3,roll:.36,steer:.68,drive:"r",lean:1.4},parts:{...we(.68,-1.42,.8),[O.slide]:{p:[.7,1,-.17],a:[0,0,1],k:.74,slide:1},...Qt(-.32,1.03,-1.17,50)},lamps:le(.47,.68,-1.66,.605,.7,1.64),smoke:[0,.6,-.6]},minibus:{name:{ar:"\u0645\u064A\u0646\u064A \u0628\u0627\u0635",en:"Minibus"},price:42e4,cls:"bus",mass:4200,speed:98,plate:"bus",weight:.6,park:0,pace:.9,len:7.05,wid:2.1,h:2.65,build:e=>Mu(e),wheels:[[-.88,-2.05],[.88,-2.05],[-.88,1.72],[.88,1.72]].map(([e,t],n)=>({x:e,y:.385,z:t,r:.385,w:.215,twin:n>1?1:0})),...$t(-.6,1.12,-2.55,1.47,-3.03,.22,-54),exitZ:-.93,seats:[{x:-.6,y:1.12,z:-2.55},{x:.6,y:1.17,z:.2}],paints:[X("#eceae0",2,"#1f7a46"),X("#eceae0",1.4,"#1f5aa6"),X("#eceae0",1,"#d2761c")],dirt:[.3,.9],wear:[.2,.75],pax:e=>3,cabinLight:1,ph:{m:4300,cg:.92,zc:.15,F:14500,P:96e3,top:27.2,rev:5,br:7.2,mu:.84,muR:.9,hz:1.35,damp:.4,arb:.45,roll:.4,steer:.74,rate:2.2,drive:"r",lean:1.1,drag:1.6,bump:.12,droop:.11},parts:{...Qt(-.6,1.47,-3.03,54)},lamps:le(.72,.79,-3.52,.82,.84,3.5),smoke:[.5,.8,3.3]},felucca:{name:{ar:"\u0641\u0644\u0648\u0643\u0629",en:"Felucca"},price:9e4,cls:"boat",boat:1,sailor:1,mass:2500,speed:16,plate:"none",weight:0,park:0,len:8.6,wid:2.75,h:9.8,build:e=>Eu(e),wheels:[],pose:"boat",wheel:{x:.05,y:.36,z:-.12,r:.1,tilt:0},seats:[{x:0,y:.6,z:3.35},{x:-.95,y:.55,z:.6},{x:.95,y:.55,z:.9}],paints:[X("#eee9dc",2,"#1f7ab0"),X("#eee9dc",1.4,"#b3211a"),X("#2b8fb8",1,"#eee9dc"),X("#1f7a46",.8,"#efe6c8")],dirt:[.05,.4],wear:[.2,.7],pax:e=>e<.3?0:1,ph:{m:2500,F:1700,top:4.6,steer:.5,plane:0,sway:.55},parts:{[O.sail]:{p:[0,0,-1.15],a:[0,1,0],k:.8},[O.fork]:{p:[0,.3,4.1],a:[0,1,0],k:-.8}},lamps:{soft:1,head:[[.12,2.2,-.95]],tail:[]}},partyboat:{name:{ar:"\u0645\u0631\u0643\u0628 \u0623\u0645\u064A\u0631\u0629 \u0627\u0644\u0646\u064A\u0644",en:"Party boat"},price:12e5,cls:"boat",boat:1,mass:22e3,speed:20,plate:"none",weight:0,park:0,len:13.5,wid:4.1,h:5.2,build:e=>Ru(e),wheels:[],pose:"boat",...$t(0,3.5,-2.1,3.86,-2.62,.22,-30),seats:[{x:0,y:3.5,z:-2.1},{x:1,y:1,z:0}],paints:[X("#eeeae0",1,"#c0156a"),X("#eeeae0",1,"#1f5aa6")],dirt:[0,.3],wear:[0,.3],neon:1,pax:e=>1,ph:{m:22e3,F:24e3,top:5.6,steer:.32,plane:0,sway:.3},parts:{...Qt(0,3.86,-2.62,30)},lamps:{head:[[0,1.5,-6.9]],tail:[[0,1.2,6.4]]}},donkeycart:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0643\u0627\u0631\u0648 \u062E\u0636\u0627\u0631",en:"Vegetable cart"},price:9e3,cls:"cart",animal:1,tough:1,pose:"cart",gait:1.55,mass:380,speed:14,plate:"none",weight:.35,park:0,pace:.42,len:4.15,wid:1.55,h:2.12,build:e=>Pu(e),wheels:[{x:-.28,y:.335,z:-1,r:.335,w:.1},{x:.28,y:.335,z:-1,r:.335,w:.1},{x:-.7,y:.335,z:.95,r:.335,w:.15},{x:.7,y:.335,z:.95,r:.335,w:.15}],seats:[{x:-.22,y:.78,z:.08}],exitZ:-.2,paints:[X("#1f6f8f",1.4),X("#b5231c",1.2),X("#2f7a46",1),X("#d9a521",1)],dirt:[.2,.7],wear:[.3,.8],ph:{m:420,cg:.62,zc:.1,F:1e3,P:2600,top:4.4,rev:1.2,br:4.5,mu:.85,muR:.9,hz:2.2,damp:.4,arb:.5,roll:.7,steer:.62,rate:2.2,drive:"f",yawK:3,drag:2},parts:vh(-1.02,1,0),lamps:{head:[],tail:[]}},hantour:{name:{ar:"\u062D\u0646\u0637\u0648\u0631",en:"Hantour carriage"},price:4e4,cls:"cart",animal:1,tough:1,pose:"cart",gait:2.3,mass:620,speed:22,plate:"none",weight:.15,park:0,pace:.55,len:5.05,wid:1.62,h:2.18,build:e=>Iu(e),wheels:[{x:-.7,y:.38,z:.3,r:.38,w:.06},{x:.7,y:.38,z:.3,r:.38,w:.06},{x:-.7,y:.5,z:1.62,r:.5,w:.06},{x:.7,y:.5,z:1.62,r:.5,w:.06}],seats:[{x:0,y:1.3,z:.28},{x:-.24,y:1.06,z:1.36},{x:.24,y:1.06,z:1.36}],paints:[X("#141214",2),X("#4a1114",1.4),X("#1d2f52",1)],dirt:[0,.3],wear:[0,.3],pax:e=>e<.35?0:3,ph:{m:700,cg:.8,zc:.4,F:1700,P:6500,top:6.6,rev:1.2,br:4.5,mu:.85,muR:.9,hz:1.7,damp:.36,arb:.5,roll:.7,steer:.6,rate:2.2,drive:"f",yawK:3,drag:2},parts:vh(-1.28,1.32,1),lamps:{soft:1,head:[[-.6,1.17,.08],[.6,1.17,.08]],tail:[]}},compact:{name:{ar:"\u0647\u0627\u062A\u0634\u0628\u0627\u0643 \u0635\u063A\u064A\u0631\u0629",en:"Compact hatchback"},price:21e4,cls:"car",mass:1080,speed:185,plate:"private",weight:1.8,park:2.4,len:4,wid:1.72,h:1.5,build:e=>Nu(e),wheels:Re(.745,-1.22,1.3,.305,.195),...$t(-.38,.5,-.18,.915,-.5),seats:[{x:-.38,y:.5,z:-.18},{x:.38,y:.5,z:-.18},{x:-.34,y:.52,z:.92},{x:.34,y:.52,z:.92}],paints:[X("#b7bbbe",2),X("#e8e7e2",2),X("#a11c1f",1.6),X("#1d1f22",1.4),X("#1f4f8f",1.2),X("#5b6166",1.4),X("#c4a23a",.5)],dirt:[.05,.6],wear:[0,.3],pax:e=>e<.6?0:1,ph:{m:1080,cg:.5,zc:-.08,F:6400,P:88e3,top:51,mu:1.08,muR:1.12,hz:1.8,arb:.45,roll:.52,drive:"f"},parts:{...we(.84,-.8),...Qt(-.38,.915,-.5)},lamps:le(.62,.75,-1.88,.64,.92,1.88),smoke:[0,1,-1.4]},suv:{name:{ar:"\u062C\u064A\u0628 \u0639\u0627\u0626\u0644\u064A",en:"Modern SUV"},price:48e4,cls:"car",mass:1650,speed:195,plate:"private",weight:1.2,park:1.6,len:4.6,wid:1.88,h:1.77,build:e=>Du(e),wheels:Re(.8,-1.36,1.34,.365,.235),...$t(-.41,.7,-.2,1.1,-.52),seats:[{x:-.41,y:.7,z:-.2},{x:.41,y:.7,z:-.2},{x:-.36,y:.72,z:.95},{x:.36,y:.72,z:.95}],paints:[X("#16181a",2.4),X("#e6e5e0",2),X("#8f9498",1.6),X("#3a4148",1.2),X("#5a1c1e",.8),X("#2d3a30",.7)],dirt:[0,.5],wear:[0,.2],pax:e=>e<.5?0:1,ph:{m:1680,cg:.66,zc:-.05,F:9800,P:135e3,top:54,mu:1.05,muR:1.08,hz:1.6,arb:.5,roll:.5,drive:"a"},parts:{...we(.91,-.84,.8),...Qt(-.41,1.1,-.52)},lamps:le(.7,.89,-2.18,.74,1,2.18),smoke:[0,1.15,-1.6]},limousine:{name:{ar:"\u0644\u064A\u0645\u0648\u0632\u064A\u0646 \u0627\u0644\u0633\u062A\u064A\u0646\u0627\u062A",en:"Sixties limousine"},price:65e4,cls:"car",mass:1950,speed:165,plate:"private",weight:.06,park:.08,len:5.62,wid:1.96,h:1.5,build:e=>Fu(e),wheels:Re(.83,-1.72,1.52,.355,.2),...$t(-.42,.5,-.3,.905,-.6,.21),seats:[{x:-.42,y:.5,z:-.3},{x:.42,y:.5,z:-.3},{x:-.4,y:.5,z:1},{x:.4,y:.5,z:1}],paints:[X("#0c0c0e",3),X("#5a0f16",1),X("#e8e0cc",.8),X("#173a3a",.8)],dirt:[0,.06],wear:[0,0],pax:e=>e<.4?0:2,ph:{m:2e3,cg:.54,zc:-.05,F:8200,P:125e3,top:46,mu:.9,muR:.92,hz:1.15,damp:.3,arb:.25,roll:.36,steer:.6,rate:2.6,drive:"r",lean:1.7},parts:{...we(.95,-.98),...Qt(-.42,.905,-.6)},lamps:le(.7,.665,-2.77,.84,.8,2.76),smoke:[0,.95,-1.9]},pickup:{name:{ar:"\u0631\u0628\u0639 \u0646\u0642\u0644",en:"Old pick-up"},price:64e3,cls:"truck",mass:1250,speed:135,plate:"truck",weight:.8,park:.8,len:4.8,wid:1.69,h:1.62,build:e=>vu(e),wheels:Re(.71,-1.47,1.38,.325,.18),...$t(-.38,.51,-.2,.885,-.45),seats:[{x:-.38,y:.51,z:-.2},{x:.38,y:.51,z:-.2}],paints:[X("#dcd6c4",2),X("#7fa3b5",1.4),X("#b98a3a",1),X("#8c2a20",1),X("#4d6b46",.8)],dirt:[.35,.95],wear:[.3,.95],odd:.25,pax:e=>e<.5?0:1,ph:{m:1300,cg:.55,zc:-.12,F:5200,P:56e3,top:37.5,mu:.88,muR:.85,hz:1.45,damp:.32,arb:.26,roll:.34,steer:.62,drive:"r",lean:1.2},parts:{...we(.82,-.89),...Qt(-.38,.885,-.45)},lamps:le(.6,.66,-2.37,.73,.71,2.38),smoke:[0,.95,-1.6]},watertruck:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0645\u064A\u0627\u0647",en:"Water truck"},price:26e4,cls:"truck",mass:6800,speed:82,plate:"truck",weight:.3,park:0,pace:.8,len:6.62,wid:2.12,h:2.55,build:e=>bu(e),wheels:[[-.86,-2.35],[.86,-2.35],[-.86,1.55],[.86,1.55]].map(([e,t],n)=>({x:e,y:.46,z:t,r:.46,w:.25,twin:n>1?1:0})),...$t(-.52,1.2,-2.05,1.54,-2.52,.22,-52),seats:[{x:-.52,y:1.2,z:-2.05},{x:.42,y:1.2,z:-2.05}],paints:[X("#2a6fae",2,"#e8e6dc"),X("#e8e6dc",1,"#1f7a46"),X("#c9962e",1,"#e8e6dc")],dirt:[.4,.95],wear:[.3,.9],pax:e=>e<.5?0:1,ph:{m:6900,cg:1,zc:.1,F:19e3,P:12e4,top:22.8,rev:4,br:6.6,mu:.82,muR:.86,hz:1.35,damp:.4,arb:.5,roll:.42,steer:.72,rate:1.9,drive:"r",lean:.9,drag:2.4,bump:.13,droop:.11,yawK:2},parts:{...we(1.01,-3.1,1),...Qt(-.52,1.54,-2.52,52)},lamps:le(.64,1.02,-3.28,.86,.82,3.3),smoke:[.4,.8,-2.9]},zalamokka:{name:{ar:"\u0632\u0644\u0645\u0643\u0629",en:"Zalamokka saloon"},price:85e3,cls:"car",snd:"old",horns:["dual","old"],radio:[2,0],mass:1390,speed:162,plate:"private",weight:1.1,park:1.4,len:4.74,wid:1.79,h:1.45,build:e=>zu(e),wheels:Re(.745,-1.47,1.325,.315,.175),...$t(-.4,.475,-.22,.87,-.49,.2),seats:[{x:-.4,y:.475,z:-.22},{x:.4,y:.475,z:-.22},{x:-.36,y:.48,z:.84},{x:.36,y:.48,z:.84}],paints:[X("#d9cda8",3),X("#1f3d2c",2),X("#5a121c",2),X("#e6e1d3",1),X("#8ba3b3",.8),X("#7a5a34",.7)],dirt:[.05,.7],wear:[.05,.6],pax:e=>e<.4?0:e<.8?1:3,ph:{m:1400,cg:.54,zc:-.08,F:6200,P:8e4,top:45,mu:.92,muR:.94,hz:1.3,damp:.32,arb:.28,roll:.36,steer:.62,drive:"r",lean:1.35},parts:{...we(.88,-.86),...Qt(-.4,.87,-.49)},lamps:le(.6,.705,-2.3,.66,.705,2.34),smoke:[0,.95,-1.6]},shabah:{name:{ar:"\u0627\u0644\u0634\u0628\u062D",en:"The Ghost"},price:42e4,cls:"car",snd:"suv",horns:["suv","dual"],radio:[3,1],mass:1960,speed:215,plate:"private",weight:.45,park:.6,len:5.16,wid:1.89,h:1.5,build:e=>yh(e),wheels:Re(.79,-1.58,1.46,.335,.215),...$t(-.42,.5,-.24,.93,-.56,.2),seats:[{x:-.42,y:.5,z:-.24},{x:.42,y:.5,z:-.24},{x:-.4,y:.5,z:1.1},{x:.4,y:.5,z:1.1}],paints:[X("#08080a",3,"#17181b"),X("#a6abb0",2,"#7f858b"),X("#141d33",.7,"#1f2839"),X("#e8e7e2",.5,"#c9c8c2")],dirt:[0,.22],wear:[0,.12],pax:e=>e<.4?0:e<.7?1:2,ph:{m:1980,cg:.53,zc:-.05,F:10500,P:172e3,top:59,mu:1.02,muR:1.05,hz:1.4,damp:.36,arb:.42,roll:.46,drive:"r",lean:1.15},parts:{...we(.93,-.9),...Qt(-.42,.93,-.56)},lamps:le(.64,.72,-2.47,.64,.8,2.53),smoke:[0,1,-1.7]},bouma:{name:{ar:"\u0627\u0644\u0628\u0648\u0645\u0629",en:"The Owl"},price:145e3,cls:"car",snd:"car",horns:["small","dual"],radio:[0,3,1],mass:1120,speed:178,plate:"private",weight:1.7,park:2.2,len:4.5,wid:1.7,h:1.6,bodyH:1.45,build:e=>Ou(e),wheels:Re(.73,-1.32,1.28,.305,.185),...$t(-.378,.48,-.17,.885,-.48),seats:[{x:-.378,y:.48,z:-.17},{x:.378,y:.48,z:-.17},{x:-.34,y:.49,z:.9},{x:.34,y:.49,z:.9}],paints:[X("#e9e8e3",3),X("#aeb2b5",3),X("#23262a",1),X("#c9b98f",.8),X("#7c1a1c",.6)],dirt:[.1,.7],wear:[0,.4],odd:.05,pax:e=>e<.3?0:e<.65?2:e<.85?1:3,ph:{m:1130,cg:.5,zc:-.1,F:6300,P:85e3,top:49.5,mu:1.04,muR:1.07,hz:1.7,arb:.4,roll:.5,drive:"f"},parts:{...we(.84,-.8),...Qt(-.378,.885,-.48)},lamps:le(.62,.715,-2.1,.62,.865,2.12),smoke:[0,.95,-1.55]},trocycle:{name:{ar:"\u062A\u0631\u0648\u0633\u064A\u0643\u0644",en:"Cargo tricycle"},price:42e3,cls:"truck",snd:"two",horns:["thin","bike"],radio:[1],mass:560,speed:56,plate:"private",weight:.9,park:.5,pace:.85,len:3.36,wid:1.32,h:1.78,build:e=>Gu(e),wheels:[{x:0,y:.29,z:-1.22,r:.29,w:.095,fork:1},{x:-.53,y:.29,z:.95,r:.29,w:.13,steer:0},{x:.53,y:.29,z:.95,r:.29,w:.13,steer:0}],pose:"bike",barX:.34,barY:.235,barZ:-.48,footY:-.48,footZ:-.2,wheel:{y:.235,z:-.48,r:.34,tilt:-10},seats:[{x:0,y:.83,z:-.2}],exitZ:-.3,load:e=>1<<(e*2.999|0),paints:[X("#b5231c",2,"#e2ab18"),X("#1d4f9a",2,"#e2ab18"),X("#1f7a46",1,"#e6e2d6")],dirt:[.3,.9],wear:[.2,.8],ph:{m:580,cg:.58,zc:.28,F:2100,P:9500,top:15.6,rev:3.5,br:7,mu:.84,muR:.9,hz:1.7,damp:.28,arb:.22,roll:.3,steer:.7,rate:4,drive:"r",lean:1.9,yawK:3,drag:.6,bump:.09,droop:.08},parts:{[O.fork]:{p:[0,.92,-.93],a:[0,.92,.39],k:1},[O.paxA]:{p:[0,.62,.95],a:[0,0,0],k:1},[O.paxB]:{p:[0,.62,.95],a:[0,0,0],k:1},[O.paxC]:{p:[0,.62,.95],a:[0,0,0],k:1}},lamps:{head:[[0,.92,-1.13]],tail:[[-.52,.56,1.8],[.52,.56,1.8]]},smoke:[0,.5,-.4]},lorry:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0646\u0642\u0644 \u0645\u0632\u0648\u0651\u0642\u0629",en:"Painted lorry"},price:46e4,cls:"truck",snd:"bus",horns:["truck","air"],radio:[0,1],mass:9800,speed:77,plate:"truck",weight:.55,park:0,pace:.72,len:8.36,wid:2.44,h:3.44,build:e=>Vu(e),wheels:[[-.98,-3],[.98,-3],[-.95,1.95],[.95,1.95]].map(([e,t],n)=>({x:e,y:.5,z:t,r:.5,w:.27,twin:n>1?1:0})),...$t(-.52,1.48,-1.42,1.83,-1.92,.235,-50),seats:[{x:-.52,y:1.48,z:-1.42},{x:.5,y:1.48,z:-1.42}],paints:[X("#c9281c",2,"#e2ab18"),X("#1c6fae",2,"#e6e2d6"),X("#1f7a46",1.4,"#e2ab18"),X("#e2ab18",1,"#b5231c")],dirt:[.25,.8],wear:[.15,.7],neon:1,pax:e=>e<.3?0:1,exitZ:-1.6,ph:{m:9800,cg:1.12,zc:.2,F:23500,P:14e4,top:21.5,rev:4,br:6.3,mu:.79,muR:.84,hz:1.25,damp:.4,arb:.5,roll:.42,steer:.72,rate:1.6,drive:"r",lean:1,drag:3,bump:.14,droop:.12,yawK:2},parts:{...we(1.05,-2.47,1.2),...Qt(-.52,1.83,-1.92,50)},lamps:le(.66,1.16,-3.86,.98,.98,4.12),smoke:[.3,1.2,-3.2]},ambulance:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0625\u0633\u0639\u0627\u0641",en:"Ambulance"},price:0,cls:"van",snd:"die",horns:["dual","suv"],siren:.55,mass:2500,speed:148,plate:"bus",weight:.16,park:0,pace:1.1,len:5.04,wid:1.8,h:2.44,build:e=>Hu(e),wheels:Re(.76,-1.52,1.38,.325,.2),...$t(-.42,.86,-1.36,1.22,-1.78,.205,-50),seats:[{x:-.42,y:.86,z:-1.36},{x:.42,y:.86,z:-1.36}],paints:[X("#efeee9",1,"#ee6a10")],dirt:[.02,.3],wear:[0,.15],pax:e=>3,cabinLight:1,ph:{m:2550,cg:.8,zc:-.03,F:11e3,P:122e3,top:41,mu:.96,muR:1,hz:1.5,damp:.38,arb:.42,roll:.36,steer:.66,drive:"r",lean:1.2,yawK:2.3},parts:{...we(.86,-2.06,.9),[O.slide]:{p:[.89,1,-.42],a:[0,0,1],k:1.05,slide:1},...Qt(-.42,1.22,-1.78,50)},lamps:le(.62,.8,-2.44,.765,.84,2.44,{bar:[.32,2.32,-1.12]}),smoke:[.2,1,-2.2]},policepickup:{name:{ar:"\u0628\u0648\u0643\u0633 \u0627\u0644\u0645\u0631\u0648\u0631",en:"Traffic police pick-up"},price:0,cls:"police",snd:"die",horns:["cop"],mass:1480,speed:144,plate:"police",weight:.14,park:0,len:4.9,wid:1.66,h:2,bodyH:1.6,build:e=>xu(e),wheels:Re(.7,-1.47,1.3,.335,.19),...$t(-.37,.56,-.1,.935,-.35),seats:[{x:-.37,y:.56,z:-.1},{x:.37,y:.56,z:-.1}],paints:[X("#eceae4",1,"#1b3f8f")],dirt:[.1,.4],wear:[.05,.3],pax:e=>e<.25?0:e<.7?1:3,ph:{m:1500,cg:.6,zc:-.12,F:6900,P:84e3,top:40,mu:.96,muR:.94,hz:1.65,damp:.34,arb:.32,roll:.36,steer:.62,drive:"r",lean:1.1},parts:{...we(.81,-.86,.7),...Qt(-.37,.935,-.35)},lamps:le(.575,.705,-2.4,.725,.735,2.4,{bar:[.3,1.69,-.02]}),smoke:[0,1,-1.7]},zabbaleen:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0646\u0636\u0627\u0641\u0629",en:"Rubbish pick-up"},price:7e4,cls:"truck",snd:"die",horns:["truck","micro"],radio:[0,1],mass:1750,speed:108,plate:"truck",weight:.4,park:.12,pace:.85,len:4.86,wid:1.72,h:2.72,bodyH:1.6,build:e=>gu(e),wheels:Re(.7,-1.47,1.3,.335,.19),...$t(-.37,.56,-.1,.935,-.35),seats:[{x:-.37,y:.56,z:-.1},{x:.37,y:.56,z:-.1}],paints:[X("#d9d3c0",2,"#2f7a46"),X("#5a87a8",1,"#e6e2d6"),X("#b98a3a",.8,"#8f1d18")],dirt:[.75,1],wear:[.5,1],pax:e=>e<.4?0:1,ph:{m:1780,cg:.72,zc:.02,F:6200,P:57e3,top:30,mu:.87,muR:.85,hz:1.55,damp:.32,arb:.3,roll:.32,steer:.62,drive:"r",lean:1.3},parts:{...we(.81,-.86,.7),...Qt(-.37,.935,-.35)},lamps:le(.575,.705,-2.4,.725,.735,2.4),smoke:[0,1,-1.7]},coach:{name:{ar:"\u0623\u062A\u0648\u0628\u064A\u0633 \u0631\u062D\u0644\u0627\u062A",en:"Tourist coach"},price:16e5,cls:"bus",snd:"bus",horns:["bus","air"],radio:[0,2],mass:13500,speed:104,plate:"bus",weight:.3,park:0,pace:.9,len:11.6,wid:2.52,h:3.58,build:e=>wu(e),wheels:[[-1.05,-2.95],[1.05,-2.95],[-1.05,3.05],[1.05,3.05]].map(([e,t],n)=>({x:e,y:.5,z:t,r:.5,w:.27,twin:n>1?1:0})),...$t(-.74,1.66,-4.62,2.02,-5.12,.235,-56),seats:[{x:-.74,y:1.66,z:-4.62},{x:.72,y:1.71,z:-1.7}],paints:[X("#eeece6",2,"#1c6fae"),X("#eeece6",1.4,"#c2571a"),X("#eeece6",1,"#0f8a86")],dirt:[.05,.4],wear:[0,.25],pax:e=>3,cabinLight:1,ph:{m:13500,cg:1.12,zc:.3,F:32e3,P:235e3,top:28.8,rev:4,br:6.5,mu:.84,muR:.9,hz:1.2,damp:.42,arb:.5,roll:.42,steer:.76,rate:1.7,drive:"r",lean:.8,drag:3,bump:.14,droop:.12,yawK:2},parts:{...Qt(-.74,2.02,-5.12,56)},lamps:le(.93,.8,-5.78,1.03,.84,5.78),smoke:[.6,.9,5.5]},wedding:{name:{ar:"\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0639\u0631\u0648\u0633\u0629",en:"Wedding car"},price:43e4,cls:"car",snd:"suv",horns:["dual","suv"],radio:[1,3],mass:1960,speed:215,plate:"private",weight:.1,park:.03,pace:.75,len:5.18,wid:1.89,h:1.5,build:e=>yh(e,{wedding:1}),wheels:Re(.79,-1.58,1.46,.335,.215),...$t(-.42,.5,-.24,.93,-.56,.2),seats:[{x:-.42,y:.5,z:-.24},{x:.42,y:.5,z:-.24},{x:-.4,y:.5,z:1.1},{x:.4,y:.5,z:1.1}],paints:[X("#efede6",3,"#d8d5cb"),X("#0a0a0c",1.4,"#17181b")],dirt:[0,.04],wear:[0,0],pax:e=>3,ph:{m:1980,cg:.53,zc:-.05,F:10500,P:172e3,top:59,mu:1.02,muR:1.05,hz:1.4,damp:.36,arb:.42,roll:.46,drive:"r",lean:1.15},parts:{...we(.93,-.9),...Qt(-.42,.93,-.56)},lamps:le(.64,.72,-2.47,.64,.8,2.53),smoke:[0,1,-1.7]}},tg=e=>!!e.bike;function eg(e){let t=e.parts||={};e.wheels.forEach((n,i)=>{t[O.wFL+i]={p:[n.vx??n.x,n.y,n.z],a:[1,0,0],k:n.steer===0?0:1,slide:n.fork||tg(e)&&i<2?1:0}}),t[O.bumpF]||={p:[-.6,.45,-e.len/2+.1],a:[0,0,1],k:1},t[O.bumpR]||={p:[.6,.45,e.len/2-.1],a:[0,0,1],k:-1},t[O.driver]||={p:[e.seats[0].x,e.seats[0].y,e.seats[0].z],a:[0,0,1],k:1};for(let n of[O.paxA,O.paxB])t[n]||=t[O.driver];return t}function ng(){let e=0;for(let n in Ks){let i=Ks[n];if(!i.id){i.id=n;{let s=i.build;i.build=r=>(r.def=i,s(r))}i.row=e,i.seatN=i.seats.length,eg(i),hu(i),i.rad=Math.hypot(i.len/2,i.wid/2,i.h/2)+.25,e++}}let t=0;for(let n in Ks)Ks[n].row=t++;return Ks}ng();var Wu=(e,t,n)=>{let i=n-Math.abs(e-t);return i<=0?e<t?e:t:(e<t?e:t)-i*i/n*.25},ce=class{constructor(t){this.l=t?t.l.slice():[],this.g=null}_add(t,n,i,s,r,o,a){return this.l.push({cx:t,cy:n,cz:i,R:s,k:r,s:o,f:a}),this}ell(t,n,i,s,r,o,a=.03,l=null,u=1){let c=1/s,p=1/r,f=1/o,d=null;if(l){let h=Math.PI/180,m=Math.cos(l[0]*h),x=Math.sin(l[0]*h),g=Math.cos(l[1]*h),v=Math.sin(l[1]*h),b=Math.cos(l[2]*h),y=Math.sin(l[2]*h);d=[g*b+v*x*y,m*y,-v*b+g*x*y,-g*y+v*x*b,m*b,v*y+g*x*b,v*m,-x,g*m]}return this._add(t,n,i,Math.max(s,r,o),a,u,(h,m,x)=>{if(h-=t,m-=n,x-=i,d){let v=d[0]*h+d[1]*m+d[2]*x,b=d[3]*h+d[4]*m+d[5]*x;x=d[6]*h+d[7]*m+d[8]*x,h=v,m=b}h*=c,m*=p,x*=f;let g=Math.sqrt(h*h+m*m+x*x);return g<1e-5?-Math.min(s,r,o):(h*=c,m*=p,x*=f,g*(g-1)/Math.sqrt(h*h+m*m+x*x))})}cone(t,n,i,s,r,o,a,l,u=.03,c=1,p=1){let f=s-t,d=r-n,h=(o-i)/c,m=1/(f*f+d*d+h*h||1),x=Math.min(1,c),g=Math.hypot(f,d,o-i)/2+Math.max(a,l)*Math.max(1,c);return this._add((t+s)/2,(n+r)/2,(i+o)/2,g,u,p,(v,b,y)=>{v-=t,b-=n,y=(y-i)/c;let _=(v*f+b*d+y*h)*m;return _=_<0?0:_>1?1:_,v-=f*_,b-=d*_,y-=h*_,(Math.sqrt(v*v+b*b+y*y)-a-(l-a)*_)*x})}ell2(t,n,i,s,r,o,a,l,u){return this.ell(t,n,i,s,r,o,a,l,u),this.ell(-t,n,i,s,r,o,a,l&&[l[0],-l[1],-l[2]],u)}cone2(t,n,i,s,r,o,a,l,u,c,p){return this.cone(t,n,i,s,r,o,a,l,u,c,p),this.cone(-t,n,i,-s,r,o,a,l,u,c,p)}column(t,n=.03,i=2.3){let s=t[0][0],r=t[t.length-1][0],o=0;for(let u of t)o=Math.max(o,u[1],u[2],u[3]);let a=(s+r)/2,l=(u,c)=>{let p=0;for(;p<t.length-2&&u<t[p+1][0];)p++;let f=t[p],d=t[p+1],h=(u-f[0])/(d[0]-f[0]);h=h<0?0:h>1?1:h;let m=t[Math.max(0,p-1)],x=t[Math.min(t.length-1,p+2)],g=h*h,v=g*h;return .5*(2*f[c]+(d[c]-m[c])*h+(2*m[c]-5*f[c]+4*d[c]-x[c])*g+(3*f[c]-m[c]-3*d[c]+x[c])*v)};return this._add(0,a,0,Math.hypot(o+.1,(s-r)/2+.02),n,1,(u,c,p)=>{let f=c>s?s:c<r?r:c,d=l(f,1),h=l(f,4),m=p-h<0?l(f,2):l(f,3),x=Math.abs(u)/d,g=Math.abs(p-h)/m,v=Math.pow(Math.pow(x,i)+Math.pow(g,i),1/i),b=Math.hypot(u,p-h),y=v<1e-4?-Math.min(d,m):b*(1-1/v)*.92,_=Math.abs(c-f);return _>0?Math.max(y,_):y})}f(t,n,i){let s=1,r=this.l;for(let o=0;o<r.length;o++){let a=r[o],l=t-a.cx,u=n-a.cy,c=i-a.cz;if(a.s>0){let p=a.R+a.k+s;if(p<0||l*l+u*u+c*c>p*p)continue;s=Wu(s,a.f(t,n,i),a.k)}else{let p=a.R+a.k+(s<0?-s:0);if(l*l+u*u+c*c>p*p)continue;s=-Wu(-s,a.f(t,n,i),a.k)}}return this.g?s-this.g(t,n,i):s}cast(t,n,i,s,r,o,a){let l=0,u=0,c=this.f(t,n,i);if(c>=0){let d=0;for(;c>=0&&d<a*.8;)d+=.006,c=this.f(t+s*d,n+r*d,i+o*d);if(c>=0)return 0;l=d}for(let d=0;d<90;d++){if(u=l,l+=Math.max(.0012,Math.min(.03,-c*.8)),l>=a)return a;if(c=this.f(t+s*l,n+r*l,i+o*l),c>=0)break}let p=u,f=l;for(let d=0;d<9;d++){let h=(p+f)/2;this.f(t+s*h,n+r*h,i+o*h)<0?p=h:f=h}return(p+f)/2}grad(t,n,i,s=.0016){let r=this.f(t+s,n-s,i-s),o=this.f(t-s,n-s,i+s),a=this.f(t-s,n+s,i-s),l=this.f(t+s,n+s,i+s),u=r-o-a+l,c=-r-o+a+l,p=-r+o-a+l,f=1/(Math.hypot(u,c,p)||1);return[u*f,c*f,p*f]}},J=(e,t,n)=>{let i=(n-e)/(t-e);return i=i<0?0:i>1?1:i,i*i*(3-2*i)},xt=(e,t,n)=>e+(t-e)*n;function pi(e,t,n=1){let i=e.length,s=0;for(;s<i-2&&(e[1][0]>e[0][0]?t>e[s+1][0]:t<e[s+1][0]);)s++;let r=e[s],o=e[s+1],a=(t-r[0])/(o[0]-r[0]);return a=a<0?0:a>1?1:a,r[n]+(o[n]-r[n])*a*a*(3-2*a)*.4+(o[n]-r[n])*a*.6}var wh=[...Array(40).keys()];for(let[e,t,n]of[[13,6,7],[24,20,4],[33,28,5]])for(let i=0;i<n;i++)wh[e+i]=t+i,wh[t+i]=e+i;var as=(e,t,n)=>{let i=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,1440662683)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/2147483648-1};function he(e,t,n){let i=Math.floor(e),s=Math.floor(t),r=Math.floor(n),o=e-i,a=t-s,l=n-r;o=o*o*(3-2*o),a=a*a*(3-2*a),l=l*l*(3-2*l);let u=(c,p,f)=>c+(p-c)*f;return u(u(u(as(i,s,r),as(i+1,s,r),o),u(as(i,s+1,r),as(i+1,s+1,r),o),a),u(u(as(i,s,r+1),as(i+1,s,r+1),o),u(as(i,s+1,r+1),as(i+1,s+1,r+1),o),a),l)}var Js=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.b=[],this.w=[],this.u=[],this.ix=[],this.kind=0,this.slot=0,this.tint=[1,1,1],this.vr=0,this.part=0,this.grow=null,this.mir=!1,this.xf=null}set(t,n,i=[1,1,1]){return this.kind=t,this.slot=n,this.tint=i,this}v(t,n,i,s=0,r=0,o=1,a=0){!a&&this.grow&&(a=this.grow(t)),this.xf&&([t,n]=this.xf(t,n)),this.mir&&(t=[-t[0],t[1],t[2]],n=[-n[0],n[1],n[2]],i=i.map((f,d)=>d&1?f:wh[f]));let l=this.p.length/3;this.p.push(t[0],t[1],t[2]),this.n.push(n[0]*127,n[1]*127,n[2]*127,Math.max(0,Math.min(1,o))*127),this.c.push(this.tint[0]*255,this.tint[1]*255,this.tint[2]*255,Math.max(0,Math.min(1,a))*255),this.m.push(this.kind,this.slot,this.grow?3:this.vr,this.part),this.u.push(s,r);let u=[];for(let f=0;f<i.length;f+=2)if(i[f+1]>.004){let d=u.find(h=>h[0]===i[f]);d?d[1]+=i[f+1]:u.push([i[f],i[f+1]])}u.sort((f,d)=>d[1]-f[1]),u.length=Math.min(4,u.length);let c=0;for(let f of u)c+=f[1];let p=255;for(let f=0;f<4;f++){let d=u[f];this.b.push(d?d[0]:0);let h=d?f===u.length-1?p:Math.round(d[1]/c*255):0;p-=h,this.w.push(h)}return l}tri(t,n,i){this.ix.push(t,n,i)}quad(t,n,i,s){this.ix.push(t,n,i,t,i,s)}get tris(){return this.ix.length/3}sheet(t){let n=[],i=this.p,s=this.n,r=0;for(let a=0;a<t.length-1;a++)for(let l=0;l<t[a].length-1;l++){let u=t[a][l],c=t[a][l+1],p=t[a+1][l+1],f=t[a+1][l];n.push(u,c,p,f);let d=v=>i[p*3+v]-i[u*3+v],h=v=>i[f*3+v]-i[c*3+v],m=d(1)*h(2)-d(2)*h(1),x=d(2)*h(0)-d(0)*h(2),g=d(0)*h(1)-d(1)*h(0);r+=m*(s[u*4]+s[p*4])+x*(s[u*4+1]+s[p*4+1])+g*(s[u*4+2]+s[p*4+2])}let o=(a,l)=>Math.abs(i[a*3]-i[l*3])+Math.abs(i[a*3+1]-i[l*3+1])+Math.abs(i[a*3+2]-i[l*3+2])<1e-5;for(let a=0;a<n.length;a+=4){let[l,u,c,p]=[n[a],n[a+1],n[a+2],n[a+3]];r<0&&([u,p]=[p,u]),!o(l,u)&&!o(u,c)&&!o(l,c)&&this.tri(l,u,c),!o(l,c)&&!o(c,p)&&!o(l,p)&&this.tri(l,c,p)}return this}};function ie(e,t,n,i){let{rows:s,cols:r,w:o,max:a=.3}=i,l=i.a1===void 0,u=[],c=i.ao!==!1,p=i.warp||(f=>f);for(let f=0;f<s;f++){let d=n(f,f/(s-1)),h=l?0:typeof i.a0=="function"?i.a0(f/(s-1),d):i.a0,m=l?Math.PI*2:typeof i.a1=="function"?i.a1(f/(s-1),d):i.a1,x=[],g=[];for(let v=0;v<=r;v++){let b=h+(m-h)*p(v/r),y=Math.cos(b),_=Math.sin(b),M=typeof d.el=="function"?d.el(b):d.el||0,w=Math.cos(M),T=Math.sin(M),A=(d.e1[0]*y+d.e2[0]*_)*w,S=(d.e1[1]*y+d.e2[1]*_)*w,R=(d.e1[2]*y+d.e2[2]*_)*w;T&&(A+=d.ax[0]*T,S+=d.ax[1]*T,R+=d.ax[2]*T);let I=typeof a=="function"?a(d,b,A,S,R,f):a,C=t.cast(d.o[0],d.o[1],d.o[2],A,S,R,I);i.r&&(C=i.r(C,d,b,f,A,S,R));let L=[d.o[0]+A*C,d.o[1]+S*C,d.o[2]+R*C],E=t.grad(L[0],L[1],L[2]);E[0]*A+E[1]*S+E[2]*R<-.2&&(E[0]=A,E[1]=S,E[2]=R),i.floor!==void 0&&L[1]<i.floor&&(L[1]=i.floor),i.post&&i.post(L,E,f,b,d);let N=1;if(c){let D=t.f(L[0]+E[0]*.035,L[1]+E[1]*.035,L[2]+E[2]*.035);N=.45+.55*Math.max(0,Math.min(1,D/.035*1.05))}let F=i.uv?i.uv(f,b,L,d):[b*(i.ru||.12),L[1]];x.push(e.v(L,E,o(L,f,b),F[0],F[1],N*(i.dark??1),i.fat?i.fat(L,E):0)),g.push([L,E,F])}u.push(x),d.P=g,i.keep&&i.keep(f,g,x)}if(e.sheet(u),i.lip)for(let f of i.lip){let d=f<0?0:s-1,h=f<0?1:s-2,m=i.lipT||.004,x=u[d],g=[],v=[],b=[];for(let y=0;y<=r;y++){let _=x[y],M=N=>e.p[_*3+N],w=N=>e.n[_*4+N]/127,T=u[h][y],A=[M(0)-w(0)*m,M(1)-w(1)*m,M(2)-w(2)*m],S=[e.p[T*3]-M(0),e.p[T*3+1]-M(1),e.p[T*3+2]-M(2)],R=Math.hypot(...S)||1,I=i.lipD||.02,C=[];for(let N=0;N<4;N++)C.push(e.b[_*4+N],e.w[_*4+N]/255);let L=[e.u[_*2],e.u[_*2+1]],E=[-w(0),-w(1),-w(2)];g.push(e.v([M(0),M(1),M(2)],E,C,...L,.7)),v.push(e.v(A,E,C,...L,.6)),b.push(e.v([A[0]+S[0]/R*I-w(0)*m,A[1]+S[1]/R*I-w(1)*m,A[2]+S[2]/R*I-w(2)*m],E,C,...L,.25))}e.sheet([g,v,b])}return u}var rt={pelvis:0,spine:1,chest:2,neck:3,head:4,jaw:5,clavL:6,armL:7,foreL:8,handL:9,fingL:10,fin2L:11,thumL:12,clavR:13,armR:14,foreR:15,handR:16,fingR:17,fin2R:18,thumR:19,thighL:20,shinL:21,footL:22,toeL:23,thighR:24,shinR:25,footR:26,toeR:27,shoL:28,elbL:29,twL:30,hipL:31,kneL:32,shoR:33,elbR:34,twR:35,hipR:36,kneR:37,a:38,b:39},Sh=40,BT=Sh*3,Yu=30*Math.PI/180,Zu=Math.sin(Yu),Ku=Math.cos(Yu),ze=.285,Qn=.255;var Ju=.088,ft={pelvis:[0,.96,.006],spine:[0,1.07,.014],chest:[0,1.22,.022],neck:[0,1.478,.028],head:[0,1.57,.014],jaw:[0,1.612,.002],clav:[.025,1.44,.004],arm:[.176,1.425,.018],thigh:[.094,.925,.008],knee:[.094,.505,.008],ankle:[.094,.085,.008],toe:[.094,.022,-.112]},Io=e=>[ft.arm[0]+Zu*e,ft.arm[1]-Ku*e,ft.arm[2]];ft.elbow=Io(ze);ft.wrist=Io(ze+Qn);ft.knu=Io(ze+Qn+Ju);ft.knu2=Io(ze+Qn+Ju+.042);ft.thumb=(()=>{let e=Io(ze+Qn+.026);return[e[0]-.006,e[1],e[2]-.022]})();var Oe=[Zu,-Ku,0],Xu=0,ig={},Ce=(e,t=1)=>{ig[e]=Xu,Xu+=t};Ce("root",6);Ce("spine",3);Ce("chest",3);Ce("neck",3);Ce("head",3);Ce("jaw");for(let e of"LR")Ce("clav"+e,2),Ce("arm"+e,3),Ce("elb"+e),Ce("pron"+e),Ce("wrist"+e,2),Ce("fing"+e),Ce("fin2"+e),Ce("thum"+e,2),Ce("ik"+e,9),Ce("or"+e,4),Ce("foot"+e,6),Ce("toe"+e),Ce("kout"+e);Ce("crank");var sg=Math.PI/180;var hn=()=>new Float64Array([0,0,0,1]),Lo=()=>new Float64Array(3);var VT=hn(),GT=hn(),HT=hn(),WT=hn(),XT=hn(),qT=hn(),qu=(e,t,n)=>{let i=n*sg/2;return e[0]=e[1]=e[2]=0,e[t]=Math.sin(i),e[3]=Math.cos(i),e};var YT=Array.from({length:Sh},hn),ZT=Array.from({length:Sh},Lo),KT=[qu(hn(),2,30),qu(hn(),2,-30)],JT=hn(),jT=Lo(),$T=Lo(),QT=Lo(),kT=Lo(),t7=hn(),e7=hn(),n7=hn(),i7=hn(),s7=hn();var Fi=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],r7={spine:Fi(ft.spine,ft.pelvis),chest:Fi(ft.chest,ft.spine),neck:Fi(ft.neck,ft.chest),head:Fi(ft.head,ft.neck),jaw:Fi(ft.jaw,ft.head),clav:Fi(ft.clav,ft.chest),arm:Fi(ft.arm,ft.clav),thigh:Fi(ft.thigh,ft.pelvis),toe:Fi(ft.toe,ft.ankle)};var rg=(e,t)=>t?e:[-e[0],e[1],e[2]],o7=[0,1].map(e=>Object.fromEntries(Object.entries(ft).map(([t,n])=>[t,rg(n,e)])));var K={skin:0,face:1,eye:2,hair:3,cloth:4,denim:5,trouser:6,knit:7,scarf:8,leather:9,sole:10,metal:11,plain:12,mouth:13,bread:14,robe:15,glass:16,wood:17,screen:18,lid:19,shoe:20,mane:21,veil:22,straw:23},j={skin:0,hair:1,top:2,bot:3,acc:4,shoe:5,white:6},Yt=1.645,te=[0,0,-1],kt=[1,0,0],Pe=[0,1,0],me=Math.PI/180,kn={torso:[[34,42],[20,26],[11,14],[5,8]],arm:[[25,16],[13,10],[7,6],[4,4]],leg:[[32,22],[15,12],[8,7],[4,5]],hip:[[14,42],[7,26],[4,14],[3,8]],shoe:[[22,20],[10,10],[5,7],[3,4]],head:[[64,60],[32,32],[17,16],[7,8]]};function qe(e){let t=e[1],n=Math.abs(e[0]),i=e[0]>0,s=J(1,1.13,t),r=J(1.13,1.29,t),o=J(1.455,1.525,t)*J(.085,.055,n),a=[rt.pelvis,1-s,rt.spine,s*(1-r),rt.chest,s*r*(1-o),rt.neck,o],l=(n-ft.arm[0])*Oe[0]+(t-ft.arm[1])*Oe[1],u=J(1.28,1.4,t)*J(.05,.15,n);if(u>0){let c=u*J(-.115,-.02,l)*.92,p=1-c;for(let d=1;d<8;d+=2)a[d]*=p;let f=J(-.055,.035,l)*J(1.33,1.4,t);a.push(i?rt.clavR:rt.clavL,c*(1-f),i?rt.shoR:rt.shoL,c*f)}return a}function ju(e){let t=(e[0]-ft.arm[0])*Oe[0]+(e[1]-ft.arm[1])*Oe[1],n=J(-.055,.035,t),i=J(.02,.11,t),s=J(ze-.062,ze,t),r=J(ze,ze+.062,t),o=J(ze+.05,ze+Qn-.03,t),a=J(ze+Qn-.022,ze+Qn+.012,t);return[rt.clavR,1-n,rt.shoR,n*(1-i),rt.armR,i*(1-s),rt.elbR,s*(1-r),rt.foreR,r*(1-o),rt.twR,o*(1-a),rt.handR,a]}function Ah(e,t=!1){let n=e[1],i=e[0],s=i>0,r=J(0,.045,Math.abs(i)),o=J(1.02,.9,n)*r,a=J(.91,.79,n),l=J(.575,.505,n),u=J(.505,.435,n),c=t?J(.115,.07,n):0,p=s?[rt.hipR,rt.thighR,rt.kneR,rt.shinR,rt.footR]:[rt.hipL,rt.thighL,rt.kneL,rt.shinL,rt.footL],f=n<.8?1:r,d=Math.min(a,f);return[rt.pelvis,1-Math.max(o,d),p[0],Math.max(o,d)-d,p[1],d*(1-l),p[2],l*(1-u),p[3],u*(1-c),p[4],u*c]}var P0=[[1.478,.066,.052,.06,.024],[1.455,.112,.064,.078,.023],[1.42,.152,.086,.098,.02],[1.37,.17,.107,.108,.016],[1.31,.171,.117,.106,.012],[1.24,.162,.116,.099,.008],[1.17,.151,.11,.088,.005],[1.09,.147,.107,.084,.003],[1.02,.155,.104,.098,.006],[.95,.167,.1,.114,.01],[.88,.17,.092,.112,.012],[.8,.166,.088,.1,.012],[.62,.164,.088,.098,.012]],No=[[1.478,.056,.046,.052,.026],[1.455,.092,.058,.068,.024],[1.42,.134,.08,.086,.02],[1.37,.15,.104,.094,.014],[1.31,.151,.124,.092,.01],[1.24,.142,.112,.086,.008],[1.17,.131,.098,.078,.006],[1.09,.137,.1,.08,.006],[1.02,.158,.104,.1,.008],[.95,.176,.104,.122,.012],[.88,.18,.096,.122,.014],[.8,.174,.092,.11,.014],[.6,.18,.097,.115,.014]],Do=(e,t)=>e.map(n=>{let i=t(n[0]);return[n[0],n[1]+(i[0]??i),n[2]+(i[1]??i),n[3]+(i[2]??i),n[4]]});function I0(e,t=0,n=!0,i={}){let[s,r,o]=ft.arm,[a,l,u]=ft.elbow,[c,p,f]=ft.wrist,d=i.fem?.86:1;return e.ell2(s-.003,r-.03,o,.045*d+t,.06*d+t,.05*d+t,.05),e.cone2(s+.004,r-.012,o,a,l,u,.041*d+t,.037*d+t*1.1,.035),n&&e.cone2(a,l,u,c,p,f,.0385*d+t*1.1,.0245*d+(i.cuff??t),.02),e}function Eh(e,t=0,n=!1){let i=n?.8:1;return e.cone2(.042,1.497,.032,ft.arm[0]-.02,ft.arm[1]-.002,.02,.031*i+t,.034*i+t,.05)}function L0(e={}){let t=e.e??0,n=Do(e.fem?No:P0,s=>typeof t=="function"?t(s):t),i=new ce().column(n,.03,2.35);return Eh(i,e.sh??(typeof t=="number"?t*.6:.006),e.fem),e.fem&&e.bust!==0?i.ell2(.062,1.305,-.078,.062+(e.be||0),.06+(e.be||0),.044+(e.be||0),.06):e.fem||(i.ell2(.074,1.335,-.066,.078,.058,.04+(e.pe||0),.06),i.ell2(.075,1.36,.085,.062,.085,.034,.06)),e.belly&&i.ell(0,1.1,-.05,.12*(1+e.belly*.3),.13,.05+.075*e.belly,.07),i}var $u=(e,t=1.36,n=66,i=.62)=>(s,r)=>{if(r<i)return{o:[0,xt(e,t,r/i),.012],e1:te,e2:kt,ax:Pe,el:0};let o=(r-i)/(1-i);return{o:[0,t+.02*o,.016],e1:te,e2:kt,ax:Pe,el:n*me*Math.pow(o,.85)}},Qu=(e,t,n)=>Math.min(.36,Math.abs(n)>.02?.186/Math.abs(n):9),N0=(e,t)=>Math.atan2(e,-t);function je(e,t,n){let[i,s]=kn.torso[t],r=L0(n);I0(r,n.arm??.008,n.long!==!1,n);let o=n.y0??.9,a=n.fold??1;a&&t<3&&(r.g=(f,d,h)=>{let m=N0(f,h),x=.0035*he(f*14,d*9,h*14)+.002*he(f*30,d*22+f*9,h*30),g=J(1.3,o,d),v=Math.abs(f);return v<.2&&(x+=.0065*g*Math.sin(m*8+2.4*he(f*5,d*4,h*5+7))*(.6+.4*he(m*2,d*5,3)),x+=.0045*J(.1,.16,v)*J(1.2,1.36,d)*Math.sin(d*105+v*60+2*he(f*9,d*7,h*9)),n.tuck&&(x+=.006*J(1.1,1.045,d)*Math.sin(m*13+3*he(f*9,2,h*9)))),x*a});let l=n.w||qe,u=$u(o,1.36,n.neckEl??64,.62);e.set(n.kind??K.cloth,n.slot??j.top,n.tint);let p={rows:i,cols:s,w:l,fat:f=>J(1.42,1.2,f[1])*(f[2]<0?1:.6),max:Qu,uv:(f,d,h)=>[d*.155,h[1]],ru:.155};if(n.open&&(p.a0=n.open,p.a1=(f,d)=>Math.PI*2-n.open(f,d)),ie(e,r,u,{...p,lip:t<2?n.noNeck?[-1]:[-1,1]:null,keep:n.keep}),n.arms!==!1)for(let f of[!1,!0])e.mir=f,ku(e,t,r,n);return e.mir=!1,r}function ku(e,t,n,i){let[s,r]=kn.arm[t],o=i.sl??ze+Qn-.012,a=Math.max(t>1?3:5,Math.round(s*Math.min(1,o/.45))),l=n.g,u=new ce(n),c=o>.4,p=i.cuffW??0;u.g=t>2?null:(h,m,x)=>{let g=Math.abs(h),v=(g-ft.arm[0])*Oe[0]+(m-ft.arm[1])*Oe[1],b=l?l(h,m,x)*.7:0,y=(g-ft.arm[0])*-Oe[1]+(m-ft.arm[1])*Oe[0],_=Math.atan2(y,-(x-ft.arm[2]));if(c){let M=Math.exp(-Math.pow((v-ze-.01)/.085,2));b+=.0042*M*Math.sin(v*150+1.6*Math.sin(_)+2*he(h*12,m*12,x*12)),b+=.004*J(ze+.11,ze+Qn-.04,v)*Math.sin(v*210+1.2*Math.cos(_+1)+2*he(h*14,m*14,x*14))*(p?J(o-.05,o-.065,v):1)}return c||(b+=.004*J(.05,o,v)*(1+Math.sin(_*5+2))+(i.flare||0)*J(.06,o,v)),p&&(b+=p*J(o-.062,o-.058,v)),b*(i.fold??1)};let f=[-Oe[1],Oe[0],0],d=(h,m)=>{let x=xt(-.045,o,m);return{o:[ft.arm[0]+Oe[0]*x,ft.arm[1]+Oe[1]*x,ft.arm[2]],e1:te,e2:f,ax:Oe,el:m===0?-.5:0,s:x}};e.set(i.akind??i.kind??K.cloth,i.aslot??i.slot??j.top,i.tint),ie(e,u,d,{rows:a,cols:r,w:i.aw||ju,max:h=>h.s<.11?xt(.075,.1,J(-.04,.1,h.s))+(i.flare||0):.12+(i.flare||0),fat:()=>.3,uv:(h,m,x,g)=>[m*.05,g.s],lip:t<2?[1]:null,lipD:.035})}function zi(e,t,n,i){let s=new ce;I0(s,0,!0,n);let[r,o,a]=ft.elbow;s.ell2(r+.016,o-.055,a-.004,.037,.075,.036,.03),s.cone2(...ft.wrist,ft.wrist[0]+.02,ft.wrist[1]-.035,ft.wrist[2],.0235,.024,.02);let[l,u]=kn.arm[t],c=[-Oe[1],Oe[0],0];e.set(K.skin,j.skin);for(let p of[!1,!0])e.mir=p,ie(e,s,(f,d)=>{let h=xt(i,ze+Qn+.012,d);return{o:[ft.arm[0]+Oe[0]*h,ft.arm[1]+Oe[1]*h,ft.arm[2]],e1:te,e2:c,ax:Oe}},{rows:Math.max(3,Math.round(l*(.55-i)/.5)),cols:Math.max(5,u-4),w:ju,max:.1,fat:()=>.2});e.mir=!1}var R0=e=>{let t=(e.fem,1),n=e.th??.088,i=e.kn??.066,s=e.hm??.064,r=ft.thigh[0],o=new ce;return o.cone(r,.93,.01,r,.505,.004,n*t,i,.03).cone(r,.505,.004,r+(e.hx||0),.05,.012,i,s,.03),i<.075&&o.ell(r,.39,.03,i*.86,.11,i*.84,.04),o};function $e(e,t,n={}){let i=n.e??.01,s=n.under||0,r=Do(n.fem?No:P0,b=>i-s*J(.89,.97,b)).filter(b=>b[0]<1.13&&b[0]>.85);r.push([.835,.15,.075,.095,.014]);let o=new ce().column(r,.03,2.3);o.ell2(.078,.915,.062,.08,.078,.066,.05);let a=t>2?null:(b,y,_)=>{let M=Math.abs(b),w=.003*he(b*16,y*10,_*16),T=_<0?1:.3;return w+=.004*T*J(.8,.86,y)*J(.97,.89,y)*Math.sin((y-.87)*130+M*75+2*he(b*9,y*9,_*9)),w+=(_>0?.0055:.002)*Math.exp(-Math.pow((y-.505)/.075,2))*Math.sin(y*150+2*he(b*13,y*6,_*13)),w+=(n.stack??.0055)*J(.24,.07,y)*Math.sin(y*165+2.4*he(b*11,y*5,_*11)),n.crease&&(w+=.005*Math.exp(-Math.pow((M-ft.thigh[0])/.01,2))*J(.93,.75,y)),w},l=R0(n),u=new ce(o);u.l.push(...l.l);let c=R0(n).l.length,p=new ce(u),f=R0(n);for(let b of f.l){let y=b.f;p.l.push({...b,cx:-b.cx,f:(_,M,w)=>y(-_,M,w)})}p.g=u.g=a,e.set(n.kind??K.trouser,n.slot??j.bot,n.tint);let[d,h]=kn.hip[t],m=n.yTop??1.045;ie(e,p,(b,y)=>y<.6?{o:[0,xt(m,.905,y/.6),.01],e1:te,e2:kt,ax:Pe,el:0}:{o:[0,.905,.01],e1:te,e2:kt,ax:Pe,el:-86*me*Math.pow((y-.6)/.4,.9)},{rows:d,cols:h,w:b=>Ah(b),max:(b,y,_,M)=>M<-.2?.16:.3,fat:b=>J(.85,1,b[1])*(b[2]<0?.92:.5),uv:(b,y,_)=>[y*.15,_[1]],lip:t<2?[-1]:null});let[x,g]=kn.leg[t],v=n.hem??.045;for(let b of[!1,!0])e.mir=b,ie(e,u,(y,_)=>({o:[ft.thigh[0],xt(.9,v,_),ft.thigh[2]],e1:te,e2:kt,ax:Pe,el:0}),{rows:x,cols:g,w:y=>Ah(y),max:(y,_,M)=>M<-.05?Math.min(.25,(ft.thigh[0]-5e-4)/-M):.25,fat:y=>.5*J(.6,.9,y[1]),uv:(y,_,M)=>[_*.07+(b?1:0),M[1]],lip:t<2?[1]:null,lipD:.03});return e.mir=!1,u}function Fo(e,t,n=1.03,i=.02,s=!1,r=[.24,.16,.11]){if(t>1)return;let o=new ce().column(Do(s?No:P0,()=>i).filter(u=>u[0]<1.2&&u[0]>.85),.03,2.3);e.set(K.leather,j.white,r);let a=.019;ie(e,o,(u,c)=>({o:[0,n+(u===0||u===1?a:-a),.008],e1:te,e2:kt,ax:Pe}),{rows:4,cols:kn.torso[t][1],w:qe,r:(u,c,p,f)=>f===0||f===3?u-.008:u,fat:u=>u[2]<0?1:.6,ao:!1,uv:(u,c,p)=>[c*.15,p[1]]}),e.set(K.metal,j.white,[.85,.8,.66]);let l=-o.cast(0,n,.008,0,0,-1,.4)+.008-.002;og(e,0,n,l,.021,.017,.003,()=>qe([0,n,l]))}function og(e,t,n,i,s,r,o,a,l=null){let u=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],c=l||(f=>f),p=c([0,0,0]);for(let f of u){let d=f[0]?[0,1,0]:[1,0,0],h=[f[1]*d[2]-f[2]*d[1],f[2]*d[0]-f[0]*d[2],f[0]*d[1]-f[1]*d[0]],m=[];for(let[x,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=[(f[0]+d[0]*x+h[0]*g)*s,(f[1]+d[1]*x+h[1]*g)*r,(f[2]+d[2]*x+h[2]*g)*o],b=c(v),y=c(f);m.push(e.v([t+b[0],n+b[1],i+b[2]],[y[0]-p[0],y[1]-p[1],y[2]-p[2]],typeof a=="function"?a():a,v[0],v[1]))}e.sheet([[m[0],m[1]],[m[3],m[2]]])}}var ag=255;function lg(e){let t=e[1];if(t>.99)return qe(e);let n=J(.99,.8,t),i=J(.62,.36,t);return[rt.pelvis,1-n,ag,0,rt.thighL,n*(1-i),rt.shinL,n*i]}function Uo(e,t,n={}){let i=n.fem,s=n.hem??.1,r=n.wide??1,o=i?.02:.022,l=Do(i?No:P0,b=>o+.01*J(1.4,1.1,b)).filter(b=>b[0]>1),u=l[l.length-1],c=i?.188:.186;l[l.length-1]=[1.02,c*.97,.135,.134,.008],l.push([.9,c+.012*r,.138,.148,.01],[.7,c+.03*r,.146,.158,.01],[.4,c+.055*r,.162,.176,.01],[s-.02,c+.075*r,.178,.194,.01]);for(let b of l)b[0]<1.3&&b[0]>.95&&(b[2]=Math.max(b[2],i?.128:.132),b[1]=Math.max(b[1],i?.162:.176),b[3]=Math.max(b[3],.116));let p=new ce().column(l,.03,2.15);Eh(p,.012,i),i&&p.ell2(.062,1.305,-.082,.064,.062,.046,.07),n.belly&&p.ell(0,1.1,-.06,.14,.15,.05+.075*n.belly,.08),I0(p,n.arm??.016,!0,{...n,cuff:n.cuff??.026});let f=n.fold??1;t<3&&(p.g=(b,y,_)=>{let M=Math.abs(b);if(y>1.02&&M>.2)return .003*he(b*14,y*9,_*14);let w=N0(b,_),T=J(1.12,.2,y),A=w+.35*he(y*2.2,1.7,3.1)+.25*he(w*1.5,y*1.6,9.3),S=Math.sin(A*7+1.3),R=Math.sin(A*13+4+1.5*he(w*2,y*2,5)),I=(.004+.021*T)*(S*.62+R*.3-.12*Math.abs(S));return I+=.0035*he(b*13,y*8,_*13),I+=.004*J(.1,.16,M)*J(1.15,1.34,y)*Math.sin(y*85+M*50+2*he(b*8,y*7,_*8)),I*f}),e.set(K.robe,n.slot??j.top,n.tint);let[d,h]=kn.torso[t],m=Math.round(d*1.4),g=$u(s,1.36,n.neckEl??71,.74),v=n.slit;ie(e,p,g,{rows:m,cols:Math.round(h*1.15),w:lg,fat:b=>J(1.42,1.2,b[1])*J(.3,.9,b[1]),max:(b,y,_)=>b.o[1]<1.2&&!b.el?.4:Qu(b,y,_),uv:(b,y,_)=>[y*.17,_[1]],lip:t<2?[1]:null,lipD:.05});for(let b of[!1,!0])e.mir=b,ku(e,t,p,{...n,kind:K.robe,slot:n.slot??j.top,flare:n.flare??.01,fold:f});return e.mir=!1,p}function zo(e,t,n={},i=.42){let s=R0({th:.07,kn:.05,hm:.034}),[r,o]=kn.leg[t];e.set(n.kind??K.skin,n.slot??j.skin,n.tint);for(let a of[!1,!0])e.mir=a,ie(e,s,(l,u)=>({o:[ft.thigh[0],xt(i,.075,u),.012],e1:te,e2:kt,ax:Pe}),{rows:Math.max(2,r>>1),cols:Math.max(5,o-4),w:l=>Ah(l,!0),max:.15});e.mir=!1}function Ie(e,t,n={}){let i=n.type||"shoe",s=ft.ankle[0],r=n.fem?.9:1,o=r,a=g=>g*o+(n.fem?-.004:0),l=new ce,u=i==="sandal",c=i==="trainer"?.032:u?.018:.02,p=u?.003:0,f=(g,v,b)=>{let y=1,_=[[s-.002,.046,.0315],[s+.001,-.02,.033],[s+.006,-.095,.0445],[s-.001,-.135,.038]];for(let M=0;M<3;M++){let w=_[M],T=_[M+1],A=a(w[1]),S=a(T[1]),R=T[0]-w[0],I=S-A,C=((g-w[0])*R+(v-A)*I)/(R*R+I*I);C=C<0?0:C>1?1:C;let L=Math.hypot(g-w[0]-R*C,v-A-I*C)-(xt(w[2],T[2],C)*r+b);y=Math.min(y,L)}return y};if(u){l.cone(s,.085,.012,s,.04,.025,.034,.032,.02).ell(s,.03,.048,.029,.032,.03,.02).cone(s,.052,-.01,s+.006,.026,-.09,.031,.024,.03).ell(s+.004,.026,-.095,.042,.02,.036,.02);let g=[[-.03,-.137,.0125],[-.0085,-.146,.0098],[.0085,-.14,.0092],[.0235,-.13,.0088],[.0365,-.116,.0092]];for(let[v,b,y]of g)l.cone(s+.002+v,.021,a(b+.035),s+v,.0195,a(b),y*1.1,y,.006)}else{let g=i==="trainer"?.098:.088;l.cone(s,g,.014,s,.05,.02,.037*r+.004,.038*r+.004,.02).ell(s,.04,a(.045),.037*r,.046,.036,.02).cone(s,.056,a(-.012),s+.005,.038,a(-.085),.038*r,.034*r,.03).ell(s+.003,.032,a(-.112),.043*r,.029,.062,.025),i==="pump"&&(l.l.length=0,l.ell(s,.035,a(.045),.033,.038,.033,.02).cone(s,.035,a(.03),s+.003,.028,a(-.1),.03,.032,.03).ell(s+.001,.026,a(-.12),.034,.022,.055,.02))}if(l._add(s,c/2,a(-.035),.15,.004,1,(g,v,b)=>{let y=f(g,b,i==="trainer"?.004:.002),_=Math.abs(v-c/2)-c/2,M=.004,w=Math.max(y+M,0),T=Math.max(_+M,0);return Math.min(Math.max(y,_)+M,0)+Math.hypot(w,T)-M}),u&&t<2){let g=(v,b,y,_)=>l}let[d,h]=kn.shoe[t];e.set(u?K.skin:i==="trainer"?K.shoe:K.leather,u?j.skin:j.shoe,n.tint);let m=.03;if(((g,v,b,y,_,M)=>{e.set(v,b,y);for(let w of[!1,!0])e.mir=w,ie(e,g,(T,A)=>{let S=A<.2?-80*(1-A/.2):A>.74?80*(A-.74)/.26:0,R=a(xt(.045,-.115,J(0,1,(A-.12)/.7)));return{o:[s+xt(0,.004,A),m*(u?.8:1),R],e1:[0,1,0],e2:kt,ax:te,el:S*me}},{rows:_,cols:h,max:.16,floor:5e-4,w:T=>{let A=J(-.075,-.125,T[2]),S=n.stiff?0:A,R=J(.075,.125,T[1]);return[rt.shinR,R,rt.footR,(1-R)*(1-S),rt.toeR,(1-R)*S]},uv:(T,A,S)=>[S[0]-s,S[2]]});e.mir=!1})(l,u?K.skin:i==="trainer"?K.shoe:K.leather,u?j.skin:j.shoe,n.tint,d),u&&t<3){let g=new ce,v=l.l[l.l.length-1];g.l.push({...v,k:.002,f:v.f}),e.set(K.leather,j.shoe,[.8,.75,.7]);let b=new ce(l),y=(_,M,w,T)=>{for(let A of[!1,!0])e.mir=A,ie(e,b,(R,I)=>({o:[s+.003,.022,a(xt(_,M,I))],e1:[0,1,0],e2:kt,ax:te,el:w}),{rows:t?2:4,cols:t?10:18,a0:-1.75,a1:1.75,max:.1,r:R=>R+.0035,w:R=>{let I=J(-.075,-.125,R[2]),C=J(.075,.125,R[1]);return[rt.shinR,C,rt.footR,(1-C)*(1-I),rt.toeR,(1-C)*I]}});e.mir=!1};y(-.045,-.085,0),y(-0,.02,.25)}}var Th=[[-.03,.07,.0092],[-.01,.078,.0096],[.0105,.073,.0092],[.03,.057,.0082]];function js(e,t,n={}){let i=n.fem?.9:1,s=30*me,r=Math.cos(s),o=Math.sin(s),a=ft.wrist,l=new ce;for(let[f,,d]of Th)l.cone(0,.004,f*.62,-.001,-Mn,f,.0145,d*1.18,.014);l.ell(-.006,-.034,-.022,.013,.03,.017,.02).ell(-.005,-.045,.026,.011,.034,.013,.02).cone(0,.02,0,0,-.004,0,.021,.02,.015,1.15);let u=[[-.004,-.018,-.022],[-.014,-.056,-.05],[-.018,-.09,-.06]];l.cone(...u[0],...u[1],.0145,.0112,.016).cone(...u[1],...u[2],.0112,.0086,.006);let c=f=>d=>{let h=d[1];if(f==="t"){let g=J(-.022,-.046,h)*J(-.024,-.034,d[2]);return[rt.handR,1-g,rt.thumR,g]}let m=J(-Mn+.012,-Mn-.01,h),x=J(-Mn-.03,-Mn-.05,h);return[rt.handR,1-m,rt.fingR,m*(1-x),rt.fin2R,m*x]},p=(f,d)=>[[a[0]+(f[0]*r-f[1]*o)*i,a[1]+(f[0]*o+f[1]*r)*i,a[2]+f[2]*i],[d[0]*r-d[1]*o,d[0]*o+d[1]*r,d[2]]];e.set(n.glove?K.knit:K.skin,n.glove?j.white:j.skin,n.tint);for(let f of[!1,!0]){if(e.mir=f,e.xf=p,t>1){let d=new ce(l);for(let[x,g,v]of Th)d.cone(-.001,-Mn,x,-.003,-Mn-g+v,x*.9,v*1.2,v,.016);let h=t>2?4:7,m=t>2?3:7;if(ie(e,d,(x,g)=>({o:[-.001,xt(.012,-.14,g),0],e1:te,e2:kt,ax:[0,-1,0],el:g===1?1.3:0}),{rows:m,cols:h,max:.06,w:c(),ao:!1}),t===2){let x=new ce(l);ie(e,x,(g,v)=>{let b=u[0],y=u[2];return{o:[xt(b[0],y[0],v),xt(b[1],y[1],v),xt(b[2],y[2],v)],e1:te,e2:kt,ax:[0,-1,0],el:v===1?1.2:0}},{rows:3,cols:5,max:.018,w:c("t"),ao:!1})}}else{ie(e,l,(h,m)=>({o:[-.001,xt(.012,-Mn-.004,m),0],e1:te,e2:kt,ax:[0,-1,0]}),{rows:t?5:13,cols:t?10:24,max:.058,w:c()});for(let[h,m,x]of Th){let g=new ce(l),v=m-x;g.cone(-.001,-Mn,h,-.002,-Mn-v*.52,h*1,x*1.02,x*.96,.006).cone(-.002,-Mn-v*.52,h,-.004,-Mn-v,h*.97,x*.96,x*.8,.004),ie(e,g,(y,_)=>{let M=Math.min(1,_/.82),w=_>.82?(_-.82)/.18:0;return{o:[xt(-.001,-.004,M),-Mn+.004-(v+.004)*M,h*xt(1,.97,M)],e1:te,e2:kt,ax:[0,-1,0],el:w*1.45}},{rows:t?4:11,cols:t?5:11,max:x*1.45,w:c(),uv:(y,_,M)=>[_,(M[1]+Mn)/-m],ao:t<1})}ie(e,l,(h,m)=>{let x=Math.min(1,m/.84),g=m>.84?(m-.84)/.16:0,[v,b,y]=u,_=x<.5?x*2:x*2-1,M=x<.5?v:b,w=x<.5?b:y,T=[y[0]-b[0],y[1]-b[1],y[2]-b[2]],A=Math.hypot(...T);return{o:[xt(M[0],w[0],_),xt(M[1],w[1],_),xt(M[2],w[2],_)],e1:[0,.5,-.866],e2:kt,ax:T.map(S=>S/A),el:g*1.45}},{rows:t?4:11,cols:t?5:11,max:.0185,w:c("t"),uv:(h,m,x)=>[m,5],ao:t<1})}e.xf=null}e.mir=!1}var Mn=.088;function D0(e={}){let t=new ce,n=Yt,i=e.fem?1:0,s=e.child?1:0,r=(e.jaw??.5)-.5,o=(e.nose??.5)-.5,a=e.thin?1:0,l=(m,x,g,v,b,y,_,M,w)=>t.ell(m,n+x,g,v,b,y,_,M,w),u=(m,x,g,v,b,y,_,M,w)=>t.ell2(m,n+x,g,v,b,y,_,M,w),c=(m,x,g,v,b,y,_,M,w,T,A)=>t.cone(m,n+x,g,v,n+b,y,_,M,w,T,A),p=(m,x,g,v,b,y,_,M,w,T,A)=>t.cone2(m,n+x,g,v,n+b,y,_,M,w,T,A);l(0,.028,.014,.0745,.084,.09,.02),l(0,.04,-.03,.062,.058,.054,.03),u(.052,.02,0,.022,.04,.045,.03),l(0,-.03,-.036,.056-a*.003,.052,.047,.03),u(.042,-.022,-.05,.023,.02,.027+a*.001,.022);let f=.05+r*.01-i*.006;p(f,-.052,-.004,.013+r*.008,-.096+s*.006,-.07,.0215-i*.002,.0165,.025),l(0,-.0965+s*.008,-.0745,.021+r*.01-i*.004,.015,.0155,.018),l(0,-.068,-.04,.04+r*.006,.034,.04,.03),e.fatf&&(u(.04,-.052,-.044,.026,.028,.028,.03),l(0,-.105,-.04,.04,.022,.036,.03)),c(-.036,.0195,-.0768,0,.0165,-.0818,.0112-i*.003,.01-i*.0015,.014),c(0,.0165,-.0818,.036,.0195,-.0768,.0105-i*.002,.0112-i*.003,.014),u(.032,-.001,-.0965,.021,.0132,.0205,.012,[0,-12,0],-1);let d=.109+o*.01-i*.003-s*.008;c(0,.012,-.0835,0,-.028,-d+.0035,.0078,.0088,.012),l(0,-.0345,-d,.0112+o*.002-i*.0024,.0098-i*.0014,.0118-i*.0012,.008),u(.0118+o*.002-i*.0022,-.0375,-.0955,.0082-i*.0018,.0082-i*.0016,.0115-i*.0012,.007),u(.0062-i*.001,-.0465,-.1005,.0042-i*8e-4,.005,.0062,.004,null,-1),l(0,-.0555,-.082,.024,.016,.0125,.012);let h=i?.0012:0;return c(-.0225,-.0655,-.0815,-.005,-.0604,-.0915,.0036+h,.0046+h,.007),c(-.005,-.0604,-.0915,.005,-.0604,-.0915,.0046+h,.0046+h,.004),c(.005,-.0604,-.0915,.0225,-.0655,-.0815,.0046+h,.0036+h,.007),c(-.0205,-.0688,-.0808,0,-.0728,-.0898,.0042+h,.0056+h,.008),c(0,-.0728,-.0898,.0205,-.0688,-.0808,.0056+h,.0042+h,.008),l(0,-.0545,-.0985,.003,.006,.0028,.005,null,-1),l(0,-.0845,-.092,.017,.0045,.005,.008,null,-1),u(.026,-.0665,-.085,.004,.005,.004,.006,null,-1),t.cone(0,n-.085,.006,0,n-.2,.026,.049-i*.008-s*.008,.056-i*.01-s*.006,.03),!i&&!s&&l(0,-.118,-.031,.0085,.013,.0085,.014),t.ell2(.026,n-.16,-.004,.014,.06,.014,.03),t}function C0(e,t,n,i="m"){let s=Math.atan2(Math.abs(e),-n);return t-pi(i==="w"?[[0,.072],[.55,.069],[.95,.045],[1.2,.012],[1.45,-.022],[1.62,.012],[1.95,.01],[2.15,-.03],[3.15,-.075]]:i==="r"?[[0,.088],[.35,.098],[.7,.09],[1,.055],[1.2,.01],[1.42,-.026],[1.58,.022],[1.95,.02],[2.15,-.02],[3.15,-.06]]:[[0,.073],[.45,.075],[.8,.062],[1.02,.036],[1.2,.004],[1.42,-.03],[1.56,.02],[1.95,.02],[2.12,-.018],[2.5,-.05],[3.15,-.062]],s)}var cg=(e,t,n)=>{let i=Math.atan2(Math.abs(e),-n),s=pi([[0,-.04],[.35,-.043],[.6,-.05],[.9,-.04],[1.2,-.018],[1.42,.01],[1.6,-.02],[3.15,-.09]],i);return Math.min(s-t,1.5*(1.56-i)*.05,(t+.112+Math.max(0,n+.05)*.15)*1.2)},hg=(e=1.465)=>{let t=[],n=(i,s,r,o)=>t.push([i,s,r,o]);return n(1.7,88,88,0),n(1.7,0,0,7),n(1.669,0,0,3.2),n(1.661,0,0,1.6),n(1.632,0,0,7),n(1.612,0,0,3),n(1.5965,0,0,5),n(1.5875,0,0,2),n(1.566,0,0,6.5),n(1.548,0,0,3),n(1.548,-58,-25,6),n(1.506,-22,-12,2.5),n(e,0,0,3),t};function td(e,t){let n=hg(t),i=kn.head[e][0],s=0;for(let a of n)s+=a[3];let r=[],o=0;for(let a of n)o+=a[3],r.push(o/s);return(a,l)=>{let u=1;for(;u<n.length-1&&l>r[u];)u++;let c=Math.max(0,Math.min(1,(l-r[u-1])/(r[u]-r[u-1]))),p=n[u-1],f=n[u],d=xt(p[0],f[0],c),h=xt(p[1],f[1],c)*me,m=xt(p[2],f[2],c)*me,x=d>1.6?.004:xt(.022,.004,J(1.48,1.6,d));return{o:[0,d,x],e1:te,e2:kt,ax:Pe,el:h===m?h:g=>xt(m,h,.5+.5*Math.cos(g)),t:l}}}var fg=e=>{let t=e<.5?e*2:2-e*2,n=t*(.52+.48*t*t*(1.5-.5*t));return e<.5?n/2:1-n/2};function ti(e,t,n={}){let i=D0(n),[s,r]=kn.head[t],o=td(t,n.yEnd??1.47),a=n.hairline||(n.fem?"w":"m"),l=t>1;l&&(i.l=i.l.filter(f=>f.s>0)),(l||n.cap!==void 0)&&(i.g=(f,d,h)=>{let m=C0(f,d-Yt,h,a);return m>0?(n.cap??.012)*J(0,.02,m):0}),e.set(K.face,j.skin),e.vr=l?2:0;let u=-.0662,c=t<2;return ie(e,i,o,{rows:s,cols:r,w:f=>{let d=f[1]-Yt,h=f[2],m=Math.abs(f[0]),x=J(1.575,1.525,f[1]-J(-.02,.05,h)*.02),g=J(1.515,1.465,f[1]),v=J(u+.003,u-.004,d-m*m*1.2+.001)*J(.075,.035,m+Math.max(0,h+.02))*J(-.125,-.1,d)*(1-x);return[rt.head,(1-x)*(1-v*.999),rt.jaw,v,rt.neck,x*(1-g*.7),rt.chest,x*g*.7]},max:.17,warp:fg,fat:f=>.25*J(-.01,-.05,f[1]-Yt),uv:(f,d,h)=>[cg(h[0],h[1]-Yt,h[2]),C0(h[0],h[1]-Yt,h[2],a)],ao:t<2}),e.vr=0,t<2&&ug(e,t,n),t<3&&n.ears!==!1&&dg(e,t,n),i}var Ui=[.0318,Yt-5e-4,-.0738],Vr=.0131,h7={x:Ui[0],y:Ui[1],z:Ui[2],r:Vr};function ug(e,t,n){let i=t?8:18,s=t?5:12,r=n.fem?1:0;for(let o of[!1,!0]){e.mir=o;let a=[rt.head,1];e.set(K.eye,j.white);let l=[];for(let p=0;p<=s;p++){let f=[],d=xt(1,-1,p/s);for(let h=0;h<=i;h++){let m=xt(-1.35,1.35,h/i),x=[Math.sin(m)*Math.cos(d),Math.sin(d),-Math.cos(m)*Math.cos(d)];f.push(e.v([Ui[0]+x[0]*Vr*1.06,Ui[1]+x[1]*Vr,Ui[2]+x[2]*Vr],x,a,o?-m:m,d))}l.push(f)}e.sheet(l);let u=t?9:24,c=t?3:7;for(let p of[1,-1]){e.set(K.lid,j.skin);let f=[];for(let d=0;d<=c;d++){let h=[];for(let m=0;m<=u;m++){let x=m/u*2-1,g=x*1.38+.04,v=Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/.92,2.2)),.75),b=p>0?(.305+r*.045)*v*(1-.1*x)-.02:-.215*v-.02,y=d===0?0:(d-1)/(c-1),_=xt(b,p*1.3,y),M=d===0?Vr*.985:Vr+.0013+.001*Math.sin(Math.min(1,y*3)*Math.PI)*(p>0?1:.8),w=[Math.sin(g)*Math.cos(_),Math.sin(_),-Math.cos(g)*Math.cos(_)],T=d===0?[0,-p,-.3]:w;h.push(e.v([Ui[0]+w[0]*M*1.06,Ui[1]+w[1]*M,Ui[2]+w[2]*M],T,a,p>0?y:y+2,x,d===0?.4:1))}f.push(h)}e.sheet(f)}}e.mir=!1}function dg(e,t,n){let i=new ce,s=Yt,r=.0725;i.ell(r+.006,s+.002,.017,.0085,.029,.0165,.006,[0,-24,8]).ell(r+.004,s-.021,.01,.0065,.0125,.0095,.008).ell(r+.0145,s+.004,.012,.0065,.0175,.0085,.005,[0,-24,8],-1).ell(r-.004,s-.002,.01,.01,.02,.01,.01);let[o,a]=t===0?[12,18]:t===1?[5,7]:[3,5];e.set(K.skin,j.skin,[1.02,.93,.9]);for(let l of[!1,!0])e.mir=l,ie(e,i,(u,c)=>{let p=xt(-86,86,c)*me;return{o:[r+.003,s+xt(-.012,.01,c),.014],e1:[0,0,-1],e2:kt,ax:Pe,el:p}},{rows:o,cols:a,w:()=>[rt.head,1],max:.05,uv:()=>[0,0]});e.mir=!1}function $s(e,t,n={}){let i=D0(n);i.l=i.l.filter(c=>c.s>0);let s=td(t,1.5),r=n.hairline||(n.fem?"w":"m"),o=n.layers??(t?2:8),a=n.len||((c,p,f)=>xt(.005,.017,J(.02,.09,p))),l=t?10:24,u=t?20:34;for(let c=0;c<o;c++){let p=(c+.35)/o;e.set(K.hair,j.hair);let f=new ce(i);f.g=(d,h,m)=>{let x=C0(d,h-Yt,m,r);return 8e-4+p*a(d,h-Yt,m)*J(-.004,.014,x)},ie(e,f,(d,h)=>s(d,h*.6),{rows:l,cols:u,w:d=>[rt.head,J(1.55,1.6,d[1]),rt.neck,1-J(1.55,1.6,d[1])],max:.2,uv:(d,h,m,x)=>[p,C0(m[0],m[1]-Yt,m[2],r)],ao:!1,dark:xt(.45,1,p)})}}function Oo(e,t,n={}){let i=Yt,s=new ce,r=D0({fem:1}),o=n.e??.026;s.ell(0,i+.032,.016,.083,.092,.102,.03).ell(0,i+.02,.078,.05,.055,.046,.05),s.cone(0,i-.03,.01,0,i-.13,.016,.072,.068,.05).cone2(.045,i-.055,-.028,.012,i-.112,-.06,.024,.018,.03),s.column(Do(No,()=>[o,o,o+.01]).filter(y=>y[0]>1),.03,2.3),Eh(s,o*.9,!0),I0(s,o*.8,!1,{fem:1}),s.ell2(.062,1.305,-.08,.062+o*.8,.06+o*.8,.044+o*.8,.07),t<3&&(s.g=(y,_,M)=>{let w=_-i,T=N0(y,M),A=.002*he(y*24,_*16,M*24),S=J(-.05,-.11,w),R=J(-.17,-.24,w);return A+=S*(1-R*.6)*.0055*Math.sin(_*120+2.6*Math.cos(T)+T*1.2+2*he(y*9,_*6,M*9)),A+=R*.0055*Math.sin(T*8+3*he(y*6,_*5,M*6)),A+=(1-S)*.0026*J(-.04,.02,M)*Math.sin(T*3+w*90+2*he(y*12,_*12,M*12)),A});let[a,l,u]=[[6,20,14],[4,12,9],[3,7,5],[2,4,3]][t],c=[46,26,14,8][t],p=.0575,f=-.112,d=(p+f)/2,h=(p-f)/2,m=n.face??1,x=n.front??50,g=n.back??42,v=n.side??-7,b=y=>{if(y<a)return{o:[0,i+.01,.014],e1:te,e2:kt,ax:Pe,el:xt(88,27,y/a)*me,op:0};if(y<a+l){let M=(y-a)/(l-1)*Math.PI;return{o:[0,i+d+h*Math.cos(M),.012],e1:te,e2:kt,ax:Pe,el:0,op:m*Math.pow(Math.max(0,Math.sin(M)),.7)}}let _=(y-a-l+1)/u;return{o:[0,1.478,.012],e1:te,e2:kt,ax:Pe,el:M=>{let w=Math.cos(M),T=-Math.atan(Math.tan((w>0?x:g)*me)*Math.pow(Math.abs(w),.85)+Math.tan(v*me))/me+2.5*Math.sin(M*5+1);return xt(30,T,_)*me},op:0,cape:1}};e.set(K.scarf,j.acc,n.tint),ie(e,s,b,{rows:a+l+u,cols:c,a0:(y,_)=>_.op,a1:(y,_)=>Math.PI*2-_.op,max:(y,_,M)=>y.cape&&Math.abs(M)>.5?.185/Math.abs(M):.3,w:y=>{let _=y[1],M=J(1.585,1.515,_),w=J(1.5,1.43,_),T=[rt.head,1-M,rt.neck,M*(1-w)],A=qe(y);for(let S=1;S<A.length;S+=2)T.push(A[S-1],A[S]*M*w);return T},fat:y=>J(1.44,1.22,y[1])*(y[2]<0?1:.62),uv:(y,_,M)=>[_*.1,M[1]],lip:t<2?[1]:null,lipD:.012,r:(y,_,M,w,T,A,S)=>{if(_.cape)return y;if(!_.op)return Math.max(y,r.cast(_.o[0],_.o[1],_.o[2],T,A,S,.2)+.004);let R=Math.min(M,Math.PI*2-M)-_.op;if(R>.25)return y;let I=r.cast(_.o[0],_.o[1],_.o[2],T,A,S,.2)+.0034;return xt(I,Math.max(y,I)+.0025,J(-.01,.12,R))}}),t<2&&e.set(K.scarf,j.acc,[.9,.9,.9])}function Rh(e,t,n={}){let i=n.style||"long",s=Yt,r=new ce,o=D0({fem:1}),a=i==="pony",l=a?0:.007;r.ell(0,s+.032,.013,.08+l,.087+l,.097+l,.03),a?r.ell(0,s-.01,.05,.066,.07,.052,.04):(r.cone2(.062,s+.01,.026,.07,s-(i==="bob"?.085:.2),.052,.033,.032,.05),r.ell(0,s-(i==="bob"?.04:.09),.066,.078,i==="bob"?.1:.155,.044,.05)),t<3&&(r.g=(m,x,g)=>{let v=N0(m,g);return .003*Math.sin(v*9+3*he(m*9,x*4,g*9))+.0022*he(m*30,x*9,g*30)});let u=a?[[.068,0],[.064,.4],[.048,.82],[.02,1.12],[-.01,1.36],[-.04,1.62],[-.075,1.9]]:i==="bob"?[[.068,0],[.062,.4],[.045,.8],[.02,1.05],[-.02,1.2],[-.1,1.32],[-.13,1.6]]:[[.068,0],[.062,.4],[.045,.82],[.02,1.1],[-.02,1.26],[-.08,1.36],[-.16,1.6],[-.25,2]],c=u[u.length-1][0],[p,f]=[[7,26],[4,14],[3,8],[2,4]][t],d=[44,24,13,8][t];if(e.set(K.mane,j.hair),ie(e,r,m=>{if(m<p)return{o:[0,s+.012,.012],e1:te,e2:kt,ax:Pe,el:xt(88,30,m/p)*me,op:0};let x=(m-p)/(f-1),g=xt(.068,c,Math.pow(x,1.25));return{o:[0,s+g,.012],e1:te,e2:kt,ax:Pe,el:0,op:pi(u,g)}},{rows:p+f,cols:d,a0:(m,x)=>x.op,a1:(m,x)=>Math.PI*2-x.op,max:.22,w:m=>{let x=J(1.6,1.5,m[1]),g=J(1.52,1.42,m[1]);return[rt.head,1-x*.75,rt.neck,x*.75*(1-g),rt.chest,x*.75*g]},uv:(m,x,g)=>[x*.1,g[1]],ao:!1,r:(m,x,g,v,b,y,_)=>{let M=Math.min(g,Math.PI*2-g)-x.op,w=o.cast(x.o[0],x.o[1],x.o[2],b,y,_,.2);return x.op&&M<.3&&x.o[1]>s-.02?xt(w+.001,Math.max(m,w+.004),J(-.01,.22,M)):Math.max(m,w+.003)}}),a){let m=new ce().cone(0,s+.04,.1,0,s+.02,.142,.016,.026,.02).cone(0,s+.02,.142,0,s-.09,.15,.027,.022,.03).cone(0,s-.09,.15,0,s-.19,.128,.022,.005,.03);ie(e,m,(x,g)=>({o:[0,xt(s+.055,s-.19,g),pi([[0,.118],[.3,.144],[.65,.15],[1,.128]],g)],e1:te,e2:kt,ax:Pe,el:g===0?1.2:0}),{rows:t?6:14,cols:t?7:14,max:.05,w:()=>[rt.head,1],ao:!1})}}function ls(e,t,n={}){if(t>1)return;let i=t?14:30,s=n.gap??.2,r=n.fem?.88:1,o=[[0,-.012],[-.001,.012],[.001,.03],[.006,.034],[.012,.029],[.02,.006],[.026,-.01]],a=[],l=[rt.chest,.62,rt.neck,.38];e.set(n.kind??K.cloth,n.slot??j.top,n.tint);for(let c=0;c<o.length;c++){let p=[];for(let f=0;f<=i;f++){let d=s+(Math.PI*2-2*s)*f/i,h=Math.max(0,Math.cos(d)),m=Math.pow(Math.max(0,Math.cos(d/1)),3),x=o[c][0]*(n.flat??1)+(c>3?.012*m:0),g=o[c][1]-(c>4?.026*m*(c-4)/2:0);p.push([Math.sin(d)*(.066*r+x),1.487-.036*h+(d>1.6&&d<4.7?.004:0)+g,.02-Math.cos(d)*(.066*r+x)-.01*h])}a.push(p)}let u=a.map((c,p)=>c.map((f,d)=>{let h=a[Math.max(0,p-1)][d],m=a[Math.min(a.length-1,p+1)][d],x=c[Math.max(0,d-1)],g=c[Math.min(i,d+1)],v=[m[0]-h[0],m[1]-h[1],m[2]-h[2]],b=[g[0]-x[0],g[1]-x[1],g[2]-x[2]],y=[v[1]*b[2]-v[2]*b[1],v[2]*b[0]-v[0]*b[2],v[0]*b[1]-v[1]*b[0]],_=Math.hypot(...y)||1;return y=y.map(M=>M/_),(p<2?y[0]*f[0]+y[2]*(f[2]-.02)>0:p>3?y[0]*f[0]+y[2]*(f[2]-.02)<0:y[1]<0)&&(y=y.map(M=>-M)),e.v(f,y,l,d/i*.4+2,3+p*.012,p<2?.5:1)}));e.sheet(u)}function Ch(e,t,n={}){if(t>1)return;let i=t?14:28,s=n.fem?.86:1,r=n.h??.014,o=[[-.004,-.016],[-.003,r*.6],[.001,r],[.006,r*.7],[.009,-.012]],a=[rt.chest,.66,rt.neck,.34];e.set(n.kind??K.robe,n.slot??j.top,n.tint??[.93,.93,.93]),e.vr=1;let l=o.map((u,c)=>{let p=[];for(let f=0;f<=i;f++){let d=Math.PI*2*f/i,h=Math.max(0,Math.cos(d)),m=(n.r??.066)*s+u[0],x=c<2?-1:c>2?1:0;p.push(e.v([Math.sin(d)*m,1.484-.034*h*h+u[1],.021-Math.cos(d)*m*1.02-.01*h],[Math.sin(d)*x,c===2?1:.25,-Math.cos(d)*x],a,d*.07,3,c<2?.5:.95))}return p});e.sheet(l),e.vr=0}var Ph={};gd(Ph,{BIKE:()=>Vg,GRIP:()=>sd,GROUND:()=>sn,HAND:()=>Qe,HEAD_:()=>Le,apron:()=>Ug,backpack:()=>Zg,badges:()=>qg,beret:()=>mg,bicycle:()=>Gg,bouquet:()=>Eg,breadboard:()=>Bg,broom:()=>Mg,camera:()=>Wg,cane:()=>_g,cap:()=>pg,fishrod:()=>wg,glasses:()=>yg,handbag:()=>Ig,helmet:()=>bg,inHand:()=>mi,ladle:()=>Ag,lathe:()=>Zt,onBody:()=>cs,part:()=>lt,peaked:()=>xg,phoneBox:()=>Tg,pod:()=>Gr,rbox:()=>fe,rod:()=>rn,shawl:()=>Yg,shopping:()=>Cg,sunhat:()=>vg,taqiyah:()=>id,tawla:()=>Hg,teaglass:()=>Rg,tie:()=>Xg,tray:()=>Sg,turban:()=>gg,veil:()=>Og,whistle:()=>Fg});var ed={glasses:1,shades:2,cap:3,turban:4,stick:5,pack:6,bags:7,phone:8,hair:9,tool:10,extra:11,hair2:12};var Le=[rt.head,1],Qe=[rt.handR,1],sn=[rt.a,1],lt=(e,t,n)=>{let i=e.part;e.part=ed[t]||0,n(),e.part=i},nd=(e,t,n)=>{let i=Math.cos(t*me),s=Math.sin(t*me),r=Math.cos(e*me),o=Math.sin(e*me),a=Math.cos(n*me),l=Math.sin(n*me);return u=>{let[c,p,f]=u,d=c*a-p*l;return p=c*l+p*a,c=d,d=p*r-f*o,f=p*o+f*r,p=d,[c*i+f*s,p,f*i-c*s]}};function Zt(e,t,n,i={}){let{x:s=0,y:r=0,z:o=0,rx:a=1,rz:l=1,w:u=Le,a0:c=0,a1:p=Math.PI*2}=i,f=i.rot?nd(...i.rot):m=>m,d=t.map(([m,x],g)=>{let v=[];for(let b=0;b<=n;b++){let y=c+(p-c)*b/n,_=m*(i.wob?i.wob(y,g):1);v.push([Math.sin(y)*_*a,x+(i.lift?i.lift(y,g):0),-Math.cos(y)*_*l])}return v}),h=d.map((m,x)=>m.map((g,v)=>{let b=d[Math.max(0,x-1)][v],y=d[Math.min(d.length-1,x+1)][v],_=p-c>6.28,M=m[v?v-1:_?n-1:0],w=m[v<n?v+1:_?1:n],T=[y[0]-b[0],y[1]-b[1],y[2]-b[2]],A=[w[0]-M[0],w[1]-M[1],w[2]-M[2]],S=[A[1]*T[2]-A[2]*T[1],A[2]*T[0]-A[0]*T[2],A[0]*T[1]-A[1]*T[0]],R=Math.hypot(...S);R<1e-9&&(S=[0,x?-1:1,0],R=1),S=S.map(L=>L/R*(i.in?-1:1));let I=f(g),C=f(S);return e.v([I[0]+s,I[1]+r,I[2]+o],C,typeof u=="function"?u(I):u,i.u??v/n*.5,i.v0!==void 0?i.v0-g[1]:g[1],i.ao??1)}));return e.sheet(h),h}function rn(e,t,n,i,s=i,r=6,o=Qe,a=!0){let l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],u=Math.hypot(...l)||1;l.forEach((x,g)=>l[g]=x/u);let c=Math.abs(l[1])<.9?[0,1,0]:[1,0,0],p=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],f=Math.hypot(...p);p=p.map(x=>x/f);let d=[l[1]*p[2]-l[2]*p[1],l[2]*p[0]-l[0]*p[2],l[0]*p[1]-l[1]*p[0]],h=(x,g,v)=>{let b=[];for(let y=0;y<=r;y++){let _=y/r*Math.PI*2,M=Math.cos(_),w=Math.sin(_),T=[p[0]*M+d[0]*w,p[1]*M+d[1]*w,p[2]*M+d[2]*w];b.push(e.v([x[0]+T[0]*g,x[1]+T[1]*g,x[2]+T[2]*g],v||T,o,y/r*g*6,x===t?0:u))}return b},m=[h(t,i),h(n,s)];if(e.sheet(m),a&&r>4){e.sheet([h(n,s,l),h(n,0,l)]);let x=l.map(g=>-g);e.sheet([h(t,i,x),h(t,0,x)])}}function fe(e,t,n,i,s,r,o,a,l=null){let u=l?nd(...l):c=>c;for(let c of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){let p=c[0]?[0,1,0]:[1,0,0],f=[c[1]*p[2]-c[2]*p[1],c[2]*p[0]-c[0]*p[2],c[0]*p[1]-c[1]*p[0]],d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,m])=>{let x=[(c[0]+p[0]*h+f[0]*m)*s,(c[1]+p[1]*h+f[1]*m)*r,(c[2]+p[2]*h+f[2]*m)*o],g=u(x),v=u(c);return e.v([t+g[0],n+g[1],i+g[2]],v,a,x[0]+x[2],x[1]+x[2])});e.sheet([[d[0],d[1]],[d[3],d[2]]])}}var Gr=(e,t,n,i,s,r,o,a,l,u,c=3.2)=>{let p=[];for(let f=0;f<=l;f++){let d=Math.PI*(f/l-.5),h=[];for(let m=0;m<=u;m++){let x=m/u*Math.PI*2,g=[Math.cos(d)*Math.sin(x),-Math.sin(d),-Math.cos(d)*Math.cos(x)],v=1/Math.pow(Math.abs(g[0])**c+Math.abs(g[1])**c+Math.abs(g[2])**c,1/c),b=[g[0]*v,g[1]*v,g[2]*v],y=b.map(M=>Math.sign(M)*Math.abs(M)**(c-1));y=[y[0]/s,y[1]/r,y[2]/o];let _=Math.hypot(...y);h.push(e.v([t+b[0]*s,n+b[1]*r,i+b[2]*o],y.map(M=>M/_),typeof a=="function"?a([t+b[0]*s,n+b[1]*r,i+b[2]*o]):a,b[0]*s,b[1]*r,1))}p.push(h)}e.sheet(p)},Ln={x:0,z:.01,rx:.0815,rz:.0985},Hr=e=>[28,14,8,6][e];function pg(e,t,n={}){let i=Yt+.046,s=Hr(t);e.set(K.cloth,n.slot??j.acc,n.tint),e.vr=1,Zt(e,[[0,.088],[.42,.082],[.76,.062],[.96,.032],[1.03,0],[1.02,-.012]],s,{...Ln,y:i});let r=n.back?1:-1,o=[],a=t?5:12;for(let[l,u,c]of[[.98,0,1],[1.55,-.01,1]]){let p=[];for(let f=0;f<=a;f++){let d=-1.05+2.1*f/a,h=l===.98?1:1+.72*Math.pow(Math.cos(d*.9),.7);p.push(e.v([Math.sin(d)*Ln.rx*(l===.98?1:1.04),i-.004+u-.016*Math.abs(Math.sin(d))*(l>1?1:.3),Ln.z+r*Math.cos(d)*Ln.rz*h],[0,c,r*.25],Le,f/a*.1,l*.1,.95))}o.push(p)}e.sheet(o),e.vr=0}function mg(e,t,n={}){let i=Hr(t);e.set(K.knit,n.slot??j.acc,n.tint??[.12,.12,.14]),Zt(e,[[0,.05],[.6,.052],[1.06,.038],[1.22,.014],[1.17,-.006],[1,-.016],[.99,-.034]],i,{...Ln,y:Yt+.066,rot:[6,0,9],wob:(s,r)=>r>1&&r<5?1+.1*Math.sin(s+.4):1}),t<2&&(e.set(K.metal,j.white,[.85,.72,.35]),fe(e,-.03,Yt+.066,-.092,.01,.012,.003,Le,[-10,18,0]))}function xg(e,t,n={}){let i=Hr(t),s=Yt+.056;e.set(K.cloth,n.slot??j.acc,n.tint),e.vr=1,Zt(e,[[0,.066],[.9,.07],[1.26,.052],[1.2,.04],[1.02,.022],[1.02,-.012]],i,{...Ln,y:s,rot:[-5,0,0]}),e.set(K.leather,j.white,[.06,.06,.07]),Zt(e,[[1.02,.01],[1.6,-.022]],t?5:12,{...Ln,y:s-.012,a0:-1,a1:1}),e.vr=0}function id(e,t,n={}){e.set(K.knit,n.slot??j.white,n.tint??[.94,.93,.89]),Zt(e,[[0,.064],[.55,.06],[.9,.044],[1.01,.016],[1.02,-.014]],Hr(t),{...Ln,y:Yt+.064})}function gg(e,t,n={}){let i=[36,18,9,6][t];id(e,Math.max(1,t),n),e.set(K.scarf,n.slot??j.white,n.tint??[.95,.94,.9]);let s=(r,o)=>1+.045*Math.sin(r*2+o*2.1)+.02*Math.sin(r*5+o*3);Zt(e,t>1?[[.8,.046],[1.24,.034],[1.3,.004],[1,-.026]]:[[.74,.046],[1.02,.052],[1.22,.04],[1.24,.024],[1.33,.014],[1.3,-.006],[1.2,-.012],[1.16,-.026],[.99,-.032]],i,{...Ln,y:Yt+.06,wob:s,lift:(r,o)=>.006*Math.sin(r+o*1.3)})}function vg(e,t,n={}){let i=Hr(t);e.set(K.straw,n.slot??j.white,n.tint??[.8,.7,.5]),Zt(e,[[0,.098],[.62,.096],[.88,.078],[1,.034],[1.03,0],[1.5,-.01],[1.92,-.018],[1.93,-.022],[1.03,-.01]],i,{...Ln,y:Yt+.05,wob:(s,r)=>r>4?1+.03*Math.sin(s*3):1}),t<2&&(e.set(K.cloth,j.acc),e.vr=1,Zt(e,[[1.01,.03],[1.05,.002]],i,{...Ln,y:Yt+.05}),e.vr=0)}function bg(e,t,n={}){let i=Hr(t);e.set(K.glass,n.slot??j.acc,n.tint),Zt(e,[[0,.11],[.55,.1],[.95,.07],[1.22,.02],[1.27,-.03],[1.22,-.075],[1.05,-.09]],i,{...Ln,y:Yt+.036,z:.016})}function yg(e,t,n=!1){if(t>1){if(n&&t===2){e.set(K.glass,j.white,[.05,.05,.06]);for(let o of[-1,1])fe(e,o*.032,Yt,-.0985,.019,.013,.002,Le)}return}let i=t?10:20,s=-.101,r=Yt+5e-4;e.set(K.leather,j.white,n?[.1,.09,.09]:[.16,.11,.08]);for(let o of[-1,1]){let a=(p,f)=>{let d=[];for(let h=0;h<=i;h++){let m=h/i*Math.PI*2,x=Math.cos(m),g=Math.sin(m),v=Math.pow(Math.abs(x)**3+Math.abs(g)**3,-1/3);d.push([o*.0325+x*v*.0205*p,r-.001+g*v*.016*p,s+f+.01*Math.abs(x*.0205+.0325-.02)/.04])}return d},l=a(1,0),u=a(.86,-.0015),c=[0,0,-1];if(e.sheet([l.map(p=>e.v(p,c,Le)),u.map(p=>e.v(p,c,Le))]),n){let p=e.slot,f=e.tint;e.set(K.glass,j.white,[.07,.06,.06]);let d=[o*.0325,r-.001,s-.002];e.sheet([u.map(h=>e.v(h,c,Le)),u.map(()=>e.v(d,c,Le))]),e.set(K.leather,p,f)}rn(e,[o*.053,r+.004,s+.012],[o*.077,r+.003,.006],.0016,.0016,4,Le,!1)}rn(e,[-.013,r+.003,s],[.013,r+.003,s],.0016,.0016,4,Le,!1)}var F0=Math.cos(30*me),U0=Math.sin(30*me),sd=[-.024,-.082,0];function mi(e,t,n=!1){let i=e.xf,s=e.mir;e.mir=n,e.xf=(r,o)=>[[ft.wrist[0]+r[0]*F0-r[1]*U0,ft.wrist[1]+r[0]*U0+r[1]*F0,ft.wrist[2]+r[2]],[o[0]*F0-o[1]*U0,o[0]*U0+o[1]*F0,o[2]]],t(),e.xf=i,e.mir=s}var[ve,be]=sd;function _g(e,t){let n=[8,5,3,3][t];mi(e,()=>{e.set(K.wood,j.white,[.42,.27,.15]);let i=[[ve,be-.035,.058],[ve,be+.002,.042],[ve,be+.01,0],[ve,be-.002,-.034],[ve,be-.04,-.046],[ve,be-.755,-.03]];for(let s=t>1?4:0;s<5;s++)rn(e,i[s],i[s+1],.0092,.0092,n,Qe,!1)})}function Mg(e,t){let n=[8,5,3,3][t];mi(e,()=>{e.set(K.wood,j.white,[.62,.45,.26]),rn(e,[ve,be,-.62],[ve,be,.8],.0115,.0115,n,Qe,t<2),e.set(K.straw,j.white,[.55,.4,.2]),fe(e,ve,be,.82,.17,.022,.03,Qe);for(let i=0;i<(t>1?1:4);i++)fe(e,ve+(t>1?0:(i-1.5)*.088),be,.9,t>1?.18:.04,.02,.07,Qe,[0,t>1?0:(i-1.5)*5,0])})}function wg(e,t){let n=[7,4,3,3][t];mi(e,()=>{e.set(K.wood,j.white,[.55,.4,.2]);let i=[[0,.22,.011],[0,-.8,.0085],[.004,-1.7,.0055],[.014,-2.5,.003]];for(let s=0;s<3;s++)rn(e,[ve,be-i[s][0],i[s][1]],[ve,be-i[s+1][0],i[s+1][1]],i[s][2],i[s+1][2],n,Qe,!1);t<2&&(e.set(K.plain,j.white,[.8,.8,.8]),rn(e,[ve,be-.014,-2.5],[ve,be-3.04,-.956],.0012,.0012,3,Qe,!1))})}function Sg(e,t){let n=[26,14,8,6][t];mi(e,()=>{let i=[0,0,90],s={x:-.032,y:-.095,z:0,w:Qe,rot:i};if(e.set(K.metal,j.white,[.78,.78,.78]),Zt(e,[[0,.002],[.15,.003],[.168,.018],[.172,.018],[.158,-.003],[0,-.004]],n,s),t>1)return;let r=t?7:12;for(let[o,a]of[[.07,.05],[-.06,.07],[0,-.08],[-.085,-.03],[.09,-.045]].slice(0,t?3:5)){let l={...s,x:s.x-.003,y:s.y+o,z:a};e.set(K.glass,j.white,[.42,.13,.04]),Zt(e,[[0,.06],[.021,.06],[.019,.03],[.021,.003]],r,l),e.set(K.glass,j.white,[.8,.82,.8]),Zt(e,[[.0215,.08],[.0225,.061]],r,l)}},!0)}function Tg(e){mi(e,()=>{e.set(K.glass,j.white,[.1,.1,.12]),fe(e,-.03,-.085,.004,.0045,.074,.036,Qe)})}function Ag(e,t){mi(e,()=>{e.set(K.metal,j.white,[.75,.75,.74]),rn(e,[ve,be,.05],[ve,be,-.3],.005,.004,4,Qe,!1),Zt(e,[[.04,0],[.034,-.026],[0,-.036]],t?7:14,{x:ve,y:be-.012,z:-.325,w:Qe,rot:[90,0,0]})})}function Eg(e,t){mi(e,()=>{e.set(K.plain,j.white,[.3,.48,.24]),rn(e,[ve,be,.06],[ve,be,-.09],.012,.03,6,Qe,!1);let n=[[.95,.92,.88],[.93,.62,.68],[.97,.94,.9],[.86,.36,.46]];for(let i=0;i<(t>1?1:9);i++){let s=i*2.4,r=t>1?0:.02*Math.sqrt(i);e.set(K.plain,j.white,n[i%4]),Zt(e,[[0,.026],[.02,.018],[.027,0],[0,-.022]],t>1?6:7,{x:ve+Math.cos(s)*r*1.6,y:be+Math.sin(s)*r*1.6,z:-.125+r*.5,w:Qe,rot:[90,0,0],...t>1?{rx:2.6,rz:2.6}:{}})}})}function Rg(e,t){mi(e,()=>{let n={x:-.04,y:-.108,z:.02,w:Qe,rot:[-90,0,0]},i=t?7:12;e.set(K.glass,j.white,[.42,.13,.04]),Zt(e,[[0,.056],[.021,.056],[.019,.03],[.021,0]],i,n),e.set(K.glass,j.white,[.8,.82,.8]),Zt(e,[[.0215,.078],[.0225,.057]],i,n)})}function Cg(e,t){let n=[16,8,5,4][t];for(let i of[!1,!0])mi(e,()=>{if(e.set(K.plain,j.white,i?[.92,.92,.9]:[.42,.62,.86]),Gr(e,ve-.006,be-.3,0,.062,.125,.105,Qe,t>1?3:5,n,2.6),t<2)for(let s of[-1,1])rn(e,[ve,be,s*.012],[ve-.004,be-.2,s*.066],.004,.01,4,Qe,!1)},i)}var cs=(e,t)=>{e.grow=n=>J(1.42,1.2,n[1])*(n[2]<0?1:.6),t(),e.grow=null},z0=e=>qe([e[0]*.6,Math.min(1.4,e[1]),e[2]]);function Pg(e,t,n={}){let i=[22,12,7,5][t],s=[12,6,4,3][t];if(e.set(K.denim,n.slot??j.acc,n.tint),e.vr=1,Gr(e,0,1.235,.205,.145,.205,.082,z0,s,i,3),t<2){Gr(e,0,1.165,.285,.105,.095,.032,z0,t?4:8,t?8:16,3);let r=[[1.44,.1,.075],[1.485,.02,.08],[1.45,-.075,.088],[1.36,-.128,.102],[1.25,-.135,.122],[1.14,-.095,.15],[1.09,.02,.172],[1.1,.12,.13]].map(([o,a,l])=>[o+(o>1.4?(n.out||0)*.7:0),a<0?a-(n.out||0):a,l]);for(let o of[!1,!0]){e.mir=o;let a=[],l=[];r.forEach(([u,c,p],f)=>{let d=r[Math.max(0,f-1)],h=r[Math.min(r.length-1,f+1)],m=h[0]-d[0],x=h[1]-d[1],g=Math.hypot(m,x)||1,v=[.3,-x/g*-1,0],b=[.25,f<3?.8:0,f<1?.4:f>5?.1:-.8];a.push(e.v([p-.021,u,c-.004],b,z0([p,u,c]),0,f*.06)),l.push(e.v([p+.021,u-.004,c+(f>1&&f<6?.01:0)],b,z0([p,u,c]),.04,f*.06))}),e.sheet([a,l])}e.mir=!1}e.vr=0}function Ig(e,t,n={}){let i=[18,10,6,4][t],s=[rt.pelvis,.5,rt.spine,.5];if(e.set(K.leather,n.slot??j.shoe,n.tint),Gr(e,.225,.96,.03,.04,.095,.13,s,t>1?3:5,i,3.4),t<2)for(let[r,o]of[[[.225,1.04,-.06],[.165,1.45,-.03]],[[.225,1.04,.12],[.165,1.45,.06]],[[.165,1.45,-.03],[.158,1.478,.015]],[[.158,1.478,.015],[.165,1.45,.06]]])rn(e,r,o,.0065,.0065,4,a=>a,!1)}function Lg(e,t){let n=qe([0,1.2,-.15]);if(e.set(K.leather,j.white,[.07,.07,.08]),fe(e,0,1.165,-.175,.062,.04,.026,n),t<2){Zt(e,[[0,.062],[.026,.06],[.03,0]],t?9:16,{x:.008,y:1.162,z:-.2,w:n,rot:[-90,0,0]}),e.set(K.leather,j.white,[.25,.16,.1]);for(let i of[-1,1])rn(e,[i*.058,1.19,-.17],[i*.075,1.47,-.045],.006,.006,4,qe([0,1.3,0]),!1)}}function Ng(e,t,n={}){if(t>2)return;let i=o=>qe(o);if(n.bow){e.set(K.cloth,n.slot??j.acc,n.tint),e.vr=1;for(let o of[-1,1])Zt(e,[[0,0],[.012,.01],[.02,.04],[0,.044]],t>1?4:8,{x:0,y:1.452,z:-.088,w:[rt.chest,.8,rt.neck,.2],rot:[0,0,-o*90],rz:.5});e.vr=0;return}e.set(K.cloth,n.slot??j.acc,n.tint),e.vr=1;let s=n.z||(o=>pi([[1.475,-.076],[1.45,-.086],[1.4,-.114],[1.33,-.136],[1.22,-.142],[1.1,-.138]],o)),r=[[1.474,.015],[1.448,.012],[1.36,.018],[1.24,.027],[1.1,.035],[1.065,.002]].map(([o,a])=>[-1,-.4,.4,1].map(l=>e.v([l*a,o,s(o)-(Math.abs(l)<.5?.006:0)],[l*.3,.1,-.95],i([l*a,o,s(o)]),l*a,o)));e.sheet(r),e.vr=0}function Dg(e,t){if(t>1)return;let n=i=>[i>0?rt.clavR:rt.clavL,.7,rt.chest,.3];for(let i of[-1,1])e.set(K.plain,j.acc),fe(e,i*.128,1.478,.014,.046,.004,.024,n(i),[0,0,-i*24]),e.set(K.metal,j.white,[.9,.75,.35]),fe(e,i*.135,1.482,.014,.01,.004,.01,n(i),[0,45,-i*24]);e.set(K.metal,j.white,[.9,.78,.4]),fe(e,.078,1.335,-.15,.014,.016,.004,qe([.07,1.33,-.1]))}function Fg(e,t){t>1||(e.set(K.metal,j.white,[.62,.6,.55]),fe(e,.006,Yt-.0675,-.103,.0055,.006,.013,[rt.jaw,.5,rt.head,.5]))}function Ug(e,t,n,i={}){let s=[20,10,6,4][t],r=[16,9,5,3][t];e.set(K.cloth,i.slot??j.acc,i.tint),e.vr=1,ie(e,n,(o,a)=>({o:[0,xt(i.y0??.6,i.y1??1.32,a),.012],e1:te,e2:kt,ax:Pe,el:0}),{rows:r,cols:s,a0:(o,a)=>-xt(1.25,.62,J(.55,.75,o)),a1:(o,a)=>xt(1.25,.62,J(.55,.75,o)),max:.4,r:o=>o+.008,w:o=>{let a=o[1],l=J(.95,.78,a),u=qe(o);return a>.95?u:[rt.pelvis,1-l,rt.thighL,l*J(.08,-.08,o[0]),rt.thighR,l*J(-.08,.08,o[0])]},uv:(o,a,l)=>[a*.15,l[1]]}),e.vr=0}function zg(e,t,n={}){if(t>2)return;e.set(K.scarf,n.slot??j.acc,n.tint);let i=[[1.2,-.15,.06],[1.33,-.142,.072],[1.43,-.098,.078],[1.488,-.03,.086],[1.505,.045,.07],[1.505,.09,0]],s=[...i.map(a=>[a[2],a[0],a[1]]),...i.slice(0,5).reverse().map(a=>[-a[2],a[0],a[1]])],r=t>1?3:5,o=s.map((a,l)=>{let u=s[Math.max(0,l-1)],c=s[Math.min(s.length-1,l+1)],p=[c[0]-u[0],c[1]-u[1],c[2]-u[2]],f=Math.hypot(...p)||1,d=[a[0],(a[1]-1.4)*1.4,a[2]-.012],h=Math.hypot(...d)||1;d=d.map(g=>g/h);let m=[(p[1]*d[2]-p[2]*d[1])/f,(p[2]*d[0]-p[0]*d[2])/f,(p[0]*d[1]-p[1]*d[0])/f],x=[];for(let g=0;g<=r;g++){let v=g/r*2-1,b=.036,y=.012*(1-v*v)+.01;x.push(e.v([a[0]+m[0]*v*b+d[0]*y,a[1]+m[1]*v*b+d[1]*y,a[2]+m[2]*v*b+d[2]*y],[d[0]+m[0]*v*.7,d[1]+m[1]*v*.7,d[2]+m[2]*v*.7],qe(a),v*.06,l*.09,1-.3*v*v))}return x});e.sheet(o)}function Og(e,t){let n=[18,10,6,4][t],i=[16,9,5,3][t],s=[];e.set(K.veil,j.white,[.98,.97,.95]);for(let r=0;r<=i;r++){let o=r/i,a=xt(Yt+.118,.52,Math.pow(o,1.15)),l=[];for(let u=0;u<=n;u++){let c=(u/n-.5)*xt(2.6,2.1,o)+Math.PI,p=xt(.105,.34,Math.pow(o,.8))*(1+.05*Math.sin(u*2.6)*o)*(o<.06?.3:1);l.push(e.v([Math.sin(c)*p*.95,a,.016-Math.cos(c)*p],[Math.sin(c),.15,-Math.cos(c)],o<.28?Le:[rt.chest,J(1.1,.28,o*1.1)*.6+.1,rt.pelvis,J(.28,1,o)],u*.03,a))}s.push(l)}e.sheet(s),t<2&&(e.set(K.metal,j.white,[.95,.92,.85]),Zt(e,[[.86,.03],[.98,0]],t?14:28,{...Ln,y:Yt+.078,a0:-1.5,a1:1.5,wob:(r,o)=>o?1:1+.05*Math.cos(r*9)}))}function Bg(e,t){let n=Yt+.128,i=.3,s=.56;if(e.set(K.straw,j.white,[.62,.47,.27]),t>1){fe(e,0,n+.015,0,s,.016,i,Le),e.set(K.bread,j.white),fe(e,0,n+.055,0,s*.94,.028,i*.92,Le);return}for(let o of[-1,1])fe(e,0,n+.01,o*i,s,.01,.012,Le),fe(e,0,n+.05,o*i,s,.006,.008,Le),fe(e,o*s,n+.025,0,.012,.025,i,Le);for(let o=0;o<9;o++)fe(e,(o/8-.5)*s*1.9,n+.01,0,.012,.005,i,Le);for(let o=0;o<4;o++)fe(e,0,n,(o/3-.5)*i*1.8,s,.006,.011,Le);e.set(K.bread,j.white);let r=0;for(let o=0;o<2;o++)for(let a=0;a<7;a++)for(let l=0;l<3;l++){if(o&&(a<1||a>5))continue;let u=(a/6-.5)*s*1.72+(o&1?.04:0)+.012*Math.sin(r*7),c=(l-1)*.19+.01*Math.cos(r*5);r++,Zt(e,[[0,.021],[.07,.017],[.092,.004],[.08,-.004]],t?6:14,{x:u,y:n+.022+o*.024,z:c,w:Le,rot:[6*Math.sin(r*3),r*50,6*Math.cos(r*2)],u:r*.31})}}var Vg={saddle:.92,barX:.24,barY:1.03,barZ:-.46,pedal:.29,crank:.165,cz:-.02};function Gg(e,t){let n=[6,4,3,3][t],i=(f,d,h=.014)=>rn(e,f,d,h,h,n,sn,!1),s=[.05,.055,.06],r=.335,o=[30,16,9,6][t];for(let f of[-.58,.52])if(e.set(K.leather,j.white,[.05,.05,.05]),Zt(e,[[r-.034,0],[r-.014,.017],[r,0],[r-.014,-.017],[r-.034,0]],o,{y:r,z:f,w:sn,rot:[0,0,90]}),t<2){e.set(K.metal,j.white,[.6,.6,.6]);for(let d=0;d<(t?6:12);d++){let h=d/(t?6:12)*Math.PI;rn(e,[0,r+Math.sin(h)*(r-.03),f+Math.cos(h)*(r-.03)],[0,r-Math.sin(h)*(r-.03),f-Math.cos(h)*(r-.03)],.0022,.0022,3,sn,!1)}e.set(K.glass,j.white,s),Zt(e,[[r+.02,.028],[r+.028,0],[r+.02,-.028]],t?7:14,{y:r,z:f,w:sn,rot:[0,0,90],a0:f<0?1.4:1.1,a1:f<0?3.4:3.9})}e.set(K.glass,j.white,s);let a=[0,.86,-.4],l=[0,.84,.16],u=[0,.29,-.02];i(a,l),i([0,.8,-.41],u,.016),i(l,u);for(let f of[-1,1])i([f*.012,.84,.16],[f*.045,r,.52],.008),i([f*.02,.29,-.02],[f*.045,r,.52],.01),i([f*.03,.74,-.42],[f*.045,r,-.58],.012);i([0,.72,-.425],[0,1,-.375]),i([0,.84,.16],[0,.885,.17]),e.set(K.metal,j.white,[.6,.6,.6]);let c=1.02;i([-.1,c,-.38],[.1,c,-.38],.011);for(let f of[-1,1])i([f*.1,c,-.38],[f*.25,c+.012,-.44],.011),i([f*.25,c+.012,-.44],[f*.27,c,-.33],.011),e.set(K.leather,j.white,[.05,.05,.05]),i([f*.262,c+.006,-.385],[f*.272,c-.004,-.3],.016),e.set(K.metal,j.white,[.6,.6,.6]);e.set(K.leather,j.white,[.18,.1,.06]),Gr(e,0,.905,.17,.085,.028,.125,sn,4,t?8:14,2.4),e.set(K.metal,j.white,[.5,.5,.5]);let p=[rt.b,1];if(t<2){Zt(e,[[0,.004],[.095,.003],[.095,-.003],[0,-.004]],12,{x:.035,y:.29,z:-.02,w:sn,rot:[0,0,90]}),rn(e,[.05,.29,-.02],[.05,.29-.165,-.02],.009,.009,n,p,!1),rn(e,[-.05,.29,-.02],[-.05,.29+.165,-.02],.009,.009,n,p,!1);for(let[f,d]of[[1,-.165],[-1,.165]])fe(e,f*.095,.29+d,-.02,.045,.01,.03,p)}e.set(K.glass,j.white,s);for(let f of[-1,1])i([f*.06,.7,.3],[f*.06,.7,.78],.008);i([-.07,.7,.78],[.07,.7,.78],.008)}function Hg(e,t){e.set(K.wood,j.white,[.45,.26,.13]);let n=.2,i=.24;fe(e,0,.012,0,i,.01,n,sn);for(let s of[-1,1])fe(e,0,.024,s*n,i,.024,.01,sn),fe(e,s*i,.024,0,.01,.024,n,sn);if(fe(e,0,.024,0,.01,.022,n,sn),!(t>1)){for(let s=0;s<12;s++)for(let r of[-1,1]){let o=(s-5.5)*.036+(s>5?.012:-.012);e.set(K.plain,j.white,s&1?[.8,.66,.42]:[.22,.1,.06]);let a=.0235,l=e.v([o-.015,a,r*.185],[0,1,0],sn),u=e.v([o+.015,a,r*.185],[0,1,0],sn),c=e.v([o,a,r*.06],[0,1,0],sn);e.tri(l,r>0?u:c,r>0?c:u)}for(let s=0;s<16;s++){let r=s&1?1:-1;e.set(K.plain,j.white,s%4<2?[.92,.88,.78]:[.1,.08,.08]),Zt(e,[[0,.006],[.014,.006],[.015,0]],7,{x:(s*5%12-5.5)*.036,y:.025,z:r*(.165-s%3*.03),w:sn})}for(let s of[-1,1])e.set(K.glass,j.white,[.42,.13,.04]),Zt(e,[[0,.062],[.022,.062],[.02,.03],[.022,0]],9,{x:s*.32,y:.002,z:s*.1,w:sn})}}function Wg(e,t,n){cs(e,()=>Lg(e,t,n))}function Xg(e,t,n){cs(e,()=>Ng(e,t,n))}function qg(e,t,n){cs(e,()=>Dg(e,t,n))}function Yg(e,t,n){cs(e,()=>zg(e,t,n))}function Zg(e,t,n){cs(e,()=>Pg(e,t,n))}function Kg(e){let t=new mn,n=e.p.length/3;t.setAttribute("position",new An(e.p,3)),t.setAttribute("aN",new oe(Int8Array.from(e.n,Math.round),4,!0));let i=s=>{let r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=Math.max(0,Math.min(255,Math.round(s[o])));return r};return t.setAttribute("aC",new oe(i(e.c),4,!0)),t.setAttribute("aM",new oe(i(e.m),4,!1)),t.setAttribute("aB",new oe(i(e.b),4,!1)),t.setAttribute("aW",new oe(i(e.w),4,!0)),t.setAttribute("aU",new An(e.u,2)),t.setIndex(n>65535?new ri(e.ix,1):new si(e.ix,1)),t.boundingSphere=new Si(new H(0,.95,0),1.3),t}var rd=[[.8,.34],[.98,.1],[1.08,.05],[1.14,.09],[1.28,.33],[1.36,.5],[1.44,.62]];function Jg(e,t,n={}){let i=L0({e:.005});e.set(K.cloth,j.white,n.tint||[.94,.94,.92]),e.vr=0;let s=[12,7,4,2][t];ie(e,i,(r,o)=>o<.7?{o:[0,xt(.96,1.36,o/.7),.012],e1:te,e2:kt,ax:Pe,el:0}:{o:[0,1.37,.016],e1:te,e2:kt,ax:Pe,el:58*me*(o-.7)/.3},{rows:[16,8,5,3][t],cols:s,a0:-.8,a1:.8,w:qe,max:.3,uv:(r,o,a)=>[o*.155,a[1]],fat:r=>J(1.42,1.2,r[1])})}function jg(e,t,n={}){e.vr=1;let i=(r,o)=>pi(rd,o.o[1])+(o.el?.22*o.el:0),s=je(e,t,{kind:K.cloth,slot:j.top,e:r=>.017+.014*J(1.2,.85,r),sh:.011,arm:.012,y0:.82,open:i,neckEl:60,fold:.45,sl:.515,cuffW:0});return t<3&&cs(e,()=>{e.set(K.cloth,j.top,[.86,.86,.86]);let r=[12,7,4][t];for(let o of[-1,1]){let a=[];for(let l=0;l<=r;l++){let u=l/r,c=xt(1.1,1.435,u),p=pi(rd,Math.min(1.36,c))+(c>1.36?.14:0),f=.3*Math.sin(Math.PI*Math.min(.62,.08+u*.78)),d=[];for(let[h,m]of[[-.03,.007],[.5,.015],[1,.01]]){let x=o*(p+f*h),g=Math.max(0,c-1.38)*5,v=[Math.sin(x)*Math.cos(g),Math.sin(g),-Math.cos(x)*Math.cos(g)],b=s.cast(0,Math.min(1.38,c),.012,v[0],v[1],v[2],.3)+m;d.push(e.v([v[0]*b,Math.min(1.38,c)+v[1]*b,.012+v[2]*b],[v[0],.15,v[2]],qe([v[0]*b,c,v[2]*b]),h*.05,c))}a.push(d)}e.sheet(a)}if(t<2){e.set(K.leather,j.white,[.08,.07,.07]);for(let a of[1.085,.985]){let l=s.cast(.03,a,.012,0,0,-1,.3);Zt(e,[[0,.004],[.009,.003],[.01,0]],6,{x:.024,y:a,z:.012-l-.001,w:qe([.02,a,-.1]),rot:[-90,0,0]})}e.set(K.cloth,j.white,[.93,.93,.92]);let o=-s.cast(.085,1.3,.012,0,0,-1,.3)+.012;fe(e,.085,1.318,o-.001,.02,.009,.003,qe([.08,1.3,-.1]),[0,-12,6])}}),e.vr=0,s}var V0=e=>({layers:e?2:6}),$g=e=>({layers:e?2:7,len:(t,n,i)=>.012+.03*J(.01,.085,n)}),od={};function ad(e,t){let n=od[t];n||(n=od[t]=new Js,Jg(n,t),jg(n,t)),fd(e,n)}var at=Ph,O0={kind:K.denim,under:.014,e:.006,th:.08,kn:.058,hm:.06,stack:.007},Wr=(e={})=>({kind:K.knit,e:t=>.012+.014*J(1.3,.9,t),y0:.9,arm:.01,sl:.235,flare:.012,neckEl:68,...e}),hs=(e,t,n={})=>{e(ti,{nose:.5,...n}),t<2&&lt(e.sk,"hair",()=>e($s,V0(t)))},fn=(e,t={})=>e(js,t),Qg={hero(e,t){e($e,{...O0,under:0,th:.078}),e(Fo,1.022,.013),e(je,{kind:K.knit,slot:j.white,tint:[.93,.92,.89],e:n=>.004-.012*J(1.33,1.42,n),sh:-.01,y0:.96,arms:!1,fold:.5}),e(je,{kind:K.cloth,slot:j.top,e:n=>.014+.02*J(1.35,.95,n),sh:.008,arm:.012,y0:.865,sl:.2,flare:.02,open:(n,i)=>.4+.14*J(1.3,.9,i.o[1])+(i.el?.55*i.el:0),neckEl:60}),e(ls,{gap:.55,flat:1.5}),e(zi,{},.13),e(js,{}),e(Ie,{type:"trainer"}),Bo(e,t),lt(e.sk,"phone",()=>e(at.phoneBox))},heroGala(e,t){e(Uo,{}),e(Ch,{}),e(zo,{},.36),e(js,{}),e(Ie,{type:"sandal"}),Bo(e,t),lt(e.sk,"phone",()=>e(at.phoneBox))},heroClub(e,t){e($e,{...O0,kind:K.trouser}),e(je,Wr({y0:.88})),e(zi,{},.17),e(js,{}),e(Ie,{type:"trainer"}),Bo(e,t),lt(e.sk,"phone",()=>e(at.phoneBox))},heroSuit(e,t){e($e,{e:.01,crease:1}),B0(e,()=>ad(e.sk,t)),e(ls,{slot:j.white,tint:[.95,.95,.93]}),e(at.tie,{bow:1}),e(js,{}),e(Ie,{}),Bo(e,t),lt(e.sk,"phone",()=>e(at.phoneBox))},heroMech(e,t){ld(e,t),Bo(e,t),lt(e.sk,"phone",()=>e(at.phoneBox))},man(e,t){e($e,{e:.01,crease:1}),e(Fo),e(je,{e:n=>.012+.012*J(1.35,1.1,n),arm:.01,tuck:1,y0:1.035,cuffW:.004,cuff:.012}),e(ls,{}),fn(e),e(Ie,{}),hs(e,t),lt(e.sk,"glasses",()=>e(at.glasses)),lt(e.sk,"phone",()=>e(at.phoneBox)),lt(e.sk,"bags",()=>e(at.shopping)),t<2&&lt(e.sk,"extra",()=>e(at.teaglass))},tee(e,t){e($e,O0),e(je,Wr()),e(zi,{},.17),fn(e),e(Ie,{type:"trainer"}),e(ti,{nose:.5,thin:1}),t<2&&lt(e.sk,"hair",()=>e($s,V0(t))),t<3&&lt(e.sk,"hair2",()=>e($s,{layers:t?2:6,len:(n,i,s)=>.01+.022*J(.01,.085,i)})),lt(e.sk,"cap",()=>e(at.cap,{})),lt(e.sk,"pack",()=>e(at.backpack,{})),lt(e.sk,"glasses",()=>e(at.glasses)),lt(e.sk,"phone",()=>e(at.phoneBox)),t<2&&lt(e.sk,"extra",()=>e(at.teaglass)),t<3&&lt(e.sk,"tool",()=>e(at.shawl,{slot:j.shoe}))},teaboy(e,t){e($e,{e:.01}),e(je,Wr()),e(zi,{},.17),fn(e),e(Ie,{type:"trainer"}),hs(e,t,{thin:1}),B0(e,()=>at.apron(e.sk,t,cd(.02),{y0:.62,y1:1.06})),e(at.tray),lt(e.sk,"glasses",()=>e(at.glasses))},uniform(e,t){e($e,{e:.01,crease:1}),e(je,{e:n=>.012+.01*J(1.35,1.1,n),arm:.01,tuck:1,y0:1.04,cuffW:.004,cuff:.012}),e(ls,{}),t<2&&e(Fo,1.035,.024,!1,[.07,.07,.08]),e(at.badges),fn(e,{glove:0}),e(Ie,{}),hs(e,t),lt(e.sk,"cap",()=>e(at.beret,{slot:j.acc,tint:[1,1,1]})),lt(e.sk,"turban",()=>e(at.peaked,{})),lt(e.sk,"shades",()=>e(at.glasses,!0)),lt(e.sk,"tool",()=>e(at.whistle)),lt(e.sk,"phone",()=>e(at.phoneBox))},suit(e,t){e($e,{e:.01,crease:1}),B0(e,()=>ad(e.sk,t)),e(ls,{slot:j.white,tint:[.95,.95,.93]}),lt(e.sk,"tool",()=>e(at.tie,{})),lt(e.sk,"extra",()=>e(at.tie,{bow:1})),fn(e),e(Ie,{}),hs(e,t),lt(e.sk,"glasses",()=>e(at.glasses)),lt(e.sk,"shades",()=>e(at.glasses,!0)),lt(e.sk,"phone",()=>e(at.phoneBox)),t<3&&lt(e.sk,"pack",()=>e(at.shawl,{}))},overall(e,t){ld(e,t),hs(e,t),lt(e.sk,"cap",()=>e(at.cap,{})),lt(e.sk,"tool",()=>e(at.broom)),lt(e.sk,"turban",()=>e(at.shawl,{})),lt(e.sk,"phone",()=>e(at.phoneBox))},cook(e,t){e($e,{e:.01}),e(je,Wr({sl:.3})),e(zi,{},.22),fn(e),e(Ie,{type:t<2?"sandal":"shoe"}),hs(e,t),B0(e,()=>at.apron(e.sk,t,cd(.022),{slot:j.white,tint:[.9,.88,.82]})),lt(e.sk,"cap",()=>e(at.taqiyah,{})),lt(e.sk,"tool",()=>e(at.ladle))},fisher(e,t){e($e,{e:.012}),e(je,Wr({sl:.3})),e(zi,{},.22),fn(e),e(Ie,{type:t<2?"sandal":"shoe"}),hs(e,t),lt(e.sk,"cap",()=>e(at.sunhat,{})),lt(e.sk,"turban",()=>e(at.cap,{})),lt(e.sk,"tool",()=>e(at.fishrod)),lt(e.sk,"extra",()=>e(at.shawl,{}))},galabeya(e,t){e(Uo,{}),e(Ch,{}),e(zo,{},.36),fn(e),e(Ie,{type:t<2?"sandal":"shoe"}),hs(e,t,{nose:.6}),lt(e.sk,"cap",()=>e(at.taqiyah,{})),lt(e.sk,"turban",()=>e(at.turban,{})),lt(e.sk,"stick",()=>e(at.cane)),lt(e.sk,"glasses",()=>e(at.glasses)),lt(e.sk,"phone",()=>e(at.phoneBox)),t<3&&lt(e.sk,"tool",()=>e(at.shawl,{})),t<2&&lt(e.sk,"extra",()=>e(at.teaglass))},breadboy(e,t){e($e,O0),e(je,Wr()),e(zi,{},.17),fn(e),e(Ie,{type:"trainer"}),e(ti,{nose:.5,thin:1}),t<2&&e($s,V0(t)),e(at.breadboard),e(at.bicycle)},tourist(e,t){e($e,{e:.014,hem:.5,kn:.08,hm:.1,kind:K.trouser}),e(zo,{},.56),e(je,{e:n=>.014+.014*J(1.35,.95,n),arm:.012,y0:.88,sl:.23,flare:.016,neckEl:60}),e(ls,{gap:.34,flat:1.4}),e(zi,{},.16),fn(e),e(Ie,{type:"trainer"}),e(ti,{nose:.5}),lt(e.sk,"cap",()=>e(at.sunhat,{})),lt(e.sk,"shades",()=>e(at.glasses,!0)),lt(e.sk,"tool",()=>e(at.camera)),lt(e.sk,"pack",()=>e(at.backpack,{tint:[.8,.8,.8]})),t<2&&lt(e.sk,"hair",()=>e($s,V0(t)))},dress(e,t){e(Uo,{fem:1,wide:1.05,cuff:.012}),e(zo,{kind:K.knit,slot:j.white,tint:[.12,.11,.11]},.3),fn(e,{fem:1}),e(Ie,{type:"pump",fem:1}),e(ti,{fem:1,cap:-.006,ears:!1}),e(Oo,{e:.04,front:56,back:48,side:-9}),lt(e.sk,"glasses",()=>e(at.glasses)),lt(e.sk,"phone",()=>e(at.phoneBox)),lt(e.sk,"bags",()=>e(at.shopping)),lt(e.sk,"tool",()=>e(at.handbag,{}))},tunic(e,t){e($e,{fem:1,under:t>1?.034:.022,kind:K.denim,e:.006,th:.085,kn:.058,hm:.056}),e(je,{fem:1,e:n=>.012+.022*J(1.3,.8,n),y0:.74,arm:.008,cuff:.01,kind:K.cloth}),fn(e,{fem:1}),e(Ie,{type:"trainer",fem:1}),e(ti,{fem:1,cap:-.006,ears:!1}),e(Oo,{e:.026}),lt(e.sk,"glasses",()=>e(at.glasses)),lt(e.sk,"phone",()=>e(at.phoneBox)),lt(e.sk,"bags",()=>e(at.shopping)),lt(e.sk,"tool",()=>e(at.handbag,{})),lt(e.sk,"pack",()=>e(at.backpack,{slot:j.shoe,out:.03}))},woman(e,t){e($e,{fem:1,under:.018,kind:K.denim,e:.005,th:.084,kn:.057,hm:.054}),e.sk.vr=1,e(je,{fem:1,e:n=>.01+.018*J(1.25,.88,n),y0:.87,arm:.008,cuff:.006,kind:K.cloth,neckEl:58}),e.sk.vr=0,fn(e,{fem:1}),e(Ie,{type:"trainer",fem:1}),e(ti,{fem:1}),lt(e.sk,"hair",()=>e(Rh,{})),lt(e.sk,"hair2",()=>e(Rh,{style:"pony"})),lt(e.sk,"glasses",()=>e(at.glasses)),lt(e.sk,"shades",()=>e(at.glasses,!0)),lt(e.sk,"phone",()=>e(at.phoneBox)),lt(e.sk,"tool",()=>e(at.handbag,{})),lt(e.sk,"pack",()=>e(at.backpack,{}))},engineer(e,t){e($e,{fem:1,kind:K.trouser,slot:j.top,e:.012,th:.09,kn:.068,hm:.066}),e.sk.vr=1,e(je,{fem:1,e:n=>.014+.01*J(1.3,1,n),y0:.98,tuck:1,arm:.012,cuff:.01,kind:K.cloth}),e.sk.vr=0,e(Fo,1.03,.026,!0),fn(e,{fem:1}),e(Ie,{type:"trainer",fem:1}),e(ti,{fem:1,cap:-.006,ears:!1}),e(Oo,{e:.026,front:40,back:36}),lt(e.sk,"glasses",()=>e(at.glasses)),lt(e.sk,"phone",()=>e(at.phoneBox))},bride(e,t){e(Uo,{fem:1,wide:2.9,cuff:.006,hem:.03,fold:.8}),fn(e,{fem:1}),e(ti,{fem:1,cap:-.006,ears:!1}),e(Oo,{e:.034,front:40,back:34}),e(at.veil),e(at.bouquet)},tawla(e,t){e(at.tawla)}};function Bo(e,t){e(ti,{nose:.55,thin:1}),t<3&&(e.sk.vr=1,e($s,$g(t)),e.sk.vr=0)}function ld(e,t){e($e,{slot:j.top,e:.015,th:.094,kn:.074,hm:.07}),e.sk.vr=1,e(je,{e:n=>.015+.012*J(1.35,1.1,n),arm:.013,tuck:1,y0:1,cuffW:.004,cuff:.01}),e.sk.vr=0,e(ls,{gap:.3,flat:1.2}),e(js,{}),e(Ie,{tint:[.8,.8,.8]})}var cd=e=>L0({e}).column([[1.04,.15,.108+e*.4,.1,0],[.86,.166,.122+e*.4,.1,0],[.7,.172,.128+e*.4,.1,0],[.5,.178,.132+e*.4,.1,0]],.04),B0=(e,t)=>{e.plan||t()},Ih=new Map,hd=e=>typeof e=="function"?e.toString():e&&typeof e=="object"?"{"+Object.entries(e).map(([t,n])=>t+":"+hd(n)).join()+"}":String(e);function fd(e,t){let n=e.p.length/3,i=e.part;for(let s of["p","n","c","b","w","u"]){let r=t[s],o=e[s];for(let a=0;a<r.length;a++)o.push(r[a])}for(let s=0;s<t.m.length;s++)e.m.push(i&&(s&3)===3?i:t.m[s]);for(let s=0;s<t.ix.length;s++)e.ix.push(t.ix[s]+n)}var kg=(e,t,n,i)=>{let s=e.vr,r=n.name+t+s+"|"+i.map(hd).join("|");return[r,()=>{let o=Ih.get(r);return o||(o=new Js,o.vr=s,n(o,t,...i),Ih.set(r,o)),o}]};function t4(e,t){let n=new Js,i=(s,...r)=>fd(n,kg(n,t,s,r)[1]());return i.sk=n,Qg[e](i,t),n}var ud=(e,t)=>Kg(t4(e,t)),dd=()=>Ih.clear();var Lh=e=>{let t={};for(let n in e.attributes){let i=e.attributes[n];t[n]={a:i.array,n:i.itemSize,z:i.normalized}}return{at:t,ix:e.index.array}},G0=e=>e?[...Object.values(e.at).map(t=>t.a),e.ix]:[];function pd(e,t){let n=Ks[e];return(t?[1,2]:[0,1,2]).map(i=>{let s=new zr(i);s.gl=new zr(i),n.build(s);let r=s.geometry();return{l:i,tris:r.userData.tris+s.gl.ix.length/3,body:Lh(r),glass:s.gl.ix.length?Lh(s.gl.geometry()):null}})}function md(e,t,n){let i=t.map(s=>Lh(ud(e,s)));return n&&dd(),i}var Nh=(e,t)=>{let n=new Set;for(let i of t)ArrayBuffer.isView(i)&&i.buffer.byteLength&&n.add(i.buffer);self.postMessage(e,[...n])};self.onmessage=e=>{let t=e.data,n=performance.now();try{if(t.lm!==void 0){let c=ah[t.lm].build(t.lod),p={};for(let d in c.attributes){let h=c.attributes[d];p[d]={a:h.array,n:h.itemSize,z:h.normalized}}c.computeBoundingSphere();let f=c.boundingSphere;Nh({lm:t.lm,lod:t.lod,at:p,ix:c.index?.array,b:[f.center.x,f.center.y,f.center.z,f.radius],ms:performance.now()-n},[...Object.values(p).map(d=>d.a),c.index?.array]);return}if(t.job!==void 0){let c=t.veh?pd(t.veh,t.low):md(t.man,t.q,t.low);Nh({job:t.job,r:c,ms:performance.now()-n},t.veh?c.flatMap(p=>[...G0(p.body),...G0(p.glass)]):c.flatMap(G0));return}let{key:i,lod:s,ox:r,oz:o,b:a}=t,l=a.map(c=>({id:c.i,p:c.p,holes:c.ho||[],h:c.h,fl:c.fl,st:c.st,seed:c.s,e:Uint8Array.from(c.e,p=>p.charCodeAt(0)-97),main:c.m,corner:!!c.c,ar:c.ar,en:c.en}));l.ox=r,l.oz=o;let u=tf(l,s);Nh({key:i,lod:s,g:u,ms:performance.now()-n},Object.values(u))}catch(i){self.postMessage({job:t.job,key:t.key,lm:t.lm,lod:t.lod,err:String(i.stack||i).slice(0,400)})}};
