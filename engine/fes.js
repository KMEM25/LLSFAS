// Fes x LIVE playback based on Hasu Web Reader (LiveStage and motion).
var Te={};var pi=class{constructor(e,t,n,i=!0){this.name=e;this.urlFor=t;this.parse=n;this.missingIsFinal=i}ready=new Map;inflight=new Map;failedUntil=new Map;center=Number.NaN;centerSince=0;abortedCount=0;version=0;get(e){return this.ready.get(e)?.value}has(e){return this.ready.has(e)}prefetch(e){let t=performance.now();if(e!==this.center){this.center=e,this.centerSince=t;for(let[n,i]of this.inflight)Math.abs(n-e)>1&&(i.abort(),this.inflight.delete(n),this.abortedCount++);for(let n of[...this.ready.keys()])Math.abs(n-e)>3&&this.ready.delete(n)}if(!(t-this.centerSince<100))for(let n of[e,e+1,e-1]){if(this.inflight.size>=2)break;this.start(n,t)}}start(e,t){if(e<0||this.ready.has(e)||this.inflight.has(e)||(this.failedUntil.get(e)??0)>t)return;let n=this.urlFor(e);if(!n)return;let i=new AbortController;this.inflight.set(e,i),fetch(n,{signal:i.signal}).then(s=>s.status===404&&this.missingIsFinal?(this.failedUntil.set(e,1/0),null):s.ok?s.arrayBuffer():Promise.reject(new Error(`HTTP ${s.status}`))).then(s=>{this.inflight.get(e)===i&&(this.inflight.delete(e),s&&(Math.abs(e-this.center)>3||(this.ready.set(e,{value:this.parse(s),bytes:s.byteLength}),this.version++)))}).catch(s=>{this.inflight.get(e)===i&&this.inflight.delete(e),!i.signal.aborted&&(console.warn(`[live] ${this.name} chunk ${e}:`,s),this.failedUntil.set(e,performance.now()+3e3))})}stats(){let e=0;for(let t of this.ready.values())e+=t.bytes;return{ready:this.ready.size,inflight:this.inflight.size,bytes:e,aborted:this.abortedCount}}};var ha={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fa={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},S0=0,Th=1,T0=2;var Gf=1,M0=2,Zn=3,Ct=0,mt=1,ft=2,gn=0,za=1,Si=2,Mh=3,Ch=4,Oi=5,ta=100,C0=101,w0=102,R0=103,I0=104,zn=200,En=201,oo=202,ro=203,Ti=204,sa=205,lo=206,uo=207,co=208,ho=209,fo=210,B0=211,D0=212,L0=213,O0=214,Ps=0,Va=1,zs=2,On=3,Fs=4,oa=5,Us=6,Ns=7,Wf=0,P0=1,z0=2,bi=0,F0=1,U0=2,N0=3,k0=4,H0=5,Q0=6,V0=7,wh="attached",G0="detached",Xf=300,ra=301,Ga=302,Nu=303,ku=304,Nr=306,dn=1e3,xn=1001,la=1002,At=1003,po=1004;var yi=1005;var pt=1006,aa=1007;var Kt=1008;var xt=1009,Kf=1010,qf=1011,ks=1012,Dc=1013,Nn=1014,Ot=1015,Yt=1016,Lc=1017,Oc=1018,Wa=1020,Yf=35902,Jf=1021,jf=1022,_t=1023,Zf=1024,$f=1025,Fa=1026,Xa=1027,oi=1028,kr=1029,Pi=1030,Pc=1031;var zc=1033,dr=33776,Ua=33777,hr=33778,Na=33779,Hs=35840,Hu=35841,Qs=35842,Qu=35843,Vs=36196,Gs=37492,Ws=37496,Ka=37808,Vu=37809,Gu=37810,Wu=37811,qa=37812,Xu=37813,Ku=37814,qu=37815,Yu=37816,Ju=37817,ju=37818,Zu=37819,$u=37820,ec=37821,ka=36492,tc=36494,Xs=36495,ep=36283,nc=36284,ic=36285,ac=36286;var Ya=2300,Ja=2301,au=2302,Rh=2400,Ih=2401,Bh=2402,W0=2500;var tp=0,Hr=1,_o=2,X0=3200,K0=3201;var Fc=0,q0=1,Ye="",Xe="srgb",Dt="srgb-linear",Qr="linear",at="srgb",np=0,In=7680,ip=7681,ap=7682,sp=7683,op=34055,rp=34056,lp=5386,up=512,cp=513,dp=514,hp=515,fp=516,pp=517,_p=518,ja=519,Y0=512,J0=513,j0=514,mp=515,Z0=516,$0=517,eA=518,tA=519,sc=35044;var Dh="300 es",$n=2e3,fr=2001,ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,Ds=Math.PI/180,Za=180/Math.PI;function Ln(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[a&255]+Gt[a>>8&255]+Gt[a>>16&255]+Gt[a>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function kt(a,e,t){return Math.max(e,Math.min(t,a))}function Uc(a,e){return(a%e+e)%e}function nA(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function iA(a,e,t){return a!==e?(t-a)/(e-a):0}function Ls(a,e,t){return(1-t)*a+t*e}function aA(a,e,t,n){return Ls(a,e,1-Math.exp(-t*n))}function sA(a,e=1){return e-Math.abs(Uc(a,e*2)-e)}function oA(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function rA(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function lA(a,e){return a+Math.floor(Math.random()*(e-a+1))}function uA(a,e){return a+Math.random()*(e-a)}function cA(a){return a*(.5-Math.random())}function dA(a){a!==void 0&&(Lh=a);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hA(a){return a*Ds}function fA(a){return a*Za}function pA(a){return(a&a-1)===0&&a!==0}function _A(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function mA(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function AA(a,e,t,n,i){let s=Math.cos,o=Math.sin,r=s(t/2),l=o(t/2),u=s((e+n)/2),c=o((e+n)/2),d=s((e-n)/2),h=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":a.set(r*c,l*d,l*h,r*u);break;case"YZY":a.set(l*h,r*c,l*d,r*u);break;case"ZXZ":a.set(l*d,l*h,r*c,r*u);break;case"XZX":a.set(r*c,l*p,l*f,r*u);break;case"YXY":a.set(l*f,r*c,l*p,r*u);break;case"ZYZ":a.set(l*p,l*f,r*c,r*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function it(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var fn={DEG2RAD:Ds,RAD2DEG:Za,generateUUID:Ln,clamp:kt,euclideanModulo:Uc,mapLinear:nA,inverseLerp:iA,lerp:Ls,damp:aA,pingpong:sA,smoothstep:oA,smootherstep:rA,randInt:lA,randFloat:uA,randFloatSpread:cA,seededRandom:dA,degToRad:hA,radToDeg:fA,isPowerOfTwo:pA,ceilPowerOfTwo:_A,floorPowerOfTwo:mA,setQuaternionFromProperEuler:AA,normalize:it,denormalize:Dn},he=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class a{constructor(e,t,n,i,s,o,r,l,u){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,r,l,u)}set(e,t,n,i,s,o,r,l,u){let c=this.elements;return c[0]=e,c[1]=i,c[2]=r,c[3]=t,c[4]=s,c[5]=l,c[6]=n,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],r=n[3],l=n[6],u=n[1],c=n[4],d=n[7],h=n[2],f=n[5],p=n[8],A=i[0],m=i[3],_=i[6],E=i[1],v=i[4],x=i[7],R=i[2],T=i[5],w=i[8];return s[0]=o*A+r*E+l*R,s[3]=o*m+r*v+l*T,s[6]=o*_+r*x+l*w,s[1]=u*A+c*E+d*R,s[4]=u*m+c*v+d*T,s[7]=u*_+c*x+d*w,s[2]=h*A+f*E+p*R,s[5]=h*m+f*v+p*T,s[8]=h*_+f*x+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],r=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*r*u-n*s*c+n*r*l+i*s*u-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],r=e[5],l=e[6],u=e[7],c=e[8],d=c*o-r*u,h=r*l-c*s,f=u*s-o*l,p=t*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/p;return e[0]=d*A,e[1]=(i*u-c*n)*A,e[2]=(r*n-i*o)*A,e[3]=h*A,e[4]=(c*t-i*l)*A,e[5]=(i*s-r*t)*A,e[6]=f*A,e[7]=(n*l-u*t)*A,e[8]=(o*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,r){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*o+u*r)+o+e,-i*u,i*l,-i*(-u*o+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(su.makeScale(e,t)),this}rotate(e){return this.premultiply(su.makeRotation(-e)),this}translate(e,t){return this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},su=new Fe;function Ap(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Ks(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function xA(){let a=Ks("canvas");return a.style.display="block",a}var Oh={};function Is(a){a in Oh||(Oh[a]=!0,console.warn(a))}function gA(a,e,t){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function vA(a){let e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yA(a){let e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ke={enabled:!0,workingColorSpace:Dt,spaces:{},convert:function(a,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(a.r=ei(a.r),a.g=ei(a.g),a.b=ei(a.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(a.applyMatrix3(this.spaces[e].toXYZ),a.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(a.r=Ha(a.r),a.g=Ha(a.g),a.b=Ha(a.b))),a},fromWorkingColorSpace:function(a,e){return this.convert(a,this.workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ye?Qr:this.spaces[a].transfer},getLuminanceCoefficients:function(a,e=this.workingColorSpace){return a.fromArray(this.spaces[e].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,e,t){return a.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function ei(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ha(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Ph=[.64,.33,.3,.6,.15,.06],zh=[.2126,.7152,.0722],Fh=[.3127,.329],Uh=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ke.define({[Dt]:{primaries:Ph,whitePoint:Fh,transfer:Qr,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:zh,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:Ph,whitePoint:Fh,transfer:at,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:zh,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});var ya,oc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ya===void 0&&(ya=Ks("canvas")),ya.width=e.width,ya.height=e.height;let n=ya.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ya}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ei(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},EA=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:EA++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?s.push(ou(i[o].image)):s.push(ou(i[o]))}else s=ou(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ou(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?oc.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bA=0,wt=class a extends ti{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=xn,i=xn,s=pt,o=Kt,r=_t,l=xt,u=a.DEFAULT_ANISOTROPY,c=Ye){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bA++}),this.uuid=Ln(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=r,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=Xf;wt.DEFAULT_ANISOTROPY=1;var de=class a{constructor(e=0,t=0,n=0,i=1){a.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,u=l[0],c=l[4],d=l[8],h=l[1],f=l[5],p=l[9],A=l[2],m=l[6],_=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-A)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+A)<.1&&Math.abs(p+m)<.1&&Math.abs(u+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(u+1)/2,x=(f+1)/2,R=(_+1)/2,T=(c+h)/4,w=(d+A)/4,B=(p+m)/4;return v>x&&v>R?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=T/n,s=w/n):x>R?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=B/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=w/s,i=B/s),this.set(n,i,s,t),this}let E=Math.sqrt((m-p)*(m-p)+(d-A)*(d-A)+(h-c)*(h-c));return Math.abs(E)<.001&&(E=1),this.x=(m-p)/E,this.y=(d-A)/E,this.z=(h-c)/E,this.w=Math.acos((u+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new de(0,0,e,t),this.scissorTest=!1,this.viewport=new de(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new wt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qs=class extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,r){let l=n[i+0],u=n[i+1],c=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],p=s[o+2],A=s[o+3];if(r===0){e[t+0]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d;return}if(r===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=A;return}if(d!==A||l!==h||u!==f||c!==p){let m=1-r,_=l*h+u*f+c*p+d*A,E=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){let R=Math.sqrt(v),T=Math.atan2(R,_*E);m=Math.sin(m*T)/R,r=Math.sin(r*T)/R}let x=r*E;if(l=l*m+h*x,u=u*m+f*x,c=c*m+p*x,d=d*m+A*x,m===1-r){let R=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=R,u*=R,c*=R,d*=R}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let r=n[i],l=n[i+1],u=n[i+2],c=n[i+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=r*p+c*d+l*f-u*h,e[t+1]=l*p+c*h+u*d-r*f,e[t+2]=u*p+c*f+r*h-l*d,e[t+3]=c*p-r*d-l*h-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,r=Math.cos,l=Math.sin,u=r(n/2),c=r(i/2),d=r(s/2),h=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*c*d+u*f*p,this._y=u*f*d-h*c*p,this._z=u*c*p+h*f*d,this._w=u*c*d-h*f*p;break;case"YXZ":this._x=h*c*d+u*f*p,this._y=u*f*d-h*c*p,this._z=u*c*p-h*f*d,this._w=u*c*d+h*f*p;break;case"ZXY":this._x=h*c*d-u*f*p,this._y=u*f*d+h*c*p,this._z=u*c*p+h*f*d,this._w=u*c*d-h*f*p;break;case"ZYX":this._x=h*c*d-u*f*p,this._y=u*f*d+h*c*p,this._z=u*c*p-h*f*d,this._w=u*c*d+h*f*p;break;case"YZX":this._x=h*c*d+u*f*p,this._y=u*f*d+h*c*p,this._z=u*c*p-h*f*d,this._w=u*c*d-h*f*p;break;case"XZY":this._x=h*c*d-u*f*p,this._y=u*f*d-h*c*p,this._z=u*c*p+h*f*d,this._w=u*c*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],r=t[5],l=t[9],u=t[2],c=t[6],d=t[10],h=n+r+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-u)*f,this._z=(o-i)*f}else if(n>r&&n>d){let f=2*Math.sqrt(1+n-r-d);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+u)/f}else if(r>d){let f=2*Math.sqrt(1+r-n-d);this._w=(s-u)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-n-r);this._w=(o-i)/f,this._x=(s+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,r=t._x,l=t._y,u=t._z,c=t._w;return this._x=n*c+o*r+i*u-s*l,this._y=i*c+o*l+s*r-n*u,this._z=s*c+o*u+n*l-i*r,this._w=o*c-n*r-i*l-s*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,r=o*e._w+n*e._x+i*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-r*r;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,r),d=Math.sin((1-t)*c)/u,h=Math.sin(t*c)/u;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class a{constructor(e=0,t=0,n=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,r=e.z,l=e.w,u=2*(o*i-r*n),c=2*(r*t-s*i),d=2*(s*n-o*t);return this.x=t+l*u+o*d-r*c,this.y=n+l*c+r*u-s*d,this.z=i+l*d+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,r=t.y,l=t.z;return this.x=i*l-s*r,this.y=s*o-n*l,this.z=n*r-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ru.copy(this).projectOnVector(e),this.sub(ru)}reflect(e){return this.sub(ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ru=new C,kh=new Je,yt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(s,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),Fo.subVectors(this.max,ys),Ea.subVectors(e.a,ys),ba.subVectors(e.b,ys),Sa.subVectors(e.c,ys),_i.subVectors(ba,Ea),mi.subVectors(Sa,ba),Xi.subVectors(Ea,Sa);let t=[0,-_i.z,_i.y,0,-mi.z,mi.y,0,-Xi.z,Xi.y,_i.z,0,-_i.x,mi.z,0,-mi.x,Xi.z,0,-Xi.x,-_i.y,_i.x,0,-mi.y,mi.x,0,-Xi.y,Xi.x,0];return!lu(t,Ea,ba,Sa,Fo)||(t=[1,0,0,0,1,0,0,0,1],!lu(t,Ea,ba,Sa,Fo))?!1:(Uo.crossVectors(_i,mi),t=[Uo.x,Uo.y,Uo.z],lu(t,Ea,ba,Sa,Fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xn=[new C,new C,new C,new C,new C,new C,new C,new C],Cn=new C,zo=new yt,Ea=new C,ba=new C,Sa=new C,_i=new C,mi=new C,Xi=new C,ys=new C,Fo=new C,Uo=new C,Ki=new C;function lu(a,e,t,n,i){for(let s=0,o=a.length-3;s<=o;s+=3){Ki.fromArray(a,s);let r=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=e.dot(Ki),u=t.dot(Ki),c=n.dot(Ki);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>r)return!1}return!0}var SA=new yt,Es=new C,uu=new C,Mt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):SA.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Es,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(uu)),this.expandByPoint(Es.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new C,cu=new C,No=new C,Ai=new C,du=new C,ko=new C,hu=new C,Mi=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){cu.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(cu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(No),r=Ai.dot(this.direction),l=-Ai.dot(No),u=Ai.lengthSq(),c=Math.abs(1-o*o),d,h,f,p;if(c>0)if(d=o*l-r,h=o*r-l,p=s*c,d>=0)if(h>=-p)if(h<=p){let A=1/c;d*=A,h*=A,f=d*(d+o*h+2*r)+h*(o*d+h+2*l)+u}else h=s,d=Math.max(0,-(o*h+r)),f=-d*d+h*(h+2*l)+u;else h=-s,d=Math.max(0,-(o*h+r)),f=-d*d+h*(h+2*l)+u;else h<=-p?(d=Math.max(0,-(-o*s+r)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+u):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+u):(d=Math.max(0,-(o*s+r)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+u);else h=o>0?-s:s,d=Math.max(0,-(o*h+r)),f=-d*d+h*(h+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(cu).addScaledVector(No,h),f}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,r,l,u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(n=(e.min.x-h.x)*u,i=(e.max.x-h.x)*u):(n=(e.max.x-h.x)*u,i=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(r=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(r=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,i,s){du.subVectors(t,e),ko.subVectors(n,e),hu.crossVectors(du,ko);let o=this.direction.dot(hu),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let l=r*this.direction.dot(ko.crossVectors(Ai,ko));if(l<0)return null;let u=r*this.direction.dot(du.cross(Ai));if(u<0||l+u>o)return null;let c=-r*Ai.dot(hu);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class a{constructor(e,t,n,i,s,o,r,l,u,c,d,h,f,p,A,m){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,r,l,u,c,d,h,f,p,A,m)}set(e,t,n,i,s,o,r,l,u,c,d,h,f,p,A,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=r,_[13]=l,_[2]=u,_[6]=c,_[10]=d,_[14]=h,_[3]=f,_[7]=p,_[11]=A,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ta.setFromMatrixColumn(e,0).length(),s=1/Ta.setFromMatrixColumn(e,1).length(),o=1/Ta.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*c,f=o*d,p=r*c,A=r*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=f+p*u,t[5]=h-A*u,t[9]=-r*l,t[2]=A-h*u,t[6]=p+f*u,t[10]=o*l}else if(e.order==="YXZ"){let h=l*c,f=l*d,p=u*c,A=u*d;t[0]=h+A*r,t[4]=p*r-f,t[8]=o*u,t[1]=o*d,t[5]=o*c,t[9]=-r,t[2]=f*r-p,t[6]=A+h*r,t[10]=o*l}else if(e.order==="ZXY"){let h=l*c,f=l*d,p=u*c,A=u*d;t[0]=h-A*r,t[4]=-o*d,t[8]=p+f*r,t[1]=f+p*r,t[5]=o*c,t[9]=A-h*r,t[2]=-o*u,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){let h=o*c,f=o*d,p=r*c,A=r*d;t[0]=l*c,t[4]=p*u-f,t[8]=h*u+A,t[1]=l*d,t[5]=A*u+h,t[9]=f*u-p,t[2]=-u,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*u,p=r*l,A=r*u;t[0]=l*c,t[4]=A-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*c,t[9]=-r*c,t[2]=-u*c,t[6]=f*d+p,t[10]=h-A*d}else if(e.order==="XZY"){let h=o*l,f=o*u,p=r*l,A=r*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=h*d+A,t[5]=o*c,t[9]=f*d-p,t[2]=p*d-f,t[6]=r*c,t[10]=A*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(TA,e,MA)}lookAt(e,t,n){let i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(n,un),xi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(n,un)),xi.normalize(),Ho.crossVectors(un,xi),i[0]=xi.x,i[4]=Ho.x,i[8]=un.x,i[1]=xi.y,i[5]=Ho.y,i[9]=un.y,i[2]=xi.z,i[6]=Ho.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],r=n[4],l=n[8],u=n[12],c=n[1],d=n[5],h=n[9],f=n[13],p=n[2],A=n[6],m=n[10],_=n[14],E=n[3],v=n[7],x=n[11],R=n[15],T=i[0],w=i[4],B=i[8],S=i[12],y=i[1],I=i[5],N=i[9],U=i[13],W=i[2],Z=i[6],V=i[10],q=i[14],k=i[3],ne=i[7],ie=i[11],_e=i[15];return s[0]=o*T+r*y+l*W+u*k,s[4]=o*w+r*I+l*Z+u*ne,s[8]=o*B+r*N+l*V+u*ie,s[12]=o*S+r*U+l*q+u*_e,s[1]=c*T+d*y+h*W+f*k,s[5]=c*w+d*I+h*Z+f*ne,s[9]=c*B+d*N+h*V+f*ie,s[13]=c*S+d*U+h*q+f*_e,s[2]=p*T+A*y+m*W+_*k,s[6]=p*w+A*I+m*Z+_*ne,s[10]=p*B+A*N+m*V+_*ie,s[14]=p*S+A*U+m*q+_*_e,s[3]=E*T+v*y+x*W+R*k,s[7]=E*w+v*I+x*Z+R*ne,s[11]=E*B+v*N+x*V+R*ie,s[15]=E*S+v*U+x*q+R*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],r=e[5],l=e[9],u=e[13],c=e[2],d=e[6],h=e[10],f=e[14],p=e[3],A=e[7],m=e[11],_=e[15];return p*(+s*l*d-i*u*d-s*r*h+n*u*h+i*r*f-n*l*f)+A*(+t*l*f-t*u*h+s*o*h-i*o*f+i*u*c-s*l*c)+m*(+t*u*d-t*r*f-s*o*d+n*o*f+s*r*c-n*u*c)+_*(-i*r*c-t*l*d+t*r*h+i*o*d-n*o*h+n*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],r=e[5],l=e[6],u=e[7],c=e[8],d=e[9],h=e[10],f=e[11],p=e[12],A=e[13],m=e[14],_=e[15],E=d*m*u-A*h*u+A*l*f-r*m*f-d*l*_+r*h*_,v=p*h*u-c*m*u-p*l*f+o*m*f+c*l*_-o*h*_,x=c*A*u-p*d*u+p*r*f-o*A*f-c*r*_+o*d*_,R=p*d*l-c*A*l-p*r*h+o*A*h+c*r*m-o*d*m,T=t*E+n*v+i*x+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return e[0]=E*w,e[1]=(A*h*s-d*m*s-A*i*f+n*m*f+d*i*_-n*h*_)*w,e[2]=(r*m*s-A*l*s+A*i*u-n*m*u-r*i*_+n*l*_)*w,e[3]=(d*l*s-r*h*s-d*i*u+n*h*u+r*i*f-n*l*f)*w,e[4]=v*w,e[5]=(c*m*s-p*h*s+p*i*f-t*m*f-c*i*_+t*h*_)*w,e[6]=(p*l*s-o*m*s-p*i*u+t*m*u+o*i*_-t*l*_)*w,e[7]=(o*h*s-c*l*s+c*i*u-t*h*u-o*i*f+t*l*f)*w,e[8]=x*w,e[9]=(p*d*s-c*A*s-p*n*f+t*A*f+c*n*_-t*d*_)*w,e[10]=(o*A*s-p*r*s+p*n*u-t*A*u-o*n*_+t*r*_)*w,e[11]=(c*r*s-o*d*s-c*n*u+t*d*u+o*n*f-t*r*f)*w,e[12]=R*w,e[13]=(c*A*i-p*d*i+p*n*h-t*A*h-c*n*m+t*d*m)*w,e[14]=(p*r*i-o*A*i-p*n*l+t*A*l+o*n*m-t*r*m)*w,e[15]=(o*d*i-c*r*i+c*n*l-t*d*l-o*n*h+t*r*h)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,r=e.y,l=e.z,u=s*o,c=s*r;return this.set(u*o+n,u*r-i*l,u*l+i*r,0,u*r+i*l,c*r+n,c*l-i*o,0,u*l-i*r,c*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,r=t._z,l=t._w,u=s+s,c=o+o,d=r+r,h=s*u,f=s*c,p=s*d,A=o*c,m=o*d,_=r*d,E=l*u,v=l*c,x=l*d,R=n.x,T=n.y,w=n.z;return i[0]=(1-(A+_))*R,i[1]=(f+x)*R,i[2]=(p-v)*R,i[3]=0,i[4]=(f-x)*T,i[5]=(1-(h+_))*T,i[6]=(m+E)*T,i[7]=0,i[8]=(p+v)*w,i[9]=(m-E)*w,i[10]=(1-(h+A))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ta.set(i[0],i[1],i[2]).length(),o=Ta.set(i[4],i[5],i[6]).length(),r=Ta.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],wn.copy(this);let u=1/s,c=1/o,d=1/r;return wn.elements[0]*=u,wn.elements[1]*=u,wn.elements[2]*=u,wn.elements[4]*=c,wn.elements[5]*=c,wn.elements[6]*=c,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,t.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=r,this}makePerspective(e,t,n,i,s,o,r=$n){let l=this.elements,u=2*s/(t-e),c=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),f,p;if(r===$n)f=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(r===fr)f=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,r=$n){let l=this.elements,u=1/(t-e),c=1/(n-i),d=1/(o-s),h=(t+e)*u,f=(n+i)*c,p,A;if(r===$n)p=(o+s)*d,A=-2*d;else if(r===fr)p=s*d,A=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=A,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ta=new C,wn=new Ae,TA=new C(0,0,0),MA=new C(1,1,1),xi=new C,Ho=new C,un=new C,Hh=new Ae,Qh=new Je,nn=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],r=i[8],l=i[1],u=i[5],c=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},CA=0,Vh=new C,Ma=new Je,qn=new Ae,Qo=new C,bs=new C,wA=new C,RA=new Je,Gh=new C(1,0,0),Wh=new C(0,1,0),Xh=new C(0,0,1),Kh={type:"added"},IA={type:"removed"},Ca={type:"childadded",child:null},fu={type:"childremoved",child:null},gt=class a extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:CA++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new C,t=new nn,n=new Je,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Fe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Wh,e)}rotateZ(e){return this.rotateOnAxis(Xh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Wh,e)}translateZ(e){return this.translateOnAxis(Xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(bs,Qo,this.up):qn.lookAt(Qo,bs,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),Ma.setFromRotationMatrix(qn),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kh),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(IA),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kh),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,wA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,RA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let l=r.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let l=0,u=this.material.length;l<u;l++)r.push(s(e.materials,this.material[l]));i.material=r}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let l=this.animations[r];i.animations.push(s(e.animations,l))}}if(t){let r=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(r){let l=[];for(let u in r){let c=r[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};gt.DEFAULT_UP=new C(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new C,Yn=new C,pu=new C,Jn=new C,wa=new C,Ra=new C,qh=new C,_u=new C,mu=new C,Au=new C,xu=new de,gu=new de,vu=new de,na=class a{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Rn.subVectors(e,t),i.cross(Rn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Rn.subVectors(i,t),Yn.subVectors(n,t),pu.subVectors(e,t);let o=Rn.dot(Rn),r=Rn.dot(Yn),l=Rn.dot(pu),u=Yn.dot(Yn),c=Yn.dot(pu),d=o*u-r*r;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(u*l-r*c)*h,p=(o*c-r*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,i,s,o,r,l){return this.getBarycoord(e,t,n,i,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(r,Jn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return xu.setScalar(0),gu.setScalar(0),vu.setScalar(0),xu.fromBufferAttribute(e,t),gu.fromBufferAttribute(e,n),vu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(xu,s.x),o.addScaledVector(gu,s.y),o.addScaledVector(vu,s.z),o}static isFrontFacing(e,t,n,i){return Rn.subVectors(n,t),Yn.subVectors(e,t),Rn.cross(Yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Rn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,r;wa.subVectors(i,n),Ra.subVectors(s,n),_u.subVectors(e,n);let l=wa.dot(_u),u=Ra.dot(_u);if(l<=0&&u<=0)return t.copy(n);mu.subVectors(e,i);let c=wa.dot(mu),d=Ra.dot(mu);if(c>=0&&d<=c)return t.copy(i);let h=l*d-c*u;if(h<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(n).addScaledVector(wa,o);Au.subVectors(e,s);let f=wa.dot(Au),p=Ra.dot(Au);if(p>=0&&f<=p)return t.copy(s);let A=f*u-l*p;if(A<=0&&u>=0&&p<=0)return r=u/(u-p),t.copy(n).addScaledVector(Ra,r);let m=c*p-f*d;if(m<=0&&d-c>=0&&f-p>=0)return qh.subVectors(s,i),r=(d-c)/(d-c+(f-p)),t.copy(i).addScaledVector(qh,r);let _=1/(m+A+h);return o=A*_,r=h*_,t.copy(n).addScaledVector(wa,o).addScaledVector(Ra,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function yu(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ke.workingColorSpace){if(e=Uc(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=yu(o,s,e+1/3),this.g=yu(o,s,e),this.b=yu(o,s,e-1/3)}return ke.toWorkingColorSpace(this,i),this}setStyle(e,t=Xe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xe){let n=xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xe){return ke.fromWorkingColorSpace(Wt.copy(this),e),Math.round(kt(Wt.r*255,0,255))*65536+Math.round(kt(Wt.g*255,0,255))*256+Math.round(kt(Wt.b*255,0,255))}getHexString(e=Xe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.fromWorkingColorSpace(Wt.copy(this),t);let n=Wt.r,i=Wt.g,s=Wt.b,o=Math.max(n,i,s),r=Math.min(n,i,s),l,u,c=(r+o)/2;if(r===o)l=0,u=0;else{let d=o-r;switch(u=c<=.5?d/(o+r):d/(2-o-r),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ke.workingColorSpace){return ke.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Xe){ke.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,i=Wt.b;return e!==Xe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Vo);let n=Ls(gi.h,Vo.h,t),i=Ls(gi.s,Vo.s,t),s=Ls(gi.l,Vo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new pe;pe.NAMES=xp;var BA=0,an=class extends ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BA++}),this.uuid=Ln(),this.name="",this.blending=za,this.side=Ct,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ti,this.blendDst=sa,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=On,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=In,this.stencilZFail=In,this.stencilZPass=In,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==za&&(n.blending=this.blending),this.side!==Ct&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ti&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==ta&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==On&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ja&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==In&&(n.stencilFail=this.stencilFail),this.stencilZFail!==In&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==In&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let r in s){let l=s[r];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bt=class extends an{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new C,Go=new he,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=Ot,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sc&&(e.usage=this.usage),e}};var Ar=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},DA=0,An=new Ae,Eu=new gt,Ia=new C,cn=new yt,Ss=new yt,Ut=new C,St=class a extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:DA++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ap(e)?xr:Ar)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Eu.lookAt(e),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ia).negate(),this.translate(Ia.x,Ia.y,Ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let r=t[s];Ss.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(cn.min,Ss.min),cn.expandByPoint(Ut),Ut.addVectors(cn.max,Ss.max),cn.expandByPoint(Ut)):(cn.expandByPoint(Ss.min),cn.expandByPoint(Ss.max))}cn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){let r=t[s],l=this.morphTargetsRelative;for(let u=0,c=r.count;u<c;u++)Ut.fromBufferAttribute(r,u),l&&(Ia.fromBufferAttribute(e,u),Ut.add(Ia)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),r=[],l=[];for(let B=0;B<n.count;B++)r[B]=new C,l[B]=new C;let u=new C,c=new C,d=new C,h=new he,f=new he,p=new he,A=new C,m=new C;function _(B,S,y){u.fromBufferAttribute(n,B),c.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),h.fromBufferAttribute(s,B),f.fromBufferAttribute(s,S),p.fromBufferAttribute(s,y),c.sub(u),d.sub(u),f.sub(h),p.sub(h);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(A.copy(c).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(I),r[B].add(A),r[S].add(A),r[y].add(A),l[B].add(m),l[S].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let B=0,S=E.length;B<S;++B){let y=E[B],I=y.start,N=y.count;for(let U=I,W=I+N;U<W;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new C,x=new C,R=new C,T=new C;function w(B){R.fromBufferAttribute(i,B),T.copy(R);let S=r[B];v.copy(S),v.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(T,S);let I=x.dot(l[B])<0?-1:1;o.setXYZW(B,v.x,v.y,v.z,I)}for(let B=0,S=E.length;B<S;++B){let y=E[B],I=y.start,N=y.count;for(let U=I,W=I+N;U<W;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new C,s=new C,o=new C,r=new C,l=new C,u=new C,c=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),A=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),c.subVectors(o,s),d.subVectors(i,s),c.cross(d),r.fromBufferAttribute(n,p),l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,m),r.add(c),l.add(c),u.add(c),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),d.subVectors(i,s),c.cross(d),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(r,l){let u=r.array,c=r.itemSize,d=r.normalized,h=new u.constructor(l.length*c),f=0,p=0;for(let A=0,m=l.length;A<m;A++){r.isInterleavedBufferAttribute?f=l[A]*r.data.stride+r.offset:f=l[A]*c;for(let _=0;_<c;_++)h[p++]=u[f++]}return new ut(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let r in i){let l=i[r],u=e(l,n);t.setAttribute(r,u)}let s=this.morphAttributes;for(let r in s){let l=[],u=s[r];for(let c=0,d=u.length;c<d;c++){let h=u[c],f=e(h,n);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let r=0,l=o.length;r<l;r++){let u=o[r];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){let f=u[d];c.push(f.toJSON(e.data))}c.length>0&&(i[l]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(t))}let s=e.morphAttributes;for(let u in s){let c=[],d=s[u];for(let h=0,f=d.length;h<f;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,c=o.length;u<c;u++){let d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}let r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yh=new Ae,qi=new Mi,Wo=new Mt,Jh=new C,Xo=new C,Ko=new C,qo=new C,bu=new C,Yo=new C,jh=new C,Jo=new C,lt=class extends gt{constructor(e=new St,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let r=this.morphTargetInfluences;if(s&&r){Yo.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let c=r[l],d=s[l];c!==0&&(bu.fromBufferAttribute(d,e),o?Yo.addScaledVector(bu,c):Yo.addScaledVector(bu.sub(t),c))}t.add(Yo)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(Wo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Wo,Jh)===null||qi.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Yh.copy(s).invert(),qi.copy(e.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let p=0,A=h.length;p<A;p++){let m=h[p],_=o[m.materialIndex],E=Math.max(m.start,f.start),v=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let x=E,R=v;x<R;x+=3){let T=r.getX(x),w=r.getX(x+1),B=r.getX(x+2);i=jo(this,_,e,n,u,c,d,T,w,B),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),A=Math.min(r.count,f.start+f.count);for(let m=p,_=A;m<_;m+=3){let E=r.getX(m),v=r.getX(m+1),x=r.getX(m+2);i=jo(this,o,e,n,u,c,d,E,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,A=h.length;p<A;p++){let m=h[p],_=o[m.materialIndex],E=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=E,R=v;x<R;x+=3){let T=x,w=x+1,B=x+2;i=jo(this,_,e,n,u,c,d,T,w,B),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),A=Math.min(l.count,f.start+f.count);for(let m=p,_=A;m<_;m+=3){let E=m,v=m+1,x=m+2;i=jo(this,o,e,n,u,c,d,E,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function LA(a,e,t,n,i,s,o,r){let l;if(e.side===mt?l=n.intersectTriangle(o,s,i,!0,r):l=n.intersectTriangle(i,s,o,e.side===Ct,r),l===null)return null;Jo.copy(r),Jo.applyMatrix4(a.matrixWorld);let u=t.ray.origin.distanceTo(Jo);return u<t.near||u>t.far?null:{distance:u,point:Jo.clone(),object:a}}function jo(a,e,t,n,i,s,o,r,l,u){a.getVertexPosition(r,Xo),a.getVertexPosition(l,Ko),a.getVertexPosition(u,qo);let c=LA(a,e,t,n,Xo,Ko,qo,jh);if(c){let d=new C;na.getBarycoord(jh,Xo,Ko,qo,d),i&&(c.uv=na.getInterpolatedAttribute(i,r,l,u,d,new he)),s&&(c.uv1=na.getInterpolatedAttribute(s,r,l,u,d,new he)),o&&(c.normal=na.getInterpolatedAttribute(o,r,l,u,d,new C),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a:r,b:l,c:u,normal:new C,materialIndex:0};na.getNormal(Xo,Ko,qo,h.normal),c.face=h,c.barycoord=d}return c}var Ys=class a extends St{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let r=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],u=[],c=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(d,2));function p(A,m,_,E,v,x,R,T,w,B,S){let y=x/w,I=R/B,N=x/2,U=R/2,W=T/2,Z=w+1,V=B+1,q=0,k=0,ne=new C;for(let ie=0;ie<V;ie++){let _e=ie*I-U;for(let Be=0;Be<Z;Be++){let X=Be*y-N;ne[A]=X*E,ne[m]=_e*v,ne[_]=W,u.push(ne.x,ne.y,ne.z),ne[A]=0,ne[m]=0,ne[_]=T>0?1:-1,c.push(ne.x,ne.y,ne.z),d.push(Be/w),d.push(1-ie/B),q+=1}}for(let ie=0;ie<B;ie++)for(let _e=0;_e<w;_e++){let Be=h+_e+Z*ie,X=h+_e+Z*(ie+1),z=h+(_e+1)+Z*(ie+1),Y=h+(_e+1)+Z*ie;l.push(Be,X,Y),l.push(X,z,Y),k+=6}r.addGroup(f,k,S),f+=k,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $a(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(a){let e={};for(let t=0;t<a.length;t++){let n=$a(a[t]);for(let i in n)e[i]=n[i]}return e}function OA(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function gp(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var PA={clone:$a,merge:jt},zA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends an{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zA,this.fragmentShader=FA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$a(e.uniforms),this.uniformsGroups=OA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gr=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new C,Zh=new he,$h=new he,Bt=class extends gr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,$h),t.subVectors($h,Zh)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/u,i*=o.width/l,n*=o.height/u}let r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ba=-90,Da=1,Js=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Ba,Da,e,t);i.layers=this.layers,this.add(i);let s=new Bt(Ba,Da,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Ba,Da,e,t);o.layers=this.layers,this.add(o);let r=new Bt(Ba,Da,e,t);r.layers=this.layers,this.add(r);let l=new Bt(Ba,Da,e,t);l.layers=this.layers,this.add(l);let u=new Bt(Ba,Da,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,r,l]=t;for(let u of t)this.remove(u);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,r,l,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,r),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,u),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},es=class extends wt{constructor(e,t,n,i,s,o,r,l,u,c){e=e!==void 0?e:[],t=t!==void 0?t:ra,super(e,t,n,i,s,o,r,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},js=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new es(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ys(5,5,5),s=new He({name:"CubemapFromEquirect",uniforms:$a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mt,blending:gn});s.uniforms.tEquirect.value=t;let o=new lt(i,s),r=t.minFilter;return t.minFilter===Kt&&(t.minFilter=pt),new Js(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Su=new C,UA=new C,NA=new Fe,Bn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Su.subVectors(n,t).cross(UA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Su),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||NA.getNormalMatrix(e),i=this.coplanarPoint(Su).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Mt,Zo=new C,Ci=class{constructor(e=new Bn,t=new Bn,n=new Bn,i=new Bn,s=new Bn,o=new Bn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){let n=this.planes,i=e.elements,s=i[0],o=i[1],r=i[2],l=i[3],u=i[4],c=i[5],d=i[6],h=i[7],f=i[8],p=i[9],A=i[10],m=i[11],_=i[12],E=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,h-u,m-f,x-_).normalize(),n[1].setComponents(l+s,h+u,m+f,x+_).normalize(),n[2].setComponents(l+o,h+c,m+p,x+E).normalize(),n[3].setComponents(l-o,h-c,m-p,x-E).normalize(),n[4].setComponents(l-r,h-d,m-A,x-v).normalize(),t===$n)n[5].setComponents(l+r,h+d,m+A,x+v).normalize();else if(t===fr)n[5].setComponents(r,d,A,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Zo.x=i.normal.x>0?e.max.x:e.min.x,Zo.y=i.normal.y>0?e.max.y:e.min.y,Zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vp(){let a=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function kA(a){let e=new WeakMap;function t(r,l){let u=r.array,c=r.usage,d=u.byteLength,h=a.createBuffer();a.bindBuffer(l,h),a.bufferData(l,u,c),r.onUploadCallback();let f;if(u instanceof Float32Array)f=a.FLOAT;else if(u instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=a.SHORT;else if(u instanceof Uint32Array)f=a.UNSIGNED_INT;else if(u instanceof Int32Array)f=a.INT;else if(u instanceof Int8Array)f=a.BYTE;else if(u instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,u){let c=l.array,d=l.updateRanges;if(a.bindBuffer(u,r),d.length===0)a.bufferSubData(u,0,c);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],A=d[f];A.start<=p.start+p.count+1?p.count=Math.max(p.count,A.start+A.count-p.start):(++h,d[h]=A)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let A=d[f];a.bufferSubData(u,A.start*c.BYTES_PER_ELEMENT,c,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);let l=e.get(r);l&&(a.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let c=e.get(r);(!c||c.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let u=e.get(r);if(u===void 0)e.set(r,t(r,l));else if(u.version<r.version){if(u.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,r,l),u.version=r.version}}return{get:i,remove:s,update:o}}var wi=class a extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,r=Math.floor(n),l=Math.floor(i),u=r+1,c=l+1,d=e/r,h=t/l,f=[],p=[],A=[],m=[];for(let _=0;_<c;_++){let E=_*h-o;for(let v=0;v<u;v++){let x=v*d-s;p.push(x,-E,0),A.push(0,0,1),m.push(v/r),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let E=0;E<r;E++){let v=E+u*_,x=E+u*(_+1),R=E+1+u*(_+1),T=E+1+u*_;f.push(v,x,T),f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(A,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}},HA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QA=`#ifdef USE_ALPHAHASH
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
#endif`,VA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,GA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KA=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YA=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,JA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$A=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,cx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,dx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Lx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ux=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Nx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jx=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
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
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,T1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,I1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H1=`uniform sampler2D t2D;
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,K1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,q1=`#define DISTANCE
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
}`,Y1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,$1=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ag=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,rg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lg=`#define PHONG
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
}`,ug=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cg=`#define STANDARD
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
}`,dg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,hg=`#define TOON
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
}`,fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,Ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:HA,alphahash_pars_fragment:QA,alphamap_fragment:VA,alphamap_pars_fragment:GA,alphatest_fragment:WA,alphatest_pars_fragment:XA,aomap_fragment:KA,aomap_pars_fragment:qA,batching_pars_vertex:YA,batching_vertex:JA,begin_vertex:jA,beginnormal_vertex:ZA,bsdfs:$A,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:ax,clipping_planes_vertex:sx,color_fragment:ox,color_pars_fragment:rx,color_pars_vertex:lx,color_vertex:ux,common:cx,cube_uv_reflection_fragment:dx,defaultnormal_vertex:hx,displacementmap_pars_vertex:fx,displacementmap_vertex:px,emissivemap_fragment:_x,emissivemap_pars_fragment:mx,colorspace_fragment:Ax,colorspace_pars_fragment:xx,envmap_fragment:gx,envmap_common_pars_fragment:vx,envmap_pars_fragment:yx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Lx,envmap_vertex:bx,fog_vertex:Sx,fog_pars_vertex:Tx,fog_fragment:Mx,fog_pars_fragment:Cx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Rx,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Bx,lights_pars_begin:Dx,lights_toon_fragment:Ox,lights_toon_pars_fragment:Px,lights_phong_fragment:zx,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ux,lights_physical_pars_fragment:Nx,lights_fragment_begin:kx,lights_fragment_maps:Hx,lights_fragment_end:Qx,logdepthbuf_fragment:Vx,logdepthbuf_pars_fragment:Gx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:Xx,map_fragment:Kx,map_pars_fragment:qx,map_particle_fragment:Yx,map_particle_pars_fragment:Jx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Zx,morphinstance_vertex:$x,morphcolor_vertex:e1,morphnormal_vertex:t1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:a1,normal_fragment_maps:s1,normal_pars_fragment:o1,normal_pars_vertex:r1,normal_vertex:l1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:d1,clearcoat_pars_fragment:h1,iridescence_pars_fragment:f1,opaque_fragment:p1,packing:_1,premultiplied_alpha_fragment:m1,project_vertex:A1,dithering_fragment:x1,dithering_pars_fragment:g1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:y1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:b1,shadowmap_vertex:S1,shadowmask_pars_fragment:T1,skinbase_vertex:M1,skinning_pars_vertex:C1,skinning_vertex:w1,skinnormal_vertex:R1,specularmap_fragment:I1,specularmap_pars_fragment:B1,tonemapping_fragment:D1,tonemapping_pars_fragment:L1,transmission_fragment:O1,transmission_pars_fragment:P1,uv_pars_fragment:z1,uv_pars_vertex:F1,uv_vertex:U1,worldpos_vertex:N1,background_vert:k1,background_frag:H1,backgroundCube_vert:Q1,backgroundCube_frag:V1,cube_vert:G1,cube_frag:W1,depth_vert:X1,depth_frag:K1,distanceRGBA_vert:q1,distanceRGBA_frag:Y1,equirect_vert:J1,equirect_frag:j1,linedashed_vert:Z1,linedashed_frag:$1,meshbasic_vert:eg,meshbasic_frag:tg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:ag,meshmatcap_frag:sg,meshnormal_vert:og,meshnormal_frag:rg,meshphong_vert:lg,meshphong_frag:ug,meshphysical_vert:cg,meshphysical_frag:dg,meshtoon_vert:hg,meshtoon_frag:fg,points_vert:pg,points_frag:_g,shadow_vert:mg,shadow_frag:Ag,sprite_vert:xg,sprite_frag:gg},ae={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Un={basic:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:jt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:jt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:jt([ae.points,ae.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:jt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:jt([ae.common,ae.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:jt([ae.sprite,ae.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:jt([ae.common,ae.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:jt([ae.lights,ae.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Un.physical={uniforms:jt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var $o={r:0,b:0,g:0},Ji=new nn,vg=new Ae;function yg(a,e,t,n,i,s,o){let r=new pe(0),l=s===!0?0:1,u,c,d=null,h=0,f=null;function p(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function A(E){let v=!1,x=p(E);x===null?_(r,l):x&&x.isColor&&(_(x,1),v=!0);let R=a.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(a.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(E,v){let x=p(v);x&&(x.isCubeTexture||x.mapping===Nr)?(c===void 0&&(c=new lt(new Ys(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:$a(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ji.copy(v.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(Ji)),c.material.toneMapped=ke.getTransfer(x.colorSpace)!==at,(d!==x||h!==x.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,f=a.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new lt(new wi(2,2),new He({name:"BackgroundMaterial",uniforms:$a(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=ke.getTransfer(x.colorSpace)!==at,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||f!==a.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,f=a.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function _(E,v){E.getRGB($o,gp(a)),n.buffers.color.setClear($o.r,$o.g,$o.b,v,o)}return{getClearColor:function(){return r},setClearColor:function(E,v=1){r.set(E),l=v,_(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,_(r,l)},render:A,addToRenderList:m}}function Eg(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function r(y,I,N,U,W){let Z=!1,V=d(U,N,I);s!==V&&(s=V,u(s.object)),Z=f(y,U,N,W),Z&&p(y,U,N,W),W!==null&&e.update(W,a.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(y,I,N,U),W!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return a.createVertexArray()}function u(y){return a.bindVertexArray(y)}function c(y){return a.deleteVertexArray(y)}function d(y,I,N){let U=N.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let Z=W[I.id];Z===void 0&&(Z={},W[I.id]=Z);let V=Z[U];return V===void 0&&(V=h(l()),Z[U]=V),V}function h(y){let I=[],N=[],U=[];for(let W=0;W<t;W++)I[W]=0,N[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,I,N,U){let W=s.attributes,Z=I.attributes,V=0,q=N.getAttributes();for(let k in q)if(q[k].location>=0){let ie=W[k],_e=Z[k];if(_e===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor)),ie===void 0||ie.attribute!==_e||_e&&ie.data!==_e.data)return!0;V++}return s.attributesNum!==V||s.index!==U}function p(y,I,N,U){let W={},Z=I.attributes,V=0,q=N.getAttributes();for(let k in q)if(q[k].location>=0){let ie=Z[k];ie===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor));let _e={};_e.attribute=ie,ie&&ie.data&&(_e.data=ie.data),W[k]=_e,V++}s.attributes=W,s.attributesNum=V,s.index=U}function A(){let y=s.newAttributes;for(let I=0,N=y.length;I<N;I++)y[I]=0}function m(y){_(y,0)}function _(y,I){let N=s.newAttributes,U=s.enabledAttributes,W=s.attributeDivisors;N[y]=1,U[y]===0&&(a.enableVertexAttribArray(y),U[y]=1),W[y]!==I&&(a.vertexAttribDivisor(y,I),W[y]=I)}function E(){let y=s.newAttributes,I=s.enabledAttributes;for(let N=0,U=I.length;N<U;N++)I[N]!==y[N]&&(a.disableVertexAttribArray(N),I[N]=0)}function v(y,I,N,U,W,Z,V){V===!0?a.vertexAttribIPointer(y,I,N,W,Z):a.vertexAttribPointer(y,I,N,U,W,Z)}function x(y,I,N,U){A();let W=U.attributes,Z=N.getAttributes(),V=I.defaultAttributeValues;for(let q in Z){let k=Z[q];if(k.location>=0){let ne=W[q];if(ne===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){let ie=ne.normalized,_e=ne.itemSize,Be=e.get(ne);if(Be===void 0)continue;let X=Be.buffer,z=Be.type,Y=Be.bytesPerElement,fe=z===a.INT||z===a.UNSIGNED_INT||ne.gpuType===Dc;if(ne.isInterleavedBufferAttribute){let se=ne.data,Ce=se.stride,Ie=ne.offset;if(se.isInstancedInterleavedBuffer){for(let Oe=0;Oe<k.locationSize;Oe++)_(k.location+Oe,se.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Oe=0;Oe<k.locationSize;Oe++)m(k.location+Oe);a.bindBuffer(a.ARRAY_BUFFER,X);for(let Oe=0;Oe<k.locationSize;Oe++)v(k.location+Oe,_e/k.locationSize,z,ie,Ce*Y,(Ie+_e/k.locationSize*Oe)*Y,fe)}else{if(ne.isInstancedBufferAttribute){for(let se=0;se<k.locationSize;se++)_(k.location+se,ne.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let se=0;se<k.locationSize;se++)m(k.location+se);a.bindBuffer(a.ARRAY_BUFFER,X);for(let se=0;se<k.locationSize;se++)v(k.location+se,_e/k.locationSize,z,ie,_e*Y,_e/k.locationSize*se*Y,fe)}}else if(V!==void 0){let ie=V[q];if(ie!==void 0)switch(ie.length){case 2:a.vertexAttrib2fv(k.location,ie);break;case 3:a.vertexAttrib3fv(k.location,ie);break;case 4:a.vertexAttrib4fv(k.location,ie);break;default:a.vertexAttrib1fv(k.location,ie)}}}}E()}function R(){B();for(let y in n){let I=n[y];for(let N in I){let U=I[N];for(let W in U)c(U[W].object),delete U[W];delete I[N]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let N in I){let U=I[N];for(let W in U)c(U[W].object),delete U[W];delete I[N]}delete n[y.id]}function w(y){for(let I in n){let N=n[I];if(N[y.id]===void 0)continue;let U=N[y.id];for(let W in U)c(U[W].object),delete U[W];delete N[y.id]}}function B(){S(),o=!0,s!==i&&(s=i,u(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:B,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:A,enableAttribute:m,disableUnusedAttributes:E}}function bg(a,e,t){let n;function i(u){n=u}function s(u,c){a.drawArrays(n,u,c),t.update(c,n,1)}function o(u,c,d){d!==0&&(a.drawArraysInstanced(n,u,c,d),t.update(c,n,d))}function r(u,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,d);let f=0;for(let p=0;p<d;p++)f+=c[p];t.update(f,n,1)}function l(u,c,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)o(u[p],c[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,c,0,h,0,d);let p=0;for(let A=0;A<d;A++)p+=c[A]*h[A];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Sg(a,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==_t&&n.convert(w)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(w){let B=w===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==xt&&n.convert(w)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ot&&!B)}function l(w){if(w==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),p=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),_=a.getParameter(a.MAX_VERTEX_ATTRIBS),E=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),v=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,T=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:A,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function Tg(a){let e=this,t=null,n=0,i=!1,s=!1,o=new Bn,r=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,A=d.clipIntersection,m=d.clipShadows,_=a.get(d);if(!i||p===null||p.length===0||s&&!m)s?c(null):u();else{let E=s?0:n,v=E*4,x=_.clippingState||null;l.value=x,x=c(p,h,v,f);for(let R=0;R!==v;++R)x[R]=t[R];_.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=E}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,h,f,p){let A=d!==null?d.length:0,m=null;if(A!==0){if(m=l.value,p!==!0||m===null){let _=f+A*4,E=h.matrixWorldInverse;r.getNormalMatrix(E),(m===null||m.length<_)&&(m=new Float32Array(_));for(let v=0,x=f;v!==A;++v,x+=4)o.copy(d[v]).applyMatrix4(E,r),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}function Mg(a){let e=new WeakMap;function t(o,r){return r===Nu?o.mapping=ra:r===ku&&(o.mapping=Ga),o}function n(o){if(o&&o.isTexture){let r=o.mapping;if(r===Nu||r===ku)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new js(l.height);return u.fromEquirectangularTexture(a,o),e.set(o,u),o.addEventListener("dispose",i),t(u.texture,o.mapping)}else return null}}return o}function i(o){let r=o.target;r.removeEventListener("dispose",i);let l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var kn=class extends gr{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,r=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,r-=c*this.view.offsetY,l=r-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pa=4,ef=[.125,.215,.35,.446,.526,.582],ia=20,Tu=new kn,tf=new pe,Mu=null,Cu=0,wu=0,Ru=!1,ea=(1+Math.sqrt(5))/2,La=1/ea,nf=[new C(-ea,La,0),new C(ea,La,0),new C(-La,0,ea),new C(La,0,ea),new C(0,ea,-La),new C(0,ea,La),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Mu=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mu,Cu,wu),this._renderer.xr.enabled=Ru,e.scissorTest=!1,er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ra||e.mapping===Ga?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mu=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pt,minFilter:pt,generateMipmaps:!1,type:Yt,format:_t,colorSpace:Dt,depthBuffer:!1},i=af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(s)),this._blurMaterial=wg(s,e,t)}return i}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Tu)}_sceneToCubeUV(e,t,n,i){let r=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,h=c.toneMapping;c.getClearColor(tf),c.toneMapping=bi,c.autoClear=!1;let f=new bt({name:"PMREM.Background",side:mt,depthWrite:!1,depthTest:!1}),p=new lt(new Ys,f),A=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,A=!0):(f.color.copy(tf),A=!0);for(let _=0;_<6;_++){let E=_%3;E===0?(r.up.set(0,l[_],0),r.lookAt(u[_],0,0)):E===1?(r.up.set(0,0,l[_]),r.lookAt(0,u[_],0)):(r.up.set(0,l[_],0),r.lookAt(0,0,u[_]));let v=this._cubeSize;er(i,E*v,_>2?v:0,v,v),c.setRenderTarget(i),A&&c.render(p,r),c.render(e,r)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=h,c.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ra||e.mapping===Ga;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;let l=this._cubeSize;er(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Tu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=nf[(i-s-1)%nf.length];this._blur(e,s-1,s,o,r)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,r){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new lt(this._lodPlanes[i],u),h=u.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ia-1),A=s/p,m=isFinite(s)?1+Math.floor(c*A):ia;m>ia&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ia}`);let _=[],E=0;for(let w=0;w<ia;++w){let B=w/A,S=Math.exp(-B*B/2);_.push(S),w===0?E+=S:w<m&&(E+=2*S)}for(let w=0;w<_.length;w++)_[w]=_[w]/E;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=_,h.latitudinal.value=o==="latitudinal",r&&(h.poleAxis.value=r);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;let x=this._sizeLods[i],R=3*x*(i>v-Pa?i-v+Pa:0),T=4*(this._cubeSize-x);er(t,R,T,3*x,2*x),l.setRenderTarget(t),l.render(d,Tu)}};function Cg(a){let e=[],t=[],n=[],i=a,s=a-Pa+1+ef.length;for(let o=0;o<s;o++){let r=Math.pow(2,i);t.push(r);let l=1/r;o>a-Pa?l=ef[o-a+Pa-1]:o===0&&(l=0),n.push(l);let u=1/(r-2),c=-u,d=1+u,h=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,p=6,A=3,m=2,_=1,E=new Float32Array(A*p*f),v=new Float32Array(m*p*f),x=new Float32Array(_*p*f);for(let T=0;T<f;T++){let w=T%3*2/3-1,B=T>2?0:-1,S=[w,B,0,w+2/3,B,0,w+2/3,B+1,0,w,B,0,w+2/3,B+1,0,w,B+1,0];E.set(S,A*p*T),v.set(h,m*p*T);let y=[T,T,T,T,T,T];x.set(y,_*p*T)}let R=new St;R.setAttribute("position",new ut(E,A)),R.setAttribute("uv",new ut(v,m)),R.setAttribute("faceIndex",new ut(x,_)),e.push(R),i>Pa&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function af(a,e,t){let n=new qt(a,e,t);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function wg(a,e,t){let n=new Float32Array(ia),i=new C(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:ia,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function sf(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function of(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Nc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rg(a){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){let l=r.mapping,u=l===Nu||l===ku,c=l===ra||l===Ga;if(u||c){let d=e.get(r),h=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==h)return t===null&&(t=new vr(a)),d=u?t.fromEquirectangular(r,d):t.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),d.texture;if(d!==void 0)return d.texture;{let f=r.image;return u&&f&&f.height>0||c&&f&&i(f)?(t===null&&(t=new vr(a)),d=u?t.fromEquirectangular(r):t.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),r.addEventListener("dispose",s),d.texture):null}}}return r}function i(r){let l=0,u=6;for(let c=0;c<u;c++)r[c]!==void 0&&l++;return l===u}function s(r){let l=r.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ig(a){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Bg(a,e,t,n){let i={},s=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);for(let p in h.morphAttributes){let A=h.morphAttributes[p];for(let m=0,_=A.length;m<_;m++)e.remove(A[m])}h.removeEventListener("dispose",o),delete i[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function r(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],a.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let A=f[p];for(let m=0,_=A.length;m<_;m++)e.update(A[m],a.ARRAY_BUFFER)}}function u(d){let h=[],f=d.index,p=d.attributes.position,A=0;if(f!==null){let E=f.array;A=f.version;for(let v=0,x=E.length;v<x;v+=3){let R=E[v+0],T=E[v+1],w=E[v+2];h.push(R,T,T,w,w,R)}}else if(p!==void 0){let E=p.array;A=p.version;for(let v=0,x=E.length/3-1;v<x;v+=3){let R=v+0,T=v+1,w=v+2;h.push(R,T,T,w,w,R)}}else return;let m=new(Ap(h)?xr:Ar)(h,1);m.version=A;let _=s.get(d);_&&e.remove(_),s.set(d,m)}function c(d){let h=s.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&u(d)}else u(d);return s.get(d)}return{get:r,update:l,getWireframeAttribute:c}}function Dg(a,e,t){let n;function i(h){n=h}let s,o;function r(h){s=h.type,o=h.bytesPerElement}function l(h,f){a.drawElements(n,f,s,h*o),t.update(f,n,1)}function u(h,f,p){p!==0&&(a.drawElementsInstanced(n,f,s,h*o,p),t.update(f,n,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_];t.update(m,n,1)}function d(h,f,p,A){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<h.length;_++)u(h[_]/o,f[_],A[_]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,A,0,p);let _=0;for(let E=0;E<p;E++)_+=f[E]*A[E];t.update(_,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Lg(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,r){switch(t.calls++,o){case a.TRIANGLES:t.triangles+=r*(s/3);break;case a.LINES:t.lines+=r*(s/2);break;case a.LINE_STRIP:t.lines+=r*(s-1);break;case a.LINE_LOOP:t.lines+=r*s;break;case a.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Og(a,e,t){let n=new WeakMap,i=new de;function s(o,r,l){let u=o.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=c!==void 0?c.length:0,h=n.get(r);if(h===void 0||h.count!==d){let S=function(){w.dispose(),n.delete(r),r.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let f=r.morphAttributes.position!==void 0,p=r.morphAttributes.normal!==void 0,A=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],_=r.morphAttributes.normal||[],E=r.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),A===!0&&(v=3);let x=r.attributes.position.count*v,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*R*4*d),w=new _r(T,x,R,d);w.type=Ot,w.needsUpdate=!0;let B=v*4;for(let y=0;y<d;y++){let I=m[y],N=_[y],U=E[y],W=x*R*4*y;for(let Z=0;Z<I.count;Z++){let V=Z*B;f===!0&&(i.fromBufferAttribute(I,Z),T[W+V+0]=i.x,T[W+V+1]=i.y,T[W+V+2]=i.z,T[W+V+3]=0),p===!0&&(i.fromBufferAttribute(N,Z),T[W+V+4]=i.x,T[W+V+5]=i.y,T[W+V+6]=i.z,T[W+V+7]=0),A===!0&&(i.fromBufferAttribute(U,Z),T[W+V+8]=i.x,T[W+V+9]=i.y,T[W+V+10]=i.z,T[W+V+11]=U.itemSize===4?i.w:1)}}h={count:d,texture:w,size:new he(x,R)},n.set(r,h),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,t);else{let f=0;for(let A=0;A<u.length;A++)f+=u[A];let p=r.morphTargetsRelative?1:1-f;l.getUniforms().setValue(a,"morphTargetBaseInfluence",p),l.getUniforms().setValue(a,"morphTargetInfluences",u)}l.getUniforms().setValue(a,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",h.size)}return{update:s}}function Pg(a,e,t,n){let i=new WeakMap;function s(l){let u=n.render.frame,c=l.geometry,d=e.get(l,c);if(i.get(d)!==u&&(e.update(d),i.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==u&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==u&&(h.update(),i.set(h,u))}return d}function o(){i=new WeakMap}function r(l){let u=l.target;u.removeEventListener("dispose",r),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}var ts=class extends wt{constructor(e,t,n,i,s,o,r,l,u,c=Fa){if(c!==Fa&&c!==Xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Fa&&(n=Nn),n===void 0&&c===Xa&&(n=Wa),super(null,i,s,o,r,l,c,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:At,this.minFilter=l!==void 0?l:At,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yp=new wt,rf=new ts(1,1),Ep=new _r,bp=new qs,Sp=new es,lf=[],uf=[],cf=new Float32Array(16),df=new Float32Array(9),hf=new Float32Array(4);function us(a,e,t){let n=a[0];if(n<=0||n>0)return a;let i=e*t,s=lf[i];if(s===void 0&&(s=new Float32Array(i),lf[i]=s),e!==0){n.toArray(s,0);for(let o=1,r=0;o!==e;++o)r+=t,a[o].toArray(s,r)}return s}function Pt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function zt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function Vr(a,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function zg(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function Fg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;a.uniform2fv(this.addr,e),zt(t,e)}}function Ug(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;a.uniform3fv(this.addr,e),zt(t,e)}}function Ng(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;a.uniform4fv(this.addr,e),zt(t,e)}}function kg(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Pt(t,n))return;hf.set(n),a.uniformMatrix2fv(this.addr,!1,hf),zt(t,n)}}function Hg(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Pt(t,n))return;df.set(n),a.uniformMatrix3fv(this.addr,!1,df),zt(t,n)}}function Qg(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Pt(t,n))return;cf.set(n),a.uniformMatrix4fv(this.addr,!1,cf),zt(t,n)}}function Vg(a,e){let t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function Gg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;a.uniform2iv(this.addr,e),zt(t,e)}}function Wg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;a.uniform3iv(this.addr,e),zt(t,e)}}function Xg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;a.uniform4iv(this.addr,e),zt(t,e)}}function Kg(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function qg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;a.uniform2uiv(this.addr,e),zt(t,e)}}function Yg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;a.uniform3uiv(this.addr,e),zt(t,e)}}function Jg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;a.uniform4uiv(this.addr,e),zt(t,e)}}function jg(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(rf.compareFunction=mp,s=rf):s=yp,t.setTexture2D(e||s,i)}function Zg(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||bp,i)}function $g(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Sp,i)}function ev(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ep,i)}function tv(a){switch(a){case 5126:return zg;case 35664:return Fg;case 35665:return Ug;case 35666:return Ng;case 35674:return kg;case 35675:return Hg;case 35676:return Qg;case 5124:case 35670:return Vg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return Kg;case 36294:return qg;case 36295:return Yg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(a,e){a.uniform1fv(this.addr,e)}function iv(a,e){let t=us(e,this.size,2);a.uniform2fv(this.addr,t)}function av(a,e){let t=us(e,this.size,3);a.uniform3fv(this.addr,t)}function sv(a,e){let t=us(e,this.size,4);a.uniform4fv(this.addr,t)}function ov(a,e){let t=us(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function rv(a,e){let t=us(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function lv(a,e){let t=us(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function uv(a,e){a.uniform1iv(this.addr,e)}function cv(a,e){a.uniform2iv(this.addr,e)}function dv(a,e){a.uniform3iv(this.addr,e)}function hv(a,e){a.uniform4iv(this.addr,e)}function fv(a,e){a.uniform1uiv(this.addr,e)}function pv(a,e){a.uniform2uiv(this.addr,e)}function _v(a,e){a.uniform3uiv(this.addr,e)}function mv(a,e){a.uniform4uiv(this.addr,e)}function Av(a,e,t){let n=this.cache,i=e.length,s=Vr(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||yp,s[o])}function xv(a,e,t){let n=this.cache,i=e.length,s=Vr(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||bp,s[o])}function gv(a,e,t){let n=this.cache,i=e.length,s=Vr(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Sp,s[o])}function vv(a,e,t){let n=this.cache,i=e.length,s=Vr(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ep,s[o])}function yv(a){switch(a){case 5126:return nv;case 35664:return iv;case 35665:return av;case 35666:return sv;case 35674:return ov;case 35675:return rv;case 35676:return lv;case 5124:case 35670:return uv;case 35667:case 35671:return cv;case 35668:case 35672:return dv;case 35669:case 35673:return hv;case 5125:return fv;case 36294:return pv;case 36295:return _v;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return vv}}var lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}},uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yv(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let r=i[s];r.setValue(e,t[r.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function ff(a,e){a.seq.push(e),a.map[e.id]=e}function Ev(a,e,t){let n=a.name,i=n.length;for(Iu.lastIndex=0;;){let s=Iu.exec(n),o=Iu.lastIndex,r=s[1],l=s[2]==="]",u=s[3];if(l&&(r=r|0),u===void 0||u==="["&&o+2===i){ff(t,u===void 0?new lc(r,a,e):new uc(r,a,e));break}else{let d=t.map[r];d===void 0&&(d=new cc(r),ff(t,d)),t=d}}}var Qa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Ev(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let r=t[s],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function pf(a,e,t){let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}var bv=37297,Sv=0;function Tv(a,e){let t=a.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let r=o+1;n.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return n.join(`
`)}var _f=new Fe;function Mv(a){ke._getMatrix(_f,ke.workingColorSpace,a);let e=`mat3( ${_f.elements.map(t=>t.toFixed(4))} )`;switch(ke.getTransfer(a)){case Qr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function mf(a,e,t){let n=a.getShaderParameter(e,a.COMPILE_STATUS),i=a.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Tv(a.getShaderSource(e),o)}else return i}function Cv(a,e){let t=Mv(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wv(a,e){let t;switch(e){case F0:t="Linear";break;case U0:t="Reinhard";break;case N0:t="Cineon";break;case k0:t="ACESFilmic";break;case Q0:t="AgX";break;case V0:t="Neutral";break;case H0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tr=new C;function Rv(){ke.getLuminanceCoefficients(tr);let a=tr.x.toFixed(4),e=tr.y.toFixed(4),t=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Bv(a){let e=[];for(let t in a){let n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dv(a,e){let t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=a.getActiveAttrib(e,i),o=s.name,r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),t[o]={type:s.type,location:a.getAttribLocation(e,o),locationSize:r}}return t}function Bs(a){return a!==""}function Af(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xf(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(a){return a.replace(Lv,Pv)}var Ov=new Map;function Pv(a,e){let t=Ne[e];if(t===void 0){let n=Ov.get(e);if(n!==void 0)t=Ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dc(t)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(a){return a.replace(zv,Fv)}function Fv(a,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function vf(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Uv(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Gf?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===M0?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function Nv(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case ra:case Ga:e="ENVMAP_TYPE_CUBE";break;case Nr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kv(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Ga:e="ENVMAP_MODE_REFRACTION";break}return e}function Hv(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Wf:e="ENVMAP_BLENDING_MULTIPLY";break;case P0:e="ENVMAP_BLENDING_MIX";break;case z0:e="ENVMAP_BLENDING_ADD";break}return e}function Qv(a){let e=a.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Vv(a,e,t,n){let i=a.getContext(),s=t.defines,o=t.vertexShader,r=t.fragmentShader,l=Uv(t),u=Nv(t),c=kv(t),d=Hv(t),h=Qv(t),f=Iv(t),p=Bv(s),A=i.createProgram(),m,_,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bs).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bs).join(`
`),_.length>0&&(_+=`
`)):(m=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),_=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Ne.tonemapping_pars_fragment:"",t.toneMapping!==bi?wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Cv("linearToOutputTexel",t.outputColorSpace),Rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),o=dc(o),o=Af(o,t),o=xf(o,t),r=dc(r),r=Af(r,t),r=xf(r,t),o=gf(o),r=gf(r),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=E+m+o,x=E+_+r,R=pf(i,i.VERTEX_SHADER,v),T=pf(i,i.FRAGMENT_SHADER,x);i.attachShader(A,R),i.attachShader(A,T),t.index0AttributeName!==void 0?i.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(A,0,"position"),i.linkProgram(A);function w(I){if(a.debug.checkShaderErrors){let N=i.getProgramInfoLog(A).trim(),U=i.getShaderInfoLog(R).trim(),W=i.getShaderInfoLog(T).trim(),Z=!0,V=!0;if(i.getProgramParameter(A,i.LINK_STATUS)===!1)if(Z=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,A,R,T);else{let q=mf(i,R,"vertex"),k=mf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(A,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+q+`
`+k)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||W==="")&&(V=!1);V&&(I.diagnostics={runnable:Z,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:W,prefix:_}})}i.deleteShader(R),i.deleteShader(T),B=new Qa(i,A),S=Dv(i,A)}let B;this.getUniforms=function(){return B===void 0&&w(this),B};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(A,bv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sv++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=R,this.fragmentShader=T,this}var Gv=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fc(e),t.set(e,n)),n}},fc=class{constructor(e){this.id=Gv++,this.code=e,this.usedTimes=0}};function Wv(a,e,t,n,i,s,o){let r=new mr,l=new hc,u=new Set,c=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(S){return u.add(S),S===0?"uv":`uv${S}`}function m(S,y,I,N,U){let W=N.fog,Z=U.geometry,V=S.isMeshStandardMaterial?N.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),k=q&&q.mapping===Nr?q.image.height:null,ne=p[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ie=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_e=ie!==void 0?ie.length:0,Be=0;Z.morphAttributes.position!==void 0&&(Be=1),Z.morphAttributes.normal!==void 0&&(Be=2),Z.morphAttributes.color!==void 0&&(Be=3);let X,z,Y,fe;if(ne){let nt=Un[ne];X=nt.vertexShader,z=nt.fragmentShader}else X=S.vertexShader,z=S.fragmentShader,l.update(S),Y=l.getVertexShaderID(S),fe=l.getFragmentShaderID(S);let se=a.getRenderTarget(),Ce=a.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,Oe=U.isBatchedMesh===!0,$e=!!S.map,Ke=!!S.matcap,Tt=!!q,P=!!S.aoMap,_n=!!S.lightMap,Ve=!!S.bumpMap,Ge=!!S.normalMap,we=!!S.displacementMap,ct=!!S.emissiveMap,Me=!!S.metalnessMap,M=!!S.roughnessMap,g=S.anisotropy>0,F=S.clearcoat>0,J=S.dispersion>0,$=S.iridescence>0,K=S.sheen>0,be=S.transmission>0,re=g&&!!S.anisotropyMap,me=F&&!!S.clearcoatMap,qe=F&&!!S.clearcoatNormalMap,ee=F&&!!S.clearcoatRoughnessMap,xe=$&&!!S.iridescenceMap,Re=$&&!!S.iridescenceThicknessMap,De=K&&!!S.sheenColorMap,ge=K&&!!S.sheenRoughnessMap,We=!!S.specularMap,Ue=!!S.specularColorMap,ot=!!S.specularIntensityMap,D=be&&!!S.transmissionMap,oe=be&&!!S.thicknessMap,G=!!S.gradientMap,j=!!S.alphaMap,ce=S.alphaTest>0,le=!!S.alphaHash,Pe=!!S.extensions,vt=bi;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(vt=a.toneMapping);let Vt={shaderID:ne,shaderType:S.type,shaderName:S.name,vertexShader:X,fragmentShader:z,defines:S.defines,customVertexShaderID:Y,customFragmentShaderID:fe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?a.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Dt,alphaToCoverage:!!S.alphaToCoverage,map:$e,matcap:Ke,envMap:Tt,envMapMode:Tt&&q.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:_n,bumpMap:Ve,normalMap:Ge,displacementMap:h&&we,emissiveMap:ct,normalMapObjectSpace:Ge&&S.normalMapType===q0,normalMapTangentSpace:Ge&&S.normalMapType===Fc,metalnessMap:Me,roughnessMap:M,anisotropy:g,anisotropyMap:re,clearcoat:F,clearcoatMap:me,clearcoatNormalMap:qe,clearcoatRoughnessMap:ee,dispersion:J,iridescence:$,iridescenceMap:xe,iridescenceThicknessMap:Re,sheen:K,sheenColorMap:De,sheenRoughnessMap:ge,specularMap:We,specularColorMap:Ue,specularIntensityMap:ot,transmission:be,transmissionMap:D,thicknessMap:oe,gradientMap:G,opaque:S.transparent===!1&&S.blending===za&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:ce,alphaHash:le,combine:S.combine,mapUv:$e&&A(S.map.channel),aoMapUv:P&&A(S.aoMap.channel),lightMapUv:_n&&A(S.lightMap.channel),bumpMapUv:Ve&&A(S.bumpMap.channel),normalMapUv:Ge&&A(S.normalMap.channel),displacementMapUv:we&&A(S.displacementMap.channel),emissiveMapUv:ct&&A(S.emissiveMap.channel),metalnessMapUv:Me&&A(S.metalnessMap.channel),roughnessMapUv:M&&A(S.roughnessMap.channel),anisotropyMapUv:re&&A(S.anisotropyMap.channel),clearcoatMapUv:me&&A(S.clearcoatMap.channel),clearcoatNormalMapUv:qe&&A(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&A(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&A(S.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&A(S.iridescenceThicknessMap.channel),sheenColorMapUv:De&&A(S.sheenColorMap.channel),sheenRoughnessMapUv:ge&&A(S.sheenRoughnessMap.channel),specularMapUv:We&&A(S.specularMap.channel),specularColorMapUv:Ue&&A(S.specularColorMap.channel),specularIntensityMapUv:ot&&A(S.specularIntensityMap.channel),transmissionMapUv:D&&A(S.transmissionMap.channel),thicknessMapUv:oe&&A(S.thicknessMap.channel),alphaMapUv:j&&A(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ge||g),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Z.attributes.uv&&($e||j),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ce,skinning:U.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Be,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:a.shadowMap.enabled&&I.length>0,shadowMapType:a.shadowMap.type,toneMapping:vt,decodeVideoTexture:$e&&S.map.isVideoTexture===!0&&ke.getTransfer(S.map.colorSpace)===at,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&ke.getTransfer(S.emissiveMap.colorSpace)===at,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ft,flipSided:S.side===mt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Pe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&S.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Vt.vertexUv1s=u.has(1),Vt.vertexUv2s=u.has(2),Vt.vertexUv3s=u.has(3),u.clear(),Vt}function _(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)y.push(I),y.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(E(y,S),v(y,S),y.push(a.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function E(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),S.push(r.mask)}function x(S){let y=p[S.type],I;if(y){let N=Un[y];I=PA.clone(N.uniforms)}else I=S.uniforms;return I}function R(S,y){let I;for(let N=0,U=c.length;N<U;N++){let W=c[N];if(W.cacheKey===y){I=W,++I.usedTimes;break}}return I===void 0&&(I=new Vv(a,y,S,s),c.push(I)),I}function T(S){if(--S.usedTimes===0){let y=c.indexOf(S);c[y]=c[c.length-1],c.pop(),S.destroy()}}function w(S){l.remove(S)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:B}}function Xv(){let a=new WeakMap;function e(o){return a.has(o)}function t(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function n(o){a.delete(o)}function i(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Kv(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function yf(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Ef(){let a=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d,h,f,p,A,m){let _=a[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:f,groupOrder:p,renderOrder:d.renderOrder,z:A,group:m},a[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=f,_.groupOrder=p,_.renderOrder=d.renderOrder,_.z=A,_.group=m),e++,_}function r(d,h,f,p,A,m){let _=o(d,h,f,p,A,m);f.transmission>0?n.push(_):f.transparent===!0?i.push(_):t.push(_)}function l(d,h,f,p,A,m){let _=o(d,h,f,p,A,m);f.transmission>0?n.unshift(_):f.transparent===!0?i.unshift(_):t.unshift(_)}function u(d,h){t.length>1&&t.sort(d||Kv),n.length>1&&n.sort(h||yf),i.length>1&&i.sort(h||yf)}function c(){for(let d=e,h=a.length;d<h;d++){let f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:r,unshift:l,finish:c,sort:u}}function qv(){let a=new WeakMap;function e(n,i){let s=a.get(n),o;return s===void 0?(o=new Ef,a.set(n,[o])):i>=s.length?(o=new Ef,s.push(o)):o=s[i],o}function t(){a=new WeakMap}return{get:e,dispose:t}}function Yv(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new pe};break;case"SpotLight":t={position:new C,direction:new C,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new C,halfWidth:new C,halfHeight:new C};break}return a[e.id]=t,t}}}function Jv(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var jv=0;function Zv(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function $v(a){let e=new Yv,t=Jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new C);let i=new C,s=new Ae,o=new Ae;function r(u){let c=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,A=0,m=0,_=0,E=0,v=0,x=0,R=0,T=0,w=0;u.sort(Zv);for(let S=0,y=u.length;S<y;S++){let I=u[S],N=I.color,U=I.intensity,W=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=N.r*U,d+=N.g*U,h+=N.b*U;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],U);w++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,k=t.get(I);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=I.shadow.matrix,E++}n.directional[f]=V,f++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(N).multiplyScalar(U),V.distance=W,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[A]=V;let q=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,q.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[A]=q.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[A]=k,n.spotShadowMap[A]=Z,x++}A++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(N).multiplyScalar(U),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let q=I.shadow,k=t.get(I);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=I.shadow.matrix,v++}n.point[p]=V,p++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(U),V.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[_]=V,_++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=h;let B=n.hash;(B.directionalLength!==f||B.pointLength!==p||B.spotLength!==A||B.rectAreaLength!==m||B.hemiLength!==_||B.numDirectionalShadows!==E||B.numPointShadows!==v||B.numSpotShadows!==x||B.numSpotMaps!==R||B.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=A,n.rectArea.length=m,n.point.length=p,n.hemi.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,B.directionalLength=f,B.pointLength=p,B.spotLength=A,B.rectAreaLength=m,B.hemiLength=_,B.numDirectionalShadows=E,B.numPointShadows=v,B.numSpotShadows=x,B.numSpotMaps=R,B.numLightProbes=w,n.version=jv++)}function l(u,c){let d=0,h=0,f=0,p=0,A=0,m=c.matrixWorldInverse;for(let _=0,E=u.length;_<E;_++){let v=u[_];if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let x=n.hemi[A];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),A++}}}return{setup:r,setupView:l,state:n}}function bf(a){let e=new $v(a),t=[],n=[];function i(c){u.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function o(c){n.push(c)}function r(){e.setup(t)}function l(c){e.setupView(t,c)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function ey(a){let e=new WeakMap;function t(i,s=0){let o=e.get(i),r;return o===void 0?(r=new bf(a),e.set(i,[r])):s>=o.length?(r=new bf(a),o.push(r)):r=o[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}var pc=class extends an{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=X0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends an{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function iy(a,e,t){let n=new Ci,i=new he,s=new he,o=new de,r=new pc({depthPacking:K0}),l=new _c,u={},c=t.maxTextureSize,d={[Ct]:mt,[mt]:Ct,[ft]:ft},h=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ty,fragmentShader:ny}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new lt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gf;let _=this.type;this.render=function(T,w,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=a.getRenderTarget(),y=a.getActiveCubeFace(),I=a.getActiveMipmapLevel(),N=a.state;N.setBlending(gn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=_!==Zn&&this.type===Zn,W=_===Zn&&this.type!==Zn;for(let Z=0,V=T.length;Z<V;Z++){let q=T[Z],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let ne=k.getFrameExtents();if(i.multiply(ne),s.copy(k.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/ne.x),i.x=s.x*ne.x,k.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/ne.y),i.y=s.y*ne.y,k.mapSize.y=s.y)),k.map===null||U===!0||W===!0){let _e=this.type!==Zn?{minFilter:At,magFilter:At}:{};k.map!==null&&k.map.dispose(),k.map=new qt(i.x,i.y,_e),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}a.setRenderTarget(k.map),a.clear();let ie=k.getViewportCount();for(let _e=0;_e<ie;_e++){let Be=k.getViewport(_e);o.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),N.viewport(o),k.updateMatrices(q,_e),n=k.getFrustum(),x(w,B,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===Zn&&E(k,B),k.needsUpdate=!1}_=this.type,m.needsUpdate=!1,a.setRenderTarget(S,y,I)};function E(T,w){let B=e.update(A);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qt(i.x,i.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,a.setRenderTarget(T.mapPass),a.clear(),a.renderBufferDirect(w,null,B,h,A,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,a.setRenderTarget(T.map),a.clear(),a.renderBufferDirect(w,null,B,f,A,null)}function v(T,w,B,S){let y=null,I=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)y=I;else if(y=B.isPointLight===!0?l:r,a.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let N=y.uuid,U=w.uuid,W=u[N];W===void 0&&(W={},u[N]=W);let Z=W[U];Z===void 0&&(Z=y.clone(),W[U]=Z,w.addEventListener("dispose",R)),y=Z}if(y.visible=w.visible,y.wireframe=w.wireframe,S===Zn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,B.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=a.properties.get(y);N.light=B}return y}function x(T,w,B,S,y){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);let U=e.update(T),W=T.material;if(Array.isArray(W)){let Z=U.groups;for(let V=0,q=Z.length;V<q;V++){let k=Z[V],ne=W[k.materialIndex];if(ne&&ne.visible){let ie=v(T,ne,S,y);T.onBeforeShadow(a,T,w,B,U,ie,k),a.renderBufferDirect(B,null,U,ie,T,k),T.onAfterShadow(a,T,w,B,U,ie,k)}}}else if(W.visible){let Z=v(T,W,S,y);T.onBeforeShadow(a,T,w,B,U,Z,null),a.renderBufferDirect(B,null,U,Z,T,null),T.onAfterShadow(a,T,w,B,U,Z,null)}}let N=T.children;for(let U=0,W=N.length;U<W;U++)x(N[U],w,B,S,y)}function R(T){T.target.removeEventListener("dispose",R);for(let B in u){let S=u[B],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var ay={[Ps]:Va,[zs]:Us,[Fs]:Ns,[On]:oa,[Va]:Ps,[Us]:zs,[Ns]:Fs,[oa]:On};function sy(a,e){function t(){let D=!1,oe=new de,G=null,j=new de(0,0,0,0);return{setMask:function(ce){G!==ce&&!D&&(a.colorMask(ce,ce,ce,ce),G=ce)},setLocked:function(ce){D=ce},setClear:function(ce,le,Pe,vt,Vt){Vt===!0&&(ce*=vt,le*=vt,Pe*=vt),oe.set(ce,le,Pe,vt),j.equals(oe)===!1&&(a.clearColor(ce,le,Pe,vt),j.copy(oe))},reset:function(){D=!1,G=null,j.set(-1,0,0,0)}}}function n(){let D=!1,oe=!1,G=null,j=null,ce=null;return{setReversed:function(le){if(oe!==le){let Pe=e.get("EXT_clip_control");oe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);let vt=ce;ce=null,this.setClear(vt)}oe=le},getReversed:function(){return oe},setTest:function(le){le?se(a.DEPTH_TEST):Ce(a.DEPTH_TEST)},setMask:function(le){G!==le&&!D&&(a.depthMask(le),G=le)},setFunc:function(le){if(oe&&(le=ay[le]),j!==le){switch(le){case Ps:a.depthFunc(a.NEVER);break;case Va:a.depthFunc(a.ALWAYS);break;case zs:a.depthFunc(a.LESS);break;case On:a.depthFunc(a.LEQUAL);break;case Fs:a.depthFunc(a.EQUAL);break;case oa:a.depthFunc(a.GEQUAL);break;case Us:a.depthFunc(a.GREATER);break;case Ns:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}j=le}},setLocked:function(le){D=le},setClear:function(le){ce!==le&&(oe&&(le=1-le),a.clearDepth(le),ce=le)},reset:function(){D=!1,G=null,j=null,ce=null,oe=!1}}}function i(){let D=!1,oe=null,G=null,j=null,ce=null,le=null,Pe=null,vt=null,Vt=null;return{setTest:function(nt){D||(nt?se(a.STENCIL_TEST):Ce(a.STENCIL_TEST))},setMask:function(nt){oe!==nt&&!D&&(a.stencilMask(nt),oe=nt)},setFunc:function(nt,Tn,Gn){(G!==nt||j!==Tn||ce!==Gn)&&(a.stencilFunc(nt,Tn,Gn),G=nt,j=Tn,ce=Gn)},setOp:function(nt,Tn,Gn){(le!==nt||Pe!==Tn||vt!==Gn)&&(a.stencilOp(nt,Tn,Gn),le=nt,Pe=Tn,vt=Gn)},setLocked:function(nt){D=nt},setClear:function(nt){Vt!==nt&&(a.clearStencil(nt),Vt=nt)},reset:function(){D=!1,oe=null,G=null,j=null,ce=null,le=null,Pe=null,vt=null,Vt=null}}}let s=new t,o=new n,r=new i,l=new WeakMap,u=new WeakMap,c={},d={},h=new WeakMap,f=[],p=null,A=!1,m=null,_=null,E=null,v=null,x=null,R=null,T=null,w=new pe(0,0,0),B=0,S=!1,y=null,I=null,N=null,U=null,W=null,Z=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,k=a.getParameter(a.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=q>=2);let ne=null,ie={},_e=a.getParameter(a.SCISSOR_BOX),Be=a.getParameter(a.VIEWPORT),X=new de().fromArray(_e),z=new de().fromArray(Be);function Y(D,oe,G,j){let ce=new Uint8Array(4),le=a.createTexture();a.bindTexture(D,le),a.texParameteri(D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(D,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Pe=0;Pe<G;Pe++)D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY?a.texImage3D(oe,0,a.RGBA,1,1,j,0,a.RGBA,a.UNSIGNED_BYTE,ce):a.texImage2D(oe+Pe,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ce);return le}let fe={};fe[a.TEXTURE_2D]=Y(a.TEXTURE_2D,a.TEXTURE_2D,1),fe[a.TEXTURE_CUBE_MAP]=Y(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[a.TEXTURE_2D_ARRAY]=Y(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),fe[a.TEXTURE_3D]=Y(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),se(a.DEPTH_TEST),o.setFunc(On),Ve(!1),Ge(Th),se(a.CULL_FACE),P(gn);function se(D){c[D]!==!0&&(a.enable(D),c[D]=!0)}function Ce(D){c[D]!==!1&&(a.disable(D),c[D]=!1)}function Ie(D,oe){return d[D]!==oe?(a.bindFramebuffer(D,oe),d[D]=oe,D===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=oe),D===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=oe),!0):!1}function Oe(D,oe){let G=f,j=!1;if(D){G=h.get(oe),G===void 0&&(G=[],h.set(oe,G));let ce=D.textures;if(G.length!==ce.length||G[0]!==a.COLOR_ATTACHMENT0){for(let le=0,Pe=ce.length;le<Pe;le++)G[le]=a.COLOR_ATTACHMENT0+le;G.length=ce.length,j=!0}}else G[0]!==a.BACK&&(G[0]=a.BACK,j=!0);j&&a.drawBuffers(G)}function $e(D){return p!==D?(a.useProgram(D),p=D,!0):!1}let Ke={[ta]:a.FUNC_ADD,[C0]:a.FUNC_SUBTRACT,[w0]:a.FUNC_REVERSE_SUBTRACT};Ke[R0]=a.MIN,Ke[I0]=a.MAX;let Tt={[zn]:a.ZERO,[En]:a.ONE,[oo]:a.SRC_COLOR,[Ti]:a.SRC_ALPHA,[fo]:a.SRC_ALPHA_SATURATE,[co]:a.DST_COLOR,[lo]:a.DST_ALPHA,[ro]:a.ONE_MINUS_SRC_COLOR,[sa]:a.ONE_MINUS_SRC_ALPHA,[ho]:a.ONE_MINUS_DST_COLOR,[uo]:a.ONE_MINUS_DST_ALPHA,[B0]:a.CONSTANT_COLOR,[D0]:a.ONE_MINUS_CONSTANT_COLOR,[L0]:a.CONSTANT_ALPHA,[O0]:a.ONE_MINUS_CONSTANT_ALPHA};function P(D,oe,G,j,ce,le,Pe,vt,Vt,nt){if(D===gn){A===!0&&(Ce(a.BLEND),A=!1);return}if(A===!1&&(se(a.BLEND),A=!0),D!==Oi){if(D!==m||nt!==S){if((_!==ta||x!==ta)&&(a.blendEquation(a.FUNC_ADD),_=ta,x=ta),nt)switch(D){case za:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Si:a.blendFunc(a.ONE,a.ONE);break;case Mh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Ch:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case za:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Si:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Mh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Ch:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,v=null,R=null,T=null,w.set(0,0,0),B=0,m=D,S=nt}return}ce=ce||oe,le=le||G,Pe=Pe||j,(oe!==_||ce!==x)&&(a.blendEquationSeparate(Ke[oe],Ke[ce]),_=oe,x=ce),(G!==E||j!==v||le!==R||Pe!==T)&&(a.blendFuncSeparate(Tt[G],Tt[j],Tt[le],Tt[Pe]),E=G,v=j,R=le,T=Pe),(vt.equals(w)===!1||Vt!==B)&&(a.blendColor(vt.r,vt.g,vt.b,Vt),w.copy(vt),B=Vt),m=D,S=!1}function _n(D,oe){D.side===ft?Ce(a.CULL_FACE):se(a.CULL_FACE);let G=D.side===mt;oe&&(G=!G),Ve(G),D.blending===za&&D.transparent===!1?P(gn):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let j=D.stencilWrite;r.setTest(j),j&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ct(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(a.SAMPLE_ALPHA_TO_COVERAGE):Ce(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(D){y!==D&&(D?a.frontFace(a.CW):a.frontFace(a.CCW),y=D)}function Ge(D){D!==S0?(se(a.CULL_FACE),D!==I&&(D===Th?a.cullFace(a.BACK):D===T0?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Ce(a.CULL_FACE),I=D}function we(D){D!==N&&(V&&a.lineWidth(D),N=D)}function ct(D,oe,G){D?(se(a.POLYGON_OFFSET_FILL),(U!==oe||W!==G)&&(a.polygonOffset(oe,G),U=oe,W=G)):Ce(a.POLYGON_OFFSET_FILL)}function Me(D){D?se(a.SCISSOR_TEST):Ce(a.SCISSOR_TEST)}function M(D){D===void 0&&(D=a.TEXTURE0+Z-1),ne!==D&&(a.activeTexture(D),ne=D)}function g(D,oe,G){G===void 0&&(ne===null?G=a.TEXTURE0+Z-1:G=ne);let j=ie[G];j===void 0&&(j={type:void 0,texture:void 0},ie[G]=j),(j.type!==D||j.texture!==oe)&&(ne!==G&&(a.activeTexture(G),ne=G),a.bindTexture(D,oe||fe[D]),j.type=D,j.texture=oe)}function F(){let D=ie[ne];D!==void 0&&D.type!==void 0&&(a.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{a.compressedTexImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{a.compressedTexImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{a.texSubImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{a.texSubImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(){try{a.texStorage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{a.texStorage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{a.texImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{a.texImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(D){X.equals(D)===!1&&(a.scissor(D.x,D.y,D.z,D.w),X.copy(D))}function ge(D){z.equals(D)===!1&&(a.viewport(D.x,D.y,D.z,D.w),z.copy(D))}function We(D,oe){let G=u.get(oe);G===void 0&&(G=new WeakMap,u.set(oe,G));let j=G.get(D);j===void 0&&(j=a.getUniformBlockIndex(oe,D.name),G.set(D,j))}function Ue(D,oe){let j=u.get(oe).get(D);l.get(oe)!==j&&(a.uniformBlockBinding(oe,j,D.__bindingPointIndex),l.set(oe,j))}function ot(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),c={},ne=null,ie={},d={},h=new WeakMap,f=[],p=null,A=!1,m=null,_=null,E=null,v=null,x=null,R=null,T=null,w=new pe(0,0,0),B=0,S=!1,y=null,I=null,N=null,U=null,W=null,X.set(0,0,a.canvas.width,a.canvas.height),z.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:se,disable:Ce,bindFramebuffer:Ie,drawBuffers:Oe,useProgram:$e,setBlending:P,setMaterial:_n,setFlipSided:Ve,setCullFace:Ge,setLineWidth:we,setPolygonOffset:ct,setScissorTest:Me,activeTexture:M,bindTexture:g,unbindTexture:F,compressedTexImage2D:J,compressedTexImage3D:$,texImage2D:xe,texImage3D:Re,updateUBOMapping:We,uniformBlockBinding:Ue,texStorage2D:qe,texStorage3D:ee,texSubImage2D:K,texSubImage3D:be,compressedTexSubImage2D:re,compressedTexSubImage3D:me,scissor:De,viewport:ge,reset:ot}}function Sf(a,e,t,n){let i=oy(n);switch(t){case Jf:return a*e;case Zf:return a*e;case $f:return a*e*2;case oi:return a*e/i.components*i.byteLength;case kr:return a*e/i.components*i.byteLength;case Pi:return a*e*2/i.components*i.byteLength;case Pc:return a*e*2/i.components*i.byteLength;case jf:return a*e*3/i.components*i.byteLength;case _t:return a*e*4/i.components*i.byteLength;case zc:return a*e*4/i.components*i.byteLength;case dr:case Ua:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case hr:case Na:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Hu:case Qu:return Math.max(a,16)*Math.max(e,8)/4;case Hs:case Qs:return Math.max(a,8)*Math.max(e,8)/2;case Vs:case Gs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ws:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Vu:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Gu:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case qu:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Yu:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case ju:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Zu:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case $u:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case ka:case tc:case Xs:return Math.ceil(a/4)*Math.ceil(e/4)*16;case ep:case nc:return Math.ceil(a/4)*Math.ceil(e/4)*8;case ic:case ac:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function oy(a){switch(a){case xt:case Kf:return{byteLength:1,components:1};case ks:case qf:case Yt:return{byteLength:2,components:1};case Lc:case Oc:return{byteLength:2,components:4};case Nn:case Dc:case Ot:return{byteLength:4,components:1};case Yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function ry(a,e,t,n,i,s,o){let r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new he,c=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,g){return f?new OffscreenCanvas(M,g):Ks("canvas")}function A(M,g,F){let J=1,$=Me(M);if(($.width>F||$.height>F)&&(J=F/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let K=Math.floor(J*$.width),be=Math.floor(J*$.height);d===void 0&&(d=p(K,be));let re=g?p(K,be):d;return re.width=K,re.height=be,re.getContext("2d").drawImage(M,0,0,K,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+be+")."),re}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),M;return M}function m(M){return M.generateMipmaps}function _(M){a.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?a.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function v(M,g,F,J,$=!1){if(M!==null){if(a[M]!==void 0)return a[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let K=g;if(g===a.RED&&(F===a.FLOAT&&(K=a.R32F),F===a.HALF_FLOAT&&(K=a.R16F),F===a.UNSIGNED_BYTE&&(K=a.R8)),g===a.RED_INTEGER&&(F===a.UNSIGNED_BYTE&&(K=a.R8UI),F===a.UNSIGNED_SHORT&&(K=a.R16UI),F===a.UNSIGNED_INT&&(K=a.R32UI),F===a.BYTE&&(K=a.R8I),F===a.SHORT&&(K=a.R16I),F===a.INT&&(K=a.R32I)),g===a.RG&&(F===a.FLOAT&&(K=a.RG32F),F===a.HALF_FLOAT&&(K=a.RG16F),F===a.UNSIGNED_BYTE&&(K=a.RG8)),g===a.RG_INTEGER&&(F===a.UNSIGNED_BYTE&&(K=a.RG8UI),F===a.UNSIGNED_SHORT&&(K=a.RG16UI),F===a.UNSIGNED_INT&&(K=a.RG32UI),F===a.BYTE&&(K=a.RG8I),F===a.SHORT&&(K=a.RG16I),F===a.INT&&(K=a.RG32I)),g===a.RGB_INTEGER&&(F===a.UNSIGNED_BYTE&&(K=a.RGB8UI),F===a.UNSIGNED_SHORT&&(K=a.RGB16UI),F===a.UNSIGNED_INT&&(K=a.RGB32UI),F===a.BYTE&&(K=a.RGB8I),F===a.SHORT&&(K=a.RGB16I),F===a.INT&&(K=a.RGB32I)),g===a.RGBA_INTEGER&&(F===a.UNSIGNED_BYTE&&(K=a.RGBA8UI),F===a.UNSIGNED_SHORT&&(K=a.RGBA16UI),F===a.UNSIGNED_INT&&(K=a.RGBA32UI),F===a.BYTE&&(K=a.RGBA8I),F===a.SHORT&&(K=a.RGBA16I),F===a.INT&&(K=a.RGBA32I)),g===a.RGB&&F===a.UNSIGNED_INT_5_9_9_9_REV&&(K=a.RGB9_E5),g===a.RGBA){let be=$?Qr:ke.getTransfer(J);F===a.FLOAT&&(K=a.RGBA32F),F===a.HALF_FLOAT&&(K=a.RGBA16F),F===a.UNSIGNED_BYTE&&(K=be===at?a.SRGB8_ALPHA8:a.RGBA8),F===a.UNSIGNED_SHORT_4_4_4_4&&(K=a.RGBA4),F===a.UNSIGNED_SHORT_5_5_5_1&&(K=a.RGB5_A1)}return(K===a.R16F||K===a.R32F||K===a.RG16F||K===a.RG32F||K===a.RGBA16F||K===a.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(M,g){let F;return M?g===null||g===Nn||g===Wa?F=a.DEPTH24_STENCIL8:g===Ot?F=a.DEPTH32F_STENCIL8:g===ks&&(F=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Nn||g===Wa?F=a.DEPTH_COMPONENT24:g===Ot?F=a.DEPTH_COMPONENT32F:g===ks&&(F=a.DEPTH_COMPONENT16),F}function R(M,g){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==At&&M.minFilter!==pt?Math.log2(Math.max(g.width,g.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?g.mipmaps.length:1}function T(M){let g=M.target;g.removeEventListener("dispose",T),B(g),g.isVideoTexture&&c.delete(g)}function w(M){let g=M.target;g.removeEventListener("dispose",w),y(g)}function B(M){let g=n.get(M);if(g.__webglInit===void 0)return;let F=M.source,J=h.get(F);if(J){let $=J[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(M),Object.keys(J).length===0&&h.delete(F)}n.remove(M)}function S(M){let g=n.get(M);a.deleteTexture(g.__webglTexture);let F=M.source,J=h.get(F);delete J[g.__cacheKey],o.memory.textures--}function y(M){let g=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(g.__webglFramebuffer[J]))for(let $=0;$<g.__webglFramebuffer[J].length;$++)a.deleteFramebuffer(g.__webglFramebuffer[J][$]);else a.deleteFramebuffer(g.__webglFramebuffer[J]);g.__webglDepthbuffer&&a.deleteRenderbuffer(g.__webglDepthbuffer[J])}else{if(Array.isArray(g.__webglFramebuffer))for(let J=0;J<g.__webglFramebuffer.length;J++)a.deleteFramebuffer(g.__webglFramebuffer[J]);else a.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&a.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&a.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let J=0;J<g.__webglColorRenderbuffer.length;J++)g.__webglColorRenderbuffer[J]&&a.deleteRenderbuffer(g.__webglColorRenderbuffer[J]);g.__webglDepthRenderbuffer&&a.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=M.textures;for(let J=0,$=F.length;J<$;J++){let K=n.get(F[J]);K.__webglTexture&&(a.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(F[J])}n.remove(M)}let I=0;function N(){I=0}function U(){let M=I;return M>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+i.maxTextures),I+=1,M}function W(M){let g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function Z(M,g){let F=n.get(M);if(M.isVideoTexture&&we(M),M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){let J=M.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(F,M,g);return}}t.bindTexture(a.TEXTURE_2D,F.__webglTexture,a.TEXTURE0+g)}function V(M,g){let F=n.get(M);if(M.version>0&&F.__version!==M.version){z(F,M,g);return}t.bindTexture(a.TEXTURE_2D_ARRAY,F.__webglTexture,a.TEXTURE0+g)}function q(M,g){let F=n.get(M);if(M.version>0&&F.__version!==M.version){z(F,M,g);return}t.bindTexture(a.TEXTURE_3D,F.__webglTexture,a.TEXTURE0+g)}function k(M,g){let F=n.get(M);if(M.version>0&&F.__version!==M.version){Y(F,M,g);return}t.bindTexture(a.TEXTURE_CUBE_MAP,F.__webglTexture,a.TEXTURE0+g)}let ne={[dn]:a.REPEAT,[xn]:a.CLAMP_TO_EDGE,[la]:a.MIRRORED_REPEAT},ie={[At]:a.NEAREST,[po]:a.NEAREST_MIPMAP_NEAREST,[yi]:a.NEAREST_MIPMAP_LINEAR,[pt]:a.LINEAR,[aa]:a.LINEAR_MIPMAP_NEAREST,[Kt]:a.LINEAR_MIPMAP_LINEAR},_e={[Y0]:a.NEVER,[tA]:a.ALWAYS,[J0]:a.LESS,[mp]:a.LEQUAL,[j0]:a.EQUAL,[eA]:a.GEQUAL,[Z0]:a.GREATER,[$0]:a.NOTEQUAL};function Be(M,g){if(g.type===Ot&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===pt||g.magFilter===aa||g.magFilter===yi||g.magFilter===Kt||g.minFilter===pt||g.minFilter===aa||g.minFilter===yi||g.minFilter===Kt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(M,a.TEXTURE_WRAP_S,ne[g.wrapS]),a.texParameteri(M,a.TEXTURE_WRAP_T,ne[g.wrapT]),(M===a.TEXTURE_3D||M===a.TEXTURE_2D_ARRAY)&&a.texParameteri(M,a.TEXTURE_WRAP_R,ne[g.wrapR]),a.texParameteri(M,a.TEXTURE_MAG_FILTER,ie[g.magFilter]),a.texParameteri(M,a.TEXTURE_MIN_FILTER,ie[g.minFilter]),g.compareFunction&&(a.texParameteri(M,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(M,a.TEXTURE_COMPARE_FUNC,_e[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===At||g.minFilter!==yi&&g.minFilter!==Kt||g.type===Ot&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");a.texParameterf(M,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,i.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function X(M,g){let F=!1;M.__webglInit===void 0&&(M.__webglInit=!0,g.addEventListener("dispose",T));let J=g.source,$=h.get(J);$===void 0&&($={},h.set(J,$));let K=W(g);if(K!==M.__cacheKey){$[K]===void 0&&($[K]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,F=!0),$[K].usedTimes++;let be=$[M.__cacheKey];be!==void 0&&($[M.__cacheKey].usedTimes--,be.usedTimes===0&&S(g)),M.__cacheKey=K,M.__webglTexture=$[K].texture}return F}function z(M,g,F){let J=a.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(J=a.TEXTURE_2D_ARRAY),g.isData3DTexture&&(J=a.TEXTURE_3D);let $=X(M,g),K=g.source;t.bindTexture(J,M.__webglTexture,a.TEXTURE0+F);let be=n.get(K);if(K.version!==be.__version||$===!0){t.activeTexture(a.TEXTURE0+F);let re=ke.getPrimaries(ke.workingColorSpace),me=g.colorSpace===Ye?null:ke.getPrimaries(g.colorSpace),qe=g.colorSpace===Ye||re===me?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,g.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,g.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ee=A(g.image,!1,i.maxTextureSize);ee=ct(g,ee);let xe=s.convert(g.format,g.colorSpace),Re=s.convert(g.type),De=v(g.internalFormat,xe,Re,g.colorSpace,g.isVideoTexture);Be(J,g);let ge,We=g.mipmaps,Ue=g.isVideoTexture!==!0,ot=be.__version===void 0||$===!0,D=K.dataReady,oe=R(g,ee);if(g.isDepthTexture)De=x(g.format===Xa,g.type),ot&&(Ue?t.texStorage2D(a.TEXTURE_2D,1,De,ee.width,ee.height):t.texImage2D(a.TEXTURE_2D,0,De,ee.width,ee.height,0,xe,Re,null));else if(g.isDataTexture)if(We.length>0){Ue&&ot&&t.texStorage2D(a.TEXTURE_2D,oe,De,We[0].width,We[0].height);for(let G=0,j=We.length;G<j;G++)ge=We[G],Ue?D&&t.texSubImage2D(a.TEXTURE_2D,G,0,0,ge.width,ge.height,xe,Re,ge.data):t.texImage2D(a.TEXTURE_2D,G,De,ge.width,ge.height,0,xe,Re,ge.data);g.generateMipmaps=!1}else Ue?(ot&&t.texStorage2D(a.TEXTURE_2D,oe,De,ee.width,ee.height),D&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ee.width,ee.height,xe,Re,ee.data)):t.texImage2D(a.TEXTURE_2D,0,De,ee.width,ee.height,0,xe,Re,ee.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ue&&ot&&t.texStorage3D(a.TEXTURE_2D_ARRAY,oe,De,We[0].width,We[0].height,ee.depth);for(let G=0,j=We.length;G<j;G++)if(ge=We[G],g.format!==_t)if(xe!==null)if(Ue){if(D)if(g.layerUpdates.size>0){let ce=Sf(ge.width,ge.height,g.format,g.type);for(let le of g.layerUpdates){let Pe=ge.data.subarray(le*ce/ge.data.BYTES_PER_ELEMENT,(le+1)*ce/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,G,0,0,le,ge.width,ge.height,1,xe,Pe)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,G,0,0,0,ge.width,ge.height,ee.depth,xe,ge.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,G,De,ge.width,ge.height,ee.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?D&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,G,0,0,0,ge.width,ge.height,ee.depth,xe,Re,ge.data):t.texImage3D(a.TEXTURE_2D_ARRAY,G,De,ge.width,ge.height,ee.depth,0,xe,Re,ge.data)}else{Ue&&ot&&t.texStorage2D(a.TEXTURE_2D,oe,De,We[0].width,We[0].height);for(let G=0,j=We.length;G<j;G++)ge=We[G],g.format!==_t?xe!==null?Ue?D&&t.compressedTexSubImage2D(a.TEXTURE_2D,G,0,0,ge.width,ge.height,xe,ge.data):t.compressedTexImage2D(a.TEXTURE_2D,G,De,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?D&&t.texSubImage2D(a.TEXTURE_2D,G,0,0,ge.width,ge.height,xe,Re,ge.data):t.texImage2D(a.TEXTURE_2D,G,De,ge.width,ge.height,0,xe,Re,ge.data)}else if(g.isDataArrayTexture)if(Ue){if(ot&&t.texStorage3D(a.TEXTURE_2D_ARRAY,oe,De,ee.width,ee.height,ee.depth),D)if(g.layerUpdates.size>0){let G=Sf(ee.width,ee.height,g.format,g.type);for(let j of g.layerUpdates){let ce=ee.data.subarray(j*G/ee.data.BYTES_PER_ELEMENT,(j+1)*G/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,j,ee.width,ee.height,1,xe,Re,ce)}g.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,Re,ee.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,De,ee.width,ee.height,ee.depth,0,xe,Re,ee.data);else if(g.isData3DTexture)Ue?(ot&&t.texStorage3D(a.TEXTURE_3D,oe,De,ee.width,ee.height,ee.depth),D&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,Re,ee.data)):t.texImage3D(a.TEXTURE_3D,0,De,ee.width,ee.height,ee.depth,0,xe,Re,ee.data);else if(g.isFramebufferTexture){if(ot)if(Ue)t.texStorage2D(a.TEXTURE_2D,oe,De,ee.width,ee.height);else{let G=ee.width,j=ee.height;for(let ce=0;ce<oe;ce++)t.texImage2D(a.TEXTURE_2D,ce,De,G,j,0,xe,Re,null),G>>=1,j>>=1}}else if(We.length>0){if(Ue&&ot){let G=Me(We[0]);t.texStorage2D(a.TEXTURE_2D,oe,De,G.width,G.height)}for(let G=0,j=We.length;G<j;G++)ge=We[G],Ue?D&&t.texSubImage2D(a.TEXTURE_2D,G,0,0,xe,Re,ge):t.texImage2D(a.TEXTURE_2D,G,De,xe,Re,ge);g.generateMipmaps=!1}else if(Ue){if(ot){let G=Me(ee);t.texStorage2D(a.TEXTURE_2D,oe,De,G.width,G.height)}D&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,xe,Re,ee)}else t.texImage2D(a.TEXTURE_2D,0,De,xe,Re,ee);m(g)&&_(J),be.__version=K.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function Y(M,g,F){if(g.image.length!==6)return;let J=X(M,g),$=g.source;t.bindTexture(a.TEXTURE_CUBE_MAP,M.__webglTexture,a.TEXTURE0+F);let K=n.get($);if($.version!==K.__version||J===!0){t.activeTexture(a.TEXTURE0+F);let be=ke.getPrimaries(ke.workingColorSpace),re=g.colorSpace===Ye?null:ke.getPrimaries(g.colorSpace),me=g.colorSpace===Ye||be===re?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,g.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,g.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let qe=g.isCompressedTexture||g.image[0].isCompressedTexture,ee=g.image[0]&&g.image[0].isDataTexture,xe=[];for(let j=0;j<6;j++)!qe&&!ee?xe[j]=A(g.image[j],!0,i.maxCubemapSize):xe[j]=ee?g.image[j].image:g.image[j],xe[j]=ct(g,xe[j]);let Re=xe[0],De=s.convert(g.format,g.colorSpace),ge=s.convert(g.type),We=v(g.internalFormat,De,ge,g.colorSpace),Ue=g.isVideoTexture!==!0,ot=K.__version===void 0||J===!0,D=$.dataReady,oe=R(g,Re);Be(a.TEXTURE_CUBE_MAP,g);let G;if(qe){Ue&&ot&&t.texStorage2D(a.TEXTURE_CUBE_MAP,oe,We,Re.width,Re.height);for(let j=0;j<6;j++){G=xe[j].mipmaps;for(let ce=0;ce<G.length;ce++){let le=G[ce];g.format!==_t?De!==null?Ue?D&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,0,0,le.width,le.height,De,le.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,We,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,0,0,le.width,le.height,De,ge,le.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce,We,le.width,le.height,0,De,ge,le.data)}}}else{if(G=g.mipmaps,Ue&&ot){G.length>0&&oe++;let j=Me(xe[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,oe,We,j.width,j.height)}for(let j=0;j<6;j++)if(ee){Ue?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,xe[j].width,xe[j].height,De,ge,xe[j].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,We,xe[j].width,xe[j].height,0,De,ge,xe[j].data);for(let ce=0;ce<G.length;ce++){let Pe=G[ce].image[j].image;Ue?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,0,0,Pe.width,Pe.height,De,ge,Pe.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,We,Pe.width,Pe.height,0,De,ge,Pe.data)}}else{Ue?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,De,ge,xe[j]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,We,De,ge,xe[j]);for(let ce=0;ce<G.length;ce++){let le=G[ce];Ue?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,0,0,De,ge,le.image[j]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ce+1,We,De,ge,le.image[j])}}}m(g)&&_(a.TEXTURE_CUBE_MAP),K.__version=$.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function fe(M,g,F,J,$,K){let be=s.convert(F.format,F.colorSpace),re=s.convert(F.type),me=v(F.internalFormat,be,re,F.colorSpace),qe=n.get(g),ee=n.get(F);if(ee.__renderTarget=g,!qe.__hasExternalTextures){let xe=Math.max(1,g.width>>K),Re=Math.max(1,g.height>>K);$===a.TEXTURE_3D||$===a.TEXTURE_2D_ARRAY?t.texImage3D($,K,me,xe,Re,g.depth,0,be,re,null):t.texImage2D($,K,me,xe,Re,0,be,re,null)}t.bindFramebuffer(a.FRAMEBUFFER,M),Ge(g)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,J,$,ee.__webglTexture,0,Ve(g)):($===a.TEXTURE_2D||$>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,J,$,ee.__webglTexture,K),t.bindFramebuffer(a.FRAMEBUFFER,null)}function se(M,g,F){if(a.bindRenderbuffer(a.RENDERBUFFER,M),g.depthBuffer){let J=g.depthTexture,$=J&&J.isDepthTexture?J.type:null,K=x(g.stencilBuffer,$),be=g.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,re=Ve(g);Ge(g)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,re,K,g.width,g.height):F?a.renderbufferStorageMultisample(a.RENDERBUFFER,re,K,g.width,g.height):a.renderbufferStorage(a.RENDERBUFFER,K,g.width,g.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,be,a.RENDERBUFFER,M)}else{let J=g.textures;for(let $=0;$<J.length;$++){let K=J[$],be=s.convert(K.format,K.colorSpace),re=s.convert(K.type),me=v(K.internalFormat,be,re,K.colorSpace),qe=Ve(g);F&&Ge(g)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,qe,me,g.width,g.height):Ge(g)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,qe,me,g.width,g.height):a.renderbufferStorage(a.RENDERBUFFER,me,g.width,g.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ce(M,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(g.depthTexture);J.__renderTarget=g,(!J.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z(g.depthTexture,0);let $=J.__webglTexture,K=Ve(g);if(g.depthTexture.format===Fa)Ge(g)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,$,0,K):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,$,0);else if(g.depthTexture.format===Xa)Ge(g)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,$,0,K):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ie(M){let g=n.get(M),F=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){let J=M.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),J){let $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=J}if(M.depthTexture&&!g.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ce(g.__webglFramebuffer,M)}else if(F){g.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(a.FRAMEBUFFER,g.__webglFramebuffer[J]),g.__webglDepthbuffer[J]===void 0)g.__webglDepthbuffer[J]=a.createRenderbuffer(),se(g.__webglDepthbuffer[J],M,!1);else{let $=M.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,K=g.__webglDepthbuffer[J];a.bindRenderbuffer(a.RENDERBUFFER,K),a.framebufferRenderbuffer(a.FRAMEBUFFER,$,a.RENDERBUFFER,K)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=a.createRenderbuffer(),se(g.__webglDepthbuffer,M,!1);else{let J=M.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,$=g.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,$),a.framebufferRenderbuffer(a.FRAMEBUFFER,J,a.RENDERBUFFER,$)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Oe(M,g,F){let J=n.get(M);g!==void 0&&fe(J.__webglFramebuffer,M,M.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),F!==void 0&&Ie(M)}function $e(M){let g=M.texture,F=n.get(M),J=n.get(g);M.addEventListener("dispose",w);let $=M.textures,K=M.isWebGLCubeRenderTarget===!0,be=$.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=a.createTexture()),J.__version=g.version,o.memory.textures++),K){F.__webglFramebuffer=[];for(let re=0;re<6;re++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[re]=[];for(let me=0;me<g.mipmaps.length;me++)F.__webglFramebuffer[re][me]=a.createFramebuffer()}else F.__webglFramebuffer[re]=a.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let re=0;re<g.mipmaps.length;re++)F.__webglFramebuffer[re]=a.createFramebuffer()}else F.__webglFramebuffer=a.createFramebuffer();if(be)for(let re=0,me=$.length;re<me;re++){let qe=n.get($[re]);qe.__webglTexture===void 0&&(qe.__webglTexture=a.createTexture(),o.memory.textures++)}if(M.samples>0&&Ge(M)===!1){F.__webglMultisampledFramebuffer=a.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let re=0;re<$.length;re++){let me=$[re];F.__webglColorRenderbuffer[re]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,F.__webglColorRenderbuffer[re]);let qe=s.convert(me.format,me.colorSpace),ee=s.convert(me.type),xe=v(me.internalFormat,qe,ee,me.colorSpace,M.isXRRenderTarget===!0),Re=Ve(M);a.renderbufferStorageMultisample(a.RENDERBUFFER,Re,xe,M.width,M.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+re,a.RENDERBUFFER,F.__webglColorRenderbuffer[re])}a.bindRenderbuffer(a.RENDERBUFFER,null),M.depthBuffer&&(F.__webglDepthRenderbuffer=a.createRenderbuffer(),se(F.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(K){t.bindTexture(a.TEXTURE_CUBE_MAP,J.__webglTexture),Be(a.TEXTURE_CUBE_MAP,g);for(let re=0;re<6;re++)if(g.mipmaps&&g.mipmaps.length>0)for(let me=0;me<g.mipmaps.length;me++)fe(F.__webglFramebuffer[re][me],M,g,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+re,me);else fe(F.__webglFramebuffer[re],M,g,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(g)&&_(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let re=0,me=$.length;re<me;re++){let qe=$[re],ee=n.get(qe);t.bindTexture(a.TEXTURE_2D,ee.__webglTexture),Be(a.TEXTURE_2D,qe),fe(F.__webglFramebuffer,M,qe,a.COLOR_ATTACHMENT0+re,a.TEXTURE_2D,0),m(qe)&&_(a.TEXTURE_2D)}t.unbindTexture()}else{let re=a.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(re=M.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(re,J.__webglTexture),Be(re,g),g.mipmaps&&g.mipmaps.length>0)for(let me=0;me<g.mipmaps.length;me++)fe(F.__webglFramebuffer[me],M,g,a.COLOR_ATTACHMENT0,re,me);else fe(F.__webglFramebuffer,M,g,a.COLOR_ATTACHMENT0,re,0);m(g)&&_(re),t.unbindTexture()}M.depthBuffer&&Ie(M)}function Ke(M){let g=M.textures;for(let F=0,J=g.length;F<J;F++){let $=g[F];if(m($)){let K=E(M),be=n.get($).__webglTexture;t.bindTexture(K,be),_(K),t.unbindTexture()}}}let Tt=[],P=[];function _n(M){if(M.samples>0){if(Ge(M)===!1){let g=M.textures,F=M.width,J=M.height,$=a.COLOR_BUFFER_BIT,K=M.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,be=n.get(M),re=g.length>1;if(re)for(let me=0;me<g.length;me++)t.bindFramebuffer(a.FRAMEBUFFER,be.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+me,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,be.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+me,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let me=0;me<g.length;me++){if(M.resolveDepthBuffer&&(M.depthBuffer&&($|=a.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&($|=a.STENCIL_BUFFER_BIT)),re){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let qe=n.get(g[me]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,qe,0)}a.blitFramebuffer(0,0,F,J,0,0,F,J,$,a.NEAREST),l===!0&&(Tt.length=0,P.length=0,Tt.push(a.COLOR_ATTACHMENT0+me),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Tt.push(K),P.push(K),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,P)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),re)for(let me=0;me<g.length;me++){t.bindFramebuffer(a.FRAMEBUFFER,be.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+me,a.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let qe=n.get(g[me]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,be.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+me,a.TEXTURE_2D,qe,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let g=M.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[g])}}}function Ve(M){return Math.min(i.maxSamples,M.samples)}function Ge(M){let g=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function we(M){let g=o.render.frame;c.get(M)!==g&&(c.set(M,g),M.update())}function ct(M,g){let F=M.colorSpace,J=M.format,$=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||F!==Dt&&F!==Ye&&(ke.getTransfer(F)===at?(J!==_t||$!==xt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),g}function Me(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(u.width=M.naturalWidth||M.width,u.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(u.width=M.displayWidth,u.height=M.displayHeight):(u.width=M.width,u.height=M.height),u}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=Oe,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=_n,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ge}function ly(a,e){function t(n,i=Ye){let s,o=ke.getTransfer(i);if(n===xt)return a.UNSIGNED_BYTE;if(n===Lc)return a.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Yf)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Kf)return a.BYTE;if(n===qf)return a.SHORT;if(n===ks)return a.UNSIGNED_SHORT;if(n===Dc)return a.INT;if(n===Nn)return a.UNSIGNED_INT;if(n===Ot)return a.FLOAT;if(n===Yt)return a.HALF_FLOAT;if(n===Jf)return a.ALPHA;if(n===jf)return a.RGB;if(n===_t)return a.RGBA;if(n===Zf)return a.LUMINANCE;if(n===$f)return a.LUMINANCE_ALPHA;if(n===Fa)return a.DEPTH_COMPONENT;if(n===Xa)return a.DEPTH_STENCIL;if(n===oi)return a.RED;if(n===kr)return a.RED_INTEGER;if(n===Pi)return a.RG;if(n===Pc)return a.RG_INTEGER;if(n===zc)return a.RGBA_INTEGER;if(n===dr||n===Ua||n===hr||n===Na)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hs||n===Hu||n===Qs||n===Qu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Hs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vs||n===Gs||n===Ws)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vs||n===Gs)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ws)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===Vu||n===Gu||n===Wu||n===qa||n===Xu||n===Ku||n===qu||n===Yu||n===Ju||n===ju||n===Zu||n===$u||n===ec)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ka)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vu)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gu)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wu)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xu)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ku)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qu)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yu)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ju)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ju)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zu)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$u)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===tc||n===Xs)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ka)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xs)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ep||n===nc||n===ic||n===ac)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ka)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wa?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}var mc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},uy={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,r=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,n),_=this._getHandJoint(u,A);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),f=.02,p=.005;u.inputState.pinching&&h>f+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=f-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(uy)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new wt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new He({vertexShader:cy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends ti{constructor(e,t){super();let n=this,i=null,s=1,o=null,r="local-floor",l=1,u=null,c=null,d=null,h=null,f=null,p=null,A=new Ac,m=t.getContextAttributes(),_=null,E=null,v=[],x=[],R=new he,T=null,w=new Bt;w.viewport=new de;let B=new Bt;B.viewport=new de;let S=[w,B],y=new mc,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=v[z];return Y===void 0&&(Y=new Os,v[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=v[z];return Y===void 0&&(Y=new Os,v[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=v[z];return Y===void 0&&(Y=new Os,v[z]=Y),Y.getHandSpace()};function U(z){let Y=x.indexOf(z.inputSource);if(Y===-1)return;let fe=v[Y];fe!==void 0&&(fe.update(z.inputSource,z.frame,u||o),fe.dispatchEvent({type:z.type,data:z.inputSource}))}function W(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Z);for(let z=0;z<v.length;z++){let Y=x[z];Y!==null&&(x[z]=null,v[z].disconnect(Y))}I=null,N=null,A.reset(),e.setRenderTarget(_),f=null,h=null,d=null,i=null,E=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(z){u=z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0){let Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Y),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new qt(f.framebufferWidth,f.framebufferHeight,{format:_t,type:xt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,fe=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?Xa:Fa,fe=m.stencil?Wa:Nn);let Ce={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};d=new XRWebGLBinding(i,t),h=d.createProjectionLayer(Ce),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new qt(h.textureWidth,h.textureHeight,{format:_t,type:xt,depthTexture:new ts(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await i.requestReferenceSpace(r),X.setContext(i),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Z(z){for(let Y=0;Y<z.removed.length;Y++){let fe=z.removed[Y],se=x.indexOf(fe);se>=0&&(x[se]=null,v[se].disconnect(fe))}for(let Y=0;Y<z.added.length;Y++){let fe=z.added[Y],se=x.indexOf(fe);if(se===-1){for(let Ie=0;Ie<v.length;Ie++)if(Ie>=x.length){x.push(fe),se=Ie;break}else if(x[Ie]===null){x[Ie]=fe,se=Ie;break}if(se===-1)break}let Ce=v[se];Ce&&Ce.connect(fe)}}let V=new C,q=new C;function k(z,Y,fe){V.setFromMatrixPosition(Y.matrixWorld),q.setFromMatrixPosition(fe.matrixWorld);let se=V.distanceTo(q),Ce=Y.projectionMatrix.elements,Ie=fe.projectionMatrix.elements,Oe=Ce[14]/(Ce[10]-1),$e=Ce[14]/(Ce[10]+1),Ke=(Ce[9]+1)/Ce[5],Tt=(Ce[9]-1)/Ce[5],P=(Ce[8]-1)/Ce[0],_n=(Ie[8]+1)/Ie[0],Ve=Oe*P,Ge=Oe*_n,we=se/(-P+_n),ct=we*-P;if(Y.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ct),z.translateZ(we),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Ce[10]===-1)z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Me=Oe+we,M=$e+we,g=Ve-ct,F=Ge+(se-ct),J=Ke*$e/M*Me,$=Tt*$e/M*Me;z.projectionMatrix.makePerspective(g,F,J,$,Me,M),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ne(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let Y=z.near,fe=z.far;A.texture!==null&&(A.depthNear>0&&(Y=A.depthNear),A.depthFar>0&&(fe=A.depthFar)),y.near=B.near=w.near=Y,y.far=B.far=w.far=fe,(I!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,N=y.far),w.layers.mask=z.layers.mask|2,B.layers.mask=z.layers.mask|4,y.layers.mask=w.layers.mask|B.layers.mask;let se=z.parent,Ce=y.cameras;ne(y,se);for(let Ie=0;Ie<Ce.length;Ie++)ne(Ce[Ie],se);Ce.length===2?k(y,w,B):y.projectionMatrix.copy(w.projectionMatrix),ie(z,y,se)};function ie(z,Y,fe){fe===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(fe.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Za*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(y)};let _e=null;function Be(z,Y){if(c=Y.getViewerPose(u||o),p=Y,c!==null){let fe=c.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let se=!1;fe.length!==y.cameras.length&&(y.cameras.length=0,se=!0);for(let Ie=0;Ie<fe.length;Ie++){let Oe=fe[Ie],$e=null;if(f!==null)$e=f.getViewport(Oe);else{let Tt=d.getViewSubImage(h,Oe);$e=Tt.viewport,Ie===0&&(e.setRenderTargetTextures(E,Tt.colorTexture,h.ignoreDepthValues?void 0:Tt.depthStencilTexture),e.setRenderTarget(E))}let Ke=S[Ie];Ke===void 0&&(Ke=new Bt,Ke.layers.enable(Ie),Ke.viewport=new de,S[Ie]=Ke),Ke.matrix.fromArray(Oe.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Oe.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set($e.x,$e.y,$e.width,$e.height),Ie===0&&(y.matrix.copy(Ke.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),se===!0&&y.cameras.push(Ke)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let Ie=d.getDepthInformation(fe[0]);Ie&&Ie.isValid&&Ie.texture&&A.init(e,Ie,i.renderState)}}for(let fe=0;fe<v.length;fe++){let se=x[fe],Ce=v[fe];se!==null&&Ce!==void 0&&Ce.update(se,Y,u||o)}_e&&_e(z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),p=null}let X=new vp;X.setAnimationLoop(Be),this.setAnimationLoop=function(z){_e=z},this.dispose=function(){}}},ji=new nn,hy=new Ae;function fy(a,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,gp(a)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,E,v,x){_.isMeshBasicMaterial||_.isMeshLambertMaterial?s(m,_):_.isMeshToonMaterial?(s(m,_),d(m,_)):_.isMeshPhongMaterial?(s(m,_),c(m,_)):_.isMeshStandardMaterial?(s(m,_),h(m,_),_.isMeshPhysicalMaterial&&f(m,_,x)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),A(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&r(m,_)):_.isPointsMaterial?l(m,_,E,v):_.isSpriteMaterial?u(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===mt&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===mt&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let E=e.get(_),v=E.envMap,x=E.envMapRotation;v&&(m.envMap.value=v,ji.copy(x),ji.x*=-1,ji.y*=-1,ji.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(ji)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function r(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,E,v){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*E,m.scale.value=v*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,E){m.ior.value=_.ior,_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===mt&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function A(m,_){let E=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function py(a,e,t,n){let i={},s={},o=[],r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,v){let x=v.program;n.uniformBlockBinding(E,x)}function u(E,v){let x=i[E.id];x===void 0&&(p(E),x=c(E),i[E.id]=x,E.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(E,R);let T=e.render.frame;s[E.id]!==T&&(h(E),s[E.id]=T)}function c(E){let v=d();E.__bindingPointIndex=v;let x=a.createBuffer(),R=E.__size,T=E.usage;return a.bindBuffer(a.UNIFORM_BUFFER,x),a.bufferData(a.UNIFORM_BUFFER,R,T),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,v,x),x}function d(){for(let E=0;E<r;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){let v=i[E.id],x=E.uniforms,R=E.__cache;a.bindBuffer(a.UNIFORM_BUFFER,v);for(let T=0,w=x.length;T<w;T++){let B=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,y=B.length;S<y;S++){let I=B[S];if(f(I,T,S,R)===!0){let N=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],W=0;for(let Z=0;Z<U.length;Z++){let V=U[Z],q=A(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,a.bufferSubData(a.UNIFORM_BUFFER,N+W,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,W),W+=q.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,N,I.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(E,v,x,R){let T=E.value,w=v+"_"+x;if(R[w]===void 0)return typeof T=="number"||typeof T=="boolean"?R[w]=T:R[w]=T.clone(),!0;{let B=R[w];if(typeof T=="number"||typeof T=="boolean"){if(B!==T)return R[w]=T,!0}else if(B.equals(T)===!1)return B.copy(T),!0}return!1}function p(E){let v=E.uniforms,x=0,R=16;for(let w=0,B=v.length;w<B;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,I=S.length;y<I;y++){let N=S[y],U=Array.isArray(N.value)?N.value:[N.value];for(let W=0,Z=U.length;W<Z;W++){let V=U[W],q=A(V),k=x%R,ne=k%q.boundary,ie=k+ne;x+=ne,ie!==0&&R-ie<q.storage&&(x+=R-ie),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=q.storage}}}let T=x%R;return T>0&&(x+=R-T),E.__size=x,E.__cache={},this}function A(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function m(E){let v=E.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),a.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function _(){for(let E in i)a.deleteBuffer(i[E]);o=[],i={},s={}}return{bind:l,update:u,dispose:_}}var yr=class{constructor(e={}){let{canvas:t=xA(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),A=new Int32Array(4),m=null,_=null,E=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=bi,this.toneMappingExposure=1;let x=this,R=!1,T=0,w=0,B=null,S=-1,y=null,I=new de,N=new de,U=null,W=new pe(0),Z=0,V=t.width,q=t.height,k=1,ne=null,ie=null,_e=new de(0,0,V,q),Be=new de(0,0,V,q),X=!1,z=new Ci,Y=!1,fe=!1,se=new Ae,Ce=new Ae,Ie=new C,Oe=new de,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Tt(){return B===null?k:1}let P=n;function _n(b,L){return t.getContext(b,L)}try{let b={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),P===null){let L="webgl2";if(P=_n(L,b),P===null)throw _n(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ve,Ge,we,ct,Me,M,g,F,J,$,K,be,re,me,qe,ee,xe,Re,De,ge,We,Ue,ot,D;function oe(){Ve=new Ig(P),Ve.init(),Ue=new ly(P,Ve),Ge=new Sg(P,Ve,e,Ue),we=new sy(P,Ve),Ge.reverseDepthBuffer&&h&&we.buffers.depth.setReversed(!0),ct=new Lg(P),Me=new Xv,M=new ry(P,Ve,we,Me,Ge,Ue,ct),g=new Mg(x),F=new Rg(x),J=new kA(P),ot=new Eg(P,J),$=new Bg(P,J,ct,ot),K=new Pg(P,$,J,ct),De=new Og(P,Ge,M),ee=new Tg(Me),be=new Wv(x,g,F,Ve,Ge,ot,ee),re=new fy(x,Me),me=new qv,qe=new ey(Ve),Re=new yg(x,g,F,we,K,f,l),xe=new iy(x,K,Ge),D=new py(P,ct,Ge,we),ge=new bg(P,Ve,ct),We=new Dg(P,Ve,ct),ct.programs=be.programs,x.capabilities=Ge,x.extensions=Ve,x.properties=Me,x.renderLists=me,x.shadowMap=xe,x.state=we,x.info=ct}oe();let G=new xc(x,P);this.xr=G,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=Ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(b){b!==void 0&&(k=b,this.setSize(V,q,!1))},this.getSize=function(b){return b.set(V,q)},this.setSize=function(b,L,H=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,q=L,t.width=Math.floor(b*k),t.height=Math.floor(L*k),H===!0&&(t.style.width=b+"px",t.style.height=L+"px"),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(V*k,q*k).floor()},this.setDrawingBufferSize=function(b,L,H){V=b,q=L,k=H,t.width=Math.floor(b*H),t.height=Math.floor(L*H),this.setViewport(0,0,b,L)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(_e)},this.setViewport=function(b,L,H,Q){b.isVector4?_e.set(b.x,b.y,b.z,b.w):_e.set(b,L,H,Q),we.viewport(I.copy(_e).multiplyScalar(k).round())},this.getScissor=function(b){return b.copy(Be)},this.setScissor=function(b,L,H,Q){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,L,H,Q),we.scissor(N.copy(Be).multiplyScalar(k).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(b){we.setScissorTest(X=b)},this.setOpaqueSort=function(b){ne=b},this.setTransparentSort=function(b){ie=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(b=!0,L=!0,H=!0){let Q=0;if(b){let O=!1;if(B!==null){let te=B.texture.format;O=te===zc||te===Pc||te===kr}if(O){let te=B.texture.type,ue=te===xt||te===Nn||te===ks||te===Wa||te===Lc||te===Oc,ve=Re.getClearColor(),ye=Re.getClearAlpha(),Le=ve.r,ze=ve.g,Ee=ve.b;ue?(p[0]=Le,p[1]=ze,p[2]=Ee,p[3]=ye,P.clearBufferuiv(P.COLOR,0,p)):(A[0]=Le,A[1]=ze,A[2]=Ee,A[3]=ye,P.clearBufferiv(P.COLOR,0,A))}else Q|=P.COLOR_BUFFER_BIT}L&&(Q|=P.DEPTH_BUFFER_BIT),H&&(Q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),me.dispose(),qe.dispose(),Me.dispose(),g.dispose(),F.dispose(),K.dispose(),ot.dispose(),D.dispose(),be.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ah),G.removeEventListener("sessionend",xh),Wi.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=ct.autoReset,L=xe.enabled,H=xe.autoUpdate,Q=xe.needsUpdate,O=xe.type;oe(),ct.autoReset=b,xe.enabled=L,xe.autoUpdate=H,xe.needsUpdate=Q,xe.type=O}function le(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Pe(b){let L=b.target;L.removeEventListener("dispose",Pe),vt(L)}function vt(b){Vt(b),Me.remove(b)}function Vt(b){let L=Me.get(b).programs;L!==void 0&&(L.forEach(function(H){be.releaseProgram(H)}),b.isShaderMaterial&&be.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,H,Q,O,te){L===null&&(L=$e);let ue=O.isMesh&&O.matrixWorld.determinant()<0,ve=v0(b,L,H,Q,O);we.setMaterial(Q,ue);let ye=H.index,Le=1;if(Q.wireframe===!0){if(ye=$.getWireframeAttribute(H),ye===void 0)return;Le=2}let ze=H.drawRange,Ee=H.attributes.position,je=ze.start*Le,rt=(ze.start+ze.count)*Le;te!==null&&(je=Math.max(je,te.start*Le),rt=Math.min(rt,(te.start+te.count)*Le)),ye!==null?(je=Math.max(je,0),rt=Math.min(rt,ye.count)):Ee!=null&&(je=Math.max(je,0),rt=Math.min(rt,Ee.count));let dt=rt-je;if(dt<0||dt===1/0)return;ot.setup(O,Q,ve,H,ye);let en,et=ge;if(ye!==null&&(en=J.get(ye),et=We,et.setIndex(en)),O.isMesh)Q.wireframe===!0?(we.setLineWidth(Q.wireframeLinewidth*Tt()),et.setMode(P.LINES)):et.setMode(P.TRIANGLES);else if(O.isLine){let Se=Q.linewidth;Se===void 0&&(Se=1),we.setLineWidth(Se*Tt()),O.isLineSegments?et.setMode(P.LINES):O.isLineLoop?et.setMode(P.LINE_LOOP):et.setMode(P.LINE_STRIP)}else O.isPoints?et.setMode(P.POINTS):O.isSprite&&et.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)et.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))et.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Se=O._multiDrawStarts,Wn=O._multiDrawCounts,tt=O._multiDrawCount,Mn=ye?J.get(ye).bytesPerElement:1,va=Me.get(Q).currentProgram.getUniforms();for(let ln=0;ln<tt;ln++)va.setValue(P,"_gl_DrawID",ln),et.render(Se[ln]/Mn,Wn[ln])}else if(O.isInstancedMesh)et.renderInstances(je,dt,O.count);else if(H.isInstancedBufferGeometry){let Se=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Wn=Math.min(H.instanceCount,Se);et.renderInstances(je,dt,Wn)}else et.render(je,dt)};function nt(b,L,H){b.transparent===!0&&b.side===ft&&b.forceSinglePass===!1?(b.side=mt,b.needsUpdate=!0,Po(b,L,H),b.side=Ct,b.needsUpdate=!0,Po(b,L,H),b.side=ft):Po(b,L,H)}this.compile=function(b,L,H=null){H===null&&(H=b),_=qe.get(H),_.init(L),v.push(_),H.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(_.pushLight(O),O.castShadow&&_.pushShadow(O))}),b!==H&&b.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(_.pushLight(O),O.castShadow&&_.pushShadow(O))}),_.setupLights();let Q=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let te=O.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let ve=te[ue];nt(ve,H,O),Q.add(ve)}else nt(te,H,O),Q.add(te)}),v.pop(),_=null,Q},this.compileAsync=function(b,L,H=null){let Q=this.compile(b,L,H);return new Promise(O=>{function te(){if(Q.forEach(function(ue){Me.get(ue).currentProgram.isReady()&&Q.delete(ue)}),Q.size===0){O(b);return}setTimeout(te,10)}Ve.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Tn=null;function Gn(b){Tn&&Tn(b)}function Ah(){Wi.stop()}function xh(){Wi.start()}let Wi=new vp;Wi.setAnimationLoop(Gn),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(b){Tn=b,G.setAnimationLoop(b),b===null?Wi.stop():Wi.start()},G.addEventListener("sessionstart",Ah),G.addEventListener("sessionend",xh),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(L),L=G.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,L,B),_=qe.get(b,v.length),_.init(L),v.push(_),Ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),z.setFromProjectionMatrix(Ce),fe=this.localClippingEnabled,Y=ee.init(this.clippingPlanes,fe),m=me.get(b,E.length),m.init(),E.push(m),G.enabled===!0&&G.isPresenting===!0){let te=x.xr.getDepthSensingMesh();te!==null&&iu(te,L,-1/0,x.sortObjects)}iu(b,L,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,ie),Ke=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ke&&Re.addToRenderList(m,b),this.info.render.frame++,Y===!0&&ee.beginShadows();let H=_.state.shadowsArray;xe.render(H,b,L),Y===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,O=m.transmissive;if(_.setupLights(),L.isArrayCamera){let te=L.cameras;if(O.length>0)for(let ue=0,ve=te.length;ue<ve;ue++){let ye=te[ue];vh(Q,O,b,ye)}Ke&&Re.render(b);for(let ue=0,ve=te.length;ue<ve;ue++){let ye=te[ue];gh(m,b,ye,ye.viewport)}}else O.length>0&&vh(Q,O,b,L),Ke&&Re.render(b),gh(m,b,L);B!==null&&(M.updateMultisampleRenderTarget(B),M.updateRenderTargetMipmap(B)),b.isScene===!0&&b.onAfterRender(x,b,L),ot.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(_=v[v.length-1],Y===!0&&ee.setGlobalState(x.clippingPlanes,_.state.camera)):_=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function iu(b,L,H,Q){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)_.pushLight(b),b.castShadow&&_.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||z.intersectsSprite(b)){Q&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ce);let ue=K.update(b),ve=b.material;ve.visible&&m.push(b,ue,ve,H,Oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||z.intersectsObject(b))){let ue=K.update(b),ve=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Oe.copy(ue.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(Ce)),Array.isArray(ve)){let ye=ue.groups;for(let Le=0,ze=ye.length;Le<ze;Le++){let Ee=ye[Le],je=ve[Ee.materialIndex];je&&je.visible&&m.push(b,ue,je,H,Oe.z,Ee)}}else ve.visible&&m.push(b,ue,ve,H,Oe.z,null)}}let te=b.children;for(let ue=0,ve=te.length;ue<ve;ue++)iu(te[ue],L,H,Q)}function gh(b,L,H,Q){let O=b.opaque,te=b.transmissive,ue=b.transparent;_.setupLightsView(H),Y===!0&&ee.setGlobalState(x.clippingPlanes,H),Q&&we.viewport(I.copy(Q)),O.length>0&&Oo(O,L,H),te.length>0&&Oo(te,L,H),ue.length>0&&Oo(ue,L,H),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function vh(b,L,H,Q){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[Q.id]===void 0&&(_.state.transmissionRenderTarget[Q.id]=new qt(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Yt:xt,minFilter:Kt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let te=_.state.transmissionRenderTarget[Q.id],ue=Q.viewport||I;te.setSize(ue.z,ue.w);let ve=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(W),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),Ke&&Re.render(H);let ye=x.toneMapping;x.toneMapping=bi;let Le=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),_.setupLightsView(Q),Y===!0&&ee.setGlobalState(x.clippingPlanes,Q),Oo(b,H,Q),M.updateMultisampleRenderTarget(te),M.updateRenderTargetMipmap(te),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ee=0,je=L.length;Ee<je;Ee++){let rt=L[Ee],dt=rt.object,en=rt.geometry,et=rt.material,Se=rt.group;if(et.side===ft&&dt.layers.test(Q.layers)){let Wn=et.side;et.side=mt,et.needsUpdate=!0,yh(dt,H,Q,en,et,Se),et.side=Wn,et.needsUpdate=!0,ze=!0}}ze===!0&&(M.updateMultisampleRenderTarget(te),M.updateRenderTargetMipmap(te))}x.setRenderTarget(ve),x.setClearColor(W,Z),Le!==void 0&&(Q.viewport=Le),x.toneMapping=ye}function Oo(b,L,H){let Q=L.isScene===!0?L.overrideMaterial:null;for(let O=0,te=b.length;O<te;O++){let ue=b[O],ve=ue.object,ye=ue.geometry,Le=Q===null?ue.material:Q,ze=ue.group;ve.layers.test(H.layers)&&yh(ve,L,H,ye,Le,ze)}}function yh(b,L,H,Q,O,te){b.onBeforeRender(x,L,H,Q,O,te),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(x,L,H,Q,b,te),O.transparent===!0&&O.side===ft&&O.forceSinglePass===!1?(O.side=mt,O.needsUpdate=!0,x.renderBufferDirect(H,L,Q,O,b,te),O.side=Ct,O.needsUpdate=!0,x.renderBufferDirect(H,L,Q,O,b,te),O.side=ft):x.renderBufferDirect(H,L,Q,O,b,te),b.onAfterRender(x,L,H,Q,O,te)}function Po(b,L,H){L.isScene!==!0&&(L=$e);let Q=Me.get(b),O=_.state.lights,te=_.state.shadowsArray,ue=O.state.version,ve=be.getParameters(b,O.state,te,L,H),ye=be.getProgramCacheKey(ve),Le=Q.programs;Q.environment=b.isMeshStandardMaterial?L.environment:null,Q.fog=L.fog,Q.envMap=(b.isMeshStandardMaterial?F:g).get(b.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",Pe),Le=new Map,Q.programs=Le);let ze=Le.get(ye);if(ze!==void 0){if(Q.currentProgram===ze&&Q.lightsStateVersion===ue)return bh(b,ve),ze}else ve.uniforms=be.getUniforms(b),b.onBeforeCompile(ve,x),ze=be.acquireProgram(ve,ye),Le.set(ye,ze),Q.uniforms=ve.uniforms;let Ee=Q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=ee.uniform),bh(b,ve),Q.needsLights=E0(b),Q.lightsStateVersion=ue,Q.needsLights&&(Ee.ambientLightColor.value=O.state.ambient,Ee.lightProbe.value=O.state.probe,Ee.directionalLights.value=O.state.directional,Ee.directionalLightShadows.value=O.state.directionalShadow,Ee.spotLights.value=O.state.spot,Ee.spotLightShadows.value=O.state.spotShadow,Ee.rectAreaLights.value=O.state.rectArea,Ee.ltc_1.value=O.state.rectAreaLTC1,Ee.ltc_2.value=O.state.rectAreaLTC2,Ee.pointLights.value=O.state.point,Ee.pointLightShadows.value=O.state.pointShadow,Ee.hemisphereLights.value=O.state.hemi,Ee.directionalShadowMap.value=O.state.directionalShadowMap,Ee.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ee.spotShadowMap.value=O.state.spotShadowMap,Ee.spotLightMatrix.value=O.state.spotLightMatrix,Ee.spotLightMap.value=O.state.spotLightMap,Ee.pointShadowMap.value=O.state.pointShadowMap,Ee.pointShadowMatrix.value=O.state.pointShadowMatrix),Q.currentProgram=ze,Q.uniformsList=null,ze}function Eh(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=Qa.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function bh(b,L){let H=Me.get(b);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function v0(b,L,H,Q,O){L.isScene!==!0&&(L=$e),M.resetTextureUnits();let te=L.fog,ue=Q.isMeshStandardMaterial?L.environment:null,ve=B===null?x.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Dt,ye=(Q.isMeshStandardMaterial?F:g).get(Q.envMap||ue),Le=Q.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ze=!!H.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ee=!!H.morphAttributes.position,je=!!H.morphAttributes.normal,rt=!!H.morphAttributes.color,dt=bi;Q.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(dt=x.toneMapping);let en=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=en!==void 0?en.length:0,Se=Me.get(Q),Wn=_.state.lights;if(Y===!0&&(fe===!0||b!==y)){let mn=b===y&&Q.id===S;ee.setState(Q,b,mn)}let tt=!1;Q.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Wn.state.version||Se.outputColorSpace!==ve||O.isBatchedMesh&&Se.batching===!1||!O.isBatchedMesh&&Se.batching===!0||O.isBatchedMesh&&Se.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Se.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Se.instancing===!1||!O.isInstancedMesh&&Se.instancing===!0||O.isSkinnedMesh&&Se.skinning===!1||!O.isSkinnedMesh&&Se.skinning===!0||O.isInstancedMesh&&Se.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Se.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Se.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Se.instancingMorph===!1&&O.morphTexture!==null||Se.envMap!==ye||Q.fog===!0&&Se.fog!==te||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==ee.numPlanes||Se.numIntersection!==ee.numIntersection)||Se.vertexAlphas!==Le||Se.vertexTangents!==ze||Se.morphTargets!==Ee||Se.morphNormals!==je||Se.morphColors!==rt||Se.toneMapping!==dt||Se.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Se.__version=Q.version);let Mn=Se.currentProgram;tt===!0&&(Mn=Po(Q,L,O));let va=!1,ln=!1,gs=!1,ht=Mn.getUniforms(),Fn=Se.uniforms;if(we.useProgram(Mn.program)&&(va=!0,ln=!0,gs=!0),Q.id!==S&&(S=Q.id,ln=!0),va||y!==b){we.buffers.depth.getReversed()?(se.copy(b.projectionMatrix),vA(se),yA(se),ht.setValue(P,"projectionMatrix",se)):ht.setValue(P,"projectionMatrix",b.projectionMatrix),ht.setValue(P,"viewMatrix",b.matrixWorldInverse);let hi=ht.map.cameraPosition;hi!==void 0&&hi.setValue(P,Ie.setFromMatrixPosition(b.matrixWorld)),Ge.logarithmicDepthBuffer&&ht.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ht.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,ln=!0,gs=!0)}if(O.isSkinnedMesh){ht.setOptional(P,O,"bindMatrix"),ht.setOptional(P,O,"bindMatrixInverse");let mn=O.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),ht.setValue(P,"boneTexture",mn.boneTexture,M))}O.isBatchedMesh&&(ht.setOptional(P,O,"batchingTexture"),ht.setValue(P,"batchingTexture",O._matricesTexture,M),ht.setOptional(P,O,"batchingIdTexture"),ht.setValue(P,"batchingIdTexture",O._indirectTexture,M),ht.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&ht.setValue(P,"batchingColorTexture",O._colorsTexture,M));let vs=H.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&De.update(O,H,Mn),(ln||Se.receiveShadow!==O.receiveShadow)&&(Se.receiveShadow=O.receiveShadow,ht.setValue(P,"receiveShadow",O.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Fn.envMap.value=ye,Fn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&L.environment!==null&&(Fn.envMapIntensity.value=L.environmentIntensity),ln&&(ht.setValue(P,"toneMappingExposure",x.toneMappingExposure),Se.needsLights&&y0(Fn,gs),te&&Q.fog===!0&&re.refreshFogUniforms(Fn,te),re.refreshMaterialUniforms(Fn,Q,k,q,_.state.transmissionRenderTarget[b.id]),Qa.upload(P,Eh(Se),Fn,M)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Qa.upload(P,Eh(Se),Fn,M),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ht.setValue(P,"center",O.center),ht.setValue(P,"modelViewMatrix",O.modelViewMatrix),ht.setValue(P,"normalMatrix",O.normalMatrix),ht.setValue(P,"modelMatrix",O.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let mn=Q.uniformsGroups;for(let hi=0,fi=mn.length;hi<fi;hi++){let Sh=mn[hi];D.update(Sh,Mn),D.bind(Sh,Mn)}}return Mn}function y0(b,L){b.ambientLightColor.needsUpdate=L,b.lightProbe.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function E0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,L,H){Me.get(b.texture).__webglTexture=L,Me.get(b.depthTexture).__webglTexture=H;let Q=Me.get(b);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=H===void 0,Q.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,L){let H=Me.get(b);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,H=0){B=b,T=L,w=H;let Q=!0,O=null,te=!1,ue=!1;if(b){let ye=Me.get(b);if(ye.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(P.FRAMEBUFFER,null),Q=!1;else if(ye.__webglFramebuffer===void 0)M.setupRenderTarget(b);else if(ye.__hasExternalTextures)M.rebindTextures(b,Me.get(b.texture).__webglTexture,Me.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ee=b.depthTexture;if(ye.__boundDepthTexture!==Ee){if(Ee!==null&&Me.has(Ee)&&(b.width!==Ee.image.width||b.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(b)}}let Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ue=!0);let ze=Me.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[L])?O=ze[L][H]:O=ze[L],te=!0):b.samples>0&&M.useMultisampledRTT(b)===!1?O=Me.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?O=ze[H]:O=ze,I.copy(b.viewport),N.copy(b.scissor),U=b.scissorTest}else I.copy(_e).multiplyScalar(k).floor(),N.copy(Be).multiplyScalar(k).floor(),U=X;if(we.bindFramebuffer(P.FRAMEBUFFER,O)&&Q&&we.drawBuffers(b,O),we.viewport(I),we.scissor(N),we.setScissorTest(U),te){let ye=Me.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,ye.__webglTexture,H)}else if(ue){let ye=Me.get(b.texture),Le=L||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.__webglTexture,H||0,Le)}S=-1},this.readRenderTargetPixels=function(b,L,H,Q,O,te,ue){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Me.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(ve=ve[ue]),ve){we.bindFramebuffer(P.FRAMEBUFFER,ve);try{let ye=b.texture,Le=ye.format,ze=ye.type;if(!Ge.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-Q&&H>=0&&H<=b.height-O&&P.readPixels(L,H,Q,O,Ue.convert(Le),Ue.convert(ze),te)}finally{let ye=B!==null?Me.get(B).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(b,L,H,Q,O,te,ue){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Me.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(ve=ve[ue]),ve){let ye=b.texture,Le=ye.format,ze=ye.type;if(!Ge.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=b.width-Q&&H>=0&&H<=b.height-O){we.bindFramebuffer(P.FRAMEBUFFER,ve);let Ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),P.readPixels(L,H,Q,O,Ue.convert(Le),Ue.convert(ze),0);let je=B!==null?Me.get(B).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,je);let rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gA(P,rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(Ee),P.deleteSync(rt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,L=null,H=0){b.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,b=arguments[1]);let Q=Math.pow(2,-H),O=Math.floor(b.image.width*Q),te=Math.floor(b.image.height*Q),ue=L!==null?L.x:0,ve=L!==null?L.y:0;M.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,ue,ve,O,te),we.unbindTexture()},this.copyTextureToTexture=function(b,L,H=null,Q=null,O=0){b.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,b=arguments[1],L=arguments[2],O=arguments[3]||0,H=null);let te,ue,ve,ye,Le,ze,Ee,je,rt,dt=b.isCompressedTexture?b.mipmaps[O]:b.image;H!==null?(te=H.max.x-H.min.x,ue=H.max.y-H.min.y,ve=H.isBox3?H.max.z-H.min.z:1,ye=H.min.x,Le=H.min.y,ze=H.isBox3?H.min.z:0):(te=dt.width,ue=dt.height,ve=dt.depth||1,ye=0,Le=0,ze=0),Q!==null?(Ee=Q.x,je=Q.y,rt=Q.z):(Ee=0,je=0,rt=0);let en=Ue.convert(L.format),et=Ue.convert(L.type),Se;L.isData3DTexture?(M.setTexture3D(L,0),Se=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(M.setTexture2DArray(L,0),Se=P.TEXTURE_2D_ARRAY):(M.setTexture2D(L,0),Se=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);let Wn=P.getParameter(P.UNPACK_ROW_LENGTH),tt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Mn=P.getParameter(P.UNPACK_SKIP_PIXELS),va=P.getParameter(P.UNPACK_SKIP_ROWS),ln=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ye),P.pixelStorei(P.UNPACK_SKIP_ROWS,Le),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ze);let gs=b.isDataArrayTexture||b.isData3DTexture,ht=L.isDataArrayTexture||L.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Fn=Me.get(b),vs=Me.get(L),mn=Me.get(Fn.__renderTarget),hi=Me.get(vs.__renderTarget);we.bindFramebuffer(P.READ_FRAMEBUFFER,mn.__webglFramebuffer),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let fi=0;fi<ve;fi++)gs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(b).__webglTexture,O,ze+fi),b.isDepthTexture?(ht&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(L).__webglTexture,O,rt+fi),P.blitFramebuffer(ye,Le,te,ue,Ee,je,te,ue,P.DEPTH_BUFFER_BIT,P.NEAREST)):ht?P.copyTexSubImage3D(Se,O,Ee,je,rt+fi,ye,Le,te,ue):P.copyTexSubImage2D(Se,O,Ee,je,rt+fi,ye,Le,te,ue);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ht?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Se,O,Ee,je,rt,te,ue,ve,en,et,dt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(Se,O,Ee,je,rt,te,ue,ve,en,dt.data):P.texSubImage3D(Se,O,Ee,je,rt,te,ue,ve,en,et,dt):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,Ee,je,te,ue,en,et,dt.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,Ee,je,dt.width,dt.height,en,dt.data):P.texSubImage2D(P.TEXTURE_2D,O,Ee,je,te,ue,en,et,dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Wn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Mn),P.pixelStorei(P.UNPACK_SKIP_ROWS,va),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ln),O===0&&L.generateMipmaps&&P.generateMipmap(Se),we.unbindTexture()},this.copyTextureToTexture3D=function(b,L,H=null,Q=null,O=0){return b.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,Q=arguments[1]||null,b=arguments[2],L=arguments[3],O=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,L,H,Q,O)},this.initRenderTarget=function(b){Me.get(b).__webglFramebuffer===void 0&&M.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?M.setTextureCube(b,0):b.isData3DTexture?M.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?M.setTexture2DArray(b,0):M.setTexture2D(b,0),we.unbindTexture()},this.resetState=function(){T=0,w=0,B=null,we.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};var ns=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new C,$s=class a{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Tf=new C,Mf=new de,Cf=new de,_y=new C,wf=new Ae,nr=new C,Bu=new Mt,Rf=new Ae,Du=new Mi,Er=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nr),this.boundingBox.expandByPoint(nr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nr),this.boundingSphere.expandByPoint(nr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bu.copy(this.boundingSphere),Bu.applyMatrix4(i),e.ray.intersectsSphere(Bu)!==!1&&(Rf.copy(i).invert(),Du.copy(e.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&Du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Du)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new de,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===G0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Mf.fromBufferAttribute(i.attributes.skinIndex,e),Cf.fromBufferAttribute(i.attributes.skinWeight,e),Tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Cf.getComponent(s);if(o!==0){let r=Mf.getComponent(s);wf.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),t.addScaledVector(_y.copy(Tf).applyMatrix4(wf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},eo=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nt=class extends wt{constructor(e=null,t=1,n=1,i,s,o,r,l,u=At,c=At,d,h){super(null,o,r,l,u,c,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},If=new Ae,my=new Ae,is=class a{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let r=e[s]?e[s].matrixWorld:my;If.multiplyMatrices(r,t[s]),If.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nt(t,e,e,_t,Ot);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new eo),this.bones.push(o),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let r=n[i];e.boneInverses.push(r.toArray())}return e}},ua=class extends ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oa=new Ae,Bf=new Ae,ir=[],Df=new yt,Ay=new Ae,Ts=new lt,Ms=new Mt,br=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ay)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oa),Df.copy(e.boundingBox).applyMatrix4(Oa),this.boundingBox.union(Df)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oa),Ms.copy(e.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let r=0;r<n.length;r++)n[r]=i[o+r]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),e.ray.intersectsSphere(Ms)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Oa),Bf.multiplyMatrices(n,Oa),Ts.matrixWorld=Bf,Ts.raycast(e,ir);for(let o=0,r=ir.length;o<r;o++){let l=ir[o];l.instanceId=s,l.object=this,t.push(l)}ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nt(new Float32Array(i*this.count),i,this.count,oi,Ot));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let r=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=r,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Lu(a,e){return a-e}function xy(a,e){return a.z-e.z}function gy(a,e){return e.z-a.z}var gc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let r=s[this.index];o.push(r),this.index++,r.start=e,r.count=t,r.z=n,r.index=i}reset(){this.list.length=0,this.index=0}},tn=new Ae,vy=new pe(1,1,1),Ou=new Ci,ar=new yt,Zi=new Mt,Cs=new C,Lf=new C,yy=new C,Pu=new gc,Xt=new lt,sr=[];function Ey(a,e,t=0){let n=e.itemSize;if(a.isInterleavedBufferAttribute||a.array.constructor!==e.array.constructor){let i=a.count;for(let s=0;s<i;s++)for(let o=0;o<n;o++)e.setComponent(s+t,o,a.getComponent(s,o))}else e.array.set(a.array,t*n);e.needsUpdate=!0}function $i(a,e){if(a.constructor!==e.constructor){let t=Math.min(a.length,e.length);for(let n=0;n<t;n++)e[n]=a[n]}else{let t=Math.min(a.length,e.length);e.set(new a.constructor(a.buffer,0,t))}}var Sr=class extends lt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,n=t*2,i){super(new St,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Nt(t,e,e,_t,Ot);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Nt(t,e,e,kr,Nn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Nt(t,e,e,_t,Ot);n.colorSpace=ke.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:r,itemSize:l,normalized:u}=o,c=new r.constructor(n*l),d=new ut(c,l,u);t.setAttribute(s,d)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new ut(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,tn),this.getBoundingBoxAt(s,ar).applyMatrix4(tn),e.union(ar)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,tn),this.getBoundingSphereAt(s,Zi).applyMatrix4(tn),e.union(Zi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Lu),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;tn.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(vy.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Lu),l=this._availableGeometryIds.shift(),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),o=t.getIndex(),r=this._geometryInfo[e];if(i&&o.count>r.reservedIndexCount||t.attributes.position.count>r.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=r.vertexStart,u=r.reservedVertexCount;r.vertexCount=t.getAttribute("position").count;for(let c in n.attributes){let d=t.getAttribute(c),h=n.getAttribute(c);Ey(d,h,l);let f=d.itemSize;for(let p=d.count,A=u;p<A;p++){let m=l+p;for(let _=0;_<f;_++)h.setComponent(m,_,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,u*f)}if(i){let c=r.indexStart,d=r.reservedIndexCount;r.indexCount=t.getIndex().count;for(let h=0;h<o.count;h++)s.setX(c+h,l+o.getX(h));for(let h=o.count,f=d;h<f;h++)s.setX(c+h,l);s.needsUpdate=!0,s.addUpdateRange(c,r.reservedIndexCount)}return r.start=i?r.indexStart:r.vertexStart,r.count=i?r.indexCount:r.vertexCount,r.boundingBox=null,t.boundingBox!==null&&(r.boundingBox=t.boundingBox.clone()),r.boundingSphere=null,t.boundingSphere!==null&&(r.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,r)=>r).sort((o,r)=>n[o].vertexStart-n[r].vertexStart),s=this.geometry;for(let o=0,r=n.length;o<r;o++){let l=i[o],u=n[l];if(u.active!==!1){if(s.index!==null){if(u.indexStart!==t){let{indexStart:c,vertexStart:d,reservedIndexCount:h}=u,f=s.index,p=f.array,A=e-d;for(let m=c;m<c+h;m++)p[m]=p[m]+A;f.array.copyWithin(t,c,c+h),f.addUpdateRange(t,h),u.indexStart=t}t+=u.reservedIndexCount}if(u.vertexStart!==e){let{vertexStart:c,reservedVertexCount:d}=u,h=s.attributes;for(let f in h){let p=h[f],{array:A,itemSize:m}=p;A.copyWithin(e*m,c*m,(c+d)*m),p.addUpdateRange(e*m,d*m)}u.vertexStart=e}e+=u.reservedVertexCount,u.start=s.index?u.indexStart:u.vertexStart,this._nextIndexStart=s.index?u.indexStart+u.reservedIndexCount:0,this._nextVertexStart=u.vertexStart+u.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new yt,o=n.index,r=n.attributes.position;for(let l=i.start,u=i.start+i.count;l<u;l++){let c=l;o&&(c=o.getX(c)),s.expandByPoint(Cs.fromBufferAttribute(r,c))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new Mt;this.getBoundingBoxAt(e,ar),ar.getCenter(s.center);let o=n.index,r=n.attributes.position,l=0;for(let u=i.start,c=i.start+i.count;u<c;u++){let d=u;o&&(d=o.getX(d)),Cs.fromBufferAttribute(r,d),l=Math.max(l,s.center.distanceToSquared(Cs))}s.radius=Math.sqrt(l),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){let n=this._instanceInfo,i=this._matricesTexture,s=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?this:(t.toArray(s,e*16),i.needsUpdate=!0,this)}getMatrixAt(e,t){let n=this._instanceInfo,i=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?null:t.fromArray(i,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,s=this._instanceInfo;return e>=s.length||s[e].active===!1?this:(t.toArray(i,e*4),n.needsUpdate=!0,this)}getColorAt(e,t){let n=this._colorsTexture.image.data,i=this._instanceInfo;return e>=i.length||i[e].active===!1?null:t.fromArray(n,e*4)}setVisibleAt(e,t){let n=this._instanceInfo;return e>=n.length||n[e].active===!1||n[e].visible===t?this:(n[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){let n=this._instanceInfo,i=this._geometryInfo;return e>=n.length||n[e].active===!1||t>=i.length||i[t].active===!1?null:(n[e].geometryIndex=t,this)}getGeometryIdAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Lu);t[t.length-1]===n.length;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);$i(this._multiDrawCounts,i),$i(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,r=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),$i(o.image.data,this._indirectTexture.image.data),r.dispose(),this._initMatricesTexture(),$i(r.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),$i(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(r=>r.active);if(Math.max(...n.map(r=>r.vertexStart+r.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new St,this._initializeGeometry(s));let o=this.geometry;s.index&&$i(s.index.array,o.index.array);for(let r in s.attributes)$i(s.attributes[r].array,o.attributes[r].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Xt.material=this.material,Xt.geometry.index=o.index,Xt.geometry.attributes=o.attributes,Xt.geometry.boundingBox===null&&(Xt.geometry.boundingBox=new yt),Xt.geometry.boundingSphere===null&&(Xt.geometry.boundingSphere=new Mt);for(let r=0,l=n.length;r<l;r++){if(!n[r].visible||!n[r].active)continue;let u=n[r].geometryIndex,c=i[u];Xt.geometry.setDrawRange(c.start,c.count),this.getMatrixAt(r,Xt.matrixWorld).premultiply(s),this.getBoundingBoxAt(u,Xt.geometry.boundingBox),this.getBoundingSphereAt(u,Xt.geometry.boundingSphere),Xt.raycast(e,sr);for(let d=0,h=sr.length;d<h;d++){let f=sr[d];f.object=this,f.batchId=r,t.push(f)}sr.length=0}Xt.material=null,Xt.geometry.index=null,Xt.geometry.attributes={},Xt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),r=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,u=this._multiDrawStarts,c=this._multiDrawCounts,d=this._geometryInfo,h=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data;h&&(tn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Ou.setFromProjectionMatrix(tn,e.coordinateSystem));let A=0;if(this.sortObjects){tn.copy(this.matrixWorld).invert(),Cs.setFromMatrixPosition(n.matrixWorld).applyMatrix4(tn),Lf.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(tn);for(let E=0,v=l.length;E<v;E++)if(l[E].visible&&l[E].active){let x=l[E].geometryIndex;this.getMatrixAt(E,tn),this.getBoundingSphereAt(x,Zi).applyMatrix4(tn);let R=!1;if(h&&(R=!Ou.intersectsSphere(Zi)),!R){let T=d[x],w=yy.subVectors(Zi.center,Cs).dot(Lf);Pu.push(T.start,T.count,w,E)}}let m=Pu.list,_=this.customSort;_===null?m.sort(s.transparent?gy:xy):_.call(this,m,n);for(let E=0,v=m.length;E<v;E++){let x=m[E];u[A]=x.start*r,c[A]=x.count,p[A]=x.index,A++}Pu.reset()}else for(let m=0,_=l.length;m<_;m++)if(l[m].visible&&l[m].active){let E=l[m].geometryIndex,v=!1;if(h&&(this.getMatrixAt(m,tn),this.getBoundingSphereAt(E,Zi).applyMatrix4(tn),v=!Ou.intersectsSphere(Zi)),!v){let x=d[E];u[A]=x.start*r,c[A]=x.count,p[A]=m,A++}}f.needsUpdate=!0,this._multiDrawCount=A,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,o){this.onBeforeRender(e,null,i,s,o)}},Ri=class extends an{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tr=new C,Mr=new C,Of=new Ae,ws=new Mi,or=new Mt,zu=new C,Pf=new C,as=class extends gt{constructor(e=new St,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Tr.fromBufferAttribute(t,i-1),Mr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Tr.distanceTo(Mr);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(i),or.radius+=s,e.ray.intersectsSphere(or)===!1)return;Of.copy(i).invert(),ws.copy(e.ray).applyMatrix4(Of);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,u=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let A=f,m=p-1;A<m;A+=u){let _=c.getX(A),E=c.getX(A+1),v=rr(this,e,ws,l,_,E);v&&t.push(v)}if(this.isLineLoop){let A=c.getX(p-1),m=c.getX(f),_=rr(this,e,ws,l,A,m);_&&t.push(_)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let A=f,m=p-1;A<m;A+=u){let _=rr(this,e,ws,l,A,A+1);_&&t.push(_)}if(this.isLineLoop){let A=rr(this,e,ws,l,p-1,f);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}};function rr(a,e,t,n,i,s){let o=a.geometry.attributes.position;if(Tr.fromBufferAttribute(o,i),Mr.fromBufferAttribute(o,s),t.distanceSqToSegment(Tr,Mr,zu,Pf)>n)return;zu.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(zu);if(!(l<e.near||l>e.far))return{distance:l,point:Pf.clone().applyMatrix4(a.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:a}}var zf=new C,Ff=new C,ca=class extends as{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)zf.fromBufferAttribute(t,i),Ff.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zf.distanceTo(Ff);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cr=class extends as{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends an{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uf=new Ae,vc=new Mi,lr=new Mt,ur=new C,ss=class extends gt{constructor(e=new St,t=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(i),lr.radius+=s,e.ray.intersectsSphere(lr)===!1)return;Uf.copy(i).invert(),vc.copy(e.ray).applyMatrix4(Uf);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=h,A=f;p<A;p++){let m=u.getX(p);ur.fromBufferAttribute(d,m),Nf(ur,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,A=f;p<A;p++)ur.fromBufferAttribute(d,p),Nf(ur,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}};function Nf(a,e,t,n,i,s,o){let r=vc.distanceSqToPoint(a);if(r<t){let l=new C;vc.closestPointToPoint(a,l),l.applyMatrix4(n);let u=i.ray.origin.distanceTo(l);if(u<i.near||u>i.far)return;s.push({distance:u,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends wt{constructor(e,t,n,i,s,o,r,l,u,c,d,h){super(null,o,r,l,u,c,i,s,d,h),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},wr=class extends da{constructor(e,t,n,i,s,o){super(e,t,n,s,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=xn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rr=class extends da{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ra),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}};var Ir=class a extends St{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],r=[],l=[],u=new C,c=new he;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;u.x=e*Math.cos(f),u.y=e*Math.sin(f),o.push(u.x,u.y,u.z),r.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(r,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Br=class extends He{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},os=class extends an{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends os{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var no=class extends an{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function cr(a,e,t){return!a||!t&&a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function by(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Sy(a){function e(i,s){return a[i]-a[s]}let t=a.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function kf(a,e,t){let n=a.length,i=new a.constructor(n);for(let s=0,o=0;o!==n;++s){let r=t[s]*e;for(let l=0;l!==e;++l)i[o++]=a[r+l]}return i}function Tp(a,e,t,n){let i=1,s=a[0];for(;s!==void 0&&s[n]===void 0;)s=a[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=a[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=a[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=a[i++];while(s!==void 0)}var Ii=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let r=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let r=t[1];e<r&&(n=2,s=r);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let r=n+o>>>1;e<t[r]?o=r:n=r+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends Ii{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,r=i[s],l=i[o];if(r===void 0)switch(this.getSettings_().endingStart){case Ih:s=e,r=2*t-n;break;case Bh:s=i.length-2,r=t+i[s]-i[s+1];break;default:s=e,r=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=e,l=2*n-t;break;case Bh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let u=(n-t)*.5,c=this.valueSize;this._weightPrev=u/(t-r),this._weightNext=u/(l-n),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=e*r,u=l-r,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),A=p*p,m=A*p,_=-h*m+2*h*A-h*p,E=(1+h)*m+(-1.5-2*h)*A+(-.5+h)*p+1,v=(-1-f)*m+(1.5+f)*A+.5*p,x=f*m-f*A;for(let R=0;R!==r;++R)s[R]=_*o[c+R]+E*o[u+R]+v*o[l+R]+x*o[d+R];return s}},Ec=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=e*r,u=l-r,c=(n-t)/(i-t),d=1-c;for(let h=0;h!==r;++h)s[h]=o[u+h]*d+o[l+h]*c;return s}},bc=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case au:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let r=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*r,o*r)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let r=0;r!==s;r++){let l=n[r];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,l,o),e=!1;break}o=l}if(i!==void 0&&by(i))for(let r=0,l=i.length;r!==l;++r){let u=i[r];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===au,s=e.length-1,o=1;for(let r=1;r<s;++r){let l=!1,u=e[r],c=e[r+1];if(u!==c&&(r!==1||u!==e[0]))if(i)l=!0;else{let d=r*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let A=t[d+p];if(A!==t[h+p]||A!==t[f+p]){l=!0;break}}}if(l){if(r!==o){e[o]=e[r];let d=r*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let r=s*n,l=o*n,u=0;u!==n;++u)t[l+u]=t[r+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ja;var Bi=class extends vn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ya;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends vn{};Dr.prototype.ValueTypeName="color";var ni=class extends vn{};ni.prototype.ValueTypeName="number";var Sc=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=(n-t)/(i-t),u=e*r;for(let c=u+r;u!==c;u+=4)Je.slerpFlat(s,0,o,u-r,o,u,l);return s}},ii=class extends vn{InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends vn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ya;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends vn{};ai.prototype.ValueTypeName="vector";var io=class{constructor(e="",t=-1,n=[],i=W0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,r=n.length;o!==r;++o)t.push(My(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(vn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let r=0;r<s;r++){let l=[],u=[];l.push((r+s-1)%s,r,(r+1)%s),u.push(0,1,0);let c=Sy(l);l=kf(l,1,c),u=kf(u,1,c),!i&&l[0]===0&&(l.push(s),u.push(u[0])),o.push(new ni(".morphTargetInfluences["+t[r].name+"]",l,u).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let r=0,l=e.length;r<l;r++){let u=e[r],c=u.name.match(s);if(c&&c.length>1){let d=c[1],h=i[d];h||(i[d]=h=[]),h.push(u)}}let o=[];for(let r in i)o.push(this.CreateFromMorphTargetSequence(r,i[r],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,f,p,A){if(f.length!==0){let m=[],_=[];Tp(f,m,_,p),m.length!==0&&A.push(new d(h,m,_))}},i=[],s=e.name||"default",o=e.fps||30,r=e.blendMode,l=e.length||-1,u=e.hierarchy||[];for(let d=0;d<u.length;d++){let h=u[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let A=0;A<h[p].morphTargets.length;A++)f[h[p].morphTargets[A]]=-1;for(let A in f){let m=[],_=[];for(let E=0;E!==h[p].morphTargets.length;++E){let v=h[p];m.push(v.time),_.push(v.morphTarget===A?1:0)}i.push(new ni(".morphTargetInfluence["+A+"]",m,_))}l=f.length*o}else{let f=".bones["+t[d].name+"]";n(ai,f+".position",h,"pos",i),n(ii,f+".quaternion",h,"rot",i),n(ai,f+".scale",h,"scl",i)}}return i.length===0?null:new this(s,l,i,r)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ty(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ni;case"vector":case"vector2":case"vector3":case"vector4":return ai;case"color":return Dr;case"quaternion":return ii;case"bool":case"boolean":return Bi;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function My(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ty(a.type);if(a.times===void 0){let t=[],n=[];Tp(a.keys,t,n,"value"),a.times=t,a.values=n}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}var Ei={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},Tc=class{constructor(e,t,n){let i=this,s=!1,o=0,r=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){r++,s===!1&&i.onStart!==void 0&&i.onStart(c,o,r),s=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,r),o===r&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){let d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){let f=u[d],p=u[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null}}},Cy=new Tc,Pn=class{constructor(e){this.manager=e!==void 0?e:Cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pn.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn={},Mc=class extends Error{constructor(e,t){super(e),this.response=t}},si=class extends Pn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ei.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:i});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),r=this.mimeType,l=this.responseType;fetch(o).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let c=jn[e],d=u.body.getReader(),h=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,A=0,m=new ReadableStream({start(_){E();function E(){d.read().then(({done:v,value:x})=>{if(v)_.close();else{A+=x.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:A,total:f});for(let T=0,w=c.length;T<w;T++){let B=c[T];B.onProgress&&B.onProgress(R)}_.enqueue(x),E()}},v=>{_.error(v)})}}});return new Response(m)}else throw new Mc(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(l){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(c=>new DOMParser().parseFromString(c,r));case"json":return u.json();default:if(r===void 0)return u.text();{let d=/charset="?([^;"\s]*)"?/i.exec(r),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return u.arrayBuffer().then(p=>f.decode(p))}}}).then(u=>{Ei.add(e,u);let c=jn[e];delete jn[e];for(let d=0,h=c.length;d<h;d++){let f=c[d];f.onLoad&&f.onLoad(u)}}).catch(u=>{let c=jn[e];if(c===void 0)throw this.manager.itemError(e),u;delete jn[e];for(let d=0,h=c.length;d<h;d++){let f=c[d];f.onError&&f.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Cc=class extends Pn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ei.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let r=Ks("img");function l(){c(),Ei.add(e,this),t&&t(this),s.manager.itemEnd(e)}function u(d){c(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){r.removeEventListener("load",l,!1),r.removeEventListener("error",u,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),s.manager.itemStart(e),r.src=e,r}};var yn=class extends Pn{constructor(e){super(e)}load(e,t,n,i){let s=new wt,o=new Cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(r){s.image=r,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},rs=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lr=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fu=new Ae,Hf=new C,Qf=new C,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qf),t.updateMatrixWorld(),Fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wc=class extends ao{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Za*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Or=class extends rs{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new wc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vf=new Ae,Rs=new C,Uu=new C,Rc=class extends ao{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rs),Uu.copy(n.position),Uu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uu),n.updateMatrixWorld(),i.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf)}},Pr=class extends rs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ic=class extends ao{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Li=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zr=class extends Pn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ei.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(u=>{t&&t(u),s.manager.itemEnd(e)}).catch(u=>{i&&i(u)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader;let l=fetch(e,r).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(u){return Ei.add(e,u),t&&t(u),s.manager.itemEnd(e),u}).catch(function(u){i&&i(u),Ei.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Ei.add(e,l),s.manager.itemStart(e)}};var kc="\\[\\]\\.:\\/",wy=new RegExp("["+kc+"]","g"),Hc="[^"+kc+"]",Ry="[^"+kc.replace("\\.","")+"]",Iy=/((?:WC+[\/:])*)/.source.replace("WC",Hc),By=/(WCOD+)?/.source.replace("WCOD",Ry),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Ly=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Oy=new RegExp("^"+Iy+By+Dy+Ly+"$"),Py=["material","materials","bones","map"],Bc=class{constructor(e,t,n){let i=n||Ze.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ze=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wy,"")}static parseTrackName(e){let t=Oy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Py.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let r=s[o];if(r.name===t||r.uuid===t)return r;let l=n(r.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[i];if(o===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Bc;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pb=new Float32Array(1);var so=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(kt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fr=class extends ca{constructor(e=10,t=10,n=4473924,i=8947848){n=new pe(n),i=new pe(i);let s=t/2,o=e/t,r=e/2,l=[],u=[];for(let h=0,f=0,p=-r;h<=t;h++,p+=o){l.push(-r,0,p,r,0,p),l.push(p,0,-r,p,0,r);let A=h===s?n:i;A.toArray(u,f),f+=3,A.toArray(u,f),f+=3,A.toArray(u,f),f+=3,A.toArray(u,f),f+=3}let c=new St;c.setAttribute("position",new Et(l,3)),c.setAttribute("color",new Et(u,3));let d=new Ri({vertexColors:!0,toneMapped:!1});super(c,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ur=class extends ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Qc(a,e){if(e===tp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(e===_o||e===Hr){let t=a.getIndex();if(t===null){let o=[],r=a.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)o.push(l);a.setIndex(o),t=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}let n=t.count-2,i=[];if(e===_o)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=a.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),a}var Gr=class extends Pn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yc(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new jc(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Xc(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new ud(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let u=Li.extractUrlBase(e);o=Li.resolveURL(u,this.path)}else o=Li.extractUrlBase(e);this.manager.itemStart(e);let r=function(u){i?i(u):console.error(u),s.manager.itemError(e),s.manager.itemEnd(e)},l=new si(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(u){try{s.parse(u,o,function(c){t(c),s.manager.itemEnd(e)},r)}catch(c){r(c)}},n,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},r={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ip){try{o[Qe.KHR_BINARY_GLTF]=new cd(e)}catch(d){i&&i(d);return}s=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Ad(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let d=this.pluginCallbacks[c](u);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){let d=s.extensionsUsed[c],h=s.extensionsRequired||[];switch(d){case Qe.KHR_MATERIALS_UNLIT:o[d]=new Kc;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[d]=new dd(s,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[d]=new hd;break;case Qe.KHR_MESH_QUANTIZATION:o[d]=new fd;break;default:h.indexOf(d)>=0&&r[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}u.setExtensions(o),u.setPlugins(r),u.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function zy(){let a={};return{get:function(e){return a[e]},add:function(e,t){a[e]=t},remove:function(e){delete a[e]},removeAll:function(){a={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xc=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],u,c=new pe(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],Dt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":u=new ls(c),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Pr(c),u.distance=d;break;case"spot":u=new Or(c),u.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,u.angle=l.spot.outerConeAngle,u.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return u.position.set(0,0,0),u.decay=2,ri(u,l),l.intensity!==void 0&&(u.intensity=l.intensity),u.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(u),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return n._getNodeRef(t.cache,r,l)})}},Kc=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return bt}extendParams(e,t,n){let i=[];e.color=new pe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Dt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Xe))}return Promise.all(i)}},qc=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Yc=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let r=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(r,r)}return Promise.all(s)}},Jc=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},jc=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Zc=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let r=o.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Dt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Xe)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},$c=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let r=o.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(r[0],r[1],r[2],Dt),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let r=o.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(r[0],r[1],r[2],Dt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Xe)),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},od=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],r=i.images[o.source],l=n.textureLoader;if(r.uri){let u=n.options.manager.getHandler(r.uri);u!==null&&(l=u)}return this.detectSupport().then(function(u){if(u)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},rd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],r=i.images[o.source],l=n.textureLoader;if(r.uri){let u=n.options.manager.getHandler(r.uri);u!==null&&(l=u)}return this.detectSupport().then(function(u){if(u)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ld=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(r){let l=i.byteOffset||0,u=i.byteLength||0,c=i.count,d=i.byteStride,h=new Uint8Array(r,l,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,d,h,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(c*d);return o.decodeGltfBuffer(new Uint8Array(f),c,d,h,i.mode,i.filter),f})})}else return null}},ud=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let u of i.primitives)if(u.mode!==bn.TRIANGLES&&u.mode!==bn.TRIANGLE_STRIP&&u.mode!==bn.TRIANGLE_FAN&&u.mode!==void 0)return null;let o=n.extensions[this.name].attributes,r=[],l={};for(let u in o)r.push(this.parser.getDependency("accessor",o[u]).then(c=>(l[u]=c,l[u])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(u=>{let c=u.pop(),d=c.isGroup?c.children:[c],h=u[0].count,f=[];for(let p of d){let A=new Ae,m=new C,_=new Je,E=new C(1,1,1),v=new br(p.geometry,p.material,h);for(let x=0;x<h;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,x),l.SCALE&&E.fromBufferAttribute(l.SCALE,x),v.setMatrixAt(x,A.compose(m,_,E));for(let x in l)if(x==="_COLOR_0"){let R=l[x];v.instanceColor=new ua(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,l[x]);gt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),f.push(v)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}},Ip="glTF",mo=12,Mp={JSON:1313821514,BIN:5130562},cd=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ip)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-mo,s=new DataView(e,mo),o=0;for(;o<i;){let r=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Mp.JSON){let u=new Uint8Array(e,mo+o,r);this.content=n.decode(u)}else if(l===Mp.BIN){let u=mo+o;this.body=e.slice(u,u+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},l={},u={};for(let c in o){let d=_d[c]||c.toLowerCase();r[d]=o[c]}for(let c in e.attributes){let d=_d[c]||c.toLowerCase();if(o[c]!==void 0){let h=n.accessors[e.attributes[c]],f=cs[h.componentType];u[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(c){return new Promise(function(d,h){i.decodeDracoFile(c,function(f){for(let p in f.attributes){let A=f.attributes[p],m=l[p];m!==void 0&&(A.normalized=m)}d(f)},r,u,Dt,h)})})}},hd=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fd=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Wr=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=r*2,u=r*3,c=i-t,d=(n-t)/c,h=d*d,f=h*d,p=e*u,A=p-u,m=-2*f+3*h,_=f-h,E=1-m,v=_-h+d;for(let x=0;x!==r;x++){let R=o[A+x+r],T=o[A+x+l]*c,w=o[p+x+r],B=o[p+x]*c;s[x]=E*R+v*T+m*w+_*B}return s}},Fy=new Je,pd=class extends Wr{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Fy.fromArray(s).normalize().toArray(s),s}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},cs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cp={9728:At,9729:pt,9984:po,9985:aa,9986:yi,9987:Kt},wp={33071:xn,33648:la,10497:dn},Vc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uy={CUBICSPLINE:void 0,LINEAR:Ja,STEP:Ya},Gc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ny(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ct})),a.DefaultMaterial}function pa(a,e,t){for(let n in t.extensions)a[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(a,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(a.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ky(a,e,t){let n=!1,i=!1,s=!1;for(let u=0,c=e.length;u<c;u++){let d=e[u];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(a);let o=[],r=[],l=[];for(let u=0,c=e.length;u<c;u++){let d=e[u];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):a.attributes.position;o.push(h)}if(i){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):a.attributes.normal;r.push(h)}if(s){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):a.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l)]).then(function(u){let c=u[0],d=u[1],h=u[2];return n&&(a.morphAttributes.position=c),i&&(a.morphAttributes.normal=d),s&&(a.morphAttributes.color=h),a.morphTargetsRelative=!0,a})}function Hy(a,e){if(a.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)a.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(a.morphTargetInfluences.length===t.length){a.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)a.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qy(a){let e,t=a.extensions&&a.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wc(t.attributes):e=a.indices+":"+Wc(a.attributes)+":"+a.mode,a.targets!==void 0)for(let n=0,i=a.targets.length;n<i;n++)e+=":"+Wc(a.targets[n]);return e}function Wc(a){let e="",t=Object.keys(a).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+a[t[n]]+";";return e}function md(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vy(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Gy=new Ae,Ad=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let r=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(r)===!0;let l=r.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=r.indexOf("Firefox")>-1,o=s?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new yn(this.options.manager):this.textureLoader=new zr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new si(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let r={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return pa(s,r,i),ri(r,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(let l of r.scenes)l.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let r=0,l=o.length;r<l;r++)e[o[r]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,r)=>{let l=this.associations.get(o);l!=null&&this.associations.set(r,l);for(let[u,c]of o.children.entries())s(c,r.children[u])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Li.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Vc[i.type],r=cs[i.componentType],l=i.normalized===!0,u=new r(i.count*o);return Promise.resolve(new ut(u,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let r=o[0],l=Vc[i.type],u=cs[i.componentType],c=u.BYTES_PER_ELEMENT,d=c*l,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,A,m;if(f&&f!==d){let _=Math.floor(h/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,v=t.cache.get(E);v||(A=new u(r,_*f,i.count*f/c),v=new Zs(A,f/c),t.cache.add(E,v)),m=new $s(v,l,h%f/c,p)}else r===null?A=new u(i.count*l):A=new u(r,h,i.count*l),m=new ut(A,l,p);if(i.sparse!==void 0){let _=Vc.SCALAR,E=cs[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,R=new E(o[1],v,i.sparse.count*_),T=new u(o[2],x,i.sparse.count*l);r!==null&&(m=new ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,B=R.length;w<B;w++){let S=R[w];if(m.setX(S,T[w*l]),l>=2&&m.setY(S,T[w*l+1]),l>=3&&m.setZ(S,T[w*l+2]),l>=4&&m.setW(S,T[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],r=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(r=l)}return this.loadTextureImage(e,s,r)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],r=s.images[t],l=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let u=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=o.name||r.name||"",c.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(c.name=r.uri);let h=(s.samplers||{})[o.sampler]||{};return c.magFilter=Cp[h.magFilter]||pt,c.minFilter=Cp[h.minFilter]||Kt,c.wrapS=wp[h.wrapS]||dn,c.wrapT=wp[h.wrapT]||dn,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==At&&c.minFilter!==pt,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[l]=u,u}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],r=self.URL||self.webkitURL,l=o.uri||"",u=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){u=!0;let h=new Blob([d],{type:o.mimeType});return l=r.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let c=Promise.resolve(l).then(function(d){return new Promise(function(h,f){let p=h;t.isImageBitmapLoader===!0&&(p=function(A){let m=new wt(A);m.needsUpdate=!0,h(m)}),t.load(Li.resolveURL(d,s.path),p,void 0,f)})}).then(function(d){return u===!0&&r.revokeObjectURL(l),ri(d,o),d.userData.mimeType=o.mimeType||Vy(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=c,c}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let r=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(r){let l=s.associations.get(o);o=s.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let r="PointsMaterial:"+n.uuid,l=this.cache.get(r);l||(l=new to,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(r,l)),n=l}else if(e.isLine){let r="LineBasicMaterial:"+n.uuid,l=this.cache.get(r);l||(l=new Ri,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(r,l)),n=l}if(i||s||o){let r="ClonedMaterial:"+n.uuid+":";i&&(r+="derivative-tangents:"),s&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return os}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,r={},l=s.extensions||{},u=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let d=i[Qe.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),u.push(d.extendParams(r,s,t))}else{let d=s.pbrMetallicRoughness||{};if(r.color=new pe(1,1,1),r.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;r.color.setRGB(h[0],h[1],h[2],Dt),r.opacity=h[3]}d.baseColorTexture!==void 0&&u.push(t.assignTexture(r,"map",d.baseColorTexture,Xe)),r.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,r.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(r,"metalnessMap",d.metallicRoughnessTexture)),u.push(t.assignTexture(r,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,r)})))}s.doubleSided===!0&&(r.side=ft);let c=s.alphaMode||Gc.OPAQUE;if(c===Gc.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,c===Gc.MASK&&(r.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==bt&&(u.push(t.assignTexture(r,"normalMap",s.normalTexture)),r.normalScale=new he(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;r.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==bt&&(u.push(t.assignTexture(r,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==bt){let d=s.emissiveFactor;r.emissive=new pe().setRGB(d[0],d[1],d[2],Dt)}return s.emissiveTexture!==void 0&&o!==bt&&u.push(t.assignTexture(r,"emissiveMap",s.emissiveTexture,Xe)),Promise.all(u).then(function(){let d=new o(r);return s.name&&(d.name=s.name),ri(d,s),t.associations.set(d,{materials:e}),s.extensions&&pa(i,d,s),d})}createUniqueName(e){let t=Ze.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(r){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(l){return Rp(l,r,t)})}let o=[];for(let r=0,l=e.length;r<l;r++){let u=e[r],c=Qy(u),d=i[c];if(d)o.push(d.promise);else{let h;u.extensions&&u.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?h=s(u):h=Rp(new St,u,t),i[c]={primitive:u,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,r=[];for(let l=0,u=o.length;l<u;l++){let c=o[l].material===void 0?Ny(this.cache):this.getDependency("material",o[l].material);r.push(c)}return r.push(t.loadGeometries(o)),Promise.all(r).then(function(l){let u=l.slice(0,l.length-1),c=l[l.length-1],d=[];for(let f=0,p=c.length;f<p;f++){let A=c[f],m=o[f],_,E=u[f];if(m.mode===bn.TRIANGLES||m.mode===bn.TRIANGLE_STRIP||m.mode===bn.TRIANGLE_FAN||m.mode===void 0)_=s.isSkinnedMesh===!0?new Er(A,E):new lt(A,E),_.isSkinnedMesh===!0&&_.normalizeSkinWeights(),m.mode===bn.TRIANGLE_STRIP?_.geometry=Qc(_.geometry,Hr):m.mode===bn.TRIANGLE_FAN&&(_.geometry=Qc(_.geometry,_o));else if(m.mode===bn.LINES)_=new ca(A,E);else if(m.mode===bn.LINE_STRIP)_=new as(A,E);else if(m.mode===bn.LINE_LOOP)_=new Cr(A,E);else if(m.mode===bn.POINTS)_=new ss(A,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&Hy(_,s),_.name=t.createUniqueName(s.name||"mesh_"+e),ri(_,s),m.extensions&&pa(i,_,m),t.assignFinalMaterial(_),d.push(_)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&pa(i,d[0],s),d[0];let h=new Zt;s.extensions&&pa(i,h,s),t.associations.set(h,{meshes:e});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(fn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new kn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,r=[],l=[];for(let u=0,c=o.length;u<c;u++){let d=o[u];if(d){r.push(d);let h=new Ae;s!==null&&h.fromArray(s.array,u*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new is(r,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],r=[],l=[],u=[],c=[];for(let d=0,h=i.channels.length;d<h;d++){let f=i.channels[d],p=i.samplers[f.sampler],A=f.target,m=A.node,_=i.parameters!==void 0?i.parameters[p.input]:p.input,E=i.parameters!==void 0?i.parameters[p.output]:p.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),r.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",E)),u.push(p),c.push(A))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l),Promise.all(u),Promise.all(c)]).then(function(d){let h=d[0],f=d[1],p=d[2],A=d[3],m=d[4],_=[];for(let E=0,v=h.length;E<v;E++){let x=h[E],R=f[E],T=p[E],w=A[E],B=m[E];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let S=n._createAnimationTracks(x,R,T,w,B);if(S)for(let y=0;y<S.length;y++)_.push(S[y])}return new io(s,void 0,_)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let l=0,u=i.weights.length;l<u;l++)r.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],r=i.children||[];for(let u=0,c=r.length;u<c;u++)o.push(n.getDependency("node",r[u]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(u){let c=u[0],d=u[1],h=u[2];h!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(h,Gy)});for(let f=0,p=d.length;f<p;f++)c.add(d[f]);return c})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",r=[],l=i._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return l&&r.push(l),s.camera!==void 0&&r.push(i.getDependency("camera",s.camera).then(function(u){return i._getNodeRef(i.cameraCache,s.camera,u)})),i._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){r.push(u)}),this.nodeCache[e]=Promise.all(r).then(function(u){let c;if(s.isBone===!0?c=new eo:u.length>1?c=new Zt:u.length===1?c=u[0]:c=new gt,c!==u[0])for(let d=0,h=u.length;d<h;d++)c.add(u[d]);if(s.name&&(c.userData.name=s.name,c.name=o),ri(c,s),s.extensions&&pa(n,c,s),s.matrix!==void 0){let d=new Ae;d.fromArray(s.matrix),c.applyMatrix4(d)}else s.translation!==void 0&&c.position.fromArray(s.translation),s.rotation!==void 0&&c.quaternion.fromArray(s.rotation),s.scale!==void 0&&c.scale.fromArray(s.scale);return i.associations.has(c)||i.associations.set(c,{}),i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Zt;n.name&&(s.name=i.createUniqueName(n.name)),ri(s,n),n.extensions&&pa(t,s,n);let o=n.nodes||[],r=[];for(let l=0,u=o.length;l<u;l++)r.push(i.getDependency("node",o[l]));return Promise.all(r).then(function(l){for(let c=0,d=l.length;c<d;c++)s.add(l[c]);let u=c=>{let d=new Map;for(let[h,f]of i.associations)(h instanceof an||h instanceof wt)&&d.set(h,f);return c.traverse(h=>{let f=i.associations.get(h);f!=null&&d.set(h,f)}),d};return i.associations=u(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],r=e.name?e.name:e.uuid,l=[];zi[s.path]===zi.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(r);let u;switch(zi[s.path]){case zi.weights:u=ni;break;case zi.rotation:u=ii;break;case zi.position:case zi.scale:u=ai;break;default:switch(n.itemSize){case 1:u=ni;break;case 2:case 3:default:u=ai;break}break}let c=i.interpolation!==void 0?Uy[i.interpolation]:Ja,d=this._getArrayFromAccessor(n);for(let h=0,f=l.length;h<f;h++){let p=new u(l[h]+"."+zi[s.path],t.array,d,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=md(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ii?pd:Wr;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Wy(a,e,t){let n=e.attributes,i=new yt;if(n.POSITION!==void 0){let r=t.json.accessors[n.POSITION],l=r.min,u=r.max;if(l!==void 0&&u!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(u[0],u[1],u[2])),r.normalized){let c=md(cs[r.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let r=new C,l=new C;for(let u=0,c=s.length;u<c;u++){let d=s[u];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,p=h.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),h.normalized){let A=md(cs[h.componentType]);l.multiplyScalar(A)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}a.boundingBox=i;let o=new Mt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=o}function Rp(a,e,t){let n=e.attributes,i=[];function s(o,r){return t.getDependency("accessor",o).then(function(l){a.setAttribute(r,l)})}for(let o in n){let r=_d[o]||o.toLowerCase();r in a.attributes||i.push(s(n[o],r))}if(e.indices!==void 0&&!a.index){let o=t.getDependency("accessor",e.indices).then(function(r){a.setIndex(r)});i.push(o)}return ke.workingColorSpace!==Dt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ke.workingColorSpace}" not supported.`),ri(a,e),Wy(a,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ky(a,e.targets,t):a})}var Xr=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:i,msg:s,transfer:o}=this.queue.shift();this.workersResolve[e]=i,this.workers[e].postMessage(s,o)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let i=this._getIdleWorker();i!==-1?(this._initWorker(i),this.workerStatus|=1<<i,this.workersResolve[i]=n,this.workers[i].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var xd=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},_a=class{constructor(e,t,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=i,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t){t===void 0&&(t=0);let n=this._offset,i=0;for(;this._dataView.getUint8(this._offset)!==t&&i<e;)i++,this._offset++;return i<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}},Xb=new Uint8Array([0]),$t=[171,75,84,88,32,50,48,187,13,10,26,10];function Bp(a){return new TextDecoder().decode(a)}function Dp(a){let e=new Uint8Array(a.buffer,a.byteOffset,$t.length);if(e[0]!==$t[0]||e[1]!==$t[1]||e[2]!==$t[2]||e[3]!==$t[3]||e[4]!==$t[4]||e[5]!==$t[5]||e[6]!==$t[6]||e[7]!==$t[7]||e[8]!==$t[8]||e[9]!==$t[9]||e[10]!==$t[10]||e[11]!==$t[11])throw new Error("Missing KTX 2.0 identifier.");let t=new xd,n=17*Uint32Array.BYTES_PER_ELEMENT,i=new _a(a,$t.length,n,!0);t.vkFormat=i._nextUint32(),t.typeSize=i._nextUint32(),t.pixelWidth=i._nextUint32(),t.pixelHeight=i._nextUint32(),t.pixelDepth=i._nextUint32(),t.layerCount=i._nextUint32(),t.faceCount=i._nextUint32();let s=i._nextUint32();t.supercompressionScheme=i._nextUint32();let o=i._nextUint32(),r=i._nextUint32(),l=i._nextUint32(),u=i._nextUint32(),c=i._nextUint64(),d=i._nextUint64(),h=new _a(a,$t.length+n,3*s*8,!0);for(let q=0;q<s;q++)t.levels.push({levelData:new Uint8Array(a.buffer,a.byteOffset+h._nextUint64(),h._nextUint64()),uncompressedByteLength:h._nextUint64()});let f=new _a(a,o,r,!0),p={vendorId:f._skip(4)._nextUint16(),descriptorType:f._nextUint16(),versionNumber:f._nextUint16(),descriptorBlockSize:f._nextUint16(),colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},A=(p.descriptorBlockSize/4-6)/4;for(let q=0;q<A;q++){let k={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&k.channelType?(k.sampleLower=f._nextInt32(),k.sampleUpper=f._nextInt32()):(k.sampleLower=f._nextUint32(),k.sampleUpper=f._nextUint32()),p.samples[q]=k}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(p);let m=new _a(a,l,u,!0);for(;m._offset<u;){let q=m._nextUint32(),k=m._scan(q),ne=Bp(k);if(t.keyValue[ne]=m._nextUint8Array(q-k.byteLength-1),ne.match(/^ktx/i)){let ie=Bp(t.keyValue[ne]);t.keyValue[ne]=ie.substring(0,ie.lastIndexOf("\0"))}m._skip(q%4?4-q%4:0)}if(d<=0)return t;let _=new _a(a,c,d,!0),E=_._nextUint16(),v=_._nextUint16(),x=_._nextUint32(),R=_._nextUint32(),T=_._nextUint32(),w=_._nextUint32(),B=[];for(let q=0;q<s;q++)B.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let S=c+_._offset,y=S+x,I=y+R,N=I+T,U=new Uint8Array(a.buffer,a.byteOffset+S,x),W=new Uint8Array(a.buffer,a.byteOffset+y,R),Z=new Uint8Array(a.buffer,a.byteOffset+I,T),V=new Uint8Array(a.buffer,a.byteOffset+N,w);return t.globalData={endpointCount:E,selectorCount:v,imageDescs:B,endpointsData:U,selectorsData:W,tablesData:Z,extendedData:V},t}var gd,li,yd,vd={env:{emscripten_notify_memory_growth:function(a){yd=new Uint8Array(li.exports.memory.buffer)}}},Kr=class{init(){return gd||(gd=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Lp).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,vd)).then(this._init):WebAssembly.instantiate(Buffer.from(Lp,"base64"),vd).then(this._init),gd)}_init(e){li=e.instance,vd.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!li)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,i=li.exports.malloc(n);yd.set(e,i),t=t||Number(li.exports.ZSTD_findDecompressedSize(i,n));let s=li.exports.malloc(t),o=li.exports.ZSTD_decompress(s,t,i,n),r=yd.slice(s,s+o);return li.exports.free(i),li.exports.free(s),r}},Lp="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ";var Op="display-p3",Pp="display-p3-linear";var Ed=new WeakMap,bd=0,Sd,ui=class a extends Pn{constructor(e){super(e),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Xr,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return this.workerConfig={astcSupported:await e.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await e.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await e.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await e.hasFeatureAsync("texture-compression-bc"),bptcSupported:await e.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await e.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-bc"),bptcSupported:e.hasFeature("texture-compression-bptc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let e=new si(this.manager);e.setPath(this.transcoderPath),e.setWithCredentials(this.withCredentials);let t=e.loadAsync("basis_transcoder.js"),n=new si(this.manager);n.setPath(this.transcoderPath),n.setResponseType("arraybuffer"),n.setWithCredentials(this.withCredentials);let i=n.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([t,i]).then(([s,o])=>{let r=a.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(a.EngineFormat),"let _EngineType = "+JSON.stringify(a.EngineType),"let _TranscoderFormat = "+JSON.stringify(a.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(a.BasisFormat),"/* basis_transcoder.js */",s,"/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),c=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:c},[c]),u})}),bd>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),bd++}return this.transcoderPending}load(e,t,n,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let s=new si(this.manager);s.setResponseType("arraybuffer"),s.setWithCredentials(this.withCredentials),s.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Ed.has(e))return Ed.get(e).promise.then(t).catch(n);this._createTexture(e).then(i=>t?t(i):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:i,data:{faces:s,width:o,height:r,format:l,type:u,dfdFlags:c}}=e;if(n==="error")return Promise.reject(i);let d;if(t.faceCount===6)d=new Rr(s,l,u);else{let h=s[0].mipmaps;d=t.layerCount>1?new wr(h,o,r,t.layerCount,l,u):new da(h,o,r,l,u)}return d.minFilter=s[0].mipmaps.length===1?pt:Kt,d.magFilter=pt,d.generateMipmaps=!1,d.needsUpdate=!0,d.colorSpace=Zp(t),d.premultiplyAlpha=!!(c&1),d}async _createTexture(e,t={}){let n=Dp(new Uint8Array(e)),i=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||i&&!this.workerConfig.astcHDRSupported))return $y(n);let o=t,r=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:o},[e])).then(l=>this._createTextureFrom(l.data,n));return Ed.set(e,{promise:r}),r}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),bd--,this}};ui.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};ui.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};ui.EngineFormat={RGBAFormat:_t,RGBA_ASTC_4x4_Format:Ka,RGB_BPTC_UNSIGNED_Format:Xs,RGBA_BPTC_Format:ka,RGBA_ETC2_EAC_Format:Ws,RGBA_PVRTC_4BPPV1_Format:Qs,RGBA_S3TC_DXT5_Format:Na,RGB_ETC1_Format:Vs,RGB_ETC2_Format:Gs,RGB_PVRTC_4BPPV1_Format:Hs,RGBA_S3TC_DXT1_Format:Ua};ui.EngineType={UnsignedByteType:xt,HalfFloatType:Yt,FloatType:Ot};ui.BasisWorker=function(){let a,e,t,n=_EngineFormat,i=_EngineType,s=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(p){let A=p.data;switch(A.type){case"init":a=A.config,r(A.transcoderBinary);break;case"transcode":e.then(()=>{try{let{faces:m,buffers:_,width:E,height:v,hasAlpha:x,format:R,type:T,dfdFlags:w}=l(A.buffer);self.postMessage({type:"transcode",id:A.id,data:{faces:m,width:E,height:v,hasAlpha:x,format:R,type:T,dfdFlags:w}},_)}catch(m){console.error(m),self.postMessage({type:"error",id:A.id,error:m.message})}});break}});function r(p){e=new Promise(A=>{t={wasmBinary:p,onRuntimeInitialized:A},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(p){let A=new t.KTX2File(new Uint8Array(p));function m(){A.close(),A.delete()}if(!A.isValid())throw m(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let _;if(A.isUASTC())_=o.UASTC;else if(A.isETC1S())_=o.ETC1S;else if(A.isHDR())_=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let E=A.getWidth(),v=A.getHeight(),x=A.getLayers()||1,R=A.getLevels(),T=A.getFaces(),w=A.getHasAlpha(),B=A.getDFDFlags(),{transcoderFormat:S,engineFormat:y,engineType:I}=d(_,E,v,w);if(!E||!v||!R)throw m(),new Error("THREE.KTX2Loader:	Invalid texture");if(!A.startTranscoding())throw m(),new Error("THREE.KTX2Loader: .startTranscoding failed");let N=[],U=[];for(let W=0;W<T;W++){let Z=[];for(let V=0;V<R;V++){let q=[],k,ne;for(let _e=0;_e<x;_e++){let Be=A.getImageLevelInfo(V,_e,W);W===0&&V===0&&_e===0&&(Be.origWidth%4!==0||Be.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),R>1?(k=Be.origWidth,ne=Be.origHeight):(k=Be.width,ne=Be.height);let X=new Uint8Array(A.getImageTranscodedSizeInBytes(V,_e,0,S)),z=A.transcodeImage(X,V,_e,W,S,0,-1,-1);if(I===i.HalfFloatType&&(X=new Uint16Array(X.buffer,X.byteOffset,X.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!z)throw m(),new Error("THREE.KTX2Loader: .transcodeImage failed.");q.push(X)}let ie=f(q);Z.push({data:ie,width:k,height:ne}),U.push(ie.buffer)}N.push({mipmaps:Z,width:E,height:v,format:y,type:I})}return m(),{faces:N,buffers:U,width:E,height:v,hasAlpha:w,dfdFlags:B,format:y,type:I}}let u=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[s.ASTC_4x4,s.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.BC7_M5,s.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.BC1,s.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.ETC1,s.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.PVRTC1_4_RGB,s.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[s.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.RGBA32,s.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[s.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],c={[o.ETC1S]:u.filter(p=>p.basisFormat.includes(o.ETC1S)).sort((p,A)=>p.priorityUASTC-A.priorityUASTC),[o.UASTC]:u.filter(p=>p.basisFormat.includes(o.UASTC)).sort((p,A)=>p.priorityUASTC-A.priorityUASTC),[o.UASTC_HDR]:u.filter(p=>p.basisFormat.includes(o.UASTC_HDR)).sort((p,A)=>p.priorityHDR-A.priorityHDR)};function d(p,A,m,_){let E=c[p];for(let v=0;v<E.length;v++){let x=E[v];if(x.if&&!a[x.if]||!x.basisFormat.includes(p)||_&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(h(A)&&h(m)))continue;let R=x.transcoderFormat[_?1:0],T=x.engineFormat[_?1:0],w=x.engineType[0];return{transcoderFormat:R,engineFormat:T,engineType:w}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function h(p){return p<=2?!0:(p&p-1)===0&&p!==0}function f(p){if(p.length===1)return p[0];let A=0;for(let E=0;E<p.length;E++){let v=p[E];A+=v.byteLength}let m=new Uint8Array(A),_=0;for(let E=0;E<p.length;E++){let v=p[E];m.set(v,_),_+=v.byteLength}return m}};var Zy=new Set([_t,Pi,oi]),Td={109:_t,97:_t,37:_t,43:_t,103:Pi,83:Pi,16:Pi,22:Pi,100:oi,76:oi,15:oi,9:oi,1000066e3:Ka,166:qa,165:qa},Md={109:Ot,97:Yt,37:xt,43:xt,103:Ot,83:Yt,16:xt,22:xt,100:Ot,76:Yt,15:xt,9:xt,1000066e3:Yt,166:xt,165:xt};async function $y(a){let{vkFormat:e}=a;if(Td[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let t;a.supercompressionScheme===2&&(Sd||(Sd=new Promise(async s=>{let o=new Kr;await o.init(),s(o)})),t=await Sd);let n=[];for(let s=0;s<a.levels.length;s++){let o=Math.max(1,a.pixelWidth>>s),r=Math.max(1,a.pixelHeight>>s),l=a.pixelDepth?Math.max(1,a.pixelDepth>>s):0,u=a.levels[s],c;if(a.supercompressionScheme===0)c=u.levelData;else if(a.supercompressionScheme===2)c=t.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;Md[e]===Ot?d=new Float32Array(c.buffer,c.byteOffset,c.byteLength/Float32Array.BYTES_PER_ELEMENT):Md[e]===Yt?d=new Uint16Array(c.buffer,c.byteOffset,c.byteLength/Uint16Array.BYTES_PER_ELEMENT):d=c,n.push({data:d,width:o,height:r,depth:l})}let i;if(Zy.has(Td[e]))i=a.pixelDepth===0?new Nt(n[0].data,a.pixelWidth,a.pixelHeight):new qs(n[0].data,a.pixelWidth,a.pixelHeight,a.pixelDepth);else{if(a.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");i=new da(n,a.pixelWidth,a.pixelHeight)}return i.mipmaps=n,i.type=Md[e],i.format=Td[e],i.colorSpace=Zp(a),i.needsUpdate=!0,Promise.resolve(i)}function Zp(a){let e=a.dataFormatDescriptor[0];return e.colorPrimaries===1?e.transferFunction===2?Xe:Dt:e.colorPrimaries===10?e.transferFunction===2?Op:Pp:e.colorPrimaries===0?Ye:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),Ye)}var $p={type:"change"},Rd={type:"start"},t_={type:"end"},qr=new Mi,e_=new Bn,e3=Math.cos(70*fn.DEG2RAD),Ft=new C,sn=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wd=1e-6,Yr=class extends Ur{constructor(e,t=null){super(e,t),this.state=st.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ha.ROTATE,MIDDLE:ha.DOLLY,RIGHT:ha.PAN},this.touches={ONE:fa.ROTATE,TWO:fa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Je,this._lastTargetPosition=new C,this._quat=new Je().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new so,this._sphericalDelta=new so,this._scale=1,this._panOffset=new C,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new C,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=n3.bind(this),this._onPointerDown=t3.bind(this),this._onPointerUp=i3.bind(this),this._onContextMenu=c3.bind(this),this._onMouseWheel=o3.bind(this),this._onKeyDown=r3.bind(this),this._onTouchStart=l3.bind(this),this._onTouchMove=u3.bind(this),this._onMouseDown=a3.bind(this),this._onMouseMove=s3.bind(this),this._interceptControlDown=d3.bind(this),this._interceptControlUp=h3.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($p),this.update(),this.state=st.NONE}update(e=null){let t=this.object.position;Ft.copy(t).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=sn:n>Math.PI&&(n-=sn),i<-Math.PI?i+=sn:i>Math.PI&&(i-=sn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let r=Ft.length();o=this._clampDistance(r*this._scale);let l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let r=new C(this._mouse.x,this._mouse.y,0);r.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let u=new C(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(r),this.object.updateMatrixWorld(),o=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(qr.origin.copy(this.object.position),qr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qr.direction))<e3?this.object.lookAt(this.target):(e_.setFromNormalAndCoplanarPoint(this.object.up,this.target),qr.intersectPlane(e_,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wd||this._lastTargetPosition.distanceToSquared(this.target)>wd?(this.dispatchEvent($p),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?sn/60*this.autoRotateSpeed*e:sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ft.setFromMatrixColumn(t,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,t){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(t,1):(Ft.setFromMatrixColumn(t,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ft.copy(i).sub(this.target);let s=Ft.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,o=n.width,r=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(s/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function t3(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function n3(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function i3(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(t_),this.state=st.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function a3(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ha.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=st.DOLLY;break;case ha.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=st.ROTATE}break;case ha.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Rd)}function s3(a){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function o3(a){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(a.preventDefault(),this.dispatchEvent(Rd),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(t_))}function r3(a){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(a)}function l3(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case fa.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=st.TOUCH_ROTATE;break;case fa.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case fa.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=st.TOUCH_DOLLY_PAN;break;case fa.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Rd)}function u3(a){switch(this._trackPointer(a),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=st.NONE}}function c3(a){this.enabled!==!1&&a.preventDefault()}function d3(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function h3(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var n_=[1,0,1,0],i_={SCSch011KahDcAAvatar:[.5,.5,.5,.5],SCSch011KahSkCAvatar:[.5,.5,.5,.5],SCSch012KozDcAAvatar:[.5,.5,.5,.5],SCSch012KozTsBAvatar:[1,0,0,1],SCSch013TsuLlAAvatar:[.5,.5,.5,.5],SCSch013TsuOsAAvatar:[.5,.5,.5,.5],SCSch013TsuTsAAvatar:[1,0,0,1],SCSch013TsuTsBAvatar:[1,0,0,1],SCSch014SayLjAAvatar:[.5,.5,.5,.5],SCSch014SayLlAAvatar:[.5,.5,.5,.5],SCSch014SayTsBAvatar:[1,0,0,1],SCSch014SayYuAAvatar:[.5,.5,.5,.5],SCSch015RurLhAAvatar:[.5,.5,.5,.5],SCSch015RurTsBAvatar:[.5,.5,.5,.5],SCSch015RurYuAAvatar:[.5,.5,.5,.5],SCSch016MegLhAAvatar:[.5,.5,.5,.5],SCSch018GinLkBAvatar:[.5,.5,.5,.5]};var Lt=(a,e)=>[a[3]*e[0]+a[0]*e[3]+a[1]*e[2]-a[2]*e[1],a[3]*e[1]-a[0]*e[2]+a[1]*e[3]+a[2]*e[0],a[3]*e[2]+a[0]*e[1]-a[1]*e[0]+a[2]*e[3],a[3]*e[3]-a[0]*e[0]-a[1]*e[1]-a[2]*e[2]],Fi=a=>[-a[0],-a[1],-a[2],a[3]],ma=a=>{let e=Math.hypot(a[0],a[1],a[2],a[3])||1;return[a[0]/e,a[1]/e,a[2]/e,a[3]/e]},Qt=(a,e)=>{let t=Lt(Lt(a,[e[0],e[1],e[2],0]),Fi(a));return[t[0],t[1],t[2]]};function Zr(a,e,t){let n=a[0]*e[0]+a[1]*e[1]+a[2]*e[2]+a[3]*e[3],i=n<0?-1:1;if(n*=i,n>.9995)return ma([a[0]+(i*e[0]-a[0])*t,a[1]+(i*e[1]-a[1])*t,a[2]+(i*e[2]-a[2])*t,a[3]+(i*e[3]-a[3])*t]);let s=Math.acos(n),o=Math.sin((1-t)*s)/Math.sin(s),r=i*Math.sin(t*s)/Math.sin(s);return[a[0]*o+e[0]*r,a[1]*o+e[1]*r,a[2]*o+e[2]*r,a[3]*o+e[3]*r]}var Sn=a=>[-a[0],a[1],a[2]],go=a=>[a[0],-a[1],-a[2],a[3]];function f3(a,e,t){let n=a[0],i=a[1],s=a[2],o=e[0],r=e[1],l=e[2],u=t[0],c=t[1],d=t[2],h=n+r+d;if(h>0){let p=Math.sqrt(h+1)*2;return ma([(l-c)/p,(u-s)/p,(i-o)/p,.25*p])}if(n>=r&&n>=d){let p=Math.sqrt(1+n-r-d)*2;return ma([.25*p,(o+i)/p,(u+s)/p,(l-c)/p])}if(r>=d){let p=Math.sqrt(1+r-n-d)*2;return ma([(o+i)/p,.25*p,(c+l)/p,(u-s)/p])}let f=Math.sqrt(1+d-n-r)*2;return ma([(u+s)/f,(c+l)/f,.25*f,(i-o)/f])}var Jr=(a,e)=>[a[0]-e[0],a[1]-e[1],a[2]-e[2]],Ao=(a,e)=>[a[0]+e[0],a[1]+e[1],a[2]+e[2]],Id=(a,e)=>[a[0]*e,a[1]*e,a[2]*e],xo=(a,e)=>[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]],a_=a=>Id(a,1/(Math.hypot(a[0],a[1],a[2])||1)),p3={Hips:{Hips:2/3,Spine:1/3},Spine:{Spine:.5,Chest:.5},Chest:{Chest:.5,UpperChest:.5},UpperChest:{UpperChest:.25,Neck:.25,LeftShoulder:.25,RightShoulder:.25},Neck:{Neck:.5,Head:.5},Head:{Head:1},...Object.fromEntries(["Left","Right"].flatMap(a=>[[`${a}UpperLeg`,{[`${a}UpperLeg`]:.5,[`${a}LowerLeg`]:.5}],[`${a}LowerLeg`,{[`${a}LowerLeg`]:.5,[`${a}Foot`]:.5}],[`${a}Foot`,{[`${a}Foot`]:1}],[`${a}Toes`,{[`${a}Toes`]:1}],[`${a}Shoulder`,{[`${a}Shoulder`]:.5,[`${a}UpperArm`]:.5}],[`${a}UpperArm`,{[`${a}UpperArm`]:.5,[`${a}LowerArm`]:.5}],[`${a}LowerArm`,{[a==="Left"?`${a}UpperArm`:`${a}LowerArm`]:.5,[`${a}Hand`]:.5}],[`${a}Hand`,{[`${a}Hand`]:1}]]))},_3=new Set([27,35]),m3=["Left","Right"].flatMap(a=>[[`${a}UpperArm`,`${a}LowerArm`,0],[`${a}LowerArm`,`${a}Hand`,1],[`${a}UpperLeg`,`${a}LowerLeg`,2],[`${a}LowerLeg`,`${a}Foot`,3]]),jr=class{av;driven=[];twist=[];zeroed;hipsAncestors;massBones=[];constructor(e,t=!0){this.av=e;let n=new Map;e.muscles.forEach((s,o)=>{if(!s)return;let[r,l]=s,u=_3.has(o)?1:l;e.nodes[r].axes<0||(n.has(r)||n.set(r,[]),n.get(r).push([o,u]))}),this.driven=[...n.entries()].map(([s,o])=>({node:s,chans:o}));let i=e.twist??(e.avatar?i_[e.avatar]:void 0)??n_;for(let[s,o,r]of t?m3:[]){let l=e.bones[s],u=e.bones[o];if(l===void 0||u===void 0||i[r]>=1||e.nodes[l].axes<0)continue;let c=n.get(l)?.find(([,d])=>d===0)?.[0];c!==void 0&&this.twist.push({b:l,c:u,pass:1-i[r],axis:Qt(e.axes[e.nodes[l].axes].post,[1,0,0]),muscle:c})}this.zeroed=new Set([e.hips]);for(let s=e.nodes[e.hips].parent;s>=0;s=e.nodes[s].parent)this.zeroed.add(s);this.hipsAncestors=new Set([...this.zeroed].filter(s=>s!==e.hips));for(let[s,o]of Object.entries(e.bones)){let r=e.mass[s]??0;if(r<=0)continue;let l=Object.entries(p3[s]??{[s]:1}).filter(([c])=>e.bones[c]!==void 0),u=l.reduce((c,[,d])=>c+d,0);this.massBones.push({m:r,ends:l.length?l.map(([c,d])=>[e.bones[c],d/u]):[[o,1]]})}}roll(e,t){let n=this.av.axes[e];return(t>=0?t*n.max[0]:-t*n.min[0])*n.sgn[0]}unproject(e,t){let n=this.av.axes[e],i=[0,1,2].map(u=>{let c=t[u]>=0?t[u]*n.max[u]:-t[u]*n.min[u];return Math.tan(.5*c*n.sgn[u])}),[s,o,r]=i,l=ma([s,o+s*r,r-s*o,1]);return ma(Lt(Lt(n.pre,l),Fi(n.post)))}solve(e,t,n){let i=this.av,s=i.nodes.length,o=i.nodes.map(R=>R.r);for(let{node:R,chans:T}of this.driven){let w=[0,0,0];for(let[B,S]of T)w[S]=e[B];o[R]=this.unproject(i.nodes[R].axes,w)}for(let{b:R,c:T,pass:w,axis:B,muscle:S}of this.twist){let y=.5*w*this.roll(i.nodes[R].axes,e[S]),I=Math.sin(y),N=[B[0]*I,B[1]*I,B[2]*I,Math.cos(y)];o[R]=Lt(o[R],Fi(N)),o[T]=Lt(N,o[T])}let r=new Array(s),l=new Array(s);for(let R=0;R<s;R++){let T=i.nodes[R],w=this.zeroed.has(R),B=w?[0,0,0]:T.t,S=w?[0,0,0,1]:o[R];T.parent<0?(r[R]=B,l[R]=S):(r[R]=Ao(r[T.parent],Qt(l[T.parent],B)),l[R]=Lt(l[T.parent],S))}let u=0,c=0,d=0,h=0;for(let{m:R,ends:T}of this.massBones){for(let[w,B]of T){let S=r[w],y=R*B;u+=S[0]*y,c+=S[1]*y,d+=S[2]*y}h+=R}let f=[u/h,c/h,d/h],p=i.bones,A=Jr(Id(Ao(r[p.LeftUpperArm],r[p.RightUpperArm]),.5),Id(Ao(r[p.LeftUpperLeg],r[p.RightUpperLeg]),.5)),m=Ao(Jr(r[p.RightUpperLeg],r[p.LeftUpperLeg]),Jr(r[p.RightUpperArm],r[p.LeftUpperArm])),_=a_(A),E=a_(xo(m,_));m=xo(_,E);let v=f3(m,_,E),x=Lt(n,Fi(v));return o[i.hips]=x,{localR:o,hipsT:Jr(t,Qt(x,f))}}globalPositions(e){let t=this.av,n=new Array(t.nodes.length),i=new Array(t.nodes.length);for(let s=0;s<t.nodes.length;s++){let o=t.nodes[s],r=o.t,l=e.localR[s];s===t.hips?r=e.hipsT:this.zeroed.has(s)&&(r=[0,0,0],l=[0,0,0,1]),o.parent<0?(n[s]=r,i[s]=l):(n[s]=Ao(n[o.parent],Qt(i[o.parent],r)),i[s]=Lt(i[o.parent],l))}return n}};var s_=[["swing","LArm","LArmBendHalf",.5,3,0,0,0],["twist","LArm","LArmRoll",-1,0,0,0,0],["twist","LArm","LArmRollHalf",-.5,0,0,0,0],["swing","LForeArm","LForeArmBendHalf",.5,3,0,0,0],["swing","LHand","LHandBendHalf",.5,3,0,0,0],["twist","LHand","LHandRoll",.75,0,0,0,0],["twist","LHand","LHandRollHalf",.25,0,0,0,0],["swing","LUpLeg","LUpLegBendHalf",.5,2,0,0,0],["twist","LUpLeg","LUpLegRoll",-1,0,0,0,0],["twist","LUpLeg","LUpLegRollHalf",-.5,0,0,0,0],["swing","LLeg","LLegBendHalf",.5,2,0,0,0],["swing","LLeg","LLegSlide",.02,2,0,0,0],["swing","RArm","RArmBendHalf",.5,3,0,0,0],["twist","RArm","RArmRoll",-1,0,0,0,0],["twist","RArm","RArmRollHalf",-.5,0,0,0,0],["swing","RForeArm","RForeArmBendHalf",.5,3,0,0,0],["swing","RHand","RHandBendHalf",.5,3,0,0,0],["twist","RHand","RHandRoll",.75,0,0,0,0],["twist","RHand","RHandRollHalf",.25,0,0,0,0],["swing","RUpLeg","RUpLegBendHalf",.5,2,0,0,0],["twist","RUpLeg","RUpLegRoll",-1,0,0,0,0],["twist","RUpLeg","RUpLegRollHalf",-.5,2,0,0,0],["swing","RLeg","RLegBendHalf",.5,2,0,0,0],["swing","RLeg","RLegSlide",.02,2,0,0,0],["twist","LHand","LHandRollHalf2",.9,2,0,0,0],["move","LForeArm","LHandElbowSub1",-.05,3,1,-90,90],["move","LForeArm","LHandElbowSub2",.05,3,1,-90,90],["twist","RHand","RHandRollHalf2",.9,3,2,-90,90],["move","RForeArm","RHandElbowSub1",-.05,3,1,-90,90],["move","RForeArm","RHandElbowSub2",.05,3,1,-90,90],["move","LUpLeg","LUpLegSub",.1,3,1,-90,0],["move","LUpLeg","LUpLegSuboffset",-.1,2,1,-90,90],["move","LUpLeg","LUpLegSideSub",-.05,3,2,-90,90],["move","LUpLeg","LUpLegSideSuboffset",-.05,1,2,-90,90],["move","LLeg","LKneeSub",.1,3,1,-90,90],["move","LLeg","LKneeSuboffset",.1,2,1,-90,90],["move","RUpLeg","RUpLegSub",.1,3,1,-90,0],["move","RUpLeg","RUpLegSuboffset",-.1,2,1,-90,90],["move","RUpLeg","RUpLegSideSub",.05,3,2,-90,90],["move","RUpLeg","RUpLegSideSuboffset",-.05,1,2,-90,90],["move","RLeg","RKneeSub",.1,3,1,-90,90],["move","RLeg","RKneeSuboffset",.1,2,1,-90,90]];var vo=(a,e)=>[a[3]*e[0]+a[0]*e[3]+a[1]*e[2]-a[2]*e[1],a[3]*e[1]-a[0]*e[2]+a[1]*e[3]+a[2]*e[0],a[3]*e[2]+a[0]*e[1]-a[1]*e[0]+a[2]*e[3],a[3]*e[3]-a[0]*e[0]-a[1]*e[1]-a[2]*e[2]],nl=a=>[-a[0],-a[1],-a[2],a[3]],tl=(a,e)=>{let t=vo(vo(a,[e[0],e[1],e[2],0]),nl(a));return[t[0],t[1],t[2]]},el=[0,0,0,1],Dd=[1,0,0],A3={1:[0,0,1],2:[0,1,0],3:[1,0,0]};function o_(a,e,t){let n=a[0]*e[0]+a[1]*e[1]+a[2]*e[2]+a[3]*e[3],i=1;n<0&&([n,i]=[-n,-1]);let s=Math.acos(Math.min(1,n));if(s<1e-6)return a.map((l,u)=>l+(i*e[u]-l)*t);let o=Math.sin((1-t)*s)/Math.sin(s),r=i*Math.sin(t*s)/Math.sin(s);return a.map((l,u)=>l*o+e[u]*r)}function r_(a,e){let t=a[0]*e[0]+a[1]*e[1]+a[2]*e[2],n=[e[0]*t,e[1]*t,e[2]*t,a[3]],i=Math.hypot(...n);return n=i>1e-12?n.map(s=>s/i):el,[vo(a,nl(n)),n]}function Bd(a){let[e,t,n,i]=a,s=180/Math.PI,o=Math.asin(Math.max(-1,Math.min(1,2*(i*e-t*n))))*s,r=Math.atan2(2*(i*t+e*n),1-2*(e*e+t*t))*s,l=Math.atan2(2*(i*n+e*t),1-2*(e*e+n*n))*s;return[o,r,l].map(u=>(u%360+360)%360)}function x3(a){return a.initInv=nl(a.initMain),a.twistAxis=tl(a.initMain,Dd),a.initEuler=Bd(a.initMain),a}function g3(a,e){let[t,,,n,i,s,o,r]=a.def;if(t==="move"){let d=s===1?2:s===2?1:0,h=Bd(e)[d]-(a.initEuler??Bd(a.initMain))[d];h-=Math.floor(h/360)*360,h>180&&(h-=360),h=Math.min(Math.max(h,o),r),r<0&&(h-=r),o>0&&(h-=o);let f=A3[i]??[0,0,0],p=n/180*h;return{position:[a.initPos[0]+f[0]*p,a.initPos[1]+f[1]*p,a.initPos[2]+f[2]*p]}}let l=a.initInv??nl(a.initMain),u=vo(e,l);if(t==="twist"){let[,d]=r_(u,a.twistAxis??tl(a.initMain,Dd)),h=Math.hypot(d[0],d[1],d[2]);if(h<1e-9)return{rotation:el};let f=2*Math.atan2(h,d[3]),p=tl(l,[d[0]/h,d[1]/h,d[2]/h]),A=Math.sin(f/2);return{rotation:o_(el,[p[0]*A,p[1]*A,p[2]*A,Math.cos(f/2)],n)}}let[c]=r_(o_(el,u,n),a.mainRight);return{rotation:vo(c,a.initSub)}}var $r=a=>[a.x,-a.y,-a.z,a.w],v3=a=>[-a.x,a.y,a.z],l_="subBoneRest";function il(a){let e=a.userData[l_];if(!e){e=[];let n=null;if(a.traverse(i=>{n===null&&i.name.endsWith("_LArmRoll")&&(n=i.name.slice(0,-8))}),n!==null){a.updateMatrixWorld(!0);let i=a.getWorldQuaternion(new Je).invert(),s=new Je;for(let o of s_){let r=a.getObjectByName(n+o[1]),l=a.getObjectByName(n+o[2]);!r||!l||(r.getWorldQuaternion(s).premultiply(i),e.push({input:r.name,output:l.name,rest:{def:o,initMain:$r(r.quaternion),initSub:$r(l.quaternion),initPos:v3(l.position),mainRight:tl($r(s),Dd)}}))}}a.userData[l_]=e}let t=e.flatMap(({input:n,output:i,rest:s})=>{let o=a.getObjectByName(n),r=a.getObjectByName(i);return o&&r?[{rest:x3({...s}),input:o,output:r}]:[]});return t.length?()=>{for(let{rest:n,input:i,output:s}of t){let o=g3(n,$r(i.quaternion));o.rotation&&s.quaternion.set(o.rotation[0],-o.rotation[1],-o.rotation[2],o.rotation[3]),o.position&&s.position.set(-o.position[0],o.position[1],o.position[2])}}:null}var Hn=95;function y3(a){let e=new DataView(a),t=String.fromCharCode(e.getUint8(0),e.getUint8(1),e.getUint8(2),e.getUint8(3));if(t!=="LLM1")throw new Error(`not a motion chunk (${t})`);let n=e.getUint16(6,!0),i=16,s=new Map;for(let o=0;o<n;o++){let r=e.getUint16(i,!0),l=e.getUint32(i+4,!0);i+=8;let u=new Float32Array(a,i,l);i+=l*4;let c=new Float32Array(a,i,l*3);i+=l*12;let d=new Float32Array(a,i,l*4);i+=l*16;let h=new Int16Array(a,i,l*Hn);i+=l*Hn*2,i=i+3&-4,s.set(r,b3({times:u,pos:c,rot:d,muscles:h}))}return s}var E3=1e-4;function b3(a){let e=a.times.length,t=E3,n=o=>Math.abs(a.rot[o*4])<t&&Math.abs(a.rot[o*4+1])<t&&Math.abs(a.rot[o*4+2])<t&&Math.abs(Math.abs(a.rot[o*4+3])-1)<t,i=[];for(let o=0;o<e;o++)n(o)||i.push(o);if(i.length===e)return a;let s=(o,r,l)=>{let u=l(i.length*r);return i.forEach((c,d)=>u.set(o.subarray(c*r,c*r+r),d*r)),u};return{times:s(a.times,1,o=>new Float32Array(o)),pos:s(a.pos,3,o=>new Float32Array(o)),rot:s(a.rot,4,o=>new Float32Array(o)),muscles:s(a.muscles,Hn,o=>new Int16Array(o))}}var Ld=.5,S3=8;function u_(a,e){let{times:t,pos:n}=a,i=t.length;if(i===0||e<t[0]-.2||e>t[i-1]+.2)return null;let s=0,o=i-1;for(;o-s>1;){let f=s+o>>1;t[f]<=e?s=f:o=f}let r=t[s],l=t[o];if(o===s||l<=r)return[s,o,0,!1];let u=n[o*3]-n[s*3],c=n[o*3+1]-n[s*3+1],d=n[o*3+2]-n[s*3+2],h=S3*(l-r);return l-r>Ld||u*u+c*c+d*d>h*h?[s,o,e<l?0:1,!1]:[s,o,Math.min(1,Math.max(0,(e-r)/(l-r))),!0]}function T3(a,e,t){let n=u_(a,e);if(!n)return!1;let[i,s,o]=n;for(let r=0;r<3;r++)t[r]=a.pos[i*3+r]+(a.pos[s*3+r]-a.pos[i*3+r])*o;return!0}function M3(a,e,t){let n=u_(a,e);if(!n)return null;let[i,s,o,r]=n,l=(A,m)=>a.pos[A*3+m],u=[0,1,2].map(A=>l(i,A)+(l(s,A)-l(i,A))*o),c=A=>[a.rot[A*4],a.rot[A*4+1],a.rot[A*4+2],a.rot[A*4+3]],d=Zr(c(i),c(s),o),h=t??new Float32Array(Hn),f=i*Hn,p=s*Hn;for(let A=0;A<Hn;A++)h[A]=(a.muscles[f+A]+(a.muscles[p+A]-a.muscles[f+A])*o)/1e3;return{pos:u,rot:d,muscles:h,blend:r}}var al=class{constructor(e,t){this.index=t;this.have=new Set(t.chunks.map(n=>Math.round(n.start/t.chunkSeconds))),this.chunks=new pi("motion",n=>{let i=t.chunks.find(s=>Math.round(s.start/t.chunkSeconds)===n);return i?`${e}/${i.file}`:null},y3,!1)}chunks;have;get version(){return this.chunks.version}chunkAt(e){return Math.max(0,Math.floor(e/this.index.chunkSeconds))}prefetch(e){this.chunks.prefetch(this.chunkAt(e))}sample(e,t,n){let i=this.chunkAt(t);for(let s of[i,i-1,i+1]){let o=this.chunks.get(s)?.get(e);if(o){let r=M3(o,t,n);if(r)return r}}return null}samplePosition(e,t,n){let i=this.chunkAt(t);for(let s of[i,i-1,i+1]){let o=this.chunks.get(s)?.get(e);if(o&&T3(o,t,n))return!0}return!1}isReady(e){let t=this.chunkAt(e);return this.chunks.has(t)||!this.have.has(t)}stats(){return this.chunks.stats()}};var C3={lip_a:0,lip_i:1,lip_u:2,lip_e:3,lip_o:4,lip_close:5},c_=[0,0,0,0,0,1],Od={tsuzuri:{3:"expression_laugh"}},w3={key:"expression_normal",blink:!0};function R3(a){let e=new DataView(a),t=e.getUint16(6,!0),n=8,i=new Map;for(let s=0;s<t;s++){let o=e.getUint16(n,!0),r=e.getUint32(n+4,!0);n+=8;let l=new Float32Array(a,n,r);n+=r*4;let u=new Uint8Array(a,n,r*6);n+=r*6,n=n+3&-4,i.set(o,{times:l,values:u})}return i}var sl=class{constructor(e,t){this.chunkSeconds=t;this.chunks=new pi("lip",n=>n<12||n>15?null:`${e}/lip/chunk_${String(n).padStart(4,"0")}.bin`,R3)}chunks;get version(){return this.chunks.version}prefetch(e){this.chunks.prefetch(Math.floor(e/this.chunkSeconds))}stats(){return this.chunks.stats()}sample(e,t){let n=this.chunks.get(Math.floor(t/this.chunkSeconds))?.get(e);if(!n||n.times.length===0)return c_;let i=0,s=n.times.length-1;for(t<=n.times[0]&&(s=0);s-i>1;){let u=i+s>>1;n.times[u]<=t?i=u:s=u}let o=n.times[s]-n.times[i],r=o>0&&o<.2?Math.min(1,Math.max(0,(t-n.times[i])/o)):0,l=[0,0,0,0,0,0];for(let u=0;u<6;u++)l[u]=(n.values[i*6+u]*(1-r)+n.values[s*6+u]*r)/255;return l}};function d_(a,e){if(!a||a.t.length===0||e<a.t[0])return{next:0,last:0,w:1};let t=0,n=a.t.length-1;for(;n-t>1;){let o=t+n>>1;a.t[o]<=e?t=o:n=o}a.t[n]<=e&&(t=n);let i=a.w[t],s=t+1;if(s<a.t.length&&a.next[s]===a.next[t]&&a.last[s]===a.last[t]&&a.t[s]-a.t[t]<1){let o=(e-a.t[t])/(a.t[s]-a.t[t]);i=a.w[t]+(a.w[s]-a.w[t])*Math.min(1,Math.max(0,o))}return{next:a.next[t],last:a.last[t],w:Math.min(1,Math.max(0,i))}}function h_(a,e){let t=s=>{let o=(Math.imul(s^a*2654435761,2246822507)^s>>>13)>>>0;return o=Math.imul(o^o>>>16,3266489909)>>>0,(o^o>>>16)/4294967296},i=Math.floor(e/4);for(let s of[i,i-1]){let o=s*4+t(s)*3.7,r=e-o;if(r>=0&&r<.2)return r<.1?r/.1:1-(r-.1)/.1}return 0}var ol=class{constructor(e,t){this.face=e;t.traverse(s=>{let o=s;if(!(!o.isMesh||!o.morphTargetDictionary||!o.morphTargetInfluences))for(let[r,l]of Object.entries(o.morphTargetDictionary))this.targets.has(r)||this.targets.set(r,[]),this.targets.get(r).push([o,l])});for(let s of Object.values(e.mouth))for(let o of s.clips)for(let r of Object.keys(o))this.mouthShapes.add(r);let n=new Set(this.mouthShapes);for(let s of Object.values(e.face))for(let o of[s.open,s.blink??{}])for(let r of Object.keys(o))n.add(r);for(let s of n)for(let o of this.targets.get(s)??[])this.touched.push(o);let i=s=>e.expressions.find(o=>o.enable&&o.key===s)?.ableBlink??!0;this.slots=[];for(let s of e.expressions){let o=s.enable?s.key:Od[e.character]?.[s.index]??"expression_normal";e.face[o]||(o="expression_normal"),this.slots[s.index]={key:o,blink:s.enable&&o===s.key?s.ableBlink:i(o)}}}targets=new Map;mouthShapes=new Set;touched=[];slots;get hasMorphs(){return this.targets.size>0}slot(e){return this.slots[e]??w3}rest(){this.apply({next:-1,last:-1,w:1},c_,0)}apply(e,t,n){let i=new Map,s=(u,c)=>i.set(u,(i.get(u)??0)+c);s(this.slot(e.next).key,e.w),e.w<1&&s(this.slot(e.last).key,1-e.w);let o=this.slot(e.w>=.5?e.next:e.last).blink?n:0,r=new Map,l=new Map;for(let[u,c]of i){if(c<=0)continue;let d=this.face.face[u];if(d){let f=new Set([...Object.keys(d.open),...Object.keys(d.blink??{})]);for(let p of f){let A=d.open[p]??0,m=d.blink?A+((d.blink[p]??0)-A)*o:A;r.set(p,(r.get(p)??0)+c*m)}}let h=this.face.mouth[u];h&&h.params.forEach((f,p)=>{let A=t[C3[f]??5];if(!(A<=0))for(let[m,_]of Object.entries(h.clips[p]))l.set(m,(l.get(m)??0)+c*A*_)})}for(let[u,c]of this.touched)u.morphTargetInfluences[c]=0;for(let[u,c]of r)if(!this.mouthShapes.has(u))for(let[d,h]of this.targets.get(u)??[])d.morphTargetInfluences[h]=Math.min(1.5,Math.max(0,c/100));for(let[u,c]of l)for(let[d,h]of this.targets.get(u)??[])d.morphTargetInfluences[h]=Math.min(1.5,Math.max(0,c/100))}};var Qn=16,pn=26;function I3(a){let e=new DataView(a),t=e.getUint16(6,!0),n=8,i=new Map;for(let s=0;s<t;s++){let o=e.getUint16(n,!0),r=e.getUint32(n+4,!0);n+=8;let l=new Float32Array(a,n,r);n+=r*4;let u=new Int16Array(a,n,r*Qn*3);n+=r*Qn*3*2;let c=new Int16Array(a,n,r*pn*4);n+=r*pn*4*2,n=n+3&-4,i.set(o,B3({times:l,pos:u,rot:c}))}return i}var rl=class{constructor(e,t){this.chunkSeconds=t;this.chunks=new pi("sub-bone",n=>n<12||n>15?null:`${e}/sub/chunk_${String(n).padStart(4,"0")}.bin`,I3)}chunks;out={pos:new Float32Array(Qn*3),rot:new Float32Array(pn*4)};get version(){return this.chunks.version}prefetch(e){this.chunks.prefetch(Math.floor(e/this.chunkSeconds))}stats(){return this.chunks.stats()}sample(e,t,n=!0){let i=Math.floor(t/this.chunkSeconds),s=this.chunks.get(i)?.get(e);if(!s||s.times.length===0)return null;let o=0,r=s.times.length-1;for(t<=s.times[0]&&(r=0);r-o>1;){let h=o+r>>1;s.times[h]<=t?o=h:r=h}let l=s.times[r]-s.times[o],u=n&&l>0&&l<=Ld?Math.min(1,Math.max(0,(t-s.times[o])/l)):t<s.times[r]?0:1,{pos:c,rot:d}=this.out;for(let h=0;h<Qn*3;h++){let f=s.pos[o*Qn*3+h];c[h]=(f+(s.pos[r*Qn*3+h]-f)*u)/1e4}for(let h=0;h<pn;h++){let f=(o*pn+h)*4,p=(r*pn+h)*4,m=s.rot[f]*s.rot[p]+s.rot[f+1]*s.rot[p+1]+s.rot[f+2]*s.rot[p+2]+s.rot[f+3]*s.rot[p+3]<0?-1:1,_=0;for(let E=0;E<4;E++){let v=s.rot[f+E]*(1-u)+m*s.rot[p+E]*u;d[h*4+E]=v,_+=v*v}_=Math.sqrt(_)||1;for(let E=0;E<4;E++)d[h*4+E]/=_}return this.out}};function B3(a){let e=a.times.length,t=r=>{let l=0;for(let u=0;u<pn;u++){let c=(r*pn+u)*4;Math.abs(a.rot[c])<=2&&Math.abs(a.rot[c+1])<=2&&Math.abs(a.rot[c+2])<=2&&Math.abs(a.rot[c+3])>=32760&&l++}return l>=pn*.75},n=[];for(let r=0;r<e;r++)t(r)||n.push(r);if(n.length===e)return a;let i=new Float32Array(n.length),s=new Int16Array(n.length*Qn*3),o=new Int16Array(n.length*pn*4);return n.forEach((r,l)=>{i[l]=a.times[r],s.set(a.pos.subarray(r*Qn*3,(r+1)*Qn*3),l*Qn*3),o.set(a.rot.subarray(r*pn*4,(r+1)*pn*4),l*pn*4)}),{times:i,pos:s,rot:o}}var D3=new kn(-1,1,1,-1,0,1),Pd=class extends St{constructor(){super(),this.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Et([0,2,0,0,2,0],2))}},L3=new Pd,ll=class{constructor(e){this._mesh=new lt(L3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,D3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yo={iteration:4,threshold:1,intensity:1.5,tempTexRes:.75},O3=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Fd=`
uniform sampler2D tMain;
uniform vec2 uTexel;
varying vec2 vUv;
vec3 taps(float k) {
  vec4 o = uTexel.xyxy * vec4(-k, -k, k, -k) + vUv.xyxy;
  vec3 s = texture2D(tMain, o.xy).rgb + texture2D(tMain, o.zw).rgb;
  o = uTexel.xyxy * vec4(-k, k, k, k) + vUv.xyxy;
  s += texture2D(tMain, o.xy).rgb + texture2D(tMain, o.zw).rgb;
  return s * 0.25;
}`,P3=`
${Fd}
uniform float uThreshold;
void main() {
  vec3 c = taps(1.0);
  float b = max(c.r, max(c.g, c.b));
  float w = max(b - uThreshold, 0.0) / max(b, 1e-5);
  gl_FragColor = vec4(c, 1.0) * w;
}`,z3=`
${Fd}
void main() {
  gl_FragColor = vec4(taps(1.0), 1.0);
}`,F3=`
${Fd}
uniform sampler2D tSource;
uniform float uIntensity;
void main() {
  vec4 src = texture2D(tSource, vUv);
  gl_FragColor = vec4(taps(0.5) * uIntensity + src.rgb, src.a);
}`;function zd(a,e){return new He({vertexShader:O3,fragmentShader:a,uniforms:{tMain:{value:null},uTexel:{value:new he},...e},depthTest:!1,depthWrite:!1})}var Aa=class{source;mips=[];prefilter=zd(P3,{uThreshold:{value:yo.threshold}});downsample=zd(z3,{});combine=zd(F3,{tSource:{value:null},uIntensity:{value:yo.intensity}});quad=new ll(this.combine);width=0;height=0;constructor(e){this.source=new qt(1,1,{type:Yt,colorSpace:Xe,samples:e,depthBuffer:!0,stencilBuffer:!0,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),this.source.isXRRenderTarget=!0}static supported(e){return e.capabilities.isWebGL2&&(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"))}static samples(e){let t=e.getContext(),n=t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES);return Math.max(0,...[...n??[]].filter(i=>i<=2))}setSize(e,t){if(e===this.width&&t===this.height)return;this.width=e,this.height=t,this.source.setSize(e,t);for(let s of this.mips)s.dispose();this.mips=[];let n=Math.trunc(yo.tempTexRes*e),i=Math.trunc(yo.tempTexRes*t);for(let s=0;s<yo.iteration&&!(n<4||i<4);s++)n=Math.trunc(n/2),i=Math.trunc(i/2),this.mips.push(new qt(n,i,{type:xt,depthBuffer:!1,minFilter:pt,magFilter:pt}))}render(e,t,n,i,s){let o=e.getPixelRatio();this.setSize(Math.max(1,Math.floor(i*o)),Math.max(1,Math.floor(s*o)));let r=e.getRenderTarget();e.setRenderTarget(this.source),e.render(t,n);let l=e.autoClear;e.autoClear=!1;let u=this.source.texture,c=this.width,d=this.height;this.mips.forEach((f,p)=>{let A=p===0?this.prefilter:this.downsample;A.uniforms.tMain.value=u,A.uniforms.uTexel.value.set(1/c,1/d),this.quad.material=A,e.setRenderTarget(f),this.quad.render(e),u=f.texture,c=f.width,d=f.height});let h=this.combine;h.uniforms.tSource.value=this.source.texture,h.uniforms.tMain.value=this.mips.length?u:this.source.texture,h.uniforms.uTexel.value.set(1/c,1/d),this.quad.material=h,e.setRenderTarget(r),this.quad.render(e),e.autoClear=l}dispose(){this.source.dispose();for(let e of this.mips)e.dispose();for(let e of[this.prefilter,this.downsample,this.combine])e.dispose();this.quad.dispose()}};function ul(a,e,t){if(!t||!e(t))return a;let n=[];(a[0]?.start??0)>0&&n.push({start:0,timeline:t,fallback:!0});for(let s of a)e(s.timeline)?n.push(s):n[n.length-1]?.fallback||n.push({start:s.start,timeline:t,fallback:!0});return n}var fl=`
attribute vec2 uv1;
attribute vec2 uv2;
attribute vec4 color;
varying vec2 vUv0;
varying vec2 vUv1;
varying vec2 vUv2;
varying vec3 vColor;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
#include <batching_pars_vertex>
void main() {
  vUv0 = uv;
  vUv1 = uv1;
  vUv2 = uv2;
  vColor = color.rgb;
  mat4 model = modelMatrix;
#ifdef USE_BATCHING
  #include <batching_vertex>
  model = modelMatrix * batchingMatrix; // a venue batch (venueBatch.ts): the renderer's own matrix
#endif
  vec4 wp = model * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(model) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,kd=`
uniform float uEnvFlip;
vec3 sampleProbe(samplerCube env, vec3 dir, float lod) {
  return textureLod(env, vec3(uEnvFlip * dir.x, dir.y, dir.z), lod).rgb;
}`,U3=`
uniform sampler2D uBase;
uniform sampler2D uDlm;
uniform sampler2D uALm;
uniform vec4 uBaseColor;
uniform float uBaseIntensity;
uniform float uSuppress;
uniform vec3 uVertexColor;
uniform int uVcMode;
uniform vec3 uDlmColor;
uniform vec4 uRepeat;
uniform vec3 uAColor[4];
uniform float uAIntensity[4];
uniform float uAlphaTest;
uniform float uBlend;
uniform samplerCube uEnv;
uniform float uEnvIntensity;
uniform sampler2D uMetalMap;
uniform float uMetalUv2;
uniform float uMetallic;
uniform float uSmoothness;
uniform vec3 uLightDir;
uniform vec3 uLightColor;
varying vec2 vUv0;
varying vec2 vUv1;
varying vec2 vUv2;
varying vec3 vColor;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
${kd}
void main() {
  vec4 base = texture2D(uBase, vUv0 * uRepeat.xy + uRepeat.zw);
  if (uAlphaTest > 0.0 && base.a < uAlphaTest) discard;
  vec3 c = base.rgb * uBaseColor.rgb * uBaseIntensity * uSuppress;
  vec3 vc;
  if (uVcMode == 1) vc = vColor; // RS_LightMap_Unlit
  else if (uVcMode == 2) // RS_LightMap_UnlitCutOut: Shader Graph Overlay(base = _VertexColor, blend = vertex colour)
    vc = mix(1.0 - 2.0 * (1.0 - uVertexColor) * (1.0 - vColor), 2.0 * uVertexColor * vColor, step(uVertexColor, vec3(0.5)));
  else vc = clamp(vColor + uVertexColor, 0.0, 1.0);
  vc *= uDlmColor;
  vec3 dlm = texture2D(uDlm, vUv1).rgb;
  vec4 a = texture2D(uALm, vUv2) * vec4(uAIntensity[0], uAIntensity[1], uAIntensity[2], uAIntensity[3]);
  vec3 layers = a.r * uAColor[0] + a.g * uAColor[1] + a.b * uAColor[2] + a.a * uAColor[3];
  vec3 core = c * vc * dlm + layers;
#ifdef PBR
  // URP Lit with core as the albedo: no ambient, no main light (see the header), probe reflection
  float k = texture2D(uMetalMap, uMetalUv2 > 0.5 ? vUv2 : vUv1).r;
  float metallic = clamp(k * uMetallic, 0.0, 1.0);
  float smoothness = clamp(k * uSmoothness, 0.0, 1.0);
  float oneMinusReflectivity = 0.96 - 0.96 * metallic;
  vec3 f0 = mix(vec3(0.04), core, metallic);
  float pr = 1.0 - smoothness;
  float r = max(pr * pr, 0.0078125);
  vec3 n = normalize(vWorldNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(cameraPosition - vWorldPos);
  vec3 refl = reflect(-v, n);
  vec3 env = sampleProbe(uEnv, refl, pr * (1.7 - 0.7 * pr) * 6.0) * uEnvIntensity;
  float fresnel = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 4.0);
  float grazing = clamp(smoothness + 1.0 - oneMinusReflectivity, 0.0, 1.0);
  vec3 lit = vec3(0.0);
  if (dot(uLightColor, uLightColor) > 0.0) { // the main light, where its culling mask has this renderer
    vec3 h = normalize(uLightDir + v);
    float nh = clamp(dot(n, h), 0.0, 1.0);
    float lh = clamp(dot(uLightDir, h), 0.0, 1.0);
    float d = nh * nh * (r * r - 1.0) + 1.00001;
    float spec = clamp(r * r / (d * d * max(lh * lh, 0.1) * (4.0 * r + 2.0)) - 6.103515625e-5, 0.0, 1000.0);
    lit = (core * oneMinusReflectivity + f0 * spec) * clamp(dot(n, uLightDir), 0.0, 1.0) * uLightColor;
  }
  core = env * (1.0 / (r * r + 1.0)) * mix(f0, vec3(grazing), fresnel) + lit;
#endif
  gl_FragColor = vec4(core, uBlend > 0.5 ? base.a * uBaseColor.a : 1.0);
}`,Nd=["R","G","B","A"];function m_(a,e,t,n){let i=new Nt(new Uint8Array([a,e,t,n]),1,1,_t);return i.needsUpdate=!0,i}var Vn=m_(255,255,255,255),A_=m_(0,0,0,0),cl=a=>a<=.0031308?a*12.92321:1.055*Math.pow(Math.abs(a),1/2.4)-.055,on=(a,e)=>a?new C(a[0],a[1],a[2]):new C(e,e,e),N3=/(^|\/)(RS_LightBake_|RS_LightMap_Unlit|RS_FlowerSeal)/;function Hd(a){return!!a.userData.unity?.floats&&N3.test(a.userData.unityShader??"")}var x_=(a,e)=>!!a&&(a.cullingMask>>>e&1)===1;function g_(a,e,t){let n=r=>new yt().setFromCenterAndSize(new C().fromArray(r.position??[0,0,0]),new C().fromArray(r.boxSize??[0,0,0])),i,s=0;for(let r of a){let l=n(r).intersect(e);if(l.isEmpty())continue;let u=l.getSize(new C),c=u.x*u.y*u.z,d=r.importance??1,h=i?.importance??1;(!i||d>h||d===h&&c>s)&&([i,s]=[r,c])}if(i)return i;if(t)return t;let o=e.getCenter(new C);return a.reduce((r,l)=>!r||n(l).distanceToPoint(o)<n(r).distanceToPoint(o)?l:r,void 0)}function v_(a){let e=a.userData.unityShader??"";return/RS_LightBake_Ref|RS_FlowerSeal/.test(e)?Hd(a):Qd(a)||Vd(a)}function pl(a,e){a.uniforms.uEnv&&(a.uniforms.uEnv.value=e?.cube??null,a.uniforms.uEnvIntensity.value=e?.intensity??0,a.uniforms.uEnvFlip={value:e?.flip??-1},e?.users.add(a))}var dl=class{probe;targets;camera;front=0;background;constructor(e,t,n,i,s,o,r){this.targets=[0,1].map(()=>{let l=new js(t.resolution,{type:r&&t.hdr?Yt:xt,generateMipmaps:!0,minFilter:Kt,colorSpace:Xe});return l.isXRRenderTarget=!0,l}),this.camera=new Js(t.near,t.far,this.targets[0]),this.camera.position.fromArray(t.origin),this.camera.updateMatrixWorld(!0),this.background=new pe().setRGB(t.background[0],t.background[1],t.background[2],Xe),this.probe={name:e,intensity:n,cube:this.targets[0].texture,flip:1,position:i,boxSize:s,importance:o,users:new Set}}capture(e,t,n){let i=this.targets[this.front^1],s=[];for(let r of t.children)r!==n&&r.visible&&(r.visible=!1,s.push(r));let o=t.background;t.background=this.background,this.camera.renderTarget=i,this.camera.update(e,t),t.background=o;for(let r of s)r.visible=!0;this.front^=1,this.probe.cube=i.texture;for(let r of this.probe.users)r.uniforms.uEnv.value=i.texture}dispose(){for(let e of this.targets)e.dispose()}},k3="Shader Graphs/RS_Glass";function Qd(a){return(a.userData.unityShader??"")===k3&&!!a.userData.unity?.floats}var H3=`
uniform samplerCube uEnv;
uniform float uEnvIntensity;
uniform float uReflection;
uniform float uAlpha;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
${kd}
void main() {
  vec3 n = normalize(vWorldNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(cameraPosition - vWorldPos);
  gl_FragColor = vec4(sampleProbe(uEnv, reflect(-v, n), 0.0) * uEnvIntensity * uReflection, uAlpha);
}`;function y_(a){let e=a.userData.unity,t=new He({name:a.name,vertexShader:fl,fragmentShader:H3,uniforms:{uEnv:{value:null},uEnvIntensity:{value:0},uReflection:{value:e.floats._ReflectionStrength??1},uAlpha:{value:Math.min(1,Math.max(0,e.colors?._GlassColor?.[3]??1))}},transparent:!0,depthWrite:!1,side:a.side});return t.userData={...a.userData,glass:!0},t}function E_(a,e){let t=new He({name:a.name,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,transparent:!0,depthWrite:!1,side:a.side,uniforms:{uEnv:{value:null},uEnvIntensity:{value:0},uReflection:{value:a.uniforms.uReflection.value},uAlpha:{value:a.uniforms.uAlpha.value}}});return t.userData=a.userData,pl(t,e),t}var Q3="Shader Graphs/RS_Ocean";function Vd(a){return(a.userData.unityShader??"")===Q3&&!!a.userData.unity?.floats}var V3=`
attribute vec2 uv1;
#ifdef HAS_TANGENT
attribute vec4 tangent;
#endif
varying vec2 vUv0;
varying vec2 vUv1;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec4 vWorldTangent;
void main() {
  vUv0 = uv;
  vUv1 = uv1;
#ifdef HAS_TANGENT
  vec4 t = tangent;
#else
  // a mesh without tangents (Kaigan_Sea) gets Unity's default TANGENT, (1, 0, 0, 1) in object space
  // (measured with a probe shader on Metal in Unity 2022.3.62f2, the game's version; see CLAUDE.md); in the export's axes x and w flip, like export_live_costume.py's
  vec4 t = vec4(-1.0, 0.0, 0.0, -1.0);
#endif
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  mat3 m = mat3(modelMatrix);
  vWorldNormal = normalize(m * normal);
  // unity_WorldTransformParams.w: -1 under an odd negative scale
  float worldSign = determinant(m) < 0.0 ? -1.0 : 1.0;
  vWorldTangent = vec4(normalize(m * t.xyz), (t.w > 0.0 ? 1.0 : -1.0) * worldSign);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,G3=`
uniform sampler2D uEnvTex;
uniform sampler2D uNormal;
uniform sampler2D uSubNormal;
uniform float uTime;
uniform vec3 uNearColor;
uniform vec3 uFarColor;
uniform vec3 uRippleColor;
uniform vec3 uBrightColor;
uniform vec3 uSpecColor;
uniform vec2 uScale;
uniform vec2 uNormalScale;
uniform float uNormalSpeed;
uniform float uSubNormalSpeed;
uniform float uSmoothness;
uniform float uRipplePower;
uniform float uRippleRepeat;
uniform float uRippleScale;
uniform float uRippleTiling;
uniform samplerCube uEnv;
uniform float uEnvIntensity;
uniform vec3 uLightDir;
uniform vec3 uLightColor;
varying vec2 vUv0;
varying vec2 vUv1;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec4 vWorldTangent;
${kd}
// a texture at a Unity (v-up) UV: the export flips v and the images with it
vec4 sampleUnity(sampler2D t, vec2 uv) { return texture2D(t, vec2(uv.x, 1.0 - uv.y)); }
// Unity's LinearToSRGB, as the graph inlines it
vec3 toSrgb(vec3 c) {
  vec3 hi = 1.055 * pow(abs(c), vec3(1.0 / 2.4)) - 0.055;
  return mix(hi, c * 12.92321, vec3(lessThanEqual(c, vec3(0.0031308))));
}
void main() {
  vec2 uv0 = vec2(vUv0.x, 1.0 - vUv0.y); // Unity's
  vec2 uv1 = vec2(vUv1.x, 1.0 - vUv1.y);
  vec3 env = sampleUnity(uEnvTex, uv1).rgb;
  // Shader Graph's Voronoi (Unity_Voronoi_RandomVector): the distance to the nearest moving cell point
  float angle = (uv0.x * uRippleTiling + uTime) * uRippleScale;
  vec2 cell = uv0 * uRippleRepeat;
  vec2 g = floor(cell), f = fract(cell);
  float dist = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 lattice = vec2(float(x), float(y));
      vec2 q = g + lattice;
      vec2 r = fract(sin(vec2(dot(q, vec2(15.27, 99.41)), dot(q, vec2(47.63, 89.98)))));
      vec2 o = vec2(sin(r.y * angle), cos(r.x * angle)) * 0.5 + 0.5;
      dist = min(dist, length(lattice + o - f));
    }
  }
  float ripple = exp2(log2(dist) * uRipplePower);
  vec3 albedo = (ripple * toSrgb(uRippleColor) + env.r) * uNearColor * (env.g * (1.0 - uFarColor) + uFarColor);
  vec2 n1 = sampleUnity(uNormal, uv0 * uScale + uTime * uNormalSpeed).xy;
  vec2 n2 = sampleUnity(uSubNormal, uv0 * uScale + (1.0 - uTime * uSubNormalSpeed)).xy;
  vec2 nt = exp2(log2(n1 + n2) * uNormalScale);
  vec3 t = normalize(vWorldTangent.xyz);
  vec3 b = cross(normalize(vWorldNormal), t) * vWorldTangent.w;
  vec3 n = nt.x * t + nt.y * b;
  n = n * inversesqrt(max(dot(n, n), 1.17549435e-38));
  vec3 spec = toSrgb(uSpecColor);
  float smoothness = clamp(uSmoothness, 0.0, 1.0);
  float reflectivity = max(max(spec.r, spec.g), spec.b);
  vec3 diffuse = albedo * (1.0 - reflectivity);
  float pr = 1.0 - smoothness;
  float r = max(pr * pr, 0.0078125);
  float grazing = clamp(smoothness + reflectivity, 0.0, 1.0);
  vec3 v = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 4.0);
  vec3 envRefl = sampleProbe(uEnv, reflect(-v, n), pr * (1.7 - 0.7 * pr) * 6.0) * uEnvIntensity;
  vec3 color = envRefl * (1.0 / (r * r + 1.0)) * mix(spec, vec3(grazing), fresnel);
  if (dot(uLightColor, uLightColor) > 0.0) {
    vec3 h = normalize(uLightDir + v);
    float nh = clamp(dot(n, h), 0.0, 1.0);
    float lh = clamp(dot(uLightDir, h), 0.0, 1.0);
    float d = nh * nh * (r * r - 1.0) + 1.00001;
    float specTerm = clamp(r * r / (d * d * max(lh * lh, 0.1) * (4.0 * r + 2.0)) - 6.103515625e-5, 0.0, 1000.0);
    color += (spec * specTerm + diffuse) * clamp(dot(n, uLightDir), 0.0, 1.0) * uLightColor;
  }
  gl_FragColor = vec4(color + env.b * toSrgb(uBrightColor), 1.0);
}`;async function b_(a,e,t,n){let i=a.userData.unity,s=i.textures??{},o=async d=>{let h=s[d];if(h===void 0)return Vn;let f=(await e(h)).clone();return f.colorSpace=Ye,f.wrapS=f.wrapT=dn,f.needsUpdate=!0,f},r=i.floats,l=i.colors??{},u=(d,h)=>new he(d?.[0]??h,d?.[1]??h),c=new He({name:a.name,vertexShader:V3,fragmentShader:G3,uniforms:{uEnvTex:{value:await o("_EnvironmentTexture")},uNormal:{value:await o("_Nornal")},uSubNormal:{value:await o("_Sub_Normal")},uTime:t,uNearColor:{value:on(l._NearColor,0)},uFarColor:{value:on(l._FarColor,1)},uRippleColor:{value:on(l._RippleColor,1)},uBrightColor:{value:on(l._BrightColor,0)},uSpecColor:{value:on(l._SpecularColor,.2)},uScale:{value:u(l._scale,9)},uNormalScale:{value:u(l._NormalScale,1)},uNormalSpeed:{value:r._Normal_Speed??1},uSubNormalSpeed:{value:r._Sub_Normal_Speed??1},uSmoothness:{value:r._smootheness??.73},uRipplePower:{value:r._RipplePower??8},uRippleRepeat:{value:r._RippleColorRepeat??2048},uRippleScale:{value:l._RippleScale?.[0]??2},uRippleTiling:{value:l._RippleTiling?.[0]??-2030},uEnv:{value:null},uEnvIntensity:{value:0},uLightDir:{value:new C(...n?.direction??[0,1,0]).normalize()},uLightColor:{value:n?new C(n.color[0],n.color[1],n.color[2]).multiplyScalar(n.intensity):new C}},side:a.side});return c.userData={...a.userData,ocean:!0},c}function S_(a,e,t){let n={...a.uniforms};n.uEnv={value:null},n.uEnvIntensity={value:0};let i=new He({name:a.name,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,uniforms:n,defines:t?{HAS_TANGENT:""}:{},side:a.side});return i.userData=a.userData,pl(i,e),i}var W3="Effect/RS_Glow",X3="Shader Graphs/RS_VertexWind_Alpha";function T_(a){return(a.userData.unityShader??"")===W3&&M_(a,["_MainTexture","_EmitionMap"])}function Gd(a){return(a.userData.unityShader??"")===X3&&M_(a,["_MainTexture"])}function M_(a,e){let t=a.userData.unity;return t?.floats?e.every(n=>!t.textureNames?.[n]||t.textures?.[n]!==void 0):!1}var K3=`
attribute vec2 uv2;
uniform float uWind;
uniform float uTime;
uniform vec2 uWindMovement;
uniform float uWindDensity;
uniform float uWindStrength;
varying vec2 vUv0;
// HLSL fmod(x, 289) as the program computes it
float fmod289(float x) { float s = x >= 0.0 ? 289.0 : -289.0; return fract(x / s) * s; }
vec2 gradientDir(vec2 p) {
  p = vec2(fmod289(p.x), fmod289(p.y));
  float x = fmod289((34.0 * p.x + 1.0) * p.x) + p.y;
  x = fmod289((34.0 * x + 1.0) * x);
  x = fract(x / 41.0) * 2.0 - 1.0;
  return normalize(vec2(x - floor(x + 0.5), abs(x) - 0.5));
}
float gradientNoise(vec2 p) {
  vec2 ip = floor(p), fp = fract(p);
  float d00 = dot(gradientDir(ip), fp);
  float d01 = dot(gradientDir(ip + vec2(0.0, 1.0)), fp - vec2(0.0, 1.0));
  float d10 = dot(gradientDir(ip + vec2(1.0, 0.0)), fp - vec2(1.0, 0.0));
  float d11 = dot(gradientDir(ip + vec2(1.0, 1.0)), fp - vec2(1.0, 1.0));
  fp = fp * fp * fp * (fp * (fp * 6.0 - 15.0) + 10.0);
  return mix(mix(d00, d01, fp.y), mix(d10, d11, fp.y), fp.x);
}
void main() {
  vUv0 = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  if (uWind > 0.5) {
    vec2 unityXy = vec2(-wp.x, wp.y);
    float sway = gradientNoise((unityXy + uTime * uWindMovement) * uWindDensity) * uWindStrength * (1.0 - uv2.y);
    wp.x -= sway; // + along Unity's x
  }
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,q3=`
uniform sampler2D uMain;
uniform sampler2D uEmit;
uniform vec3 uBaseColor;
uniform vec3 uEmitColor;
uniform float uEmitPower;
varying vec2 vUv0;
vec3 toSrgb(vec3 c) {
  vec3 hi = 1.055 * pow(abs(c), vec3(1.0 / 2.4)) - 0.055;
  return mix(hi, c * 12.92321, vec3(lessThanEqual(c, vec3(0.0031308))));
}
void main() {
  vec4 base = texture2D(uMain, vUv0);
  vec3 emit = toSrgb(uEmitColor) * texture2D(uEmit, vUv0).rgb * uEmitPower;
  gl_FragColor = vec4(base.rgb * uBaseColor + emit, base.a);
}`;async function C_(a,e,t){let n=a.userData.unity,i=n.textures??{},s=async(c,d)=>{let h=i[c];if(h===void 0)return d;let f=(await e(h)).clone();return f.colorSpace=Ye,f.needsUpdate=!0,f},o=n.floats,r=n.colors??{},l=Gd(a),u=new He({name:a.name,vertexShader:K3,fragmentShader:q3,uniforms:{uMain:{value:await s("_MainTexture",Vn)},uEmit:{value:l?A_:await s("_EmitionMap",Vn)},uBaseColor:{value:on(r._BaseColor,1)},uEmitColor:{value:on(r._EmitColor,0)},uEmitPower:{value:l?0:o._EmissionPower??0},uWind:{value:l?1:0},uTime:t,uWindMovement:{value:new he(r._Wind_Movement?.[0]??0,r._Wind_Movement?.[1]??0)},uWindDensity:{value:o._Wind_Density??1},uWindStrength:{value:o._Wind_Strength??0}},transparent:!0,depthWrite:!1,side:a.side});return u.userData={...a.userData,unlitGraph:!0},u}var Y3="Shader Graphs/RS_SkyDomeRepeat_MultiTex";function w_(a){return(a.userData.unityShader??"")===Y3&&!!a.userData.unity?.floats}var J3=`
uniform sampler2D uBase;
uniform sampler2D uSub;
uniform vec3 uBaseColor;
uniform vec3 uSubColor;
uniform vec4 uRepeat1;
uniform vec4 uRepeat2;
varying vec2 vUv0;
varying vec2 vUv1;
// a Unity v-up UV transform on the export's flipped v (v' = 1 - v)
vec2 unityUv(vec2 uv, vec4 st) {
  vec2 t = vec2(uv.x, 1.0 - uv.y) * st.xy + st.zw;
  return vec2(t.x, 1.0 - t.y);
}
void main() {
  vec3 a = texture2D(uBase, unityUv(vUv0, uRepeat1)).rgb * uBaseColor;
  vec3 b = texture2D(uSub, unityUv(vUv1, uRepeat2)).rgb * uSubColor;
  gl_FragColor = vec4(min(a, b), 1.0);
}`;async function R_(a,e){let t=a.userData.unity,n=t.textures??{},i=async l=>{let u=n[l];if(u===void 0)return Vn;let c=(await e(u)).clone();return c.colorSpace=Ye,c.needsUpdate=!0,c},s=t.colors??{},o=l=>new de(...l??[1,1,0,0]),r=new He({name:a.name,vertexShader:fl,fragmentShader:J3,uniforms:{uBase:{value:await i("_Base_color")},uSub:{value:await i("_SubTex")},uBaseColor:{value:on(s._BaseColor,1)},uSubColor:{value:on(s._SubBaseColor,1)},uRepeat1:{value:o(s._RepeatTex1)},uRepeat2:{value:o(s._RepeatTex2)}},side:a.side});return r.userData={...a.userData,skyDome:!0},r}async function I_(a,e,t,n){let i=a.userData.unity,s=i.textures??{},o=a.userData.unityShader??"",r=async(R,T)=>{let w=s[R];if(w===void 0)return T;let B=(await e(w)).clone();return B.colorSpace=Ye,B.needsUpdate=!0,B},l=["_Base_color","_BaseMap","_MainTex","_Base"].find(R=>s[R]!==void 0),u=i.floats,c=i.colors,d=o.includes("RS_LightMap_Unlit"),h=o.includes("RS_LightMap_UnlitCutOut"),f=u._RepeatY??1,p=o.includes("RS_LightBake_Ref")&&c._Repeat?c._Repeat:d?[u._RepeatX??1,f,0,1-f]:[1,1,0,0],A=on(c._DefaultLightMap_Color,1);d&&A.set(cl(A.x),cl(A.y),cl(A.z));let m=o.includes("RS_FlowerSeal"),_=m||o.includes("RS_LightBake_Ref"),E=!d&&!o.includes("Both_Simple"),v=n&&_?new C(n.color[0],n.color[1],n.color[2]).multiplyScalar(n.intensity):new C,x=new He({name:a.name,vertexShader:fl,fragmentShader:U3,defines:_&&t?{PBR:""}:{},uniforms:{uEnv:{value:t?.cube??null},uEnvIntensity:{value:t?.intensity??0},uEnvFlip:{value:t?.flip??-1},uMetalMap:{value:await r(m?"_Mask":"_MetallicMap",Vn)},uMetalUv2:{value:m?0:1},uMetallic:{value:u._Metallic??0},uSmoothness:{value:(m?u._Smoothness:u._Glossiness)??.5},uBase:{value:l?await r(l,Vn):Vn},uDlm:{value:await r("_Default_LightMap",Vn)},uALm:{value:E?await r("_A_Lightmap",Vn):A_},uLightDir:{value:new C(...n?.direction??[0,1,0]).normalize()},uLightColor:{value:v},uBaseColor:{value:new de(...c._BaseColor??[1,1,1,1])},uBaseIntensity:{value:u._BaseColor_intensity??1},uSuppress:{value:o.includes("Both_Flower")?u._BaseColorSuppress??1:1},uVertexColor:{value:on(c._VertexColor,1)},uVcMode:{value:h?2:d?1:0},uDlmColor:{value:A},uRepeat:{value:new de(...p)},uAColor:{value:Nd.map(R=>on(c[`_A_Lightmap_${R}`],0))},uAIntensity:{value:Nd.map(R=>u[`_A_Lightmap_${R}_Intensity`]??1)},uAlphaTest:{value:a.alphaTest},uBlend:{value:a.transparent?1:0}},transparent:a.transparent,side:a.side,depthWrite:a.depthWrite});return x.userData={...a.userData,lightbake:!0},x}function B_(a){return(a.userData.unityShader??"")===Wd}var Wd="Ip0013/BG/unlit_lightmap_uv2_cull",j3=`
uniform sampler2D uBase;
uniform sampler2D uLightMap;
uniform vec4 uBaseST;
uniform vec3 uTintBase;
uniform vec3 uTintLightMap;
uniform float uLightMapBlend;
uniform float uEmissive;
uniform float uAlphaClip;
varying vec2 vUv0;
varying vec2 vUv1;
void main() {
  // _BaseMap_ST applies in Unity's v-up UVs; the export flips v (v' = 1 - v)
  vec2 uv = vec2(vUv0.x, 1.0 - vUv0.y) * uBaseST.xy + uBaseST.zw;
  vec4 base = texture2D(uBase, vec2(uv.x, 1.0 - uv.y));
  if (base.a - uAlphaClip < 0.0) discard;
  vec3 lm = clamp(texture2D(uLightMap, vUv1).rgb * uTintLightMap + (1.0 - uLightMapBlend), 0.0, 1.0);
  gl_FragColor = vec4(base.rgb * uTintBase * lm * uEmissive, base.a);
}`;async function _l(a,e,t,n=[1,1,0,0]){let i=async l=>{let u=e.textures[l];if(u===void 0)return Vn;let c=(await t(u)).clone();return c.colorSpace=Ye,c.needsUpdate=!0,c},s=e.floats,o=e.colors,r=new He({name:a,vertexShader:fl,fragmentShader:j3,uniforms:{uBase:{value:await i("_BaseMap")},uLightMap:{value:await i("_LightMap")},uBaseST:{value:new de(...n)},uTintBase:{value:on(o._TintBaseColor,1)},uTintLightMap:{value:on(o._TintLightMapColor,1)},uLightMapBlend:{value:s._LightMapBlend??0},uEmissive:{value:s._EmissiveIntensity??1},uAlphaClip:{value:s._AlphaClipThreshold??0}},side:(s._Cull??0)===0?ft:s._Cull===1?mt:Ct});return r.userData={roomBg:!0},r}function D_(a){let e={};for(let[n,i]of Object.entries(a.uniforms)){let s=i.value;e[n]={value:Array.isArray(s)?s.map(o=>typeof o=="number"?o:o.clone()):s===null||s.isTexture||typeof s!="object"?s:s.clone()}}let t=new He({name:a.name,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,uniforms:e,defines:{...a.defines},transparent:a.transparent,side:a.side,depthWrite:a.depthWrite});return t.userData=a.userData,t}function Z3(a,e){if(a.isShaderMaterial&&a.userData.lightbake){let n=a.uniforms,i=/^_A_Lightmap_([RGBA])(_Intensity)?$/.exec(e);if(e==="_BaseColor"){let s=n.uBaseColor.value.clone();return{reset:()=>n.uBaseColor.value.copy(s),color:o=>n.uBaseColor.value.set(o[0],o[1],o[2],o[3]),float:()=>{},texture:()=>{}}}if(e==="_BaseColor_intensity"){let s=n.uBaseIntensity.value;return{reset:()=>n.uBaseIntensity.value=s,color:()=>{},float:o=>n.uBaseIntensity.value=o,texture:()=>{}}}if(e==="_VertexColor"||e==="_DefaultLightMap_Color"){let s=e==="_VertexColor"?n.uVertexColor:n.uDlmColor,o=s.value.clone(),r=e==="_DefaultLightMap_Color"&&n.uVcMode.value!==0?cl:l=>l;return{reset:()=>s.value.copy(o),color:l=>s.value.set(r(l[0]),r(l[1]),r(l[2])),float:()=>{},texture:()=>{}}}if(i){let s=Nd.indexOf(i[1]);if(i[2]){let l=n.uAIntensity.value,u=l[s];return{reset:()=>l[s]=u,color:()=>{},float:c=>l[s]=c,texture:()=>{}}}let o=n.uAColor.value,r=o[s].clone();return{reset:()=>o[s].copy(r),color:l=>o[s].set(l[0],l[1],l[2]),float:()=>{},texture:()=>{}}}if(e==="_A_Lightmap"){let s=n.uALm.value;return{reset:()=>n.uALm.value=s,color:()=>{},float:()=>{},texture:o=>n.uALm.value=o??s}}return null}let t=a;if(t.isMeshBasicMaterial&&e==="_BaseColor"){let n=t.color.clone(),i=t.opacity;return{reset:()=>{t.color.copy(n),t.opacity=i},color:s=>{t.color.setRGB(s[0],s[1],s[2],Xe),t.transparent&&(t.opacity=s[3])},float:()=>{},texture:()=>{}}}return null}var L_=a=>1-a*a*(3-2*a),hl=class{constructor(e,t,n,i,s,o){this.data=e;this.materialsAt=n;this.applyAvatar=s;this.segments=ul(t,l=>l in e.timelines,e.fallback);let r=new yn;for(let[l,u]of Object.entries(e.textures)){let c=r.load(`${i}/${u}`,()=>o?.());c.flipY=!1,c.colorSpace=Ye,this.textures.set(l,c)}}bound=new Map;avatarTracks=new Map;textures=new Map;current=null;segments;probesSet=new Set;probeTarget=null;drivenMaterials(){let e=new Set;for(let{tracks:t}of Object.values(this.data.timelines))for(let n of t)if(!(n.kind!=="renderer"||!n.targets))for(let i of n.targets){let s=this.materialsAt(i)[n.materialIndex];s&&e.add(s)}return e}bind(e){let t=this.bound.get(e);if(t)return t;t=[];for(let n of this.data.timelines[e]?.tracks??[]){if(n.kind!=="renderer"||!n.targets)continue;let i=n.targets.map(o=>this.materialsAt(o)[n.materialIndex]).filter(o=>!!o);if(!i.length)continue;let s=o=>o.map(r=>i.map(l=>Z3(l,r)).filter(l=>!!l));t.push({track:n,maxEnd:f_(n),colors:s(n.colors),floats:s(n.floats),textures:s(n.textures)})}return this.bound.set(e,t),t}source(e){let t=null;for(let n of this.segments)n.start<=e&&(t=n);return t?{timeline:t.timeline,local:e-t.start,venueOnly:!!t.fallback}:null}update(e){let t=this.source(e),n=t?.timeline??null;if(n!==this.current){if(this.current)for(let o of this.bind(this.current))this.reset(o);for(let o of this.probesSet)this.probeTarget?.set(o,null);this.probesSet.clear(),this.current=n}if(!n||!t)return;let i=t.local,s=this.bind(n);for(let o of s)this.reset(o);for(let o of s)this.apply(o,i);if(this.applyProbes(n,i),this.applyAvatar&&!t.venueOnly)for(let o of this.avatars(n))this.applyAvatarTrack(o.track,o.maxEnd,i)}avatars(e){let t=this.avatarTracks.get(e);return t||(t=(this.data.timelines[e]?.tracks??[]).filter(n=>n.kind==="avatar").map(n=>({track:n,maxEnd:f_(n)})),this.avatarTracks.set(e,t)),t}reset(e){for(let t of[e.colors,e.floats,e.textures])for(let n of t)for(let i of n)i.reset()}apply(e,t){let n=p_(e.track.clips,e.maxEnd,t);if(!n)return;let{a:i,c:s,w:o}=n;e.colors.forEach((r,l)=>{let u=Ud(i[2][l],s?.[2][l],o);if(u)for(let c of r)c.color(u)}),e.floats.forEach((r,l)=>{let u=__(i[3][l],s?.[3][l],o);if(u!==null)for(let c of r)c.float(u)}),e.textures.forEach((r,l)=>{let u=i[4][l],c=u?this.textures.get(u)??null:null;for(let d of r)d.texture(c)})}applyProbes(e,t){let n=this.probeTarget;if(!n)return;let i=new Map;for(let s of this.data.timelines[e]?.probes??[]){let o=s.path.slice(s.path.lastIndexOf("/")+1),r=n.own(o);if(r===void 0)continue;let l=$3(s,t,r);(l!==null||!i.has(o))&&i.set(o,l)}for(let[s,o]of i)n.set(s,o),o===null?this.probesSet.delete(s):this.probesSet.add(s)}applyAvatarTrack(e,t,n){let i=p_(e.clips,t,n);if(!i)return;let{a:s,c:o,w:r}=i;this.applyAvatar(e,{colors:e.colors.map((l,u)=>Ud(s[2][u],o?.[2][u],r)),floats:e.floats.map((l,u)=>__(s[3][u],o?.[3][u],r)),vectors:(e.vectors??[]).map((l,u)=>Ud(s[5]?.[u],o?.[5]?.[u],r))})}};function f_(a){let e=[];for(let t of a.clips)e.push(Math.max(t[1],e[e.length-1]??-1/0));return e}function p_(a,e,t){let n=l=>{let u=0,c=a.length;for(;u<c;){let d=u+c>>1;l(d)?c=d:u=d+1}return u},i=n(l=>a[l][0]>t),s=null,o=null;for(let l=n(u=>e[u]>=t);l<i;l++)if(!(a[l][1]<t))if(!s)s=a[l];else{o=a[l];break}if(!s)return null;let r=1;if(o){let l=s[1]-o[0];r=l>0?L_(Math.min(1,Math.max(0,(t-o[0])/l))):0,r>.99?o=null:r<.01&&(s=o,o=null,r=1)}return{a:s,c:o,w:r}}function Ud(a,e,t){return a?e?a.map((n,i)=>n*t+e[i]*(1-t)):a:null}function __(a,e,t){return a===void 0?null:e!==void 0?a*t+e*(1-t):a}function $3(a,e,t){let n=0,i=0;for(let[o,r,l,u,c,d,h]of a.clips){if(e<d||e>=h)continue;let f,p;if(e<o?[f,p]=[u>0?0:1,0]:e>=r?[f,p]=[c>0?0:1,r-o]:(f=1,u>0&&(f*=tE(Math.min(1,(e-o)/u))),c>0&&(f*=L_(Math.min(1,Math.max(0,(e-(r-c))/c)))),p=e-o),f<=0)continue;let A=typeof l=="number"?l:nE(l,p*eE);n+=f,i+=f*A}if(n<=1e-5)return null;let s=Math.min(1,n);return i/n*s+t*(1-s)}var eE=30,tE=a=>a*a*(3-2*a);function nE(a,e){if(e<=0)return a[0];let t=Math.floor(e);return t>=a.length-1?a[a.length-1]:a[t]+(a[t+1]-a[t])*(e-t)}var O_=`#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
attribute vec4 tangent;
uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

uniform vec4 unity_WorldTransformParams;
uniform vec3 _SphericalNormalCorrectOrigin;
uniform float _SphericalNormalCorrect;
varying vec4 v_TEXCOORD0;
varying vec3 v_TEXCOORD1;
varying vec4 v_TEXCOORD2;
varying vec4 v_TEXCOORD3;
varying vec4 v_TEXCOORD4;
varying vec4 v_TEXCOORD5;
void main() {
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinnormal_vertex>
  vec3 skinnedTangent = tangent.xyz;
  #ifdef USE_SKINNING
  skinnedTangent = (skinMatrix * vec4(skinnedTangent, 0.0)).xyz;
  #endif
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // Unity's object space for a skinned mesh is its root bone's
  mat4 meshToObject = uWorldToObject * modelMatrix;
  vec4 in_POSITION0 = vec4((meshToObject * vec4(transformed, 1.0)).xyz, 1.0);
  vec3 in_NORMAL0 = normalize(mat3(meshToObject) * objectNormal);
  vec4 in_TANGENT0 = vec4(normalize(mat3(meshToObject) * skinnedTangent), tangent.w);
  vec4 in_TEXCOORD0 = vec4(U2G(uv), 0.0, 0.0);
  vec4 in_TEXCOORD1 = vec4(0.0);
  mat4 uMatrixVP = projectionMatrix * viewMatrix;
  const mat4 uIdentity = mat4(1.0);
    vec3 u_xlat0;
    vec4 u_xlat1;
    vec3 u_xlat2;
    float u_xlat9;
    bool u_xlatb9;
    u_xlat0.xyz = in_POSITION0.yyy * uObjectToWorld[1].xyz;
    u_xlat0.xyz = fma_(uObjectToWorld[0].xyz, in_POSITION0.xxx, u_xlat0.xyz);
    u_xlat0.xyz = fma_(uObjectToWorld[2].xyz, in_POSITION0.zzz, u_xlat0.xyz);
    u_xlat0.xyz = u_xlat0.xyz + uObjectToWorld[3].xyz;
    u_xlat1 = u_xlat0.yyyy * uMatrixVP[1];
    u_xlat1 = fma_(uMatrixVP[0], u_xlat0.xxxx, u_xlat1);
    u_xlat1 = fma_(uMatrixVP[2], u_xlat0.zzzz, u_xlat1);
    v_TEXCOORD0.xyz = u_xlat0.xyz;
    gl_Position = u_xlat1 + uMatrixVP[3];
    v_TEXCOORD0.w = 0.0;
    u_xlat0.x = dot(vec3(in_NORMAL0.xyz), uWorldToObject[0].xyz);
    u_xlat0.y = dot(vec3(in_NORMAL0.xyz), uWorldToObject[1].xyz);
    u_xlat0.z = dot(vec3(in_NORMAL0.xyz), uWorldToObject[2].xyz);
    u_xlat9 = dot(u_xlat0.xyz, u_xlat0.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat0.xyz = vec3(u_xlat9) * u_xlat0.xyz;
    v_TEXCOORD1.xyz = vec3(u_xlat0.xyz);
    v_TEXCOORD2.xy = in_TEXCOORD0.xy;
    v_TEXCOORD2.zw = in_TEXCOORD1.xy;
    u_xlat1.xyz = in_TANGENT0.yyy * uObjectToWorld[1].xyz;
    u_xlat1.xyz = fma_(uObjectToWorld[0].xyz, in_TANGENT0.xxx, u_xlat1.xyz);
    u_xlat1.xyz = fma_(uObjectToWorld[2].xyz, in_TANGENT0.zzz, u_xlat1.xyz);
    u_xlat9 = dot(u_xlat1.xyz, u_xlat1.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xyz = vec3(u_xlat9) * u_xlat1.xyz;
    v_TEXCOORD3.xyz = u_xlat1.xyz;
    v_TEXCOORD3.w = 0.0;
    u_xlat2.xyz = u_xlat0.zxy * u_xlat1.yzx;
    u_xlat1.xyz = fma_(u_xlat0.yzx, u_xlat1.zxy, (-u_xlat2.xyz));
    u_xlatb9 = unity_WorldTransformParams.w>=float(0.0);
    u_xlat9 = (u_xlatb9) ? 1.0 : -1.0;
    u_xlat9 = u_xlat9 * in_TANGENT0.w;
    v_TEXCOORD4.xyz = vec3(u_xlat9) * u_xlat1.xyz;
    v_TEXCOORD4.w = 0.0;
    u_xlat1.xy = in_POSITION0.xz + (-_SphericalNormalCorrectOrigin.xyzx.xz);
    u_xlat9 = dot(u_xlat1.xy, u_xlat1.xy);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xy = vec2(u_xlat9) * u_xlat1.xy;
    u_xlat2.x = dot(u_xlat1.xy, uWorldToObject[0].xz);
    u_xlat2.y = dot(u_xlat1.xy, uWorldToObject[1].xz);
    u_xlat2.z = dot(u_xlat1.xy, uWorldToObject[2].xz);
    u_xlat9 = dot(u_xlat2.xyz, u_xlat2.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xyz = fma_(u_xlat2.xyz, vec3(u_xlat9), (-u_xlat0.xyz));
    v_TEXCOORD5.xyz = fma_(vec3(_SphericalNormalCorrect), u_xlat1.xyz, u_xlat0.xyz);
    v_TEXCOORD5.w = 0.0;
}
`;var P_=`uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
#define _WorldSpaceCameraPos cameraPosition
const mat4 uIdentity = mat4(1.0);
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

const vec4 ImmCB_0[4] = vec4[4](vec4(1.0, 0.0, 0.0, 0.0), vec4(0.0, 1.0, 0.0, 0.0), vec4(0.0, 0.0, 1.0, 0.0), vec4(0.0, 0.0, 0.0, 1.0));
uniform float _AlphaToMaskAvailable;
uniform vec4 _MainLightPosition;
uniform vec4 _MainLightColor;
uniform vec4 _AdditionalLightsCount;
uniform vec4 unity_OrthoParams;
uniform vec4 _AdditionalLightsPosition[1];
uniform vec4 _AdditionalLightsColor[1];
uniform vec4 _AdditionalLightsAttenuation[1];
uniform vec4 _AdditionalLightsSpotDir[1];
uniform vec4 unity_LightData;
uniform vec4 unity_LightIndices[2];
uniform vec4 unity_SHAr;
uniform vec4 unity_SHAg;
uniform vec4 unity_SHAb;
uniform vec4 _MainLightShadowParams;
uniform vec4 _AdditionalShadowFadeParams;
uniform vec4 _AdditionalShadowParams[1];
uniform vec4 _AmbientColor;
uniform vec4 _MainColor;
uniform vec4 _MatcapColor;
uniform vec4 _RimColor;
uniform vec4 _KeyLightColor;
uniform vec4 _DetailMask_ST;
uniform vec4 _2ndShadowColor;
uniform vec4 _ShadowBorderColor;
uniform vec4 _MainTex_ST;
uniform vec4 _1stShadowColor;
uniform vec4 _GlossMap_ST;
uniform vec4 _UVTexMask_ST;
uniform vec4 _SpecularColor;
uniform vec4 _AnisotropicColor;
uniform vec4 _UVColor;
uniform vec3 _InverseNormal;
uniform vec3 _MainLightOffset;
uniform vec2 _SpecularXScaleYOffset;
uniform vec2 _AnisotropicIntensity;
uniform float _OverrideMainLightColor;
uniform float _UVintensity;
uniform float _AffectedRimByShadowStep;
uniform float _MainLightIntensity;
uniform float _AffectedSpecularByShadowStep;
uniform float _AnisotropicSmoothness;
uniform float _SpecularSmoothness;
uniform float _SpecularPower;
uniform float _AffectedAnisotropicByShadowStep;
uniform float _MatcapBlendLevel;
uniform float _AffectedMatcapByShadowStep;
uniform float _JitterIntensity;
uniform float _RimPower;
uniform float _AddIntensity;
uniform float _1stShadowFather;
uniform float _ShadowBorderRange;
uniform float _RimSmoothness;
uniform float _ReceiveShadowMappingAmount;
uniform float _AmbientMode;
uniform float _NormalScale;
uniform float _1stShadowStep;
uniform float _Transparency;
uniform float _2ndShadowStep;
uniform float _2ndShadowFather;
uniform float _AlphaClipThreshold;
uniform sampler2D _UVTexMask;
uniform sampler2D _MainTex;
uniform sampler2D _NormalTex;
uniform sampler2D _DetailMask;
uniform sampler2D _ControlMap1;
uniform sampler2D _1stShadowTex;
uniform sampler2D _2ndShadowTex;
uniform sampler2D _ControlMap2;
uniform sampler2D _MatcapTex;
uniform sampler2D _GlossMap;
varying vec4 v_TEXCOORD0;
varying vec3 v_TEXCOORD1;
varying vec4 v_TEXCOORD2;
varying vec4 v_TEXCOORD3;
varying vec4 v_TEXCOORD4;
varying vec4 v_TEXCOORD5;
void main() {
    vec4 u_xlat0;
    vec2 u_xlat16_0;
    bvec3 u_xlatb0;
    vec4 u_xlat1;
    bool u_xlatb1;
    vec3 u_xlat2;
    vec3 u_xlat16_2;
    vec3 u_xlat16_3;
    vec3 u_xlat16_4;
    vec3 u_xlat5;
    vec3 u_xlat6;
    vec3 u_xlat16_6;
    vec3 u_xlat7;
    vec3 u_xlat16_7;
    vec3 u_xlat8;
    vec3 u_xlat16_8;
    vec3 u_xlat9;
    vec2 u_xlat16_9;
    vec3 u_xlat10;
    vec4 u_xlat16_10;
    int u_xlati10;
    bool u_xlatb10;
    vec4 u_xlat11;
    vec3 u_xlat16_11;
    bvec3 u_xlatb11;
    vec3 u_xlat16_12;
    vec3 u_xlat13;
    vec3 u_xlat16_13;
    bvec3 u_xlatb13;
    vec3 u_xlat16_14;
    vec3 u_xlat16_15;
    vec3 u_xlat16;
    float u_xlat17;
    bool u_xlatb17;
    vec3 u_xlat18;
    int u_xlati18;
    float u_xlat16_20;
    float u_xlat16_21;
    float u_xlat28;
    float u_xlat16_29;
    float u_xlat34;
    uint u_xlatu34;
    bool u_xlatb34;
    float u_xlat35;
    float u_xlat16_37;
    vec2 u_xlat39;
    vec2 u_xlat16_39;
    float u_xlat45;
    float u_xlat51;
    int u_xlati51;
    bool u_xlatb51;
    float u_xlat52;
    float u_xlat53;
    float u_xlat16_54;
    float u_xlat16_55;
    float u_xlat57;
    uint u_xlatu57;
    float u_xlat58;
    int u_xlati58;
    uint u_xlatu58;
    bool u_xlatb58;
    float u_xlat59;
    int u_xlati59;
    bool u_xlatb62;
    float u_xlat16_63;
    u_xlat0.xyz = v_TEXCOORD0.yyy * uIdentity[(1) & 3].xyz;
    u_xlat0.xyz = fma_(uIdentity[(0) & 3].xyz, v_TEXCOORD0.xxx, u_xlat0.xyz);
    u_xlat0.xyz = fma_(uIdentity[(2) & 3].xyz, v_TEXCOORD0.zzz, u_xlat0.xyz);
    u_xlat0.xyz = u_xlat0.xyz + uIdentity[(3) & 3].xyz;
    u_xlatb51 = unity_OrthoParams.w==0.0;
    u_xlat1.xyz = (-v_TEXCOORD0.xyz) + _WorldSpaceCameraPos.xyzx.xyz;
    u_xlat52 = dot(u_xlat1.xyz, u_xlat1.xyz);
    u_xlat52 = inversesqrt(u_xlat52);
    u_xlat2.xyz = vec3(u_xlat52) * u_xlat1.xyz;
    u_xlat16_3.x = (u_xlatb51) ? float(u_xlat2.x) : float(viewMatrix[0].z);
    u_xlat16_3.y = (u_xlatb51) ? float(u_xlat2.y) : float(viewMatrix[1].z);
    u_xlat16_3.z = (u_xlatb51) ? float(u_xlat2.z) : float(viewMatrix[2].z);
    u_xlat16_54 = dot(v_TEXCOORD1.xyz, v_TEXCOORD1.xyz);
    u_xlat16_54 = inversesqrt(u_xlat16_54);
    u_xlat16_4.xyz = vec3(u_xlat16_54) * v_TEXCOORD1.xyz;
    u_xlat2.xy = fma_(v_TEXCOORD2.xy, _UVTexMask_ST.xy, _UVTexMask_ST.zw);
    u_xlat16_2.xyz = texture(_UVTexMask, TEX_UV(u_xlat2.xy)).xyz;
    u_xlat2.xyz = vec3(u_xlat16_2.xyz) * _UVColor.xyz;
    u_xlat5.xy = fma_(v_TEXCOORD2.xy, _MainTex_ST.xy, _MainTex_ST.zw);
    u_xlat16_6.xyz = texture(_MainTex, TEX_UV(u_xlat5.xy)).xyz;
    u_xlat7.xyz = _MainLightPosition.xyz + _MainLightOffset.xyzx.xyz;
    u_xlat16_8.xyz = texture(_NormalTex, TEX_UV(u_xlat5.xy)).xyz;
    u_xlat16_9.xy = fma_(u_xlat16_8.xy, vec2(2.0, 2.0), vec2(-1.0, -1.0));
    u_xlat16_9.xy = vec2(vec2(u_xlat16_9.xy) * vec2(_NormalScale));
    u_xlat51 = _NormalScale;
    u_xlat51 = clamp(u_xlat51, 0.0, 1.0);
    u_xlat52 = fma_(float(u_xlat16_8.z), 2.0, -2.0);
    u_xlat9.z = fma_(u_xlat51, u_xlat52, 1.0);
    u_xlat8.x = v_TEXCOORD3.x;
    u_xlat8.y = v_TEXCOORD4.x;
    u_xlat8.z = v_TEXCOORD5.x;
    u_xlat9.xy = vec2(u_xlat16_9.xy);
    u_xlat8.x = dot(u_xlat8.xyz, u_xlat9.xyz);
    u_xlat10.x = v_TEXCOORD3.y;
    u_xlat10.y = v_TEXCOORD4.y;
    u_xlat10.z = v_TEXCOORD5.y;
    u_xlat8.y = dot(u_xlat10.xyz, u_xlat9.xyz);
    u_xlat10.x = v_TEXCOORD3.z;
    u_xlat10.y = v_TEXCOORD4.z;
    u_xlat10.z = v_TEXCOORD5.z;
    u_xlat8.z = dot(u_xlat10.xyz, u_xlat9.xyz);
    u_xlat16_54 = dot(u_xlat7.xyz, u_xlat8.xyz);
    u_xlat39.xy = fma_(v_TEXCOORD2.xy, _DetailMask_ST.xy, _DetailMask_ST.zw);
    u_xlat16_39.xy = texture(_DetailMask, TEX_UV(u_xlat39.xy)).xy;
    u_xlat10.x = dot(u_xlat8.xyz, uWorldToObject[0].xyz);
    u_xlat10.y = dot(u_xlat8.xyz, uWorldToObject[1].xyz);
    u_xlat10.z = dot(u_xlat8.xyz, uWorldToObject[2].xyz);
    u_xlat11.xyz = vec3(u_xlat16_39.xxx) * _InverseNormal.xyzx.xyz;
    u_xlat10.xyz = u_xlat10.xyz * u_xlat11.xyz;
    u_xlat11.x = dot(u_xlat10.xyz, uObjectToWorld[0].xyz);
    u_xlat11.y = dot(u_xlat10.xyz, uObjectToWorld[1].xyz);
    u_xlat11.z = dot(u_xlat10.xyz, uObjectToWorld[2].xyz);
    u_xlat10.xyz = (-u_xlat8.xyz) + u_xlat11.xyz;
    u_xlat10.xyz = fma_(vec3(u_xlat16_39.xxx), u_xlat10.xyz, u_xlat8.xyz);
    u_xlat51 = dot(u_xlat7.xyz, u_xlat10.xyz);
    u_xlat51 = max(u_xlat51, float(u_xlat16_54));
    u_xlat16_10 = texture(_ControlMap1, TEX_UV(u_xlat5.xy));
    u_xlat16_0.x = 1.0;
    u_xlat16_54 = float((-_MainLightShadowParams.x) + 1.0);
    u_xlat16_54 = float(fma_(float(u_xlat16_0.x), _MainLightShadowParams.x, float(u_xlat16_54)));
    u_xlatb0.x = 0.0>=u_xlat0.z;
    u_xlatb17 = u_xlat0.z>=1.0;
    u_xlatb0.x = u_xlatb17 || u_xlatb0.x;
    u_xlat16_54 = (u_xlatb0.x) ? float(1.0) : u_xlat16_54;
    u_xlat0.x = fma_(float(unity_LightData.z), float(u_xlat16_54), -1.0);
    u_xlat17 = _ReceiveShadowMappingAmount * _ReceiveShadowMappingAmount;
    u_xlat16_54 = float(_2ndShadowStep + 1.0);
    u_xlat16_55 = float(_1stShadowStep + 1.0);
    u_xlat16_54 = u_xlat16_54 * u_xlat16_55;
    u_xlat16_54 = fma_(u_xlat16_54, float(0.5), float(-1.0));
    u_xlat0.x = fma_(u_xlat0.x, u_xlat17, 1.0);
    u_xlat16_55 = float((-_1stShadowFather) + _1stShadowStep);
    u_xlat16_12.x = float(_1stShadowFather + _1stShadowStep);
    u_xlat17 = (-float(u_xlat16_55)) + float(u_xlat16_12.x);
    u_xlat34 = fma_(u_xlat51, float(u_xlat16_10.x), (-float(u_xlat16_55)));
    u_xlat17 = float(1.0) / u_xlat17;
    u_xlat17 = u_xlat17 * u_xlat34;
    u_xlat17 = clamp(u_xlat17, 0.0, 1.0);
    u_xlat34 = fma_(u_xlat17, -2.0, 3.0);
    u_xlat17 = u_xlat17 * u_xlat17;
    u_xlat17 = u_xlat17 * u_xlat34;
    u_xlat16_29 = float(float(u_xlat16_54) + (-_2ndShadowFather));
    u_xlat16_54 = float(float(u_xlat16_54) + _2ndShadowFather);
    u_xlat34 = (-float(u_xlat16_29)) + float(u_xlat16_54);
    u_xlat52 = fma_(u_xlat51, float(u_xlat16_10.x), (-float(u_xlat16_29)));
    u_xlat34 = float(1.0) / u_xlat34;
    u_xlat34 = u_xlat34 * u_xlat52;
    u_xlat34 = clamp(u_xlat34, 0.0, 1.0);
    u_xlat52 = fma_(u_xlat34, -2.0, 3.0);
    u_xlat34 = u_xlat34 * u_xlat34;
    u_xlat53 = u_xlat34 * u_xlat52;
    u_xlat16_54 = u_xlat16_55 + (-_ShadowBorderRange);
    u_xlat39.x = (-float(u_xlat16_54)) + float(u_xlat16_12.x);
    u_xlat57 = fma_(u_xlat51, float(u_xlat16_10.x), (-float(u_xlat16_54)));
    u_xlat39.x = float(1.0) / u_xlat39.x;
    u_xlat39.x = u_xlat39.x * u_xlat57;
    u_xlat39.x = clamp(u_xlat39.x, 0.0, 1.0);
    u_xlat57 = fma_(u_xlat39.x, -2.0, 3.0);
    u_xlat39.x = u_xlat39.x * u_xlat39.x;
    u_xlat39.x = u_xlat39.x * u_xlat57;
    u_xlat16_54 = float(min(u_xlat0.x, u_xlat17));
    u_xlat16_55 = float(min(u_xlat0.x, u_xlat39.x));
    u_xlat0.x = float(u_xlat16_54) + (-float(u_xlat16_55));
    u_xlat0.x = min(abs(u_xlat0.x), 1.0);
    u_xlat16_11.xyz = texture(_1stShadowTex, TEX_UV(u_xlat5.xy)).xyz;
    u_xlat11.xyz = vec3(u_xlat16_11.xyz) * _1stShadowColor.xyz;
    u_xlat16_13.xyz = texture(_2ndShadowTex, TEX_UV(u_xlat5.xy)).xyz;
    u_xlat16_55 = float(fma_((-u_xlat52), u_xlat34, 1.0));
    u_xlat16_12.xyz = vec3(fma_(vec3(u_xlat16_13.xyz), _2ndShadowColor.xyz, (-u_xlat11.xyz)));
    u_xlat16_12.xyz = vec3(fma_(vec3(u_xlat16_55), vec3(u_xlat16_12.xyz), u_xlat11.xyz));
    u_xlat16_14.xyz = vec3(u_xlat0.xxx * _ShadowBorderColor.xyz);
    u_xlat16_15.xyz = vec3(fma_(vec3(u_xlat16_6.xyz), _MainColor.xyz, (-vec3(u_xlat16_12.xyz))));
    u_xlat16_12.xyz = fma_(u_xlat16_14.xyz, u_xlat16_15.xyz, u_xlat16_12.xyz);
    u_xlat16_14.xyz = vec3(fma_(vec3(u_xlat16_6.xyz), _MainColor.xyz, (-vec3(u_xlat16_12.xyz))));
    u_xlat16_12.xyz = fma_(vec3(u_xlat16_54), u_xlat16_14.xyz, u_xlat16_12.xyz);
    u_xlat16_0.xy = texture(_ControlMap2, TEX_UV(u_xlat5.xy)).zw;
    u_xlatb34 = float(0.00313080009)>=unity_SHAr.w;
    u_xlat16_55 = unity_SHAr.w * float(12.9232101);
    u_xlat52 = log2(abs(float(unity_SHAr.w)));
    u_xlat52 = u_xlat52 * 0.416666657;
    u_xlat52 = exp2(u_xlat52);
    u_xlat52 = fma_(u_xlat52, 1.05499995, -0.0549999997);
    u_xlat5.x = (u_xlatb34) ? float(u_xlat16_55) : u_xlat52;
    u_xlatb34 = float(0.00313080009)>=unity_SHAg.w;
    u_xlat16_55 = unity_SHAg.w * float(12.9232101);
    u_xlat52 = log2(abs(float(unity_SHAg.w)));
    u_xlat52 = u_xlat52 * 0.416666657;
    u_xlat52 = exp2(u_xlat52);
    u_xlat52 = fma_(u_xlat52, 1.05499995, -0.0549999997);
    u_xlat5.y = (u_xlatb34) ? float(u_xlat16_55) : u_xlat52;
    u_xlatb34 = float(0.00313080009)>=unity_SHAb.w;
    u_xlat16_55 = unity_SHAb.w * float(12.9232101);
    u_xlat52 = log2(abs(float(unity_SHAb.w)));
    u_xlat52 = u_xlat52 * 0.416666657;
    u_xlat52 = exp2(u_xlat52);
    u_xlat52 = fma_(u_xlat52, 1.05499995, -0.0549999997);
    u_xlat5.z = (u_xlatb34) ? float(u_xlat16_55) : u_xlat52;
    u_xlat16_14.xyz = vec3(max(u_xlat5.xyz, vec3(0.0, 0.0, 0.0)));
    u_xlat16_14.xyz = max(u_xlat16_14.xyz, vec3(0.100000001, 0.100000001, 0.100000001));
    u_xlatb34 = float(0.0)!=_OverrideMainLightColor;
    u_xlat16_15.xyz = _KeyLightColor.xyz * vec3(_MainLightIntensity);
    u_xlat5.xyz = (bool(u_xlatb34)) ? vec3(u_xlat16_15.xyz) : vec3(_MainLightColor.xyz);
    u_xlat16_55 = min(_AdditionalLightsCount.x, unity_LightData.y);
    u_xlatu34 = uint(int(float(u_xlat16_55)));
    u_xlat6.xyz = v_TEXCOORD0.xyz + (-_WorldSpaceCameraPos.xyzx.xyz);
    u_xlat52 = dot(u_xlat6.xyz, u_xlat6.xyz);
    u_xlat52 = fma_(u_xlat52, _AdditionalShadowFadeParams.x, _AdditionalShadowFadeParams.y);
    u_xlat52 = clamp(u_xlat52, 0.0, 1.0);
    u_xlat6.x = float(0.0);
    u_xlat6.y = float(0.0);
    u_xlat6.z = float(0.0);
    u_xlatu57 = uint(0x0u);
    while(true){
        u_xlatb58 = u_xlatu57>=u_xlatu34;
        if(u_xlatb58){break;}
        u_xlatu58 = u_xlatu57 >> 0x2u;
        u_xlati59 = int(u_xlatu57 & 0x3u);
        u_xlat58 = dot(vec4(unity_LightIndices[int(u_xlatu58)]), ImmCB_0[u_xlati59]);
        u_xlati58 = int(u_xlat58);
        u_xlat11.xyz = fma_((-v_TEXCOORD0.zxy), _AdditionalLightsPosition[u_xlati58].www, _AdditionalLightsPosition[u_xlati58].zxy);
        u_xlat59 = dot(u_xlat11.xyz, u_xlat11.xyz);
        u_xlat59 = max(u_xlat59, 6.10351562e-05);
        u_xlat10.x = inversesqrt(u_xlat59);
        u_xlat11.xyz = u_xlat10.xxx * u_xlat11.xyz;
        u_xlat10.x = float(1.0) / float(u_xlat59);
        u_xlat59 = u_xlat59 * float(_AdditionalLightsAttenuation[u_xlati58].x);
        u_xlat16_55 = float(fma_((-u_xlat59), u_xlat59, 1.0));
        u_xlat16_55 = max(u_xlat16_55, float(0.0));
        u_xlat16_55 = u_xlat16_55 * u_xlat16_55;
        u_xlat59 = float(u_xlat16_55) * u_xlat10.x;
        u_xlat16_55 = dot(vec3(_AdditionalLightsSpotDir[u_xlati58].zxy), u_xlat11.xyz);
        u_xlat16_55 = fma_(u_xlat16_55, _AdditionalLightsAttenuation[u_xlati58].z, _AdditionalLightsAttenuation[u_xlati58].w);
        u_xlat16_55 = clamp(u_xlat16_55, 0.0, 1.0);
        u_xlat16_55 = u_xlat16_55 * u_xlat16_55;
        u_xlat59 = float(u_xlat16_55) * u_xlat59;
        u_xlati10 = int(_AdditionalShadowParams[u_xlati58].w);
        u_xlatb62 = u_xlati10>=0x0;
        if(u_xlatb62){
            u_xlatb62 = float(0.0)!=_AdditionalShadowParams[u_xlati58].z;
            if(u_xlatb62){
                u_xlatb13.xyz = greaterThanEqual(abs(u_xlat11.xxz), abs(u_xlat11.yzy));
                u_xlatb62 = u_xlatb13.y && u_xlatb13.x;
                u_xlatb11.xyz = lessThan((-u_xlat11.xzy), vec3(0.0, 0.0, 0.0));
                u_xlat11.x = (u_xlatb11.x) ? float(5.0) : float(4.0);
                u_xlat11.y = (u_xlatb11.y) ? float(3.0) : float(2.0);
                u_xlat45 = u_xlatb11.z ? 1.0 : float(0.0);
                u_xlat28 = (u_xlatb13.z) ? u_xlat11.y : u_xlat45;
                u_xlat11.x = (u_xlatb62) ? u_xlat11.x : u_xlat28;
                u_xlat28 = trunc(_AdditionalShadowParams[u_xlati58].w);
                u_xlat11.x = u_xlat11.x + u_xlat28;
                u_xlati10 = int(u_xlat11.x);
            }
            u_xlati10 = u_xlati10 << 0x2;
            u_xlat11 = v_TEXCOORD0.yyyy * uIdentity[((u_xlati10 + 1)) & 3];
            u_xlat11 = fma_(uIdentity[(u_xlati10) & 3], v_TEXCOORD0.xxxx, u_xlat11);
            u_xlat11 = fma_(uIdentity[((u_xlati10 + 2)) & 3], v_TEXCOORD0.zzzz, u_xlat11);
            u_xlat11 = u_xlat11 + uIdentity[((u_xlati10 + 3)) & 3];
            u_xlat11.xyz = u_xlat11.xyz / u_xlat11.www;
            u_xlat16_10.x = 1.0;
            u_xlat16_55 = float(1.0 + (-_AdditionalShadowParams[u_xlati58].x));
            u_xlat16_55 = float(fma_(float(u_xlat16_10.x), _AdditionalShadowParams[u_xlati58].x, float(u_xlat16_55)));
            u_xlatb10 = 0.0>=u_xlat11.z;
            u_xlatb11.x = u_xlat11.z>=1.0;
            u_xlatb10 = u_xlatb10 || u_xlatb11.x;
            u_xlat16_55 = (u_xlatb10) ? float(1.0) : u_xlat16_55;
        } else {
            u_xlat16_55 = float(1.0);
        }
        u_xlat16_63 = (-u_xlat16_55) + float(1.0);
        u_xlat16_55 = float(fma_(u_xlat52, float(u_xlat16_63), float(u_xlat16_55)));
        u_xlat59 = float(u_xlat16_55) * u_xlat59;
        u_xlat6.xyz = fma_(vec3(_AdditionalLightsColor[u_xlati58].xyz), vec3(u_xlat59), u_xlat6.xyz);
        u_xlatu57 = u_xlatu57 + 0x1u;
    }
    u_xlat5.xyz = u_xlat5.xyz + u_xlat6.xyz;
    u_xlat5.xyz = max(u_xlat5.xyz, vec3(u_xlat16_14.xyz));
    u_xlat6.xyz = u_xlat5.xyz * vec3(u_xlat16_12.xyz);
    u_xlat11.xy = u_xlat8.yy * viewMatrix[1].xy;
    u_xlat11.xy = fma_(viewMatrix[0].xy, u_xlat8.xx, u_xlat11.xy);
    u_xlat11.xy = fma_(viewMatrix[2].xy, u_xlat8.zz, u_xlat11.xy);
    u_xlat11.xy = fma_(u_xlat11.xy, vec2(0.5, 0.5), vec2(0.5, 0.5));
    u_xlat16_11.xyz = texture(_MatcapTex, TEX_UV(u_xlat11.xy)).xyz;
    u_xlat11.xyz = vec3(u_xlat16_11.xyz) * vec3(_MatcapColor.xyz);
    u_xlat17 = float(u_xlat16_0.y) * float(_MatcapColor.w);
    u_xlat11.xyz = vec3(u_xlat17) * u_xlat11.xyz;
    u_xlat11.xyz = u_xlat11.xyz * vec3(_MatcapBlendLevel);
    u_xlat16_54 = float(min(u_xlat53, float(u_xlat16_54)));
    u_xlat16_54 = (-u_xlat16_54) + float(1.0);
    u_xlat17 = (-float(u_xlat16_54)) + 1.0;
    u_xlat13.xyz = fma_(u_xlat11.xyz, vec3(u_xlat17), (-u_xlat11.xyz));
    u_xlat11.xyz = fma_(vec3(_AffectedMatcapByShadowStep), u_xlat13.xyz, u_xlat11.xyz);
    u_xlat13.x = u_xlat1.x * v_TEXCOORD3.x;
    u_xlat13.y = u_xlat1.x * v_TEXCOORD4.x;
    u_xlat13.z = u_xlat1.x * float(u_xlat16_4.x);
    u_xlat16.x = u_xlat1.y * v_TEXCOORD3.y;
    u_xlat16.y = u_xlat1.y * v_TEXCOORD4.y;
    u_xlat16.z = u_xlat1.y * float(u_xlat16_4.y);
    u_xlat1.xyw = u_xlat13.xyz + u_xlat16.xyz;
    u_xlat13.x = u_xlat1.z * v_TEXCOORD3.z;
    u_xlat13.y = u_xlat1.z * v_TEXCOORD4.z;
    u_xlat13.z = u_xlat1.z * float(u_xlat16_4.z);
    u_xlat1.xyz = u_xlat1.xyw + u_xlat13.xyz;
    u_xlat34 = dot(u_xlat1.xyz, u_xlat1.xyz);
    u_xlat34 = inversesqrt(u_xlat34);
    u_xlat1.xyz = vec3(u_xlat34) * u_xlat1.xyz;
    u_xlat16_14.xy = fma_(vec2(_RimSmoothness), vec2(-0.499000013, 0.499000013), vec2(0.499000013, 0.500999987));
    u_xlat34 = dot(u_xlat1.xyz, u_xlat9.xyz);
    u_xlat34 = clamp(u_xlat34, 0.0, 1.0);
    u_xlat34 = (-u_xlat34) + 1.0;
    u_xlat34 = log2(u_xlat34);
    u_xlat34 = u_xlat34 * _RimPower;
    u_xlat34 = exp2(u_xlat34);
    u_xlat1.x = (-float(u_xlat16_14.x)) + float(u_xlat16_14.y);
    u_xlat34 = (-float(u_xlat16_14.x)) + u_xlat34;
    u_xlat1.x = float(1.0) / u_xlat1.x;
    u_xlat34 = u_xlat34 * u_xlat1.x;
    u_xlat34 = clamp(u_xlat34, 0.0, 1.0);
    u_xlat1.x = fma_(u_xlat34, -2.0, 3.0);
    u_xlat34 = u_xlat34 * u_xlat34;
    u_xlat34 = u_xlat34 * u_xlat1.x;
    u_xlat16_14.xyz = vec3(vec3(u_xlat34) * _RimColor.xyz);
    u_xlat16_14.xyz = u_xlat16_0.xxx * u_xlat16_14.xyz;
    u_xlatb0.xz = notEqual(vec2(0.0, 0.0), vec2(_AffectedRimByShadowStep, _AffectedSpecularByShadowStep));
    u_xlat16_54 = (-u_xlat16_54) + float(1.0);
    u_xlat16_15.xyz = u_xlat16_14.xyz * vec3(u_xlat16_54);
    u_xlat16_14.xyz = (u_xlatb0.x) ? u_xlat16_15.xyz : u_xlat16_14.xyz;
    u_xlat16_15.xy = fma_(vec2(_AnisotropicSmoothness), vec2(-0.499000013, 0.499000013), vec2(0.499000013, 0.500999987));
    u_xlat16_54 = dot(u_xlat16_4.xyz, u_xlat16_3.xyz);
    u_xlat16_3.xyz = vec3(vec3(u_xlat16_3.xyz) + u_xlat7.xyz);
    u_xlat16_55 = dot(u_xlat16_3.xyz, u_xlat16_3.xyz);
    u_xlat16_55 = inversesqrt(u_xlat16_55);
    u_xlat16_3.xyz = u_xlat16_3.xyz * vec3(u_xlat16_55);
    u_xlat0.x = dot(u_xlat16_3.xyz, u_xlat16_4.xyz);
    u_xlat1.x = dot(vec3(u_xlat16_3.xyz), v_TEXCOORD3.xyz);
    u_xlat16_55 = u_xlat16_39.y * _JitterIntensity;
    u_xlat18.xyz = fma_(vec3(u_xlat16_4.xyz), vec3(u_xlat16_55), v_TEXCOORD4.xyz);
    u_xlat53 = dot(u_xlat18.xyz, u_xlat18.xyz);
    u_xlat53 = inversesqrt(u_xlat53);
    u_xlat18.xyz = u_xlat18.xyz * vec3(u_xlat53);
    u_xlat1.y = dot(vec3(u_xlat16_3.xyz), u_xlat18.xyz);
    u_xlat1.xy = u_xlat1.xy / _AnisotropicIntensity.xyxx.xy;
    u_xlat16_54 = float(u_xlat51 / float(u_xlat16_54));
    u_xlat16_54 = max(u_xlat16_54, float(0.0));
    u_xlat16_54 = sqrt(u_xlat16_54);
    u_xlat16_4.x = float(u_xlat1.y * u_xlat1.y);
    u_xlat16_4.x = float(fma_(u_xlat1.x, u_xlat1.x, float(u_xlat16_4.x)));
    u_xlat16_4.x = u_xlat16_4.x * float(-2.0);
    u_xlat16_21 = float(u_xlat0.x + 1.0);
    u_xlat16_4.x = u_xlat16_4.x / u_xlat16_21;
    u_xlat16_4.x = u_xlat16_4.x * float(1.44269502);
    u_xlat16_4.x = exp2(u_xlat16_4.x);
    u_xlat0.x = (-float(u_xlat16_15.x)) + float(u_xlat16_15.y);
    u_xlat51 = fma_(float(u_xlat16_54), float(u_xlat16_4.x), (-float(u_xlat16_15.x)));
    u_xlat0.x = float(1.0) / u_xlat0.x;
    u_xlat0.x = u_xlat0.x * u_xlat51;
    u_xlat0.x = clamp(u_xlat0.x, 0.0, 1.0);
    u_xlat51 = fma_(u_xlat0.x, -2.0, 3.0);
    u_xlat0.x = u_xlat0.x * u_xlat0.x;
    u_xlat0.x = u_xlat0.x * u_xlat51;
    u_xlat0.x = float(u_xlat16_10.y) * u_xlat0.x;
    u_xlat1.xyz = u_xlat0.xxx * vec3(_AnisotropicColor.xyz);
    u_xlat7.xyz = fma_(u_xlat1.xyz, vec3(u_xlat17), (-u_xlat1.xyz));
    u_xlat1.xyz = fma_(vec3(_AffectedAnisotropicByShadowStep), u_xlat7.xyz, u_xlat1.xyz);
    u_xlat0.xw = fma_(v_TEXCOORD2.xy, _GlossMap_ST.xy, _GlossMap_ST.zw);
    u_xlat16_7.xyz = texture(_GlossMap, TEX_UV(u_xlat0.xw)).xyz;
    u_xlat0.x = dot(vec3(u_xlat16_3.xyz), u_xlat8.xyz);
    u_xlat0.x = fma_(u_xlat0.x, 0.5, 0.5);
    u_xlat16_3.xyz = fma_(vec3(_SpecularPower, _SpecularSmoothness, _SpecularSmoothness), vec3(-10.0, -0.499000013, 0.499000013), vec3(11.0, 0.499000013, 0.500999987));
    u_xlat16_3.x = exp2(u_xlat16_3.x);
    u_xlat16_54 = float(log2(abs(u_xlat0.x)));
    u_xlat16_3.x = u_xlat16_54 * u_xlat16_3.x;
    u_xlat16_3.x = exp2(u_xlat16_3.x);
    u_xlat16_3.x = fma_(u_xlat16_3.x, _SpecularXScaleYOffset.xyxx.x, _SpecularXScaleYOffset.xyxx.y);
    u_xlat16_3.x = clamp(u_xlat16_3.x, 0.0, 1.0);
    u_xlat16_37 = (-u_xlat16_3.y) + u_xlat16_3.z;
    u_xlat16_3.x = (-u_xlat16_3.y) + u_xlat16_3.x;
    u_xlat16_20 = float(1.0) / u_xlat16_37;
    u_xlat16_3.x = u_xlat16_20 * u_xlat16_3.x;
    u_xlat16_3.x = clamp(u_xlat16_3.x, 0.0, 1.0);
    u_xlat16_20 = fma_(u_xlat16_3.x, float(-2.0), float(3.0));
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_3.x;
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_20;
    u_xlat16_3.xyz = u_xlat16_3.xxx * _SpecularColor.xyz;
    u_xlat16_3.xyz = u_xlat16_10.yyy * u_xlat16_3.xyz;
    u_xlat16_3.xyz = u_xlat16_7.xyz * u_xlat16_3.xyz;
    u_xlat16_4.xyz = vec3(vec3(u_xlat17) * vec3(u_xlat16_3.xyz));
    u_xlat16_3.xyz = (u_xlatb0.z) ? u_xlat16_4.xyz : u_xlat16_3.xyz;
    u_xlat0.xyz = max(u_xlat11.xyz, vec3(u_xlat16_14.xyz));
    u_xlat1.xyz = max(u_xlat1.xyz, vec3(u_xlat16_3.xyz));
    u_xlat0.xyz = max(u_xlat0.xyz, u_xlat1.xyz);
    u_xlatb51 = float(0.0)!=_AmbientMode;
    u_xlat1.xyz = fma_(vec3(u_xlat16_12.xyz), u_xlat5.xyz, _AmbientColor.xyz);
    u_xlat5.xyz = u_xlat6.xyz * _AmbientColor.xyz;
    u_xlat1.xyz = (bool(u_xlatb51)) ? u_xlat1.xyz : u_xlat5.xyz;
    u_xlat0.xyz = fma_(u_xlat0.xyz, vec3(_AddIntensity), u_xlat1.xyz);
    u_xlat0.xyz = fma_(u_xlat2.xyz, vec3(_UVintensity), u_xlat0.xyz);
    u_xlat51 = float(u_xlat16_10.z) + -9.99999975e-06;
    u_xlat51 = u_xlat51 * 1.00392532;
    u_xlat51 = clamp(u_xlat51, 0.0, 1.0);
    u_xlat1.x = fma_(u_xlat51, -2.0, 3.0);
    u_xlat51 = u_xlat51 * u_xlat51;
    u_xlat51 = u_xlat51 * u_xlat1.x;
    u_xlat16_3.x = u_xlat16_10.w * _Transparency;
    u_xlat16_20 = float(u_xlat51 * float(u_xlat16_3.x));
    u_xlatb1 = _AlphaToMaskAvailable!=0.0;
    u_xlati18 = int((0.0>=_AlphaClipThreshold) ? 0xFFFFFFFFu : uint(0));
    u_xlat16_37 = dFdx(u_xlat16_20);
    u_xlat16_54 = dFdy(u_xlat16_20);
    u_xlat16_37 = abs(u_xlat16_54) + abs(u_xlat16_37);
    u_xlat16_3.x = float(fma_(float(u_xlat16_3.x), u_xlat51, (-_AlphaClipThreshold)));
    u_xlat16_54 = fma_((-u_xlat16_37), float(0.5), u_xlat16_3.x);
    u_xlat16_37 = max(u_xlat16_37, float(9.99999975e-05));
    u_xlat16_37 = u_xlat16_54 / u_xlat16_37;
    u_xlat16_37 = u_xlat16_37 + float(1.0);
    u_xlat16_37 = clamp(u_xlat16_37, 0.0, 1.0);
    u_xlati51 = ~(u_xlati18);
    u_xlati51 = u_xlatb1 ? u_xlati51 : int(0);
    u_xlat35 = float(u_xlat16_37) + -9.99999975e-05;
    u_xlat16_37 = (u_xlati18 != 0) ? float(0.999899983) : float(u_xlat35);
    u_xlat16_3.x = (u_xlati51 != 0) ? u_xlat16_37 : u_xlat16_3.x;
    u_xlatb51 = u_xlat16_3.x<float(0.0);
    if(((int(u_xlatb51) * int(0xffffffffu)))!=0){discard;}
    gl_FragColor.w = (u_xlatb1) ? u_xlat16_20 : float(1.0);
    gl_FragColor.xyz = vec3(u_xlat0.xyz);
}
`;var z_=`#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
attribute vec4 tangent;
uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

uniform vec4 unity_WorldTransformParams;
uniform vec4 _MainTex_ST;
uniform vec3 _SphericalNormalCorrectOrigin;
uniform float _OutlineWidth;
uniform float _OutlineMaskScale;
uniform float _OutlineDistance;
uniform float _SphericalNormalCorrect;
uniform sampler2D _ControlMap2;
varying vec4 v_TEXCOORD0;
varying vec3 v_TEXCOORD1;
varying vec4 v_TEXCOORD2;
varying vec4 v_TEXCOORD3;
varying vec4 v_TEXCOORD4;
varying vec4 v_TEXCOORD5;
varying vec4 v_TEXCOORD6;
void main() {
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinnormal_vertex>
  vec3 skinnedTangent = tangent.xyz;
  #ifdef USE_SKINNING
  skinnedTangent = (skinMatrix * vec4(skinnedTangent, 0.0)).xyz;
  #endif
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // Unity's object space for a skinned mesh is its root bone's
  mat4 meshToObject = uWorldToObject * modelMatrix;
  vec4 in_POSITION0 = vec4((meshToObject * vec4(transformed, 1.0)).xyz, 1.0);
  vec3 in_NORMAL0 = normalize(mat3(meshToObject) * objectNormal);
  vec4 in_TANGENT0 = vec4(normalize(mat3(meshToObject) * skinnedTangent), tangent.w);
  vec4 in_TEXCOORD0 = vec4(U2G(uv), 0.0, 0.0);
  vec4 in_TEXCOORD1 = vec4(0.0);
  mat4 uMatrixVP = projectionMatrix * viewMatrix;
  const mat4 uIdentity = mat4(1.0);
    vec4 u_xlat0;
    vec4 u_xlat1;
    vec3 u_xlat2;
    vec3 u_xlat3;
    float u_xlat9;
    bool u_xlatb9;
    u_xlat0.xyz = in_POSITION0.yyy * uObjectToWorld[1].xyz;
    u_xlat0.xyz = fma_(uObjectToWorld[0].xyz, in_POSITION0.xxx, u_xlat0.xyz);
    u_xlat0.xyz = fma_(uObjectToWorld[2].xyz, in_POSITION0.zzz, u_xlat0.xyz);
    u_xlat0.xyz = u_xlat0.xyz + uObjectToWorld[3].xyz;
    u_xlat3.x = u_xlat0.y * uMatrixVP[1].w;
    u_xlat0.x = fma_(uMatrixVP[0].w, u_xlat0.x, u_xlat3.x);
    u_xlat0.x = fma_(uMatrixVP[2].w, u_xlat0.z, u_xlat0.x);
    u_xlat0.x = u_xlat0.x + uMatrixVP[3].w;
    u_xlat0.x = min(u_xlat0.x, float(_OutlineDistance));
    u_xlat3.xy = fma_(in_TEXCOORD0.xy, _MainTex_ST.xy, _MainTex_ST.zw);
    u_xlat3.x = float(textureLod(_ControlMap2, TEX_UV(u_xlat3.xy), 0.0).x);
    u_xlat3.x = u_xlat3.x * float(_OutlineMaskScale);
    u_xlat1.xyz = vec3(in_NORMAL0.xyz) * vec3(_OutlineWidth);
    u_xlat3.xyz = u_xlat3.xxx * u_xlat1.xyz;
    u_xlat0.xyz = fma_(u_xlat3.xyz, u_xlat0.xxx, in_POSITION0.xyz);
    u_xlat1.xyz = u_xlat0.yyy * uObjectToWorld[1].xyz;
    u_xlat0.xyw = fma_(uObjectToWorld[0].xyz, u_xlat0.xxx, u_xlat1.xyz);
    u_xlat0.xyz = fma_(uObjectToWorld[2].xyz, u_xlat0.zzz, u_xlat0.xyw);
    u_xlat0.xyz = u_xlat0.xyz + uObjectToWorld[3].xyz;
    u_xlat1 = u_xlat0.yyyy * uMatrixVP[1];
    u_xlat1 = fma_(uMatrixVP[0], u_xlat0.xxxx, u_xlat1);
    u_xlat1 = fma_(uMatrixVP[2], u_xlat0.zzzz, u_xlat1);
    v_TEXCOORD0.xyz = u_xlat0.xyz;
    gl_Position = u_xlat1 + uMatrixVP[3];
    v_TEXCOORD0.w = 0.0;
    u_xlat0.x = dot(vec3(in_NORMAL0.xyz), uWorldToObject[0].xyz);
    u_xlat0.y = dot(vec3(in_NORMAL0.xyz), uWorldToObject[1].xyz);
    u_xlat0.z = dot(vec3(in_NORMAL0.xyz), uWorldToObject[2].xyz);
    u_xlat9 = dot(u_xlat0.xyz, u_xlat0.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat0.xyz = vec3(u_xlat9) * u_xlat0.xyz;
    v_TEXCOORD1.xyz = vec3(u_xlat0.xyz);
    v_TEXCOORD2.xy = in_TEXCOORD0.xy;
    v_TEXCOORD2.zw = vec2(0.0, 0.0);
    u_xlat1.xyz = in_TANGENT0.yyy * uObjectToWorld[1].xyz;
    u_xlat1.xyz = fma_(uObjectToWorld[0].xyz, in_TANGENT0.xxx, u_xlat1.xyz);
    u_xlat1.xyz = fma_(uObjectToWorld[2].xyz, in_TANGENT0.zzz, u_xlat1.xyz);
    u_xlat9 = dot(u_xlat1.xyz, u_xlat1.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xyz = vec3(u_xlat9) * u_xlat1.xyz;
    v_TEXCOORD3.xyz = u_xlat1.xyz;
    v_TEXCOORD3.w = 0.0;
    u_xlat2.xyz = u_xlat0.zxy * u_xlat1.yzx;
    u_xlat1.xyz = fma_(u_xlat0.yzx, u_xlat1.zxy, (-u_xlat2.xyz));
    u_xlatb9 = unity_WorldTransformParams.w>=float(0.0);
    u_xlat9 = (u_xlatb9) ? 1.0 : -1.0;
    u_xlat9 = u_xlat9 * in_TANGENT0.w;
    v_TEXCOORD4.xyz = vec3(u_xlat9) * u_xlat1.xyz;
    v_TEXCOORD4.w = 0.0;
    u_xlat1.xy = in_POSITION0.xz + (-_SphericalNormalCorrectOrigin.xyzx.xz);
    u_xlat9 = dot(u_xlat1.xy, u_xlat1.xy);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xy = vec2(u_xlat9) * u_xlat1.xy;
    u_xlat2.x = dot(u_xlat1.xy, uWorldToObject[0].xz);
    u_xlat2.y = dot(u_xlat1.xy, uWorldToObject[1].xz);
    u_xlat2.z = dot(u_xlat1.xy, uWorldToObject[2].xz);
    u_xlat9 = dot(u_xlat2.xyz, u_xlat2.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xyz = fma_(u_xlat2.xyz, vec3(u_xlat9), (-u_xlat0.xyz));
    v_TEXCOORD5.xyz = fma_(vec3(_SphericalNormalCorrect), u_xlat1.xyz, u_xlat0.xyz);
    v_TEXCOORD5.w = 0.0;
    v_TEXCOORD6.xyz = in_TEXCOORD1.xyz;
    v_TEXCOORD6.w = 0.0;
}
`;var F_=`uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
#define _WorldSpaceCameraPos cameraPosition
const mat4 uIdentity = mat4(1.0);
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

uniform float _AlphaToMaskAvailable;
uniform vec4 _MainLightPosition;
uniform vec4 _MainLightColor;
uniform vec4 unity_OrthoParams;
uniform vec4 unity_LightData;
uniform vec4 unity_SHAr;
uniform vec4 unity_SHAg;
uniform vec4 unity_SHAb;
uniform vec4 _OutlineColor;
uniform vec4 _AmbientColor;
uniform vec4 _MainColor;
uniform vec4 _MatcapColor;
uniform vec4 _RimColor;
uniform vec4 _KeyLightColor;
uniform vec4 _DetailMask_ST;
uniform vec4 _2ndShadowColor;
uniform vec4 _ShadowBorderColor;
uniform vec4 _MainTex_ST;
uniform vec4 _1stShadowColor;
uniform vec4 _GlossMap_ST;
uniform vec4 _UVTexMask_ST;
uniform vec4 _SpecularColor;
uniform vec4 _AnisotropicColor;
uniform vec4 _UVColor;
uniform vec3 _InverseNormal;
uniform vec3 _MainLightOffset;
uniform vec2 _SpecularXScaleYOffset;
uniform vec2 _AnisotropicIntensity;
uniform float _OverrideMainLightColor;
uniform float _UVintensity;
uniform float _OutlineBlendFinalColor;
uniform float _OutlineClipThreshold;
uniform float _AffectedRimByShadowStep;
uniform float _MainLightIntensity;
uniform float _AffectedSpecularByShadowStep;
uniform float _AnisotropicSmoothness;
uniform float _SpecularSmoothness;
uniform float _SpecularPower;
uniform float _AffectedAnisotropicByShadowStep;
uniform float _MatcapBlendLevel;
uniform float _AffectedMatcapByShadowStep;
uniform float _JitterIntensity;
uniform float _RimPower;
uniform float _AddIntensity;
uniform float _1stShadowFather;
uniform float _ShadowBorderRange;
uniform float _RimSmoothness;
uniform float _ReceiveShadowMappingAmount;
uniform float _AmbientMode;
uniform float _NormalScale;
uniform float _1stShadowStep;
uniform float _Transparency;
uniform float _2ndShadowStep;
uniform float _2ndShadowFather;
uniform float _AlphaClipThreshold;
uniform sampler2D _MainTex;
uniform sampler2D _NormalTex;
uniform sampler2D _DetailMask;
uniform sampler2D _ControlMap1;
uniform sampler2D _1stShadowTex;
uniform sampler2D _2ndShadowTex;
uniform sampler2D _ControlMap2;
uniform sampler2D _MatcapTex;
uniform sampler2D _GlossMap;
uniform sampler2D _UVTexMask;
varying vec4 v_TEXCOORD0;
varying vec3 v_TEXCOORD1;
varying vec4 v_TEXCOORD2;
varying vec4 v_TEXCOORD3;
varying vec4 v_TEXCOORD4;
varying vec4 v_TEXCOORD5;
void main() {
    vec3 u_xlat0;
    vec3 u_xlat16_0;
    bool u_xlatb0;
    vec3 u_xlat1;
    vec3 u_xlat16_1;
    vec3 u_xlat2;
    vec4 u_xlat16_2;
    vec3 u_xlat16_3;
    vec3 u_xlat4;
    vec3 u_xlat16_4;
    vec4 u_xlat5;
    vec4 u_xlat16_5;
    bvec2 u_xlatb5;
    vec3 u_xlat6;
    vec3 u_xlat16_6;
    vec3 u_xlat7;
    vec2 u_xlat16_7;
    vec3 u_xlat16_8;
    vec3 u_xlat9;
    vec3 u_xlat16_10;
    vec3 u_xlat11;
    bool u_xlatb12;
    vec3 u_xlat14;
    float u_xlat16_15;
    vec2 u_xlat16_20;
    float u_xlat16_22;
    float u_xlat24;
    int u_xlati24;
    bool u_xlatb24;
    vec2 u_xlat26;
    vec2 u_xlat16_26;
    float u_xlat16_27;
    float u_xlat36;
    int u_xlati36;
    bool u_xlatb36;
    float u_xlat37;
    bool u_xlatb37;
    float u_xlat38;
    float u_xlat16_39;
    float u_xlat40;
    float u_xlat16_44;
    u_xlat0.xy = fma_(v_TEXCOORD2.xy, _MainTex_ST.xy, _MainTex_ST.zw);
    u_xlat16_1.xyz = texture(_ControlMap2, TEX_UV(u_xlat0.xy)).xzw;
    u_xlat24 = float(u_xlat16_1.x) + (-_OutlineClipThreshold);
    u_xlatb24 = u_xlat24<0.0;
    if(((int(u_xlatb24) * int(0xffffffffu)))!=0){discard;}
    u_xlat16_2 = texture(_ControlMap1, TEX_UV(u_xlat0.xy));
    u_xlat24 = float(u_xlat16_2.z) + -9.99999975e-06;
    u_xlat24 = u_xlat24 * 1.00392532;
    u_xlat24 = clamp(u_xlat24, 0.0, 1.0);
    u_xlat36 = fma_(u_xlat24, -2.0, 3.0);
    u_xlat24 = u_xlat24 * u_xlat24;
    u_xlat24 = u_xlat24 * u_xlat36;
    u_xlat16_3.x = u_xlat16_2.w * _Transparency;
    u_xlat16_15 = float(u_xlat24 * float(u_xlat16_3.x));
    u_xlat16_3.x = float(fma_(float(u_xlat16_3.x), u_xlat24, (-_AlphaClipThreshold)));
    u_xlat16_27 = dFdx(u_xlat16_15);
    u_xlat16_39 = dFdy(u_xlat16_15);
    u_xlat16_27 = abs(u_xlat16_39) + abs(u_xlat16_27);
    u_xlat16_39 = fma_((-u_xlat16_27), float(0.5), u_xlat16_3.x);
    u_xlat16_27 = max(u_xlat16_27, float(9.99999975e-05));
    u_xlat16_27 = u_xlat16_39 / u_xlat16_27;
    u_xlat16_27 = u_xlat16_27 + float(1.0);
    u_xlat16_27 = clamp(u_xlat16_27, 0.0, 1.0);
    u_xlat24 = float(u_xlat16_27) + -9.99999975e-05;
    u_xlati36 = int((0.0>=_AlphaClipThreshold) ? 0xFFFFFFFFu : uint(0));
    u_xlat16_27 = (u_xlati36 != 0) ? float(0.999899983) : float(u_xlat24);
    u_xlati24 = ~(u_xlati36);
    u_xlatb36 = _AlphaToMaskAvailable!=0.0;
    u_xlati24 = u_xlatb36 ? u_xlati24 : int(0);
    gl_FragColor.w = (u_xlatb36) ? u_xlat16_15 : float(1.0);
    u_xlat16_3.x = (u_xlati24 != 0) ? u_xlat16_27 : u_xlat16_3.x;
    u_xlatb24 = u_xlat16_3.x<float(0.0);
    if(((int(u_xlatb24) * int(0xffffffffu)))!=0){discard;}
    u_xlat16_3.x = dot(v_TEXCOORD1.xyz, v_TEXCOORD1.xyz);
    u_xlat16_3.x = inversesqrt(u_xlat16_3.x);
    u_xlat16_3.xyz = u_xlat16_3.xxx * v_TEXCOORD1.xyz;
    u_xlat4.xyz = (-v_TEXCOORD0.xyz) + _WorldSpaceCameraPos.xyzx.xyz;
    u_xlat5.z = float(u_xlat16_3.x) * u_xlat4.x;
    u_xlat6.z = float(u_xlat16_3.y) * u_xlat4.y;
    u_xlat5.x = u_xlat4.x * v_TEXCOORD3.x;
    u_xlat5.y = u_xlat4.x * v_TEXCOORD4.x;
    u_xlat6.x = u_xlat4.y * v_TEXCOORD3.y;
    u_xlat6.y = u_xlat4.y * v_TEXCOORD4.y;
    u_xlat5.xyz = u_xlat5.xyz + u_xlat6.xyz;
    u_xlat6.z = float(u_xlat16_3.z) * u_xlat4.z;
    u_xlat6.x = u_xlat4.z * v_TEXCOORD3.z;
    u_xlat6.y = u_xlat4.z * v_TEXCOORD4.z;
    u_xlat5.xyz = u_xlat5.xyz + u_xlat6.xyz;
    u_xlat24 = dot(u_xlat5.xyz, u_xlat5.xyz);
    u_xlat24 = inversesqrt(u_xlat24);
    u_xlat5.xyz = vec3(u_xlat24) * u_xlat5.xyz;
    u_xlat24 = _NormalScale;
    u_xlat24 = clamp(u_xlat24, 0.0, 1.0);
    u_xlat16_6.xyz = texture(_NormalTex, TEX_UV(u_xlat0.xy)).xyz;
    u_xlat36 = fma_(float(u_xlat16_6.z), 2.0, -2.0);
    u_xlat16_7.xy = fma_(u_xlat16_6.xy, vec2(2.0, 2.0), vec2(-1.0, -1.0));
    u_xlat16_7.xy = vec2(vec2(u_xlat16_7.xy) * vec2(_NormalScale));
    u_xlat6.z = fma_(u_xlat24, u_xlat36, 1.0);
    u_xlat7.z = u_xlat6.z;
    u_xlat7.xy = vec2(u_xlat16_7.xy);
    u_xlat24 = dot(u_xlat5.xyz, u_xlat7.xyz);
    u_xlat24 = clamp(u_xlat24, 0.0, 1.0);
    u_xlat24 = (-u_xlat24) + 1.0;
    u_xlat24 = log2(u_xlat24);
    u_xlat24 = u_xlat24 * _RimPower;
    u_xlat24 = exp2(u_xlat24);
    u_xlat16_8.xy = fma_(vec2(_RimSmoothness), vec2(-0.499000013, 0.499000013), vec2(0.499000013, 0.500999987));
    u_xlat24 = u_xlat24 + (-float(u_xlat16_8.x));
    u_xlat36 = (-float(u_xlat16_8.x)) + float(u_xlat16_8.y);
    u_xlat36 = float(1.0) / u_xlat36;
    u_xlat24 = u_xlat36 * u_xlat24;
    u_xlat24 = clamp(u_xlat24, 0.0, 1.0);
    u_xlat36 = fma_(u_xlat24, -2.0, 3.0);
    u_xlat24 = u_xlat24 * u_xlat24;
    u_xlat24 = u_xlat24 * u_xlat36;
    u_xlat16_8.xyz = vec3(vec3(u_xlat24) * _RimColor.xyz);
    u_xlat16_8.xyz = u_xlat16_1.yyy * u_xlat16_8.xyz;
    u_xlat24 = float(u_xlat16_1.z) * float(_MatcapColor.w);
    u_xlat16_39 = float(_2ndShadowStep + 1.0);
    u_xlat16_44 = float(_1stShadowStep + 1.0);
    u_xlat16_39 = u_xlat16_39 * u_xlat16_44;
    u_xlat16_39 = fma_(u_xlat16_39, float(0.5), float(-1.0));
    u_xlat16_44 = float(float(u_xlat16_39) + _2ndShadowFather);
    u_xlat16_39 = float(float(u_xlat16_39) + (-_2ndShadowFather));
    u_xlat36 = (-float(u_xlat16_39)) + float(u_xlat16_44);
    u_xlat36 = float(1.0) / u_xlat36;
    u_xlat1.x = v_TEXCOORD3.x;
    u_xlat1.y = v_TEXCOORD4.x;
    u_xlat1.z = v_TEXCOORD5.x;
    u_xlat6.xy = u_xlat7.xy;
    u_xlat1.x = dot(u_xlat1.xyz, u_xlat6.xyz);
    u_xlat5.x = v_TEXCOORD3.y;
    u_xlat5.y = v_TEXCOORD4.y;
    u_xlat5.z = v_TEXCOORD5.y;
    u_xlat6.xy = u_xlat7.xy;
    u_xlat1.y = dot(u_xlat5.xyz, u_xlat6.xyz);
    u_xlat5.x = v_TEXCOORD3.z;
    u_xlat5.y = v_TEXCOORD4.z;
    u_xlat5.z = v_TEXCOORD5.z;
    u_xlat1.z = dot(u_xlat5.xyz, u_xlat7.xyz);
    u_xlat5.x = dot(u_xlat1.xyz, uWorldToObject[0].xyz);
    u_xlat5.y = dot(u_xlat1.xyz, uWorldToObject[1].xyz);
    u_xlat5.z = dot(u_xlat1.xyz, uWorldToObject[2].xyz);
    u_xlat26.xy = fma_(v_TEXCOORD2.xy, _DetailMask_ST.xy, _DetailMask_ST.zw);
    u_xlat16_26.xy = texture(_DetailMask, TEX_UV(u_xlat26.xy)).xy;
    u_xlat6.xyz = vec3(u_xlat16_26.xxx) * _InverseNormal.xyzx.xyz;
    u_xlat5.xyz = u_xlat5.xyz * u_xlat6.xyz;
    u_xlat6.x = dot(u_xlat5.xyz, uObjectToWorld[0].xyz);
    u_xlat6.y = dot(u_xlat5.xyz, uObjectToWorld[1].xyz);
    u_xlat6.z = dot(u_xlat5.xyz, uObjectToWorld[2].xyz);
    u_xlat5.xyz = (-u_xlat1.xyz) + u_xlat6.xyz;
    u_xlat5.xyz = fma_(vec3(u_xlat16_26.xxx), u_xlat5.xyz, u_xlat1.xyz);
    u_xlat16_44 = u_xlat16_26.y * _JitterIntensity;
    u_xlat6.xyz = fma_(vec3(u_xlat16_3.xyz), vec3(u_xlat16_44), v_TEXCOORD4.xyz);
    u_xlat9.xyz = _MainLightPosition.xyz + _MainLightOffset.xyzx.xyz;
    u_xlat37 = dot(u_xlat9.xyz, u_xlat5.xyz);
    u_xlat16_44 = dot(u_xlat9.xyz, u_xlat1.xyz);
    u_xlat37 = max(u_xlat37, float(u_xlat16_44));
    u_xlat26.x = fma_(u_xlat37, float(u_xlat16_2.x), (-float(u_xlat16_39)));
    u_xlat36 = u_xlat36 * u_xlat26.x;
    u_xlat36 = clamp(u_xlat36, 0.0, 1.0);
    u_xlat26.x = fma_(u_xlat36, -2.0, 3.0);
    u_xlat36 = u_xlat36 * u_xlat36;
    u_xlat38 = u_xlat36 * u_xlat26.x;
    u_xlat16_39 = float(fma_((-u_xlat26.x), u_xlat36, 1.0));
    u_xlat16_44 = float((-_1stShadowFather) + _1stShadowStep);
    u_xlat36 = fma_(u_xlat37, float(u_xlat16_2.x), (-float(u_xlat16_44)));
    u_xlat16_10.x = float(_1stShadowFather + _1stShadowStep);
    u_xlat26.x = (-float(u_xlat16_44)) + float(u_xlat16_10.x);
    u_xlat16_44 = u_xlat16_44 + (-_ShadowBorderRange);
    u_xlat40 = (-float(u_xlat16_44)) + float(u_xlat16_10.x);
    u_xlat2.x = fma_(u_xlat37, float(u_xlat16_2.x), (-float(u_xlat16_44)));
    u_xlat40 = float(1.0) / u_xlat40;
    u_xlat2.x = u_xlat2.x * u_xlat40;
    u_xlat2.x = clamp(u_xlat2.x, 0.0, 1.0);
    u_xlat26.x = float(1.0) / u_xlat26.x;
    u_xlat36 = u_xlat36 * u_xlat26.x;
    u_xlat36 = clamp(u_xlat36, 0.0, 1.0);
    u_xlat26.x = fma_(u_xlat36, -2.0, 3.0);
    u_xlat36 = u_xlat36 * u_xlat36;
    u_xlat36 = u_xlat36 * u_xlat26.x;
    u_xlat26.x = float(unity_LightData.z) + -1.0;
    u_xlat40 = _ReceiveShadowMappingAmount * _ReceiveShadowMappingAmount;
    u_xlat26.x = fma_(u_xlat26.x, u_xlat40, 1.0);
    u_xlat16_44 = float(min(u_xlat36, u_xlat26.x));
    u_xlat16_10.x = float(min(u_xlat38, float(u_xlat16_44)));
    u_xlat16_10.x = (-u_xlat16_10.x) + float(1.0);
    u_xlat16_22 = (-u_xlat16_10.x) + float(1.0);
    u_xlat36 = (-float(u_xlat16_10.x)) + 1.0;
    u_xlat16_10.xyz = u_xlat16_8.xyz * vec3(u_xlat16_22);
    u_xlatb5.xy = notEqual(vec2(0.0, 0.0), vec2(_AffectedRimByShadowStep, _AffectedSpecularByShadowStep));
    u_xlat16_8.xyz = (u_xlatb5.x) ? u_xlat16_10.xyz : u_xlat16_8.xyz;
    u_xlat5.xz = u_xlat1.yy * viewMatrix[1].xy;
    u_xlat5.xz = fma_(viewMatrix[0].xy, u_xlat1.xx, u_xlat5.xz);
    u_xlat5.xz = fma_(viewMatrix[2].xy, u_xlat1.zz, u_xlat5.xz);
    u_xlat5.xz = fma_(u_xlat5.xz, vec2(0.5, 0.5), vec2(0.5, 0.5));
    u_xlat16_5.xzw = texture(_MatcapTex, TEX_UV(u_xlat5.xz)).xyz;
    u_xlat5.xzw = vec3(u_xlat16_5.xzw) * vec3(_MatcapColor.xyz);
    u_xlat5.xzw = vec3(u_xlat24) * u_xlat5.xzw;
    u_xlat5.xzw = u_xlat5.xzw * vec3(_MatcapBlendLevel);
    u_xlat11.xyz = fma_(u_xlat5.xzw, vec3(u_xlat36), (-u_xlat5.xzw));
    u_xlat5.xzw = fma_(vec3(_AffectedMatcapByShadowStep), u_xlat11.xyz, u_xlat5.xzw);
    u_xlat5.xzw = max(vec3(u_xlat16_8.xyz), u_xlat5.xzw);
    u_xlat24 = dot(u_xlat6.xyz, u_xlat6.xyz);
    u_xlat24 = inversesqrt(u_xlat24);
    u_xlat6.xyz = vec3(u_xlat24) * u_xlat6.xyz;
    u_xlat24 = dot(u_xlat4.xyz, u_xlat4.xyz);
    u_xlat24 = inversesqrt(u_xlat24);
    u_xlat4.xyz = vec3(u_xlat24) * u_xlat4.xyz;
    u_xlatb24 = unity_OrthoParams.w==0.0;
    u_xlat16_8.x = (u_xlatb24) ? float(u_xlat4.x) : float(viewMatrix[0].z);
    u_xlat16_8.y = (u_xlatb24) ? float(u_xlat4.y) : float(viewMatrix[1].z);
    u_xlat16_8.z = (u_xlatb24) ? float(u_xlat4.z) : float(viewMatrix[2].z);
    u_xlat16_10.xyz = vec3(u_xlat9.xyz + vec3(u_xlat16_8.xyz));
    u_xlat16_8.x = dot(u_xlat16_3.xyz, u_xlat16_8.xyz);
    u_xlat16_8.x = float(u_xlat37 / float(u_xlat16_8.x));
    u_xlat16_8.x = max(u_xlat16_8.x, float(0.0));
    u_xlat16_8.x = sqrt(u_xlat16_8.x);
    u_xlat16_20.x = dot(u_xlat16_10.xyz, u_xlat16_10.xyz);
    u_xlat16_20.x = inversesqrt(u_xlat16_20.x);
    u_xlat16_10.xyz = u_xlat16_20.xxx * u_xlat16_10.xyz;
    u_xlat24 = dot(vec3(u_xlat16_10.xyz), u_xlat6.xyz);
    u_xlat24 = u_xlat24 / _AnisotropicIntensity.xyxx.y;
    u_xlat16_20.x = float(u_xlat24 * u_xlat24);
    u_xlat24 = dot(vec3(u_xlat16_10.xyz), v_TEXCOORD3.xyz);
    u_xlat24 = u_xlat24 / _AnisotropicIntensity.xyxx.x;
    u_xlat16_20.x = float(fma_(u_xlat24, u_xlat24, float(u_xlat16_20.x)));
    u_xlat16_20.x = u_xlat16_20.x * float(-2.0);
    u_xlat24 = dot(u_xlat16_10.xyz, u_xlat16_3.xyz);
    u_xlat1.x = dot(vec3(u_xlat16_10.xyz), u_xlat1.xyz);
    u_xlat1.x = fma_(u_xlat1.x, 0.5, 0.5);
    u_xlat16_3.x = float(log2(abs(u_xlat1.x)));
    u_xlat16_15 = float(u_xlat24 + 1.0);
    u_xlat16_15 = u_xlat16_20.x / u_xlat16_15;
    u_xlat16_15 = u_xlat16_15 * float(1.44269502);
    u_xlat16_15 = exp2(u_xlat16_15);
    u_xlat16_20.xy = fma_(vec2(_AnisotropicSmoothness), vec2(-0.499000013, 0.499000013), vec2(0.499000013, 0.500999987));
    u_xlat24 = fma_(float(u_xlat16_8.x), float(u_xlat16_15), (-float(u_xlat16_20.x)));
    u_xlat1.x = (-float(u_xlat16_20.x)) + float(u_xlat16_20.y);
    u_xlat1.x = float(1.0) / u_xlat1.x;
    u_xlat24 = u_xlat24 * u_xlat1.x;
    u_xlat24 = clamp(u_xlat24, 0.0, 1.0);
    u_xlat1.x = fma_(u_xlat24, -2.0, 3.0);
    u_xlat24 = u_xlat24 * u_xlat24;
    u_xlat24 = u_xlat24 * u_xlat1.x;
    u_xlat24 = float(u_xlat16_2.y) * u_xlat24;
    u_xlat1.xyz = vec3(u_xlat24) * vec3(_AnisotropicColor.xyz);
    u_xlat4.xyz = fma_(u_xlat1.xyz, vec3(u_xlat36), (-u_xlat1.xyz));
    u_xlat1.xyz = fma_(vec3(_AffectedAnisotropicByShadowStep), u_xlat4.xyz, u_xlat1.xyz);
    u_xlat16_8.xyz = fma_(vec3(_SpecularPower, _SpecularSmoothness, _SpecularSmoothness), vec3(-10.0, -0.499000013, 0.499000013), vec3(11.0, 0.499000013, 0.500999987));
    u_xlat16_15 = exp2(u_xlat16_8.x);
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_15;
    u_xlat16_3.x = exp2(u_xlat16_3.x);
    u_xlat16_3.x = fma_(u_xlat16_3.x, _SpecularXScaleYOffset.xyxx.x, _SpecularXScaleYOffset.xyxx.y);
    u_xlat16_3.x = clamp(u_xlat16_3.x, 0.0, 1.0);
    u_xlat16_3.x = (-u_xlat16_8.y) + u_xlat16_3.x;
    u_xlat16_15 = (-u_xlat16_8.y) + u_xlat16_8.z;
    u_xlat16_15 = float(1.0) / u_xlat16_15;
    u_xlat16_3.x = u_xlat16_15 * u_xlat16_3.x;
    u_xlat16_3.x = clamp(u_xlat16_3.x, 0.0, 1.0);
    u_xlat16_15 = fma_(u_xlat16_3.x, float(-2.0), float(3.0));
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_3.x;
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_15;
    u_xlat16_3.xyz = u_xlat16_3.xxx * _SpecularColor.xyz;
    u_xlat16_3.xyz = u_xlat16_2.yyy * u_xlat16_3.xyz;
    u_xlat14.xz = fma_(v_TEXCOORD2.xy, _GlossMap_ST.xy, _GlossMap_ST.zw);
    u_xlat16_4.xyz = texture(_GlossMap, TEX_UV(u_xlat14.xz)).xyz;
    u_xlat16_3.xyz = u_xlat16_3.xyz * u_xlat16_4.xyz;
    u_xlat16_8.xyz = vec3(vec3(u_xlat36) * vec3(u_xlat16_3.xyz));
    u_xlat16_3.xyz = (u_xlatb5.y) ? u_xlat16_8.xyz : u_xlat16_3.xyz;
    u_xlat1.xyz = max(u_xlat1.xyz, vec3(u_xlat16_3.xyz));
    u_xlat1.xyz = max(u_xlat1.xyz, u_xlat5.xzw);
    u_xlat16_4.xyz = texture(_2ndShadowTex, TEX_UV(u_xlat0.xy)).xyz;
    u_xlat16_5.xyz = texture(_1stShadowTex, TEX_UV(u_xlat0.xy)).xyz;
    u_xlat16_0.xyz = texture(_MainTex, TEX_UV(u_xlat0.xy)).xyz;
    u_xlat5.xyz = vec3(u_xlat16_5.xyz) * _1stShadowColor.xyz;
    u_xlat16_3.xyz = vec3(fma_(vec3(u_xlat16_4.xyz), _2ndShadowColor.xyz, (-u_xlat5.xyz)));
    u_xlat16_3.xyz = vec3(fma_(vec3(u_xlat16_39), vec3(u_xlat16_3.xyz), u_xlat5.xyz));
    u_xlat16_8.xyz = vec3(fma_(vec3(u_xlat16_0.xyz), _MainColor.xyz, (-vec3(u_xlat16_3.xyz))));
    u_xlat36 = fma_(u_xlat2.x, -2.0, 3.0);
    u_xlat37 = u_xlat2.x * u_xlat2.x;
    u_xlat36 = u_xlat36 * u_xlat37;
    u_xlat16_39 = float(min(u_xlat26.x, u_xlat36));
    u_xlat36 = (-float(u_xlat16_39)) + float(u_xlat16_44);
    u_xlat36 = min(abs(u_xlat36), 1.0);
    u_xlat16_10.xyz = vec3(vec3(u_xlat36) * _ShadowBorderColor.xyz);
    u_xlat16_3.xyz = fma_(u_xlat16_10.xyz, u_xlat16_8.xyz, u_xlat16_3.xyz);
    u_xlat16_8.xyz = vec3(fma_(vec3(u_xlat16_0.xyz), _MainColor.xyz, (-vec3(u_xlat16_3.xyz))));
    u_xlat16_3.xyz = fma_(vec3(u_xlat16_44), u_xlat16_8.xyz, u_xlat16_3.xyz);
    u_xlat0.x = log2(abs(float(unity_SHAr.w)));
    u_xlat0.x = u_xlat0.x * 0.416666657;
    u_xlat0.x = exp2(u_xlat0.x);
    u_xlat0.x = fma_(u_xlat0.x, 1.05499995, -0.0549999997);
    u_xlatb12 = float(0.00313080009)>=unity_SHAr.w;
    u_xlat16_39 = unity_SHAr.w * float(12.9232101);
    u_xlat0.x = (u_xlatb12) ? float(u_xlat16_39) : u_xlat0.x;
    u_xlat36 = log2(abs(float(unity_SHAg.w)));
    u_xlat36 = u_xlat36 * 0.416666657;
    u_xlat36 = exp2(u_xlat36);
    u_xlat36 = fma_(u_xlat36, 1.05499995, -0.0549999997);
    u_xlatb37 = float(0.00313080009)>=unity_SHAg.w;
    u_xlat16_39 = unity_SHAg.w * float(12.9232101);
    u_xlat0.y = (u_xlatb37) ? float(u_xlat16_39) : u_xlat36;
    u_xlat36 = log2(abs(float(unity_SHAb.w)));
    u_xlat36 = u_xlat36 * 0.416666657;
    u_xlat36 = exp2(u_xlat36);
    u_xlat36 = fma_(u_xlat36, 1.05499995, -0.0549999997);
    u_xlatb37 = float(0.00313080009)>=unity_SHAb.w;
    u_xlat16_39 = unity_SHAb.w * float(12.9232101);
    u_xlat0.z = (u_xlatb37) ? float(u_xlat16_39) : u_xlat36;
    u_xlat16_8.xyz = vec3(max(u_xlat0.xyz, vec3(0.0, 0.0, 0.0)));
    u_xlat16_8.xyz = max(u_xlat16_8.xyz, vec3(0.100000001, 0.100000001, 0.100000001));
    u_xlatb0 = float(0.0)!=_OverrideMainLightColor;
    u_xlat16_10.xyz = _KeyLightColor.xyz * vec3(_MainLightIntensity);
    u_xlat0.xyz = (bool(u_xlatb0)) ? vec3(u_xlat16_10.xyz) : vec3(_MainLightColor.xyz);
    u_xlat0.xyz = max(u_xlat0.xyz, vec3(u_xlat16_8.xyz));
    u_xlat2.xyz = fma_(vec3(u_xlat16_3.xyz), u_xlat0.xyz, _AmbientColor.xyz);
    u_xlat0.xyz = u_xlat0.xyz * vec3(u_xlat16_3.xyz);
    u_xlat0.xyz = u_xlat0.xyz * _AmbientColor.xyz;
    u_xlatb36 = float(0.0)!=_AmbientMode;
    u_xlat0.xyz = (bool(u_xlatb36)) ? u_xlat2.xyz : u_xlat0.xyz;
    u_xlat0.xyz = fma_(u_xlat1.xyz, vec3(_AddIntensity), u_xlat0.xyz);
    u_xlat1.xy = fma_(v_TEXCOORD2.xy, _UVTexMask_ST.xy, _UVTexMask_ST.zw);
    u_xlat16_1.xyz = texture(_UVTexMask, TEX_UV(u_xlat1.xy)).xyz;
    u_xlat1.xyz = vec3(u_xlat16_1.xyz) * _UVColor.xyz;
    u_xlat0.xyz = fma_(u_xlat1.xyz, vec3(_UVintensity), u_xlat0.xyz);
    u_xlat0.xyz = fma_(vec3(_OutlineColor.xyz), u_xlat0.xyz, (-vec3(_OutlineColor.xyz)));
    u_xlat0.xyz = fma_(vec3(_OutlineBlendFinalColor), u_xlat0.xyz, vec3(_OutlineColor.xyz));
    gl_FragColor.xyz = vec3(u_xlat0.xyz);
}
`;var U_=`#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
attribute vec4 tangent;
uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

varying vec3 v_TEXCOORD0;
varying vec4 v_TEXCOORD3;
void main() {
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinnormal_vertex>
  vec3 skinnedTangent = tangent.xyz;
  #ifdef USE_SKINNING
  skinnedTangent = (skinMatrix * vec4(skinnedTangent, 0.0)).xyz;
  #endif
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // Unity's object space for a skinned mesh is its root bone's
  mat4 meshToObject = uWorldToObject * modelMatrix;
  vec4 in_POSITION0 = vec4((meshToObject * vec4(transformed, 1.0)).xyz, 1.0);
  vec3 in_NORMAL0 = normalize(mat3(meshToObject) * objectNormal);
  vec4 in_TANGENT0 = vec4(normalize(mat3(meshToObject) * skinnedTangent), tangent.w);
  vec4 in_TEXCOORD0 = vec4(U2G(uv), 0.0, 0.0);
  vec4 in_TEXCOORD1 = vec4(0.0);
  mat4 uMatrixVP = projectionMatrix * viewMatrix;
  const mat4 uIdentity = mat4(1.0);
    vec3 u_xlat0;
    vec4 u_xlat1;
    u_xlat0.xyz = in_POSITION0.yyy * uObjectToWorld[1].xyz;
    u_xlat0.xyz = fma_(uObjectToWorld[0].xyz, in_POSITION0.xxx, u_xlat0.xyz);
    u_xlat0.xyz = fma_(uObjectToWorld[2].xyz, in_POSITION0.zzz, u_xlat0.xyz);
    u_xlat0.xyz = u_xlat0.xyz + uObjectToWorld[3].xyz;
    u_xlat1 = u_xlat0.yyyy * uMatrixVP[1];
    u_xlat1 = fma_(uMatrixVP[0], u_xlat0.xxxx, u_xlat1);
    u_xlat1 = fma_(uMatrixVP[2], u_xlat0.zzzz, u_xlat1);
    v_TEXCOORD0.xyz = u_xlat0.xyz;
    gl_Position = u_xlat1 + uMatrixVP[3];
    v_TEXCOORD3.xy = in_TEXCOORD0.xy;
    v_TEXCOORD3.zw = vec2(0.0, 0.0);
}
`;var N_=`uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
#define _WorldSpaceCameraPos cameraPosition
const mat4 uIdentity = mat4(1.0);
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

const vec4 ImmCB_0[4] = vec4[4](vec4(1.0, 0.0, 0.0, 0.0), vec4(0.0, 1.0, 0.0, 0.0), vec4(0.0, 0.0, 1.0, 0.0), vec4(0.0, 0.0, 0.0, 1.0));
uniform vec4 _MainLightColor;
uniform vec4 _AdditionalLightsCount;
uniform vec4 _AdditionalLightsPosition[1];
uniform vec4 _AdditionalLightsColor[1];
uniform vec4 _AdditionalLightsAttenuation[1];
uniform vec4 _AdditionalLightsSpotDir[1];
uniform vec4 unity_LightData;
uniform vec4 unity_LightIndices[2];
uniform vec4 unity_SHAr;
uniform vec4 unity_SHAg;
uniform vec4 unity_SHAb;
uniform vec4 _KeyLightColor;
uniform vec4 _MainColor;
uniform vec4 _MainTex_ST;
uniform vec4 _AmbientColor;
uniform float _MainLightIntensity;
uniform float _OverrideMainLightColor;
uniform float _AmbientMode;
uniform float _AlphaClipThreshold;
uniform sampler2D _MainTex;
varying vec3 v_TEXCOORD0;
varying vec4 v_TEXCOORD3;
void main() {
    vec3 u_xlat0;
    vec4 u_xlat16_0;
    int u_xlati0;
    bvec2 u_xlatb0;
    vec4 u_xlat1;
    vec3 u_xlat16_2;
    vec3 u_xlat3;
    bool u_xlatb3;
    vec3 u_xlat16_4;
    vec3 u_xlat5;
    int u_xlati5;
    float u_xlat6;
    float u_xlat7;
    float u_xlat10;
    uint u_xlatu14;
    float u_xlat16_23;
    float u_xlat24;
    int u_xlati24;
    uint u_xlatu24;
    bool u_xlatb24;
    float u_xlat26;
    u_xlat0.xy = fma_(v_TEXCOORD3.xy, _MainTex_ST.xy, _MainTex_ST.zw);
    u_xlat16_0 = texture(_MainTex, TEX_UV(u_xlat0.xy));
    u_xlat1 = vec4(u_xlat16_0) * _MainColor;
    u_xlatb0.x = float(0.00313080009)>=unity_SHAr.w;
    u_xlat16_2.x = unity_SHAr.w * float(12.9232101);
    u_xlat7 = log2(abs(float(unity_SHAr.w)));
    u_xlat7 = u_xlat7 * 0.416666657;
    u_xlat7 = exp2(u_xlat7);
    u_xlat7 = fma_(u_xlat7, 1.05499995, -0.0549999997);
    u_xlat0.x = (u_xlatb0.x) ? float(u_xlat16_2.x) : u_xlat7;
    u_xlatb3 = float(0.00313080009)>=unity_SHAg.w;
    u_xlat16_2.x = unity_SHAg.w * float(12.9232101);
    u_xlat10 = log2(abs(float(unity_SHAg.w)));
    u_xlat10 = u_xlat10 * 0.416666657;
    u_xlat10 = exp2(u_xlat10);
    u_xlat10 = fma_(u_xlat10, 1.05499995, -0.0549999997);
    u_xlat0.y = (u_xlatb3) ? float(u_xlat16_2.x) : u_xlat10;
    u_xlatb3 = float(0.00313080009)>=unity_SHAb.w;
    u_xlat16_2.x = unity_SHAb.w * float(12.9232101);
    u_xlat10 = log2(abs(float(unity_SHAb.w)));
    u_xlat10 = u_xlat10 * 0.416666657;
    u_xlat10 = exp2(u_xlat10);
    u_xlat10 = fma_(u_xlat10, 1.05499995, -0.0549999997);
    u_xlat0.z = (u_xlatb3) ? float(u_xlat16_2.x) : u_xlat10;
    u_xlat16_2.xyz = vec3(max(u_xlat0.xyz, vec3(0.0, 0.0, 0.0)));
    u_xlat16_2.xyz = max(u_xlat16_2.xyz, vec3(0.100000001, 0.100000001, 0.100000001));
    u_xlatb0.xy = notEqual(vec2(0.0, 0.0), vec2(_OverrideMainLightColor, _AmbientMode));
    u_xlat16_4.xyz = _KeyLightColor.xyz * vec3(_MainLightIntensity);
    u_xlat16_4.xyz = (u_xlatb0.x) ? u_xlat16_4.xyz : _MainLightColor.xyz;
    u_xlat16_23 = min(_AdditionalLightsCount.x, unity_LightData.y);
    u_xlati0 = int(float(u_xlat16_23));
    u_xlat3.x = float(0.0);
    u_xlat3.y = float(0.0);
    u_xlat3.z = float(0.0);
    u_xlatu14 = 0x0u;
    while(true){
        u_xlatb24 = int(u_xlatu14)>=u_xlati0;
        if(u_xlatb24){break;}
        u_xlatu24 = u_xlatu14 >> 0x2u;
        u_xlati5 = int(u_xlatu14 & 0x3u);
        u_xlat24 = dot(vec4(unity_LightIndices[int(u_xlatu24)]), ImmCB_0[u_xlati5]);
        u_xlati24 = int(u_xlat24);
        u_xlat5.xyz = fma_((-v_TEXCOORD0.xyz), _AdditionalLightsPosition[u_xlati24].www, _AdditionalLightsPosition[u_xlati24].xyz);
        u_xlat26 = dot(u_xlat5.xyz, u_xlat5.xyz);
        u_xlat26 = max(u_xlat26, 6.10351562e-05);
        u_xlat6 = inversesqrt(u_xlat26);
        u_xlat5.xyz = u_xlat5.xyz * vec3(u_xlat6);
        u_xlat6 = float(1.0) / float(u_xlat26);
        u_xlat26 = u_xlat26 * float(_AdditionalLightsAttenuation[u_xlati24].x);
        u_xlat16_23 = float(fma_((-u_xlat26), u_xlat26, 1.0));
        u_xlat16_23 = max(u_xlat16_23, float(0.0));
        u_xlat16_23 = u_xlat16_23 * u_xlat16_23;
        u_xlat26 = float(u_xlat16_23) * u_xlat6;
        u_xlat16_23 = dot(vec3(_AdditionalLightsSpotDir[u_xlati24].xyz), u_xlat5.xyz);
        u_xlat16_23 = fma_(u_xlat16_23, _AdditionalLightsAttenuation[u_xlati24].z, _AdditionalLightsAttenuation[u_xlati24].w);
        u_xlat16_23 = clamp(u_xlat16_23, 0.0, 1.0);
        u_xlat16_23 = u_xlat16_23 * u_xlat16_23;
        u_xlat5.x = float(u_xlat16_23) * u_xlat26;
        u_xlat3.xyz = fma_(vec3(_AdditionalLightsColor[u_xlati24].xyz), u_xlat5.xxx, u_xlat3.xyz);
        u_xlatu14 = u_xlatu14 + 0x1u;
    }
    u_xlat3.xyz = u_xlat3.xyz + vec3(u_xlat16_4.xyz);
    u_xlat3.xyz = max(vec3(u_xlat16_2.xyz), u_xlat3.xyz);
    u_xlat5.xyz = u_xlat1.xyz * u_xlat3.xyz;
    u_xlat3.xyz = fma_(u_xlat1.xyz, u_xlat3.xyz, _AmbientColor.xyz);
    u_xlat5.xyz = u_xlat5.xyz * _AmbientColor.xyz;
    u_xlat1.xyz = (u_xlatb0.y) ? u_xlat3.xyz : u_xlat5.xyz;
    u_xlat0.x = fma_(float(u_xlat16_0.w), _MainColor.w, (-float(_AlphaClipThreshold)));
    u_xlatb0.x = u_xlat0.x<0.0;
    if(((int(u_xlatb0.x) * int(0xffffffffu)))!=0){discard;}
    gl_FragColor = vec4(u_xlat1);
}
`;var k_=`#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
attribute vec4 tangent;
uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

uniform vec4 unity_WorldTransformParams;
uniform vec3 _SphericalNormalCorrectOrigin;
uniform float _SphericalNormalCorrect;
varying vec4 v_TEXCOORD0;
varying vec3 v_TEXCOORD1;
varying vec4 v_TEXCOORD2;
varying vec4 v_TEXCOORD3;
varying vec4 v_TEXCOORD4;
varying vec4 v_TEXCOORD5;
void main() {
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinnormal_vertex>
  vec3 skinnedTangent = tangent.xyz;
  #ifdef USE_SKINNING
  skinnedTangent = (skinMatrix * vec4(skinnedTangent, 0.0)).xyz;
  #endif
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // Unity's object space for a skinned mesh is its root bone's
  mat4 meshToObject = uWorldToObject * modelMatrix;
  vec4 in_POSITION0 = vec4((meshToObject * vec4(transformed, 1.0)).xyz, 1.0);
  vec3 in_NORMAL0 = normalize(mat3(meshToObject) * objectNormal);
  vec4 in_TANGENT0 = vec4(normalize(mat3(meshToObject) * skinnedTangent), tangent.w);
  vec4 in_TEXCOORD0 = vec4(U2G(uv), 0.0, 0.0);
  vec4 in_TEXCOORD1 = vec4(0.0);
  mat4 uMatrixVP = projectionMatrix * viewMatrix;
  const mat4 uIdentity = mat4(1.0);
    vec3 u_xlat0;
    vec4 u_xlat1;
    vec3 u_xlat2;
    float u_xlat9;
    bool u_xlatb9;
    u_xlat0.xyz = in_POSITION0.yyy * uObjectToWorld[1].xyz;
    u_xlat0.xyz = fma_(uObjectToWorld[0].xyz, in_POSITION0.xxx, u_xlat0.xyz);
    u_xlat0.xyz = fma_(uObjectToWorld[2].xyz, in_POSITION0.zzz, u_xlat0.xyz);
    u_xlat0.xyz = u_xlat0.xyz + uObjectToWorld[3].xyz;
    u_xlat1 = u_xlat0.yyyy * uMatrixVP[1];
    u_xlat1 = fma_(uMatrixVP[0], u_xlat0.xxxx, u_xlat1);
    u_xlat1 = fma_(uMatrixVP[2], u_xlat0.zzzz, u_xlat1);
    v_TEXCOORD0.xyz = u_xlat0.xyz;
    gl_Position = u_xlat1 + uMatrixVP[3];
    v_TEXCOORD0.w = 0.0;
    u_xlat0.x = dot(vec3(in_NORMAL0.xyz), uWorldToObject[0].xyz);
    u_xlat0.y = dot(vec3(in_NORMAL0.xyz), uWorldToObject[1].xyz);
    u_xlat0.z = dot(vec3(in_NORMAL0.xyz), uWorldToObject[2].xyz);
    u_xlat9 = dot(u_xlat0.xyz, u_xlat0.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat0.xyz = vec3(u_xlat9) * u_xlat0.xyz;
    v_TEXCOORD1.xyz = vec3(u_xlat0.xyz);
    v_TEXCOORD2.xy = in_TEXCOORD0.xy;
    v_TEXCOORD2.zw = in_TEXCOORD1.xy;
    u_xlat1.xyz = in_TANGENT0.yyy * uObjectToWorld[1].xyz;
    u_xlat1.xyz = fma_(uObjectToWorld[0].xyz, in_TANGENT0.xxx, u_xlat1.xyz);
    u_xlat1.xyz = fma_(uObjectToWorld[2].xyz, in_TANGENT0.zzz, u_xlat1.xyz);
    u_xlat9 = dot(u_xlat1.xyz, u_xlat1.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xyz = vec3(u_xlat9) * u_xlat1.xyz;
    v_TEXCOORD3.xyz = u_xlat1.xyz;
    v_TEXCOORD3.w = 0.0;
    u_xlat2.xyz = u_xlat0.zxy * u_xlat1.yzx;
    u_xlat1.xyz = fma_(u_xlat0.yzx, u_xlat1.zxy, (-u_xlat2.xyz));
    u_xlatb9 = unity_WorldTransformParams.w>=float(0.0);
    u_xlat9 = (u_xlatb9) ? 1.0 : -1.0;
    u_xlat9 = u_xlat9 * in_TANGENT0.w;
    v_TEXCOORD4.xyz = vec3(u_xlat9) * u_xlat1.xyz;
    v_TEXCOORD4.w = 0.0;
    u_xlat1.xy = in_POSITION0.xz + (-_SphericalNormalCorrectOrigin.xyzx.xz);
    u_xlat9 = dot(u_xlat1.xy, u_xlat1.xy);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xy = vec2(u_xlat9) * u_xlat1.xy;
    u_xlat2.x = dot(u_xlat1.xy, uWorldToObject[0].xz);
    u_xlat2.y = dot(u_xlat1.xy, uWorldToObject[1].xz);
    u_xlat2.z = dot(u_xlat1.xy, uWorldToObject[2].xz);
    u_xlat9 = dot(u_xlat2.xyz, u_xlat2.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xyz = fma_(u_xlat2.xyz, vec3(u_xlat9), (-u_xlat0.xyz));
    v_TEXCOORD5.xyz = fma_(vec3(_SphericalNormalCorrect), u_xlat1.xyz, u_xlat0.xyz);
    v_TEXCOORD5.w = 0.0;
}
`;var H_=`uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
#define _WorldSpaceCameraPos cameraPosition
const mat4 uIdentity = mat4(1.0);
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

const vec4 ImmCB_0[4] = vec4[4](vec4(1.0, 0.0, 0.0, 0.0), vec4(0.0, 1.0, 0.0, 0.0), vec4(0.0, 0.0, 1.0, 0.0), vec4(0.0, 0.0, 0.0, 1.0));
uniform float _AlphaToMaskAvailable;
uniform vec4 _MainLightPosition;
uniform vec4 _MainLightColor;
uniform vec4 _AdditionalLightsCount;
uniform vec4 unity_OrthoParams;
uniform vec4 _AdditionalLightsPosition[1];
uniform vec4 _AdditionalLightsColor[1];
uniform vec4 _AdditionalLightsAttenuation[1];
uniform vec4 _AdditionalLightsSpotDir[1];
uniform vec4 unity_LightData;
uniform vec4 unity_LightIndices[2];
uniform vec4 unity_SHAr;
uniform vec4 unity_SHAg;
uniform vec4 unity_SHAb;
uniform vec4 _MainLightShadowParams;
uniform vec4 _AdditionalShadowFadeParams;
uniform vec4 _AdditionalShadowParams[1];
uniform vec4 _AmbientColor;
uniform vec4 _MainColor;
uniform vec4 _KeyLightColor;
uniform vec4 _DetailMask_ST;
uniform vec4 _2ndShadowColor;
uniform vec4 _1stShadowColor;
uniform vec4 _ShadowBorderColor;
uniform vec4 _MatcapColor;
uniform vec4 _MainTex_ST;
uniform vec4 _RimColor;
uniform vec4 _SpecularColor;
uniform vec4 _GlossMap_ST;
uniform vec4 _AnisotropicColor;
uniform vec3 _InverseNormal;
uniform vec3 _MainLightOffset;
uniform vec2 _AnisotropicIntensity;
uniform vec2 _SpecularXScaleYOffset;
uniform float _AffectedSpecularByShadowStep;
uniform float _AddIntensity;
uniform float _SpecularSmoothness;
uniform float _MatcapBlendLevel;
uniform float _OverrideMainLightColor;
uniform float _AffectedMatcapByShadowStep;
uniform float _SpecularPower;
uniform float _AffectedAnisotropicByShadowStep;
uniform float _JitterIntensity;
uniform float _AnisotropicSmoothness;
uniform float _MainLightIntensity;
uniform float _AffectedRimByShadowStep;
uniform float _IsShadeEmissionLightColorContribution;
uniform float _RimPower;
uniform float _1stShadowFather;
uniform float _ShadowBorderRange;
uniform float _RimSmoothness;
uniform float _ReceiveShadowMappingAmount;
uniform float _AmbientMode;
uniform float _1stShadowStep;
uniform float _Transparency;
uniform float _2ndShadowStep;
uniform float _2ndShadowFather;
uniform float _AlphaClipThreshold;
uniform sampler2D _GlossMap;
uniform sampler2D _MainTex;
uniform sampler2D _DetailMask;
uniform sampler2D _ControlMap1;
uniform sampler2D _1stShadowTex;
uniform sampler2D _2ndShadowTex;
uniform sampler2D _ControlMap2;
uniform sampler2D _MatcapTex;
varying vec4 v_TEXCOORD0;
varying vec3 v_TEXCOORD1;
varying vec4 v_TEXCOORD2;
varying vec4 v_TEXCOORD3;
varying vec4 v_TEXCOORD4;
varying vec4 v_TEXCOORD5;
void main() {
    vec4 u_xlat0;
    vec2 u_xlat16_0;
    bvec3 u_xlatb0;
    vec4 u_xlat1;
    int u_xlati1;
    bool u_xlatb1;
    vec3 u_xlat2;
    uint u_xlatu2;
    vec3 u_xlat16_3;
    vec3 u_xlat16_4;
    vec3 u_xlat5;
    vec3 u_xlat16_5;
    vec3 u_xlat6;
    vec3 u_xlat16_6;
    vec3 u_xlat7;
    vec3 u_xlat8;
    vec4 u_xlat16_8;
    vec3 u_xlat9;
    vec3 u_xlat16_9;
    vec3 u_xlat16_10;
    vec3 u_xlat11;
    vec3 u_xlat16_11;
    vec3 u_xlat16_12;
    vec4 u_xlat13;
    vec3 u_xlat16_13;
    vec3 u_xlat14;
    vec3 u_xlat16_14;
    bvec3 u_xlatb14;
    vec3 u_xlat15;
    bvec3 u_xlatb15;
    vec3 u_xlat16_16;
    float u_xlat17;
    bool u_xlatb17;
    vec3 u_xlat18;
    int u_xlati18;
    float u_xlat19;
    int u_xlati19;
    uint u_xlatu19;
    bool u_xlatb19;
    vec2 u_xlat16_20;
    float u_xlat16_21;
    float u_xlat16_27;
    float u_xlat34;
    uint u_xlatu34;
    bool u_xlatb34;
    float u_xlat35;
    vec2 u_xlat36;
    vec2 u_xlat16_36;
    float u_xlat16_37;
    float u_xlat51;
    bool u_xlatb51;
    float u_xlat52;
    float u_xlat53;
    float u_xlat16_54;
    float u_xlat16_55;
    float u_xlat56;
    int u_xlati56;
    float u_xlat57;
    float u_xlat16_57;
    int u_xlati57;
    bool u_xlatb57;
    float u_xlat58;
    bool u_xlatb58;
    float u_xlat16_61;
    u_xlat0.xyz = v_TEXCOORD0.yyy * uIdentity[(1) & 3].xyz;
    u_xlat0.xyz = fma_(uIdentity[(0) & 3].xyz, v_TEXCOORD0.xxx, u_xlat0.xyz);
    u_xlat0.xyz = fma_(uIdentity[(2) & 3].xyz, v_TEXCOORD0.zzz, u_xlat0.xyz);
    u_xlat0.xyz = u_xlat0.xyz + uIdentity[(3) & 3].xyz;
    u_xlatb51 = unity_OrthoParams.w==0.0;
    u_xlat1.xyz = (-v_TEXCOORD0.xyz) + _WorldSpaceCameraPos.xyzx.xyz;
    u_xlat52 = dot(u_xlat1.xyz, u_xlat1.xyz);
    u_xlat52 = inversesqrt(u_xlat52);
    u_xlat2.xyz = vec3(u_xlat52) * u_xlat1.xyz;
    u_xlat16_3.x = (u_xlatb51) ? float(u_xlat2.x) : float(viewMatrix[0].z);
    u_xlat16_3.y = (u_xlatb51) ? float(u_xlat2.y) : float(viewMatrix[1].z);
    u_xlat16_3.z = (u_xlatb51) ? float(u_xlat2.z) : float(viewMatrix[2].z);
    u_xlat16_54 = dot(v_TEXCOORD1.xyz, v_TEXCOORD1.xyz);
    u_xlat16_54 = inversesqrt(u_xlat16_54);
    u_xlat16_4.xyz = vec3(u_xlat16_54) * v_TEXCOORD1.xyz;
    u_xlat2.xy = fma_(v_TEXCOORD2.xy, _MainTex_ST.xy, _MainTex_ST.zw);
    u_xlat16_5.xyz = texture(_MainTex, TEX_UV(u_xlat2.xy)).xyz;
    u_xlat6.xyz = _MainLightPosition.xyz + _MainLightOffset.xyzx.xyz;
    u_xlat7.x = v_TEXCOORD3.x;
    u_xlat7.y = v_TEXCOORD4.x;
    u_xlat7.z = v_TEXCOORD5.x;
    u_xlat7.x = dot(u_xlat7.xyz, vec3(0.5, 0.5, 1.0));
    u_xlat8.x = v_TEXCOORD3.y;
    u_xlat8.y = v_TEXCOORD4.y;
    u_xlat8.z = v_TEXCOORD5.y;
    u_xlat7.y = dot(u_xlat8.xyz, vec3(0.5, 0.5, 1.0));
    u_xlat8.x = v_TEXCOORD3.z;
    u_xlat8.y = v_TEXCOORD4.z;
    u_xlat8.z = v_TEXCOORD5.z;
    u_xlat7.z = dot(u_xlat8.xyz, vec3(0.5, 0.5, 1.0));
    u_xlat16_54 = dot(u_xlat6.xyz, u_xlat7.xyz);
    u_xlat36.xy = fma_(v_TEXCOORD2.xy, _DetailMask_ST.xy, _DetailMask_ST.zw);
    u_xlat16_36.xy = texture(_DetailMask, TEX_UV(u_xlat36.xy)).xy;
    u_xlat8.x = dot(u_xlat7.xyz, uWorldToObject[0].xyz);
    u_xlat8.y = dot(u_xlat7.xyz, uWorldToObject[1].xyz);
    u_xlat8.z = dot(u_xlat7.xyz, uWorldToObject[2].xyz);
    u_xlat9.xyz = vec3(u_xlat16_36.xxx) * _InverseNormal.xyzx.xyz;
    u_xlat8.xyz = u_xlat8.xyz * u_xlat9.xyz;
    u_xlat9.x = dot(u_xlat8.xyz, uObjectToWorld[0].xyz);
    u_xlat9.y = dot(u_xlat8.xyz, uObjectToWorld[1].xyz);
    u_xlat9.z = dot(u_xlat8.xyz, uObjectToWorld[2].xyz);
    u_xlat8.xyz = (-u_xlat7.xyz) + u_xlat9.xyz;
    u_xlat8.xyz = fma_(vec3(u_xlat16_36.xxx), u_xlat8.xyz, u_xlat7.xyz);
    u_xlat51 = dot(u_xlat6.xyz, u_xlat8.xyz);
    u_xlat51 = max(u_xlat51, float(u_xlat16_54));
    u_xlat16_8 = texture(_ControlMap1, TEX_UV(u_xlat2.xy));
    u_xlat16_0.x = 1.0;
    u_xlat16_54 = float((-_MainLightShadowParams.x) + 1.0);
    u_xlat16_54 = float(fma_(float(u_xlat16_0.x), _MainLightShadowParams.x, float(u_xlat16_54)));
    u_xlatb0.x = 0.0>=u_xlat0.z;
    u_xlatb17 = u_xlat0.z>=1.0;
    u_xlatb0.x = u_xlatb17 || u_xlatb0.x;
    u_xlat16_54 = (u_xlatb0.x) ? float(1.0) : u_xlat16_54;
    u_xlat0.x = fma_(float(unity_LightData.z), float(u_xlat16_54), -1.0);
    u_xlat17 = _ReceiveShadowMappingAmount * _ReceiveShadowMappingAmount;
    u_xlat16_54 = float(_2ndShadowStep + 1.0);
    u_xlat16_55 = float(_1stShadowStep + 1.0);
    u_xlat16_54 = u_xlat16_54 * u_xlat16_55;
    u_xlat16_54 = fma_(u_xlat16_54, float(0.5), float(-1.0));
    u_xlat0.x = fma_(u_xlat0.x, u_xlat17, 1.0);
    u_xlat16_55 = float((-_1stShadowFather) + _1stShadowStep);
    u_xlat16_10.x = float(_1stShadowFather + _1stShadowStep);
    u_xlat17 = (-float(u_xlat16_55)) + float(u_xlat16_10.x);
    u_xlat34 = fma_(u_xlat51, float(u_xlat16_8.x), (-float(u_xlat16_55)));
    u_xlat17 = float(1.0) / u_xlat17;
    u_xlat17 = u_xlat17 * u_xlat34;
    u_xlat17 = clamp(u_xlat17, 0.0, 1.0);
    u_xlat34 = fma_(u_xlat17, -2.0, 3.0);
    u_xlat17 = u_xlat17 * u_xlat17;
    u_xlat17 = u_xlat17 * u_xlat34;
    u_xlat16_27 = float(float(u_xlat16_54) + (-_2ndShadowFather));
    u_xlat16_54 = float(float(u_xlat16_54) + _2ndShadowFather);
    u_xlat34 = (-float(u_xlat16_27)) + float(u_xlat16_54);
    u_xlat52 = fma_(u_xlat51, float(u_xlat16_8.x), (-float(u_xlat16_27)));
    u_xlat34 = float(1.0) / u_xlat34;
    u_xlat34 = u_xlat34 * u_xlat52;
    u_xlat34 = clamp(u_xlat34, 0.0, 1.0);
    u_xlat52 = fma_(u_xlat34, -2.0, 3.0);
    u_xlat34 = u_xlat34 * u_xlat34;
    u_xlat36.x = u_xlat34 * u_xlat52;
    u_xlat16_54 = u_xlat16_55 + (-_ShadowBorderRange);
    u_xlat56 = (-float(u_xlat16_54)) + float(u_xlat16_10.x);
    u_xlat57 = fma_(u_xlat51, float(u_xlat16_8.x), (-float(u_xlat16_54)));
    u_xlat56 = float(1.0) / u_xlat56;
    u_xlat56 = u_xlat56 * u_xlat57;
    u_xlat56 = clamp(u_xlat56, 0.0, 1.0);
    u_xlat57 = fma_(u_xlat56, -2.0, 3.0);
    u_xlat56 = u_xlat56 * u_xlat56;
    u_xlat56 = u_xlat56 * u_xlat57;
    u_xlat16_54 = float(min(u_xlat0.x, u_xlat17));
    u_xlat16_55 = float(min(u_xlat0.x, u_xlat56));
    u_xlat0.x = float(u_xlat16_54) + (-float(u_xlat16_55));
    u_xlat0.x = min(abs(u_xlat0.x), 1.0);
    u_xlat16_9.xyz = texture(_1stShadowTex, TEX_UV(u_xlat2.xy)).xyz;
    u_xlat9.xyz = vec3(u_xlat16_9.xyz) * _1stShadowColor.xyz;
    u_xlat16_11.xyz = texture(_2ndShadowTex, TEX_UV(u_xlat2.xy)).xyz;
    u_xlat16_55 = float(fma_((-u_xlat52), u_xlat34, 1.0));
    u_xlat16_10.xyz = vec3(fma_(vec3(u_xlat16_11.xyz), vec3(_2ndShadowColor.xyz), (-u_xlat9.xyz)));
    u_xlat16_10.xyz = vec3(fma_(vec3(u_xlat16_55), vec3(u_xlat16_10.xyz), u_xlat9.xyz));
    u_xlat16_12.xyz = vec3(u_xlat0.xxx * _ShadowBorderColor.xyz);
    u_xlat16_13.xyz = vec3(fma_(vec3(u_xlat16_5.xyz), _MainColor.xyz, (-vec3(u_xlat16_10.xyz))));
    u_xlat16_10.xyz = fma_(u_xlat16_12.xyz, u_xlat16_13.xyz, u_xlat16_10.xyz);
    u_xlat16_12.xyz = vec3(fma_(vec3(u_xlat16_5.xyz), _MainColor.xyz, (-vec3(u_xlat16_10.xyz))));
    u_xlat16_10.xyz = fma_(vec3(u_xlat16_54), u_xlat16_12.xyz, u_xlat16_10.xyz);
    u_xlat16_0.xy = texture(_ControlMap2, TEX_UV(u_xlat2.xy)).zw;
    u_xlatb34 = float(0.00313080009)>=unity_SHAr.w;
    u_xlat16_55 = unity_SHAr.w * float(12.9232101);
    u_xlat52 = log2(abs(float(unity_SHAr.w)));
    u_xlat52 = u_xlat52 * 0.416666657;
    u_xlat52 = exp2(u_xlat52);
    u_xlat52 = fma_(u_xlat52, 1.05499995, -0.0549999997);
    u_xlat5.x = (u_xlatb34) ? float(u_xlat16_55) : u_xlat52;
    u_xlatb34 = float(0.00313080009)>=unity_SHAg.w;
    u_xlat16_55 = unity_SHAg.w * float(12.9232101);
    u_xlat52 = log2(abs(float(unity_SHAg.w)));
    u_xlat52 = u_xlat52 * 0.416666657;
    u_xlat52 = exp2(u_xlat52);
    u_xlat52 = fma_(u_xlat52, 1.05499995, -0.0549999997);
    u_xlat5.y = (u_xlatb34) ? float(u_xlat16_55) : u_xlat52;
    u_xlatb34 = float(0.00313080009)>=unity_SHAb.w;
    u_xlat16_55 = unity_SHAb.w * float(12.9232101);
    u_xlat52 = log2(abs(float(unity_SHAb.w)));
    u_xlat52 = u_xlat52 * 0.416666657;
    u_xlat52 = exp2(u_xlat52);
    u_xlat52 = fma_(u_xlat52, 1.05499995, -0.0549999997);
    u_xlat5.z = (u_xlatb34) ? float(u_xlat16_55) : u_xlat52;
    u_xlat16_12.xyz = vec3(max(u_xlat5.xyz, vec3(0.0, 0.0, 0.0)));
    u_xlat16_12.xyz = max(u_xlat16_12.xyz, vec3(0.100000001, 0.100000001, 0.100000001));
    u_xlat16_55 = max(_MainLightColor.y, _MainLightColor.x);
    u_xlat16_55 = max(u_xlat16_55, _MainLightColor.z);
    u_xlat16_55 = float(float(u_xlat16_55) + 1.00000001e-07);
    u_xlat5.xyz = vec3(_MainLightColor.xyz) / vec3(u_xlat16_55);
    u_xlatb34 = float(0.0)!=_OverrideMainLightColor;
    u_xlat16_13.xyz = _KeyLightColor.xyz * vec3(_MainLightIntensity);
    u_xlat9.xyz = (bool(u_xlatb34)) ? vec3(u_xlat16_13.xyz) : u_xlat5.xyz;
    u_xlat16_55 = min(_AdditionalLightsCount.x, unity_LightData.y);
    u_xlatu34 = uint(int(float(u_xlat16_55)));
    u_xlat11.xyz = v_TEXCOORD0.xyz + (-_WorldSpaceCameraPos.xyzx.xyz);
    u_xlat52 = dot(u_xlat11.xyz, u_xlat11.xyz);
    u_xlat52 = fma_(u_xlat52, _AdditionalShadowFadeParams.x, _AdditionalShadowFadeParams.y);
    u_xlat52 = clamp(u_xlat52, 0.0, 1.0);
    u_xlat11.x = float(0.0);
    u_xlat11.y = float(0.0);
    u_xlat11.z = float(0.0);
    u_xlatu2 = 0x0u;
    while(true){
        u_xlatb19 = u_xlatu2>=u_xlatu34;
        if(u_xlatb19){break;}
        u_xlatu19 = u_xlatu2 >> 0x2u;
        u_xlati56 = int(u_xlatu2 & 0x3u);
        u_xlat19 = dot(vec4(unity_LightIndices[int(u_xlatu19)]), ImmCB_0[u_xlati56]);
        u_xlati19 = int(u_xlat19);
        u_xlat14.xyz = fma_((-v_TEXCOORD0.zxy), _AdditionalLightsPosition[u_xlati19].www, _AdditionalLightsPosition[u_xlati19].zxy);
        u_xlat56 = dot(u_xlat14.xyz, u_xlat14.xyz);
        u_xlat56 = max(u_xlat56, 6.10351562e-05);
        u_xlat57 = inversesqrt(u_xlat56);
        u_xlat14.xyz = vec3(u_xlat57) * u_xlat14.xyz;
        u_xlat57 = float(1.0) / float(u_xlat56);
        u_xlat56 = u_xlat56 * float(_AdditionalLightsAttenuation[u_xlati19].x);
        u_xlat16_55 = float(fma_((-u_xlat56), u_xlat56, 1.0));
        u_xlat16_55 = max(u_xlat16_55, float(0.0));
        u_xlat16_55 = u_xlat16_55 * u_xlat16_55;
        u_xlat56 = float(u_xlat16_55) * u_xlat57;
        u_xlat16_55 = dot(vec3(_AdditionalLightsSpotDir[u_xlati19].zxy), u_xlat14.xyz);
        u_xlat16_55 = fma_(u_xlat16_55, _AdditionalLightsAttenuation[u_xlati19].z, _AdditionalLightsAttenuation[u_xlati19].w);
        u_xlat16_55 = clamp(u_xlat16_55, 0.0, 1.0);
        u_xlat16_55 = u_xlat16_55 * u_xlat16_55;
        u_xlat56 = float(u_xlat16_55) * u_xlat56;
        u_xlati57 = int(_AdditionalShadowParams[u_xlati19].w);
        u_xlatb58 = u_xlati57>=0x0;
        if(u_xlatb58){
            u_xlatb58 = float(0.0)!=_AdditionalShadowParams[u_xlati19].z;
            if(u_xlatb58){
                u_xlatb15.xyz = greaterThanEqual(abs(u_xlat14.xxz), abs(u_xlat14.yzy));
                u_xlatb58 = u_xlatb15.y && u_xlatb15.x;
                u_xlatb14.xyz = lessThan((-u_xlat14.xzy), vec3(0.0, 0.0, 0.0));
                u_xlat14.x = (u_xlatb14.x) ? float(5.0) : float(4.0);
                u_xlat14.y = (u_xlatb14.y) ? float(3.0) : float(2.0);
                u_xlat8.x = u_xlatb14.z ? 1.0 : float(0.0);
                u_xlat8.x = (u_xlatb15.z) ? u_xlat14.y : u_xlat8.x;
                u_xlat58 = (u_xlatb58) ? u_xlat14.x : u_xlat8.x;
                u_xlat8.x = trunc(_AdditionalShadowParams[u_xlati19].w);
                u_xlat58 = u_xlat58 + u_xlat8.x;
                u_xlati57 = int(u_xlat58);
            }
            u_xlati57 = u_xlati57 << 0x2;
            u_xlat13 = v_TEXCOORD0.yyyy * uIdentity[((u_xlati57 + 1)) & 3];
            u_xlat13 = fma_(uIdentity[(u_xlati57) & 3], v_TEXCOORD0.xxxx, u_xlat13);
            u_xlat13 = fma_(uIdentity[((u_xlati57 + 2)) & 3], v_TEXCOORD0.zzzz, u_xlat13);
            u_xlat13 = u_xlat13 + uIdentity[((u_xlati57 + 3)) & 3];
            u_xlat14.xyz = u_xlat13.xyz / u_xlat13.www;
            u_xlat16_57 = 1.0;
            u_xlat16_55 = float(1.0 + (-_AdditionalShadowParams[u_xlati19].x));
            u_xlat16_55 = float(fma_(float(u_xlat16_57), _AdditionalShadowParams[u_xlati19].x, float(u_xlat16_55)));
            u_xlatb57 = 0.0>=u_xlat14.z;
            u_xlatb58 = u_xlat14.z>=1.0;
            u_xlatb57 = u_xlatb57 || u_xlatb58;
            u_xlat16_55 = (u_xlatb57) ? float(1.0) : u_xlat16_55;
        } else {
            u_xlat16_55 = float(1.0);
        }
        u_xlat16_61 = (-u_xlat16_55) + float(1.0);
        u_xlat16_55 = float(fma_(u_xlat52, float(u_xlat16_61), float(u_xlat16_55)));
        u_xlat56 = float(u_xlat16_55) * u_xlat56;
        u_xlat11.xyz = fma_(vec3(_AdditionalLightsColor[u_xlati19].xyz), vec3(u_xlat56), u_xlat11.xyz);
        u_xlatu2 = u_xlatu2 + 0x1u;
    }
    u_xlat9.xyz = u_xlat9.xyz + u_xlat11.xyz;
    u_xlat9.xyz = max(u_xlat9.xyz, vec3(u_xlat16_12.xyz));
    u_xlat11.xyz = u_xlat9.xyz * vec3(u_xlat16_10.xyz);
    u_xlat2.xy = u_xlat7.yy * viewMatrix[1].xy;
    u_xlat2.xy = fma_(viewMatrix[0].xy, u_xlat7.xx, u_xlat2.xy);
    u_xlat2.xy = fma_(viewMatrix[2].xy, u_xlat7.zz, u_xlat2.xy);
    u_xlat2.xy = fma_(u_xlat2.xy, vec2(0.5, 0.5), vec2(0.5, 0.5));
    u_xlat16_14.xyz = texture(_MatcapTex, TEX_UV(u_xlat2.xy)).xyz;
    u_xlat14.xyz = vec3(u_xlat16_14.xyz) * vec3(_MatcapColor.xyz);
    u_xlat17 = float(u_xlat16_0.y) * float(_MatcapColor.w);
    u_xlat14.xyz = vec3(u_xlat17) * u_xlat14.xyz;
    u_xlat14.xyz = u_xlat14.xyz * vec3(_MatcapBlendLevel);
    u_xlat16_54 = float(min(u_xlat36.x, float(u_xlat16_54)));
    u_xlat16_54 = (-u_xlat16_54) + float(1.0);
    u_xlat17 = (-float(u_xlat16_54)) + 1.0;
    u_xlat2.xyz = fma_(u_xlat14.xyz, vec3(u_xlat17), (-u_xlat14.xyz));
    u_xlat2.xyz = fma_(vec3(_AffectedMatcapByShadowStep), u_xlat2.xyz, u_xlat14.xyz);
    u_xlat14.x = u_xlat1.x * v_TEXCOORD3.x;
    u_xlat14.y = u_xlat1.x * v_TEXCOORD4.x;
    u_xlat14.z = u_xlat1.x * float(u_xlat16_4.x);
    u_xlat15.x = u_xlat1.y * v_TEXCOORD3.y;
    u_xlat15.y = u_xlat1.y * v_TEXCOORD4.y;
    u_xlat15.z = u_xlat1.y * float(u_xlat16_4.y);
    u_xlat1.xyw = u_xlat14.xyz + u_xlat15.xyz;
    u_xlat14.x = u_xlat1.z * v_TEXCOORD3.z;
    u_xlat14.y = u_xlat1.z * v_TEXCOORD4.z;
    u_xlat14.z = u_xlat1.z * float(u_xlat16_4.z);
    u_xlat1.xyz = u_xlat1.xyw + u_xlat14.xyz;
    u_xlat34 = dot(u_xlat1.xyz, u_xlat1.xyz);
    u_xlat34 = inversesqrt(u_xlat34);
    u_xlat1.xyz = vec3(u_xlat34) * u_xlat1.xyz;
    u_xlat16_12.xy = fma_(vec2(_RimSmoothness), vec2(-0.499000013, 0.499000013), vec2(0.499000013, 0.500999987));
    u_xlat34 = dot(u_xlat1.xyz, vec3(0.5, 0.5, 1.0));
    u_xlat34 = clamp(u_xlat34, 0.0, 1.0);
    u_xlat34 = (-u_xlat34) + 1.0;
    u_xlat34 = log2(u_xlat34);
    u_xlat34 = u_xlat34 * _RimPower;
    u_xlat34 = exp2(u_xlat34);
    u_xlat1.x = (-float(u_xlat16_12.x)) + float(u_xlat16_12.y);
    u_xlat34 = (-float(u_xlat16_12.x)) + u_xlat34;
    u_xlat1.x = float(1.0) / u_xlat1.x;
    u_xlat34 = u_xlat34 * u_xlat1.x;
    u_xlat34 = clamp(u_xlat34, 0.0, 1.0);
    u_xlat1.x = fma_(u_xlat34, -2.0, 3.0);
    u_xlat34 = u_xlat34 * u_xlat34;
    u_xlat34 = u_xlat34 * u_xlat1.x;
    u_xlat16_12.xyz = vec3(vec3(u_xlat34) * _RimColor.xyz);
    u_xlat16_12.xyz = u_xlat16_0.xxx * u_xlat16_12.xyz;
    u_xlatb0.xz = notEqual(vec2(0.0, 0.0), vec2(_AffectedRimByShadowStep, _IsShadeEmissionLightColorContribution));
    u_xlat16_54 = (-u_xlat16_54) + float(1.0);
    u_xlat16_16.xyz = u_xlat16_12.xyz * vec3(u_xlat16_54);
    u_xlat16_12.xyz = (u_xlatb0.x) ? u_xlat16_16.xyz : u_xlat16_12.xyz;
    u_xlat16_16.xyz = fma_(vec3(_AnisotropicSmoothness, _AnisotropicSmoothness, _SpecularPower), vec3(-0.499000013, 0.499000013, -10.0), vec3(0.499000013, 0.500999987, 11.0));
    u_xlat16_54 = dot(u_xlat16_4.xyz, u_xlat16_3.xyz);
    u_xlat16_3.xyz = vec3(vec3(u_xlat16_3.xyz) + u_xlat6.xyz);
    u_xlat16_55 = dot(u_xlat16_3.xyz, u_xlat16_3.xyz);
    u_xlat16_55 = inversesqrt(u_xlat16_55);
    u_xlat16_3.xyz = u_xlat16_3.xyz * vec3(u_xlat16_55);
    u_xlat0.x = dot(u_xlat16_3.xyz, u_xlat16_4.xyz);
    u_xlat1.x = dot(vec3(u_xlat16_3.xyz), v_TEXCOORD3.xyz);
    u_xlat16_55 = u_xlat16_36.y * _JitterIntensity;
    u_xlat18.xyz = fma_(vec3(u_xlat16_4.xyz), vec3(u_xlat16_55), v_TEXCOORD4.xyz);
    u_xlat53 = dot(u_xlat18.xyz, u_xlat18.xyz);
    u_xlat53 = inversesqrt(u_xlat53);
    u_xlat18.xyz = u_xlat18.xyz * vec3(u_xlat53);
    u_xlat1.y = dot(vec3(u_xlat16_3.xyz), u_xlat18.xyz);
    u_xlat1.xy = u_xlat1.xy / _AnisotropicIntensity.xyxx.xy;
    u_xlat16_54 = float(u_xlat51 / float(u_xlat16_54));
    u_xlat16_54 = max(u_xlat16_54, float(0.0));
    u_xlat16_54 = sqrt(u_xlat16_54);
    u_xlat16_4.x = float(u_xlat1.y * u_xlat1.y);
    u_xlat16_4.x = float(fma_(u_xlat1.x, u_xlat1.x, float(u_xlat16_4.x)));
    u_xlat16_4.x = u_xlat16_4.x * float(-2.0);
    u_xlat16_21 = float(u_xlat0.x + 1.0);
    u_xlat16_4.x = u_xlat16_4.x / u_xlat16_21;
    u_xlat16_4.x = u_xlat16_4.x * float(1.44269502);
    u_xlat16_4.x = exp2(u_xlat16_4.x);
    u_xlat0.x = (-float(u_xlat16_16.x)) + float(u_xlat16_16.y);
    u_xlat51 = fma_(float(u_xlat16_54), float(u_xlat16_4.x), (-float(u_xlat16_16.x)));
    u_xlat0.x = float(1.0) / u_xlat0.x;
    u_xlat0.x = u_xlat0.x * u_xlat51;
    u_xlat0.x = clamp(u_xlat0.x, 0.0, 1.0);
    u_xlat51 = fma_(u_xlat0.x, -2.0, 3.0);
    u_xlat0.x = u_xlat0.x * u_xlat0.x;
    u_xlat0.x = u_xlat0.x * u_xlat51;
    u_xlat0.x = float(u_xlat16_8.y) * u_xlat0.x;
    u_xlat1.xyz = u_xlat0.xxx * vec3(_AnisotropicColor.xyz);
    u_xlat6.xyz = fma_(u_xlat1.xyz, vec3(u_xlat17), (-u_xlat1.xyz));
    u_xlat1.xyz = fma_(vec3(_AffectedAnisotropicByShadowStep), u_xlat6.xyz, u_xlat1.xyz);
    u_xlat0.xw = fma_(v_TEXCOORD2.xy, _GlossMap_ST.xy, _GlossMap_ST.zw);
    u_xlat16_6.xyz = texture(_GlossMap, TEX_UV(u_xlat0.xw)).xyz;
    u_xlat0.x = dot(vec3(u_xlat16_3.xyz), u_xlat7.xyz);
    u_xlat0.x = fma_(u_xlat0.x, 0.5, 0.5);
    u_xlat16_3.x = exp2(u_xlat16_16.z);
    u_xlat16_20.x = float(log2(abs(u_xlat0.x)));
    u_xlat16_3.x = u_xlat16_20.x * u_xlat16_3.x;
    u_xlat16_3.x = exp2(u_xlat16_3.x);
    u_xlat16_3.x = fma_(u_xlat16_3.x, _SpecularXScaleYOffset.xyxx.x, _SpecularXScaleYOffset.xyxx.y);
    u_xlat16_3.x = clamp(u_xlat16_3.x, 0.0, 1.0);
    u_xlat16_20.xy = fma_(vec2(_SpecularSmoothness), vec2(-0.499000013, 0.499000013), vec2(0.499000013, 0.500999987));
    u_xlat16_37 = (-u_xlat16_20.x) + u_xlat16_20.y;
    u_xlat16_3.x = (-u_xlat16_20.x) + u_xlat16_3.x;
    u_xlat16_20.x = float(1.0) / u_xlat16_37;
    u_xlat16_3.x = u_xlat16_20.x * u_xlat16_3.x;
    u_xlat16_3.x = clamp(u_xlat16_3.x, 0.0, 1.0);
    u_xlat16_20.x = fma_(u_xlat16_3.x, float(-2.0), float(3.0));
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_3.x;
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_20.x;
    u_xlat16_3.xyz = u_xlat16_3.xxx * _SpecularColor.xyz;
    u_xlat16_3.xyz = u_xlat16_8.yyy * u_xlat16_3.xyz;
    u_xlat16_3.xyz = u_xlat16_6.xyz * u_xlat16_3.xyz;
    u_xlatb0.x = float(0.0)!=_AffectedSpecularByShadowStep;
    u_xlat16_4.xyz = vec3(vec3(u_xlat17) * vec3(u_xlat16_3.xyz));
    u_xlat16_3.xyz = (u_xlatb0.x) ? u_xlat16_4.xyz : u_xlat16_3.xyz;
    u_xlat0.xyw = max(u_xlat2.xyz, vec3(u_xlat16_12.xyz));
    u_xlat1.xyz = max(u_xlat1.xyz, vec3(u_xlat16_3.xyz));
    u_xlat0.xyw = max(u_xlat0.xyw, u_xlat1.xyz);
    u_xlat1.xyz = u_xlat5.xyz * u_xlat0.xyw;
    u_xlat0.xyz = (u_xlatb0.z) ? u_xlat1.xyz : u_xlat0.xyw;
    u_xlatb51 = float(0.0)!=_AmbientMode;
    u_xlat1.xyz = fma_(vec3(u_xlat16_10.xyz), u_xlat9.xyz, _AmbientColor.xyz);
    u_xlat2.xyz = u_xlat11.xyz * _AmbientColor.xyz;
    u_xlat1.xyz = (bool(u_xlatb51)) ? u_xlat1.xyz : u_xlat2.xyz;
    u_xlat0.xyz = fma_(u_xlat0.xyz, vec3(_AddIntensity), u_xlat1.xyz);
    u_xlat16_3.x = u_xlat16_8.w * _Transparency;
    u_xlat16_20.x = u_xlat16_8.z * u_xlat16_3.x;
    u_xlatb51 = _AlphaToMaskAvailable!=0.0;
    u_xlati1 = int((0.0>=_AlphaClipThreshold) ? 0xFFFFFFFFu : uint(0));
    u_xlat16_37 = dFdx(u_xlat16_20.x);
    u_xlat16_54 = dFdy(u_xlat16_20.x);
    u_xlat16_37 = abs(u_xlat16_54) + abs(u_xlat16_37);
    u_xlat16_3.x = float(fma_(float(u_xlat16_3.x), float(u_xlat16_8.z), (-_AlphaClipThreshold)));
    u_xlat16_54 = fma_((-u_xlat16_37), float(0.5), u_xlat16_3.x);
    u_xlat16_37 = max(u_xlat16_37, float(9.99999975e-05));
    u_xlat16_37 = u_xlat16_54 / u_xlat16_37;
    u_xlat16_37 = u_xlat16_37 + float(1.0);
    u_xlat16_37 = clamp(u_xlat16_37, 0.0, 1.0);
    u_xlati18 = ~(u_xlati1);
    u_xlati18 = u_xlatb51 ? u_xlati18 : int(0);
    u_xlat35 = float(u_xlat16_37) + -9.99999975e-05;
    u_xlat16_37 = (u_xlati1 != 0) ? float(0.999899983) : float(u_xlat35);
    u_xlat16_3.x = (u_xlati18 != 0) ? u_xlat16_37 : u_xlat16_3.x;
    u_xlatb1 = u_xlat16_3.x<float(0.0);
    if(((int(u_xlatb1) * int(0xffffffffu)))!=0){discard;}
    gl_FragColor.w = (u_xlatb51) ? u_xlat16_20.x : float(1.0);
    gl_FragColor.xyz = vec3(u_xlat0.xyz);
}
`;var Q_={_1stShadowTex:{address:"repeat",filter:"linear",mip_filter:"nearest"},_2ndShadowTex:{address:"repeat",filter:"linear",mip_filter:"nearest"},_ControlMap1:{address:"repeat",filter:"linear",mip_filter:"nearest"},_ControlMap2:{address:"repeat",filter:"linear",mip_filter:"nearest"},_DetailMask:{address:"repeat",filter:"linear",mip_filter:"nearest"},_MainTex:{address:"repeat",filter:"linear",mip_filter:"nearest"}},V_=`#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
attribute vec4 tangent;
uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

uniform vec4 unity_WorldTransformParams;
uniform vec4 _MainTex_ST;
uniform vec3 _SphericalNormalCorrectOrigin;
uniform float _OutlineWidth;
uniform float _OutlineMaskScale;
uniform float _OutlineDistance;
uniform float _SphericalNormalCorrect;
uniform sampler2D _ControlMap2;
varying vec4 v_TEXCOORD0;
varying vec3 v_TEXCOORD1;
varying vec4 v_TEXCOORD2;
varying vec4 v_TEXCOORD3;
varying vec4 v_TEXCOORD4;
varying vec4 v_TEXCOORD5;
varying vec4 v_TEXCOORD6;
void main() {
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinnormal_vertex>
  vec3 skinnedTangent = tangent.xyz;
  #ifdef USE_SKINNING
  skinnedTangent = (skinMatrix * vec4(skinnedTangent, 0.0)).xyz;
  #endif
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // Unity's object space for a skinned mesh is its root bone's
  mat4 meshToObject = uWorldToObject * modelMatrix;
  vec4 in_POSITION0 = vec4((meshToObject * vec4(transformed, 1.0)).xyz, 1.0);
  vec3 in_NORMAL0 = normalize(mat3(meshToObject) * objectNormal);
  vec4 in_TANGENT0 = vec4(normalize(mat3(meshToObject) * skinnedTangent), tangent.w);
  vec4 in_TEXCOORD0 = vec4(U2G(uv), 0.0, 0.0);
  vec4 in_TEXCOORD1 = vec4(0.0);
  mat4 uMatrixVP = projectionMatrix * viewMatrix;
  const mat4 uIdentity = mat4(1.0);
    vec4 u_xlat0;
    vec4 u_xlat1;
    vec3 u_xlat2;
    vec3 u_xlat3;
    float u_xlat9;
    bool u_xlatb9;
    u_xlat0.xyz = in_POSITION0.yyy * uObjectToWorld[1].xyz;
    u_xlat0.xyz = fma_(uObjectToWorld[0].xyz, in_POSITION0.xxx, u_xlat0.xyz);
    u_xlat0.xyz = fma_(uObjectToWorld[2].xyz, in_POSITION0.zzz, u_xlat0.xyz);
    u_xlat0.xyz = u_xlat0.xyz + uObjectToWorld[3].xyz;
    u_xlat3.x = u_xlat0.y * uMatrixVP[1].w;
    u_xlat0.x = fma_(uMatrixVP[0].w, u_xlat0.x, u_xlat3.x);
    u_xlat0.x = fma_(uMatrixVP[2].w, u_xlat0.z, u_xlat0.x);
    u_xlat0.x = u_xlat0.x + uMatrixVP[3].w;
    u_xlat0.x = min(u_xlat0.x, float(_OutlineDistance));
    u_xlat3.xy = fma_(in_TEXCOORD0.xy, _MainTex_ST.xy, _MainTex_ST.zw);
    u_xlat3.x = float(textureLod(_ControlMap2, TEX_UV(u_xlat3.xy), 0.0).x);
    u_xlat3.x = u_xlat3.x * float(_OutlineMaskScale);
    u_xlat1.xyz = vec3(in_NORMAL0.xyz) * vec3(_OutlineWidth);
    u_xlat3.xyz = u_xlat3.xxx * u_xlat1.xyz;
    u_xlat0.xyz = fma_(u_xlat3.xyz, u_xlat0.xxx, in_POSITION0.xyz);
    u_xlat1.xyz = u_xlat0.yyy * uObjectToWorld[1].xyz;
    u_xlat0.xyw = fma_(uObjectToWorld[0].xyz, u_xlat0.xxx, u_xlat1.xyz);
    u_xlat0.xyz = fma_(uObjectToWorld[2].xyz, u_xlat0.zzz, u_xlat0.xyw);
    u_xlat0.xyz = u_xlat0.xyz + uObjectToWorld[3].xyz;
    u_xlat1 = u_xlat0.yyyy * uMatrixVP[1];
    u_xlat1 = fma_(uMatrixVP[0], u_xlat0.xxxx, u_xlat1);
    u_xlat1 = fma_(uMatrixVP[2], u_xlat0.zzzz, u_xlat1);
    v_TEXCOORD0.xyz = u_xlat0.xyz;
    gl_Position = u_xlat1 + uMatrixVP[3];
    v_TEXCOORD0.w = 0.0;
    u_xlat0.x = dot(vec3(in_NORMAL0.xyz), uWorldToObject[0].xyz);
    u_xlat0.y = dot(vec3(in_NORMAL0.xyz), uWorldToObject[1].xyz);
    u_xlat0.z = dot(vec3(in_NORMAL0.xyz), uWorldToObject[2].xyz);
    u_xlat9 = dot(u_xlat0.xyz, u_xlat0.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat0.xyz = vec3(u_xlat9) * u_xlat0.xyz;
    v_TEXCOORD1.xyz = vec3(u_xlat0.xyz);
    v_TEXCOORD2.xy = in_TEXCOORD0.xy;
    v_TEXCOORD2.zw = vec2(0.0, 0.0);
    u_xlat1.xyz = in_TANGENT0.yyy * uObjectToWorld[1].xyz;
    u_xlat1.xyz = fma_(uObjectToWorld[0].xyz, in_TANGENT0.xxx, u_xlat1.xyz);
    u_xlat1.xyz = fma_(uObjectToWorld[2].xyz, in_TANGENT0.zzz, u_xlat1.xyz);
    u_xlat9 = dot(u_xlat1.xyz, u_xlat1.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xyz = vec3(u_xlat9) * u_xlat1.xyz;
    v_TEXCOORD3.xyz = u_xlat1.xyz;
    v_TEXCOORD3.w = 0.0;
    u_xlat2.xyz = u_xlat0.zxy * u_xlat1.yzx;
    u_xlat1.xyz = fma_(u_xlat0.yzx, u_xlat1.zxy, (-u_xlat2.xyz));
    u_xlatb9 = unity_WorldTransformParams.w>=float(0.0);
    u_xlat9 = (u_xlatb9) ? 1.0 : -1.0;
    u_xlat9 = u_xlat9 * in_TANGENT0.w;
    v_TEXCOORD4.xyz = vec3(u_xlat9) * u_xlat1.xyz;
    v_TEXCOORD4.w = 0.0;
    u_xlat1.xy = in_POSITION0.xz + (-_SphericalNormalCorrectOrigin.xyzx.xz);
    u_xlat9 = dot(u_xlat1.xy, u_xlat1.xy);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xy = vec2(u_xlat9) * u_xlat1.xy;
    u_xlat2.x = dot(u_xlat1.xy, uWorldToObject[0].xz);
    u_xlat2.y = dot(u_xlat1.xy, uWorldToObject[1].xz);
    u_xlat2.z = dot(u_xlat1.xy, uWorldToObject[2].xz);
    u_xlat9 = dot(u_xlat2.xyz, u_xlat2.xyz);
    u_xlat9 = max(u_xlat9, 1.17549435e-38);
    u_xlat9 = inversesqrt(u_xlat9);
    u_xlat1.xyz = fma_(u_xlat2.xyz, vec3(u_xlat9), (-u_xlat0.xyz));
    v_TEXCOORD5.xyz = fma_(vec3(_SphericalNormalCorrect), u_xlat1.xyz, u_xlat0.xyz);
    v_TEXCOORD5.w = 0.0;
    v_TEXCOORD6.xyz = in_TEXCOORD1.xyz;
    v_TEXCOORD6.w = 0.0;
}
`;var G_={_ControlMap2:{address:"repeat",filter:"linear",mip_filter:"nearest"}},W_=`uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
#define _WorldSpaceCameraPos cameraPosition
const mat4 uIdentity = mat4(1.0);
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

uniform float _AlphaToMaskAvailable;
uniform vec4 _MainLightPosition;
uniform vec4 _MainLightColor;
uniform vec4 unity_OrthoParams;
uniform vec4 unity_LightData;
uniform vec4 unity_SHAr;
uniform vec4 unity_SHAg;
uniform vec4 unity_SHAb;
uniform vec4 _OutlineColor;
uniform vec4 _AmbientColor;
uniform vec4 _MainColor;
uniform vec4 _KeyLightColor;
uniform vec4 _DetailMask_ST;
uniform vec4 _2ndShadowColor;
uniform vec4 _1stShadowColor;
uniform vec4 _ShadowBorderColor;
uniform vec4 _MatcapColor;
uniform vec4 _MainTex_ST;
uniform vec4 _RimColor;
uniform vec4 _SpecularColor;
uniform vec4 _GlossMap_ST;
uniform vec4 _AnisotropicColor;
uniform vec3 _InverseNormal;
uniform vec3 _MainLightOffset;
uniform vec2 _AnisotropicIntensity;
uniform vec2 _SpecularXScaleYOffset;
uniform float _AffectedSpecularByShadowStep;
uniform float _AddIntensity;
uniform float _OutlineBlendFinalColor;
uniform float _OutlineClipThreshold;
uniform float _SpecularSmoothness;
uniform float _MatcapBlendLevel;
uniform float _OverrideMainLightColor;
uniform float _AffectedMatcapByShadowStep;
uniform float _SpecularPower;
uniform float _AffectedAnisotropicByShadowStep;
uniform float _JitterIntensity;
uniform float _AnisotropicSmoothness;
uniform float _MainLightIntensity;
uniform float _AffectedRimByShadowStep;
uniform float _IsShadeEmissionLightColorContribution;
uniform float _RimPower;
uniform float _1stShadowFather;
uniform float _ShadowBorderRange;
uniform float _RimSmoothness;
uniform float _ReceiveShadowMappingAmount;
uniform float _AmbientMode;
uniform float _1stShadowStep;
uniform float _Transparency;
uniform float _2ndShadowStep;
uniform float _2ndShadowFather;
uniform float _AlphaClipThreshold;
uniform sampler2D _GlossMap;
uniform sampler2D _ControlMap2;
uniform sampler2D _MainTex;
uniform sampler2D _DetailMask;
uniform sampler2D _ControlMap1;
uniform sampler2D _1stShadowTex;
uniform sampler2D _2ndShadowTex;
uniform sampler2D _MatcapTex;
varying vec4 v_TEXCOORD0;
varying vec3 v_TEXCOORD1;
varying vec4 v_TEXCOORD2;
varying vec4 v_TEXCOORD3;
varying vec4 v_TEXCOORD4;
varying vec4 v_TEXCOORD5;
void main() {
    vec3 u_xlat0;
    vec2 u_xlat16_0;
    int u_xlati0;
    bool u_xlatb0;
    vec3 u_xlat1;
    vec3 u_xlat16_1;
    vec4 u_xlat2;
    vec4 u_xlat16_2;
    bool u_xlatb2;
    vec3 u_xlat16_3;
    vec4 u_xlat4;
    vec3 u_xlat16_4;
    bvec2 u_xlatb4;
    vec3 u_xlat5;
    vec3 u_xlat16_5;
    vec3 u_xlat6;
    vec3 u_xlat16_7;
    vec3 u_xlat16_8;
    vec3 u_xlat9;
    vec3 u_xlat16_10;
    vec3 u_xlat11;
    int u_xlati11;
    float u_xlat13;
    vec3 u_xlat16_14;
    vec3 u_xlat16_19;
    float u_xlat22;
    bool u_xlatb22;
    float u_xlat23;
    bool u_xlatb23;
    vec2 u_xlat24;
    float u_xlat16_25;
    float u_xlat34;
    bool u_xlatb34;
    float u_xlat35;
    float u_xlat16_36;
    float u_xlat16_40;
    u_xlat0.x = (-_OutlineClipThreshold) + 1.0;
    u_xlatb0 = u_xlat0.x<0.0;
    if(((int(u_xlatb0) * int(0xffffffffu)))!=0){discard;}
    u_xlati0 = int((0.0>=_AlphaClipThreshold) ? 0xFFFFFFFFu : uint(0));
    u_xlati11 = ~(u_xlati0);
    u_xlatb22 = _AlphaToMaskAvailable!=0.0;
    u_xlati11 = u_xlatb22 ? u_xlati11 : int(0);
    u_xlat1.xy = fma_(v_TEXCOORD2.xy, _MainTex_ST.xy, _MainTex_ST.zw);
    u_xlat16_2 = texture(_ControlMap1, TEX_UV(u_xlat1.xy));
    u_xlat16_3.x = u_xlat16_2.w * _Transparency;
    u_xlat16_14.x = u_xlat16_2.z * u_xlat16_3.x;
    u_xlat16_3.x = float(fma_(float(u_xlat16_3.x), float(u_xlat16_2.z), (-_AlphaClipThreshold)));
    u_xlat16_25 = dFdx(u_xlat16_14.x);
    u_xlat16_36 = dFdy(u_xlat16_14.x);
    gl_FragColor.w = (u_xlatb22) ? u_xlat16_14.x : float(1.0);
    u_xlat16_14.x = abs(u_xlat16_36) + abs(u_xlat16_25);
    u_xlat16_25 = fma_((-u_xlat16_14.x), float(0.5), u_xlat16_3.x);
    u_xlat16_14.x = max(u_xlat16_14.x, float(9.99999975e-05));
    u_xlat16_14.x = u_xlat16_25 / u_xlat16_14.x;
    u_xlat16_14.x = u_xlat16_14.x + float(1.0);
    u_xlat16_14.x = clamp(u_xlat16_14.x, 0.0, 1.0);
    u_xlat22 = float(u_xlat16_14.x) + -9.99999975e-05;
    u_xlat16_14.x = (u_xlati0 != 0) ? float(0.999899983) : float(u_xlat22);
    u_xlat16_3.x = (u_xlati11 != 0) ? u_xlat16_14.x : u_xlat16_3.x;
    u_xlatb0 = u_xlat16_3.x<float(0.0);
    if(((int(u_xlatb0) * int(0xffffffffu)))!=0){discard;}
    u_xlat0.xy = fma_(v_TEXCOORD2.xy, _DetailMask_ST.xy, _DetailMask_ST.zw);
    u_xlat16_0.xy = texture(_DetailMask, TEX_UV(u_xlat0.xy)).xy;
    u_xlat16_3.x = u_xlat16_0.y * _JitterIntensity;
    u_xlat16_14.x = dot(v_TEXCOORD1.xyz, v_TEXCOORD1.xyz);
    u_xlat16_14.x = inversesqrt(u_xlat16_14.x);
    u_xlat16_14.xyz = u_xlat16_14.xxx * v_TEXCOORD1.xyz;
    u_xlat11.xyz = fma_(vec3(u_xlat16_14.xyz), vec3(u_xlat16_3.xxx), v_TEXCOORD4.xyz);
    u_xlat23 = dot(u_xlat11.xyz, u_xlat11.xyz);
    u_xlat23 = inversesqrt(u_xlat23);
    u_xlat11.xyz = u_xlat11.xyz * vec3(u_xlat23);
    u_xlat4.xyz = _MainLightPosition.xyz + _MainLightOffset.xyzx.xyz;
    u_xlatb23 = unity_OrthoParams.w==0.0;
    u_xlat5.xyz = (-v_TEXCOORD0.xyz) + _WorldSpaceCameraPos.xyzx.xyz;
    u_xlat34 = dot(u_xlat5.xyz, u_xlat5.xyz);
    u_xlat34 = inversesqrt(u_xlat34);
    u_xlat6.xyz = vec3(u_xlat34) * u_xlat5.xyz;
    u_xlat16_7.x = (u_xlatb23) ? float(u_xlat6.x) : float(viewMatrix[0].z);
    u_xlat16_7.y = (u_xlatb23) ? float(u_xlat6.y) : float(viewMatrix[1].z);
    u_xlat16_7.z = (u_xlatb23) ? float(u_xlat6.z) : float(viewMatrix[2].z);
    u_xlat16_8.xyz = vec3(u_xlat4.xyz + vec3(u_xlat16_7.xyz));
    u_xlat16_3.x = dot(u_xlat16_14.xyz, u_xlat16_7.xyz);
    u_xlat16_7.x = dot(u_xlat16_8.xyz, u_xlat16_8.xyz);
    u_xlat16_7.x = inversesqrt(u_xlat16_7.x);
    u_xlat16_7.xyz = u_xlat16_7.xxx * u_xlat16_8.xyz;
    u_xlat11.x = dot(vec3(u_xlat16_7.xyz), u_xlat11.xyz);
    u_xlat11.x = u_xlat11.x / _AnisotropicIntensity.xyxx.y;
    u_xlat16_40 = float(u_xlat11.x * u_xlat11.x);
    u_xlat11.x = dot(vec3(u_xlat16_7.xyz), v_TEXCOORD3.xyz);
    u_xlat11.x = u_xlat11.x / _AnisotropicIntensity.xyxx.x;
    u_xlat16_40 = float(fma_(u_xlat11.x, u_xlat11.x, float(u_xlat16_40)));
    u_xlat16_40 = u_xlat16_40 * float(-2.0);
    u_xlat11.x = dot(u_xlat16_7.xyz, u_xlat16_14.xyz);
    u_xlat16_8.x = float(u_xlat11.x + 1.0);
    u_xlat16_40 = u_xlat16_40 / u_xlat16_8.x;
    u_xlat16_40 = u_xlat16_40 * float(1.44269502);
    u_xlat16_40 = exp2(u_xlat16_40);
    u_xlat11.xyz = vec3(u_xlat16_0.xxx) * _InverseNormal.xyzx.xyz;
    u_xlat6.x = v_TEXCOORD3.x;
    u_xlat6.y = v_TEXCOORD4.x;
    u_xlat6.z = v_TEXCOORD5.x;
    u_xlat6.x = dot(u_xlat6.xyz, vec3(0.5, 0.5, 1.0));
    u_xlat9.x = v_TEXCOORD3.y;
    u_xlat9.y = v_TEXCOORD4.y;
    u_xlat9.z = v_TEXCOORD5.y;
    u_xlat6.y = dot(u_xlat9.xyz, vec3(0.5, 0.5, 1.0));
    u_xlat9.x = v_TEXCOORD3.z;
    u_xlat9.y = v_TEXCOORD4.z;
    u_xlat9.z = v_TEXCOORD5.z;
    u_xlat6.z = dot(u_xlat9.xyz, vec3(0.5, 0.5, 1.0));
    u_xlat9.x = dot(u_xlat6.xyz, uWorldToObject[0].xyz);
    u_xlat9.y = dot(u_xlat6.xyz, uWorldToObject[1].xyz);
    u_xlat9.z = dot(u_xlat6.xyz, uWorldToObject[2].xyz);
    u_xlat11.xyz = u_xlat11.xyz * u_xlat9.xyz;
    u_xlat9.x = dot(u_xlat11.xyz, uObjectToWorld[0].xyz);
    u_xlat9.y = dot(u_xlat11.xyz, uObjectToWorld[1].xyz);
    u_xlat9.z = dot(u_xlat11.xyz, uObjectToWorld[2].xyz);
    u_xlat11.xyz = (-u_xlat6.xyz) + u_xlat9.xyz;
    u_xlat0.xyz = fma_(vec3(u_xlat16_0.xxx), u_xlat11.xyz, u_xlat6.xyz);
    u_xlat0.x = dot(u_xlat4.xyz, u_xlat0.xyz);
    u_xlat16_8.x = dot(u_xlat4.xyz, u_xlat6.xyz);
    u_xlat0.x = max(u_xlat0.x, float(u_xlat16_8.x));
    u_xlat16_3.x = float(u_xlat0.x / float(u_xlat16_3.x));
    u_xlat16_3.x = max(u_xlat16_3.x, float(0.0));
    u_xlat16_3.x = sqrt(u_xlat16_3.x);
    u_xlat16_8.xyz = fma_(vec3(_AnisotropicSmoothness, _AnisotropicSmoothness, _SpecularPower), vec3(-0.499000013, 0.499000013, -10.0), vec3(0.499000013, 0.500999987, 11.0));
    u_xlat11.x = fma_(float(u_xlat16_3.x), float(u_xlat16_40), (-float(u_xlat16_8.x)));
    u_xlat22 = (-float(u_xlat16_8.x)) + float(u_xlat16_8.y);
    u_xlat16_3.x = exp2(u_xlat16_8.z);
    u_xlat22 = float(1.0) / u_xlat22;
    u_xlat11.x = u_xlat22 * u_xlat11.x;
    u_xlat11.x = clamp(u_xlat11.x, 0.0, 1.0);
    u_xlat22 = fma_(u_xlat11.x, -2.0, 3.0);
    u_xlat11.x = u_xlat11.x * u_xlat11.x;
    u_xlat11.x = u_xlat11.x * u_xlat22;
    u_xlat11.x = float(u_xlat16_2.y) * u_xlat11.x;
    u_xlat11.xyz = u_xlat11.xxx * vec3(_AnisotropicColor.xyz);
    u_xlat16_40 = float(_2ndShadowStep + 1.0);
    u_xlat16_8.x = float(_1stShadowStep + 1.0);
    u_xlat16_40 = u_xlat16_40 * u_xlat16_8.x;
    u_xlat16_40 = fma_(u_xlat16_40, float(0.5), float(-1.0));
    u_xlat16_8.x = float(float(u_xlat16_40) + _2ndShadowFather);
    u_xlat16_40 = float(float(u_xlat16_40) + (-_2ndShadowFather));
    u_xlat23 = (-float(u_xlat16_40)) + float(u_xlat16_8.x);
    u_xlat34 = fma_(u_xlat0.x, float(u_xlat16_2.x), (-float(u_xlat16_40)));
    u_xlat23 = float(1.0) / u_xlat23;
    u_xlat23 = u_xlat23 * u_xlat34;
    u_xlat23 = clamp(u_xlat23, 0.0, 1.0);
    u_xlat34 = fma_(u_xlat23, -2.0, 3.0);
    u_xlat23 = u_xlat23 * u_xlat23;
    u_xlat24.x = u_xlat23 * u_xlat34;
    u_xlat16_40 = float(fma_((-u_xlat34), u_xlat23, 1.0));
    u_xlat16_8.x = float((-_1stShadowFather) + _1stShadowStep);
    u_xlat23 = fma_(u_xlat0.x, float(u_xlat16_2.x), (-float(u_xlat16_8.x)));
    u_xlat16_19.x = float(_1stShadowFather + _1stShadowStep);
    u_xlat34 = (-float(u_xlat16_8.x)) + float(u_xlat16_19.x);
    u_xlat16_8.x = u_xlat16_8.x + (-_ShadowBorderRange);
    u_xlat35 = (-float(u_xlat16_8.x)) + float(u_xlat16_19.x);
    u_xlat0.x = fma_(u_xlat0.x, float(u_xlat16_2.x), (-float(u_xlat16_8.x)));
    u_xlat2.x = float(1.0) / u_xlat35;
    u_xlat0.x = u_xlat0.x * u_xlat2.x;
    u_xlat0.x = clamp(u_xlat0.x, 0.0, 1.0);
    u_xlat34 = float(1.0) / u_xlat34;
    u_xlat23 = u_xlat34 * u_xlat23;
    u_xlat23 = clamp(u_xlat23, 0.0, 1.0);
    u_xlat34 = fma_(u_xlat23, -2.0, 3.0);
    u_xlat23 = u_xlat23 * u_xlat23;
    u_xlat23 = u_xlat23 * u_xlat34;
    u_xlat34 = float(unity_LightData.z) + -1.0;
    u_xlat2.x = _ReceiveShadowMappingAmount * _ReceiveShadowMappingAmount;
    u_xlat34 = fma_(u_xlat34, u_xlat2.x, 1.0);
    u_xlat16_8.x = float(min(u_xlat34, u_xlat23));
    u_xlat16_19.x = float(min(u_xlat24.x, float(u_xlat16_8.x)));
    u_xlat16_19.x = (-u_xlat16_19.x) + float(1.0);
    u_xlat23 = (-float(u_xlat16_19.x)) + 1.0;
    u_xlat16_19.x = (-u_xlat16_19.x) + float(1.0);
    u_xlat2.xzw = fma_(u_xlat11.xyz, vec3(u_xlat23), (-u_xlat11.xyz));
    u_xlat11.xyz = fma_(vec3(_AffectedAnisotropicByShadowStep), u_xlat2.xzw, u_xlat11.xyz);
    u_xlat2.x = dot(vec3(u_xlat16_7.xyz), u_xlat6.xyz);
    u_xlat24.xy = u_xlat6.yy * viewMatrix[1].xy;
    u_xlat24.xy = fma_(viewMatrix[0].xy, u_xlat6.xx, u_xlat24.xy);
    u_xlat24.xy = fma_(viewMatrix[2].xy, u_xlat6.zz, u_xlat24.xy);
    u_xlat24.xy = fma_(u_xlat24.xy, vec2(0.5, 0.5), vec2(0.5, 0.5));
    u_xlat16_4.xyz = texture(_MatcapTex, TEX_UV(u_xlat24.xy)).xyz;
    u_xlat4.xyz = vec3(u_xlat16_4.xyz) * vec3(_MatcapColor.xyz);
    u_xlat2.x = fma_(u_xlat2.x, 0.5, 0.5);
    u_xlat16_7.x = float(log2(abs(u_xlat2.x)));
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_7.x;
    u_xlat16_3.x = exp2(u_xlat16_3.x);
    u_xlat16_3.x = fma_(u_xlat16_3.x, _SpecularXScaleYOffset.xyxx.x, _SpecularXScaleYOffset.xyxx.y);
    u_xlat16_3.x = clamp(u_xlat16_3.x, 0.0, 1.0);
    u_xlat16_7.xy = fma_(vec2(_SpecularSmoothness), vec2(-0.499000013, 0.499000013), vec2(0.499000013, 0.500999987));
    u_xlat16_3.x = u_xlat16_3.x + (-u_xlat16_7.x);
    u_xlat16_7.x = (-u_xlat16_7.x) + u_xlat16_7.y;
    u_xlat16_7.x = float(1.0) / u_xlat16_7.x;
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_7.x;
    u_xlat16_3.x = clamp(u_xlat16_3.x, 0.0, 1.0);
    u_xlat16_7.x = fma_(u_xlat16_3.x, float(-2.0), float(3.0));
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_3.x;
    u_xlat16_3.x = u_xlat16_3.x * u_xlat16_7.x;
    u_xlat16_7.xyz = u_xlat16_3.xxx * _SpecularColor.xyz;
    u_xlat16_7.xyz = u_xlat16_2.yyy * u_xlat16_7.xyz;
    u_xlat2.xy = fma_(v_TEXCOORD2.xy, _GlossMap_ST.xy, _GlossMap_ST.zw);
    u_xlat16_2.xyz = texture(_GlossMap, TEX_UV(u_xlat2.xy)).xyz;
    u_xlat16_7.xyz = u_xlat16_2.xyz * u_xlat16_7.xyz;
    u_xlat16_10.xyz = vec3(vec3(u_xlat23) * vec3(u_xlat16_7.xyz));
    u_xlatb2 = float(0.0)!=_AffectedSpecularByShadowStep;
    u_xlat16_7.xyz = (bool(u_xlatb2)) ? u_xlat16_10.xyz : u_xlat16_7.xyz;
    u_xlat11.xyz = max(u_xlat11.xyz, vec3(u_xlat16_7.xyz));
    u_xlat2.z = float(u_xlat16_14.x) * u_xlat5.x;
    u_xlat6.z = float(u_xlat16_14.y) * u_xlat5.y;
    u_xlat9.z = float(u_xlat16_14.z) * u_xlat5.z;
    u_xlat2.x = u_xlat5.x * v_TEXCOORD3.x;
    u_xlat2.y = u_xlat5.x * v_TEXCOORD4.x;
    u_xlat6.x = u_xlat5.y * v_TEXCOORD3.y;
    u_xlat6.y = u_xlat5.y * v_TEXCOORD4.y;
    u_xlat2.xyz = u_xlat2.xyz + u_xlat6.xyz;
    u_xlat9.x = u_xlat5.z * v_TEXCOORD3.z;
    u_xlat9.y = u_xlat5.z * v_TEXCOORD4.z;
    u_xlat2.xyz = u_xlat9.xyz + u_xlat2.xyz;
    u_xlat35 = dot(u_xlat2.xyz, u_xlat2.xyz);
    u_xlat35 = inversesqrt(u_xlat35);
    u_xlat2.xyz = vec3(u_xlat35) * u_xlat2.xyz;
    u_xlat2.x = dot(u_xlat2.xyz, vec3(0.5, 0.5, 1.0));
    u_xlat2.x = clamp(u_xlat2.x, 0.0, 1.0);
    u_xlat2.x = (-u_xlat2.x) + 1.0;
    u_xlat2.x = log2(u_xlat2.x);
    u_xlat2.x = u_xlat2.x * _RimPower;
    u_xlat2.x = exp2(u_xlat2.x);
    u_xlat16_3.xy = fma_(vec2(_RimSmoothness), vec2(-0.499000013, 0.499000013), vec2(0.499000013, 0.500999987));
    u_xlat2.x = u_xlat2.x + (-float(u_xlat16_3.x));
    u_xlat13 = (-float(u_xlat16_3.x)) + float(u_xlat16_3.y);
    u_xlat13 = float(1.0) / u_xlat13;
    u_xlat2.x = u_xlat13 * u_xlat2.x;
    u_xlat2.x = clamp(u_xlat2.x, 0.0, 1.0);
    u_xlat13 = fma_(u_xlat2.x, -2.0, 3.0);
    u_xlat2.x = u_xlat2.x * u_xlat2.x;
    u_xlat2.x = u_xlat2.x * u_xlat13;
    u_xlat16_3.xyz = vec3(u_xlat2.xxx * _RimColor.xyz);
    u_xlat16_2.xy = texture(_ControlMap2, TEX_UV(u_xlat1.xy)).zw;
    u_xlat16_3.xyz = u_xlat16_2.xxx * u_xlat16_3.xyz;
    u_xlat2.x = float(u_xlat16_2.y) * float(_MatcapColor.w);
    u_xlat2.xyz = u_xlat2.xxx * u_xlat4.xyz;
    u_xlat2.xyz = u_xlat2.xyz * vec3(_MatcapBlendLevel);
    u_xlat16_7.xyz = u_xlat16_3.xyz * u_xlat16_19.xxx;
    u_xlatb4.xy = notEqual(vec2(0.0, 0.0), vec2(_AffectedRimByShadowStep, _IsShadeEmissionLightColorContribution));
    u_xlat16_3.xyz = (u_xlatb4.x) ? u_xlat16_7.xyz : u_xlat16_3.xyz;
    u_xlat4.xzw = fma_(u_xlat2.xyz, vec3(u_xlat23), (-u_xlat2.xyz));
    u_xlat2.xyz = fma_(vec3(_AffectedMatcapByShadowStep), u_xlat4.xzw, u_xlat2.xyz);
    u_xlat2.xyz = max(vec3(u_xlat16_3.xyz), u_xlat2.xyz);
    u_xlat11.xyz = max(u_xlat11.xyz, u_xlat2.xyz);
    u_xlat16_3.x = max(_MainLightColor.y, _MainLightColor.x);
    u_xlat16_3.x = max(u_xlat16_3.x, _MainLightColor.z);
    u_xlat16_3.x = float(float(u_xlat16_3.x) + 1.00000001e-07);
    u_xlat2.xyz = vec3(_MainLightColor.xyz) / vec3(u_xlat16_3.xxx);
    u_xlat4.xzw = u_xlat11.xyz * u_xlat2.xyz;
    u_xlat11.xyz = (u_xlatb4.y) ? u_xlat4.xzw : u_xlat11.xyz;
    u_xlat16_4.xyz = texture(_2ndShadowTex, TEX_UV(u_xlat1.xy)).xyz;
    u_xlat16_5.xyz = texture(_1stShadowTex, TEX_UV(u_xlat1.xy)).xyz;
    u_xlat16_1.xyz = texture(_MainTex, TEX_UV(u_xlat1.xy)).xyz;
    u_xlat5.xyz = vec3(u_xlat16_5.xyz) * _1stShadowColor.xyz;
    u_xlat16_3.xyz = vec3(fma_(vec3(u_xlat16_4.xyz), vec3(_2ndShadowColor.xyz), (-u_xlat5.xyz)));
    u_xlat16_3.xyz = vec3(fma_(vec3(u_xlat16_40), vec3(u_xlat16_3.xyz), u_xlat5.xyz));
    u_xlat16_7.xyz = vec3(fma_(vec3(u_xlat16_1.xyz), _MainColor.xyz, (-vec3(u_xlat16_3.xyz))));
    u_xlat35 = fma_(u_xlat0.x, -2.0, 3.0);
    u_xlat0.x = u_xlat0.x * u_xlat0.x;
    u_xlat0.x = u_xlat0.x * u_xlat35;
    u_xlat16_36 = float(min(u_xlat34, u_xlat0.x));
    u_xlat0.x = (-float(u_xlat16_36)) + float(u_xlat16_8.x);
    u_xlat0.x = min(abs(u_xlat0.x), 1.0);
    u_xlat16_19.xyz = vec3(u_xlat0.xxx * _ShadowBorderColor.xyz);
    u_xlat16_3.xyz = fma_(u_xlat16_19.xyz, u_xlat16_7.xyz, u_xlat16_3.xyz);
    u_xlat16_7.xyz = vec3(fma_(vec3(u_xlat16_1.xyz), _MainColor.xyz, (-vec3(u_xlat16_3.xyz))));
    u_xlat16_3.xyz = fma_(u_xlat16_8.xxx, u_xlat16_7.xyz, u_xlat16_3.xyz);
    u_xlatb0 = float(0.0)!=_OverrideMainLightColor;
    u_xlat16_7.xyz = _KeyLightColor.xyz * vec3(_MainLightIntensity);
    u_xlat1.xyz = (bool(u_xlatb0)) ? vec3(u_xlat16_7.xyz) : u_xlat2.xyz;
    u_xlat0.x = log2(abs(float(unity_SHAr.w)));
    u_xlat0.x = u_xlat0.x * 0.416666657;
    u_xlat0.x = exp2(u_xlat0.x);
    u_xlat0.x = fma_(u_xlat0.x, 1.05499995, -0.0549999997);
    u_xlatb34 = float(0.00313080009)>=unity_SHAr.w;
    u_xlat16_36 = unity_SHAr.w * float(12.9232101);
    u_xlat2.x = (u_xlatb34) ? float(u_xlat16_36) : u_xlat0.x;
    u_xlat0.x = log2(abs(float(unity_SHAg.w)));
    u_xlat0.x = u_xlat0.x * 0.416666657;
    u_xlat0.x = exp2(u_xlat0.x);
    u_xlat0.x = fma_(u_xlat0.x, 1.05499995, -0.0549999997);
    u_xlatb34 = float(0.00313080009)>=unity_SHAg.w;
    u_xlat16_36 = unity_SHAg.w * float(12.9232101);
    u_xlat2.y = (u_xlatb34) ? float(u_xlat16_36) : u_xlat0.x;
    u_xlat0.x = log2(abs(float(unity_SHAb.w)));
    u_xlat0.x = u_xlat0.x * 0.416666657;
    u_xlat0.x = exp2(u_xlat0.x);
    u_xlat0.x = fma_(u_xlat0.x, 1.05499995, -0.0549999997);
    u_xlatb34 = float(0.00313080009)>=unity_SHAb.w;
    u_xlat16_36 = unity_SHAb.w * float(12.9232101);
    u_xlat2.z = (u_xlatb34) ? float(u_xlat16_36) : u_xlat0.x;
    u_xlat16_7.xyz = vec3(max(u_xlat2.xyz, vec3(0.0, 0.0, 0.0)));
    u_xlat16_7.xyz = max(u_xlat16_7.xyz, vec3(0.100000001, 0.100000001, 0.100000001));
    u_xlat1.xyz = max(u_xlat1.xyz, vec3(u_xlat16_7.xyz));
    u_xlat2.xyz = fma_(vec3(u_xlat16_3.xyz), u_xlat1.xyz, _AmbientColor.xyz);
    u_xlat1.xyz = u_xlat1.xyz * vec3(u_xlat16_3.xyz);
    u_xlat1.xyz = u_xlat1.xyz * _AmbientColor.xyz;
    u_xlatb0 = float(0.0)!=_AmbientMode;
    u_xlat1.xyz = (bool(u_xlatb0)) ? u_xlat2.xyz : u_xlat1.xyz;
    u_xlat0.xyz = fma_(u_xlat11.xyz, vec3(_AddIntensity), u_xlat1.xyz);
    u_xlat0.xyz = fma_(vec3(_OutlineColor.xyz), u_xlat0.xyz, (-vec3(_OutlineColor.xyz)));
    u_xlat0.xyz = fma_(vec3(_OutlineBlendFinalColor), u_xlat0.xyz, vec3(_OutlineColor.xyz));
    gl_FragColor.xyz = vec3(u_xlat0.xyz);
}
`;var X_={_1stShadowTex:{address:"repeat",filter:"linear",mip_filter:"nearest"},_2ndShadowTex:{address:"repeat",filter:"linear",mip_filter:"nearest"},_ControlMap1:{address:"repeat",filter:"linear",mip_filter:"nearest"},_ControlMap2:{address:"repeat",filter:"linear",mip_filter:"nearest"},_DetailMask:{address:"repeat",filter:"linear",mip_filter:"nearest"},_MainTex:{address:"repeat",filter:"linear",mip_filter:"nearest"}},K_=`#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
attribute vec4 tangent;
uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

varying vec4 v_TEXCOORD0;
varying vec3 v_TEXCOORD1;
varying vec4 v_TEXCOORD2;
void main() {
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinnormal_vertex>
  vec3 skinnedTangent = tangent.xyz;
  #ifdef USE_SKINNING
  skinnedTangent = (skinMatrix * vec4(skinnedTangent, 0.0)).xyz;
  #endif
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // Unity's object space for a skinned mesh is its root bone's
  mat4 meshToObject = uWorldToObject * modelMatrix;
  vec4 in_POSITION0 = vec4((meshToObject * vec4(transformed, 1.0)).xyz, 1.0);
  vec3 in_NORMAL0 = normalize(mat3(meshToObject) * objectNormal);
  vec4 in_TANGENT0 = vec4(normalize(mat3(meshToObject) * skinnedTangent), tangent.w);
  vec4 in_TEXCOORD0 = vec4(U2G(uv), 0.0, 0.0);
  vec4 in_TEXCOORD1 = vec4(0.0);
  mat4 uMatrixVP = projectionMatrix * viewMatrix;
  const mat4 uIdentity = mat4(1.0);
    vec3 u_xlat0;
    vec4 u_xlat1;
    float u_xlat6;
    u_xlat0.xyz = in_POSITION0.yyy * uObjectToWorld[1].xyz;
    u_xlat0.xyz = fma_(uObjectToWorld[0].xyz, in_POSITION0.xxx, u_xlat0.xyz);
    u_xlat0.xyz = fma_(uObjectToWorld[2].xyz, in_POSITION0.zzz, u_xlat0.xyz);
    u_xlat0.xyz = u_xlat0.xyz + uObjectToWorld[3].xyz;
    u_xlat1 = u_xlat0.yyyy * uMatrixVP[1];
    u_xlat1 = fma_(uMatrixVP[0], u_xlat0.xxxx, u_xlat1);
    u_xlat1 = fma_(uMatrixVP[2], u_xlat0.zzzz, u_xlat1);
    v_TEXCOORD0.xyz = u_xlat0.xyz;
    gl_Position = u_xlat1 + uMatrixVP[3];
    v_TEXCOORD0.w = 0.0;
    u_xlat0.x = dot(vec3(in_NORMAL0.xyz), uWorldToObject[0].xyz);
    u_xlat0.y = dot(vec3(in_NORMAL0.xyz), uWorldToObject[1].xyz);
    u_xlat0.z = dot(vec3(in_NORMAL0.xyz), uWorldToObject[2].xyz);
    u_xlat6 = dot(u_xlat0.xyz, u_xlat0.xyz);
    u_xlat6 = max(u_xlat6, 1.17549435e-38);
    u_xlat6 = inversesqrt(u_xlat6);
    u_xlat0.xyz = vec3(u_xlat6) * u_xlat0.xyz;
    v_TEXCOORD1.xyz = vec3(u_xlat0.xyz);
    v_TEXCOORD2.xy = in_TEXCOORD0.xy;
    v_TEXCOORD2.zw = vec2(0.0, 0.0);
}
`;var q_=`uniform mat4 uObjectToWorld;
uniform mat4 uWorldToObject;
#define fma_(a, b, c) ((a) * (b) + (c))
#define _WorldSpaceCameraPos cameraPosition
const mat4 uIdentity = mat4(1.0);
vec2 U2G(vec2 uv) { return vec2(uv.x, 1.0 - uv.y); }
// Texture fetches: glTF images are top-down, so v flips back (U2G); the game's own texture data
// (UNITY_TEXTURE_ROWS: ASTC passed through, rows bottom-up as in Unity) is sampled at the Unity UV.
#ifdef UNITY_TEXTURE_ROWS
#define TEX_UV(uv) (uv)
#else
#define TEX_UV(uv) U2G(uv)
#endif

const vec4 ImmCB_0[4] = vec4[4](vec4(1.0, 0.0, 0.0, 0.0), vec4(0.0, 1.0, 0.0, 0.0), vec4(0.0, 0.0, 1.0, 0.0), vec4(0.0, 0.0, 0.0, 1.0));
uniform float _AlphaToMaskAvailable;
uniform vec4 _MainLightColor;
uniform vec4 _AdditionalLightsCount;
uniform vec4 _TimeParameters;
uniform vec4 _AdditionalLightsPosition[1];
uniform vec4 _AdditionalLightsColor[1];
uniform vec4 _AdditionalLightsAttenuation[1];
uniform vec4 _AdditionalLightsSpotDir[1];
uniform vec4 unity_LightData;
uniform vec4 unity_LightIndices[2];
uniform vec4 unity_SHAr;
uniform vec4 unity_SHAg;
uniform vec4 unity_SHAb;
uniform vec4 _AdditionalShadowFadeParams;
uniform vec4 _AdditionalShadowParams[1];
uniform vec4 _HighlightSubColor;
uniform vec4 _MainTex_ST;
uniform vec4 _MainColor;
uniform vec4 _KeyLightColor;
uniform vec4 _HighlightMainColor;
uniform vec4 _UVOffsetNoiseRange;
uniform vec4 _AmbientColor;
uniform vec4 _ExpNoiseRange;
uniform vec4 _UVRotationNoiseRange;
uniform vec4 _UVScaleNoiseRange;
uniform float _OverrideMainLightColor;
uniform float _MainLightIntensity;
uniform float _SeparateHighlightRandom;
uniform float _AmbientMode;
uniform float _AddIntensity;
uniform float _AlphaClipThreshold;
uniform sampler2D _MainTex;
uniform sampler2D _HighlightMainTex;
uniform sampler2D _HighlightSubTex;
varying vec4 v_TEXCOORD0;
varying vec4 v_TEXCOORD2;
void main() {
    vec4 u_xlat0;
    vec4 u_xlat16_0;
    vec4 u_xlat1;
    vec4 u_xlat16_1;
    vec4 u_xlat2;
    vec4 u_xlat16_2;
    vec4 u_xlat3;
    vec3 u_xlat16_3;
    bool u_xlatb3;
    vec3 u_xlat16_4;
    vec3 u_xlat16_5;
    float u_xlat16_6;
    vec3 u_xlat7;
    vec3 u_xlat16_7;
    vec3 u_xlat8;
    vec3 u_xlat9;
    vec3 u_xlat10;
    float u_xlat16_10;
    int u_xlati10;
    bvec3 u_xlatb10;
    float u_xlat11;
    int u_xlati11;
    vec3 u_xlat16_13;
    float u_xlat16_14;
    vec3 u_xlat15;
    int u_xlati15;
    bool u_xlatb15;
    vec2 u_xlat16_16;
    float u_xlat22;
    bool u_xlatb22;
    bvec3 u_xlatb23;
    float u_xlat16_25;
    float u_xlat27;
    int u_xlati27;
    vec2 u_xlat16_28;
    vec2 u_xlat16_29;
    float u_xlat34;
    float u_xlat36;
    float u_xlat16_37;
    float u_xlat39;
    uint u_xlatu39;
    bool u_xlatb39;
    float u_xlat16_40;
    float u_xlat16_41;
    float u_xlat43;
    bool u_xlatb43;
    uint u_xlatu44;
    float u_xlat45;
    int u_xlati45;
    uint u_xlatu45;
    bool u_xlatb45;
    float u_xlat46;
    u_xlat0.xy = fma_(v_TEXCOORD2.xy, _MainTex_ST.xy, _MainTex_ST.zw);
    u_xlat16_0 = texture(_MainTex, TEX_UV(u_xlat0.xy));
    u_xlat0 = vec4(u_xlat16_0) * _MainColor;
    u_xlat16_1.x = float(floor(_TimeParameters.z));
    u_xlat16_13.x = float(fract(_TimeParameters.z));
    u_xlat16_25 = u_xlat16_13.x * u_xlat16_13.x;
    u_xlat16_37 = fma_((-u_xlat16_13.x), float(2.0), float(3.0));
    u_xlat16_25 = u_xlat16_37 * u_xlat16_25;
    u_xlat16_37 = dot(u_xlat16_1.xx, vec2(127.099998, 311.700012));
    u_xlat16_37 = sin(u_xlat16_37);
    u_xlat16_37 = u_xlat16_37 * float(43758.5469);
    u_xlat16_37 = fract(u_xlat16_37);
    u_xlat16_37 = fma_(u_xlat16_37, float(2.0), float(-1.0));
    u_xlat16_2.xy = u_xlat16_1.xx + vec2(0.0, 1.0);
    u_xlat16_1.x = dot(u_xlat16_2.yx, vec2(127.099998, 311.700012));
    u_xlat16_1.x = sin(u_xlat16_1.x);
    u_xlat16_1.x = u_xlat16_1.x * float(43758.5469);
    u_xlat16_1.x = fract(u_xlat16_1.x);
    u_xlat16_1.x = fma_(u_xlat16_1.x, float(2.0), float(-1.0));
    u_xlat16_2.x = dot(u_xlat16_2.xy, vec2(127.099998, 311.700012));
    u_xlat16_2.x = sin(u_xlat16_2.x);
    u_xlat16_2.x = u_xlat16_2.x * float(43758.5469);
    u_xlat16_2.x = fract(u_xlat16_2.x);
    u_xlat16_2.x = fma_(u_xlat16_2.x, float(2.0), float(-1.0));
    u_xlat16_14 = dot(u_xlat16_2.yy, vec2(127.099998, 311.700012));
    u_xlat16_14 = sin(u_xlat16_14);
    u_xlat16_14 = u_xlat16_14 * float(43758.5469);
    u_xlat16_14 = fract(u_xlat16_14);
    u_xlat16_14 = fma_(u_xlat16_14, float(2.0), float(-1.0));
    u_xlat3.x = dot(vec2(u_xlat16_37), u_xlat16_13.xx);
    u_xlat16_13.xz = u_xlat16_13.xx + vec2(-0.0, -1.0);
    u_xlat15.x = dot(u_xlat16_1.xx, u_xlat16_13.xz);
    u_xlat15.x = (-u_xlat3.x) + u_xlat15.x;
    u_xlat3.x = fma_(float(u_xlat16_25), u_xlat15.x, u_xlat3.x);
    u_xlat15.x = dot(u_xlat16_2.xx, u_xlat16_13.xz);
    u_xlat27 = dot(vec2(u_xlat16_14), u_xlat16_13.zz);
    u_xlat27 = (-u_xlat15.x) + u_xlat27;
    u_xlat15.x = fma_(float(u_xlat16_25), u_xlat27, u_xlat15.x);
    u_xlat15.x = (-u_xlat3.x) + u_xlat15.x;
    u_xlat3.x = fma_(float(u_xlat16_25), u_xlat15.x, u_xlat3.x);
    u_xlat3.x = u_xlat3.x + 0.5;
    u_xlat16_1 = (-_UVOffsetNoiseRange.xxzz) + _UVOffsetNoiseRange.yyww;
    u_xlat1 = fma_(u_xlat3.xxxx, vec4(u_xlat16_1), vec4(_UVOffsetNoiseRange.xxzz));
    u_xlat1 = u_xlat1 + v_TEXCOORD2.xyxy;
    u_xlat16_2 = (-_UVScaleNoiseRange.xxzz) + _UVScaleNoiseRange.yyww;
    u_xlat2 = fma_(u_xlat3.xxxx, vec4(u_xlat16_2), vec4(_UVScaleNoiseRange.xxzz));
    u_xlat3 = (-u_xlat2) + vec4(1.0, 1.0, 1.0, 1.0);
    u_xlat3 = u_xlat3 * vec4(0.5, 0.5, 0.5, 0.5);
    u_xlat1 = fma_(u_xlat1, u_xlat2, u_xlat3);
    u_xlat3.xy = _TimeParameters.yz * vec2(5.0, 10.0);
    u_xlat16_4.xy = vec2(floor(u_xlat3.xy));
    u_xlat16_28.xy = vec2(fract(u_xlat3.xy));
    u_xlat16_5.xy = u_xlat16_28.xy * u_xlat16_28.xy;
    u_xlat16_29.xy = fma_((-u_xlat16_28.xy), vec2(2.0, 2.0), vec2(3.0, 3.0));
    u_xlat16_5.xy = u_xlat16_29.xy * u_xlat16_5.xy;
    u_xlat16_29.x = dot(u_xlat16_4.xy, vec2(127.099998, 311.700012));
    u_xlat16_29.x = sin(u_xlat16_29.x);
    u_xlat16_29.x = u_xlat16_29.x * float(43758.5469);
    u_xlat16_29.x = fract(u_xlat16_29.x);
    u_xlat16_29.x = fma_(u_xlat16_29.x, float(2.0), float(-1.0));
    u_xlat16_2 = u_xlat16_4.xyxy + vec4(1.0, 0.0, 0.0, 1.0);
    u_xlat16_41 = dot(u_xlat16_2.xy, vec2(127.099998, 311.700012));
    u_xlat16_41 = sin(u_xlat16_41);
    u_xlat16_41 = u_xlat16_41 * float(43758.5469);
    u_xlat16_41 = fract(u_xlat16_41);
    u_xlat16_41 = fma_(u_xlat16_41, float(2.0), float(-1.0));
    u_xlat16_6 = dot(u_xlat16_2.zw, vec2(127.099998, 311.700012));
    u_xlat16_6 = sin(u_xlat16_6);
    u_xlat16_6 = u_xlat16_6 * float(43758.5469);
    u_xlat16_6 = fract(u_xlat16_6);
    u_xlat16_6 = fma_(u_xlat16_6, float(2.0), float(-1.0));
    u_xlat16_4.xy = u_xlat16_4.xy + vec2(1.0, 1.0);
    u_xlat16_4.x = dot(u_xlat16_4.xy, vec2(127.099998, 311.700012));
    u_xlat16_4.x = sin(u_xlat16_4.x);
    u_xlat16_4.x = u_xlat16_4.x * float(43758.5469);
    u_xlat16_4.x = fract(u_xlat16_4.x);
    u_xlat16_4.x = fma_(u_xlat16_4.x, float(2.0), float(-1.0));
    u_xlat3.x = dot(u_xlat16_29.xx, u_xlat16_28.xy);
    u_xlat16_2 = u_xlat16_28.xyxy + vec4(-1.0, -0.0, -0.0, -1.0);
    u_xlat15.x = dot(vec2(u_xlat16_41), u_xlat16_2.xy);
    u_xlat15.x = (-u_xlat3.x) + u_xlat15.x;
    u_xlat3.x = fma_(float(u_xlat16_5.x), u_xlat15.x, u_xlat3.x);
    u_xlat15.x = dot(vec2(u_xlat16_6), u_xlat16_2.zw);
    u_xlat16_16.xy = u_xlat16_28.xy + vec2(-1.0, -1.0);
    u_xlat27 = dot(u_xlat16_4.xx, u_xlat16_16.xy);
    u_xlat27 = (-u_xlat15.x) + u_xlat27;
    u_xlat15.x = fma_(float(u_xlat16_5.x), u_xlat27, u_xlat15.x);
    u_xlat15.x = (-u_xlat3.x) + u_xlat15.x;
    u_xlat3.x = fma_(float(u_xlat16_5.y), u_xlat15.x, u_xlat3.x);
    u_xlat3.x = u_xlat3.x + 0.5;
    u_xlat15.xy = (-_UVRotationNoiseRange.xz) + _UVRotationNoiseRange.yw;
    u_xlat15.xy = fma_(u_xlat3.xx, u_xlat15.xy, _UVRotationNoiseRange.xz);
    u_xlat7.x = sin(u_xlat15.x);
    u_xlat8.x = cos(u_xlat15.x);
    u_xlat1 = u_xlat1 + vec4(-0.5, -0.5, -0.5, -0.5);
    u_xlat9.x = (-u_xlat7.x);
    u_xlat9.y = u_xlat8.x;
    u_xlat9.z = u_xlat7.x;
    u_xlat7.x = dot(u_xlat1.xy, u_xlat9.yz);
    u_xlat7.y = dot(u_xlat1.xy, u_xlat9.xy);
    u_xlat15.xz = u_xlat7.xy + vec2(0.5, 0.5);
    u_xlat16_7.xyz = texture(_HighlightMainTex, TEX_UV(u_xlat15.xz)).xyz;
    u_xlat8.xy = (-_ExpNoiseRange.xz) + _ExpNoiseRange.yw;
    u_xlat8.xy = fma_(u_xlat3.xx, u_xlat8.xy, _ExpNoiseRange.xz);
    u_xlat7.xyz = log2(abs(vec3(u_xlat16_7.xyz)));
    u_xlat7.xyz = u_xlat7.xyz * u_xlat8.xxx;
    u_xlat7.xyz = exp2(u_xlat7.xyz);
    u_xlat3.x = sin(u_xlat15.y);
    u_xlat9.x = cos(u_xlat15.y);
    u_xlat10.x = (-u_xlat3.x);
    u_xlat10.y = u_xlat9.x;
    u_xlat10.z = u_xlat3.x;
    u_xlat9.x = dot(u_xlat1.zw, u_xlat10.yz);
    u_xlat9.y = dot(u_xlat1.zw, u_xlat10.xy);
    u_xlat3.xz = u_xlat9.xy + vec2(0.5, 0.5);
    u_xlatb43 = float(0.0)!=_SeparateHighlightRandom;
    u_xlat3.xy = (bool(u_xlatb43)) ? u_xlat3.xz : u_xlat15.xz;
    u_xlat16_3.xyz = texture(_HighlightSubTex, TEX_UV(u_xlat3.xy)).xyz;
    u_xlat39 = (u_xlatb43) ? u_xlat8.y : u_xlat8.x;
    u_xlat3.xyz = log2(abs(vec3(u_xlat16_3.xyz)));
    u_xlat3.xyz = u_xlat3.xyz * vec3(u_xlat39);
    u_xlat3.xyz = exp2(u_xlat3.xyz);
    u_xlat3.xyz = u_xlat3.xyz * vec3(_HighlightSubColor.xyz);
    u_xlatb39 = float(0.00313080009)>=unity_SHAr.w;
    u_xlat16_4.x = unity_SHAr.w * float(12.9232101);
    u_xlat43 = log2(abs(float(unity_SHAr.w)));
    u_xlat43 = u_xlat43 * 0.416666657;
    u_xlat43 = exp2(u_xlat43);
    u_xlat43 = fma_(u_xlat43, 1.05499995, -0.0549999997);
    u_xlat8.x = (u_xlatb39) ? float(u_xlat16_4.x) : u_xlat43;
    u_xlatb39 = float(0.00313080009)>=unity_SHAg.w;
    u_xlat16_4.x = unity_SHAg.w * float(12.9232101);
    u_xlat43 = log2(abs(float(unity_SHAg.w)));
    u_xlat43 = u_xlat43 * 0.416666657;
    u_xlat43 = exp2(u_xlat43);
    u_xlat43 = fma_(u_xlat43, 1.05499995, -0.0549999997);
    u_xlat8.y = (u_xlatb39) ? float(u_xlat16_4.x) : u_xlat43;
    u_xlatb39 = float(0.00313080009)>=unity_SHAb.w;
    u_xlat16_4.x = unity_SHAb.w * float(12.9232101);
    u_xlat43 = log2(abs(float(unity_SHAb.w)));
    u_xlat43 = u_xlat43 * 0.416666657;
    u_xlat43 = exp2(u_xlat43);
    u_xlat43 = fma_(u_xlat43, 1.05499995, -0.0549999997);
    u_xlat8.z = (u_xlatb39) ? float(u_xlat16_4.x) : u_xlat43;
    u_xlat16_4.xyz = vec3(max(u_xlat8.xyz, vec3(0.0, 0.0, 0.0)));
    u_xlat16_4.xyz = max(u_xlat16_4.xyz, vec3(0.100000001, 0.100000001, 0.100000001));
    u_xlat16_40 = max(_MainLightColor.y, _MainLightColor.x);
    u_xlat16_40 = max(u_xlat16_40, _MainLightColor.z);
    u_xlat16_40 = float(float(u_xlat16_40) + 1.00000001e-07);
    u_xlat8.xyz = vec3(_MainLightColor.xyz) / vec3(u_xlat16_40);
    u_xlatb39 = float(0.0)!=_OverrideMainLightColor;
    u_xlat16_5.xyz = _KeyLightColor.xyz * vec3(_MainLightIntensity);
    u_xlat8.xyz = (bool(u_xlatb39)) ? vec3(u_xlat16_5.xyz) : u_xlat8.xyz;
    u_xlat16_40 = min(_AdditionalLightsCount.x, unity_LightData.y);
    u_xlatu39 = uint(int(float(u_xlat16_40)));
    u_xlat9.xyz = v_TEXCOORD0.xyz + (-_WorldSpaceCameraPos.xyzx.xyz);
    u_xlat43 = dot(u_xlat9.xyz, u_xlat9.xyz);
    u_xlat43 = fma_(u_xlat43, _AdditionalShadowFadeParams.x, _AdditionalShadowFadeParams.y);
    u_xlat43 = clamp(u_xlat43, 0.0, 1.0);
    u_xlat9.x = float(0.0);
    u_xlat9.y = float(0.0);
    u_xlat9.z = float(0.0);
    u_xlatu44 = 0x0u;
    while(true){
        u_xlatb45 = u_xlatu44>=u_xlatu39;
        if(u_xlatb45){break;}
        u_xlatu45 = u_xlatu44 >> 0x2u;
        u_xlati10 = int(u_xlatu44 & 0x3u);
        u_xlat45 = dot(vec4(unity_LightIndices[int(u_xlatu45)]), ImmCB_0[u_xlati10]);
        u_xlati45 = int(u_xlat45);
        u_xlat10.xyz = fma_((-v_TEXCOORD0.zxy), _AdditionalLightsPosition[u_xlati45].www, _AdditionalLightsPosition[u_xlati45].zxy);
        u_xlat46 = dot(u_xlat10.xyz, u_xlat10.xyz);
        u_xlat46 = max(u_xlat46, 6.10351562e-05);
        u_xlat11 = inversesqrt(u_xlat46);
        u_xlat10.xyz = u_xlat10.xyz * vec3(u_xlat11);
        u_xlat11 = float(1.0) / float(u_xlat46);
        u_xlat46 = u_xlat46 * float(_AdditionalLightsAttenuation[u_xlati45].x);
        u_xlat16_40 = float(fma_((-u_xlat46), u_xlat46, 1.0));
        u_xlat16_40 = max(u_xlat16_40, float(0.0));
        u_xlat16_40 = u_xlat16_40 * u_xlat16_40;
        u_xlat46 = float(u_xlat16_40) * u_xlat11;
        u_xlat16_40 = dot(vec3(_AdditionalLightsSpotDir[u_xlati45].zxy), u_xlat10.xyz);
        u_xlat16_40 = fma_(u_xlat16_40, _AdditionalLightsAttenuation[u_xlati45].z, _AdditionalLightsAttenuation[u_xlati45].w);
        u_xlat16_40 = clamp(u_xlat16_40, 0.0, 1.0);
        u_xlat16_40 = u_xlat16_40 * u_xlat16_40;
        u_xlat46 = float(u_xlat16_40) * u_xlat46;
        u_xlati11 = int(_AdditionalShadowParams[u_xlati45].w);
        u_xlatb23.x = u_xlati11>=0x0;
        if(u_xlatb23.x){
            u_xlatb23.x = float(0.0)!=_AdditionalShadowParams[u_xlati45].z;
            if(u_xlatb23.x){
                u_xlatb23.xyz = greaterThanEqual(abs(u_xlat10.xxz), abs(u_xlat10.yzy));
                u_xlatb23.x = u_xlatb23.y && u_xlatb23.x;
                u_xlatb10.xyz = lessThan((-u_xlat10.xzy), vec3(0.0, 0.0, 0.0));
                u_xlat10.x = (u_xlatb10.x) ? float(5.0) : float(4.0);
                u_xlat10.y = (u_xlatb10.y) ? float(3.0) : float(2.0);
                u_xlat34 = u_xlatb10.z ? 1.0 : float(0.0);
                u_xlat22 = (u_xlatb23.z) ? u_xlat10.y : u_xlat34;
                u_xlat10.x = (u_xlatb23.x) ? u_xlat10.x : u_xlat22;
                u_xlat22 = trunc(_AdditionalShadowParams[u_xlati45].w);
                u_xlat10.x = u_xlat10.x + u_xlat22;
                u_xlati11 = int(u_xlat10.x);
            }
            u_xlati10 = u_xlati11 << 0x2;
            u_xlat1 = v_TEXCOORD0.yyyy * uIdentity[((u_xlati10 + 1)) & 3];
            u_xlat1 = fma_(uIdentity[(u_xlati10) & 3], v_TEXCOORD0.xxxx, u_xlat1);
            u_xlat1 = fma_(uIdentity[((u_xlati10 + 2)) & 3], v_TEXCOORD0.zzzz, u_xlat1);
            u_xlat1 = u_xlat1 + uIdentity[((u_xlati10 + 3)) & 3];
            u_xlat10.xyz = u_xlat1.xyz / u_xlat1.www;
            u_xlat16_10 = 1.0;
            u_xlat16_40 = float(1.0 + (-_AdditionalShadowParams[u_xlati45].x));
            u_xlat16_40 = float(fma_(float(u_xlat16_10), _AdditionalShadowParams[u_xlati45].x, float(u_xlat16_40)));
            u_xlatb10.x = 0.0>=u_xlat10.z;
            u_xlatb22 = u_xlat10.z>=1.0;
            u_xlatb10.x = u_xlatb22 || u_xlatb10.x;
            u_xlat16_40 = (u_xlatb10.x) ? float(1.0) : u_xlat16_40;
        } else {
            u_xlat16_40 = float(1.0);
        }
        u_xlat16_5.x = (-u_xlat16_40) + float(1.0);
        u_xlat16_40 = float(fma_(u_xlat43, float(u_xlat16_5.x), float(u_xlat16_40)));
        u_xlat10.x = float(u_xlat16_40) * u_xlat46;
        u_xlat9.xyz = fma_(vec3(_AdditionalLightsColor[u_xlati45].xyz), u_xlat10.xxx, u_xlat9.xyz);
        u_xlatu44 = u_xlatu44 + 0x1u;
    }
    u_xlat8.xyz = u_xlat8.xyz + u_xlat9.xyz;
    u_xlat8.xyz = max(vec3(u_xlat16_4.xyz), u_xlat8.xyz);
    u_xlat9.xyz = u_xlat0.xyz * u_xlat8.xyz;
    u_xlat16_4.xyz = vec3(fma_(vec3(_HighlightMainColor.xyz), u_xlat7.xyz, u_xlat3.xyz));
    u_xlat16_40 = dot(u_xlat16_4.xyz, vec3(0.212672904, 0.715152204, 0.0721750036));
    u_xlatb3 = float(0.0)!=_AmbientMode;
    u_xlat0.xyz = fma_(u_xlat0.xyz, u_xlat8.xyz, _AmbientColor.xyz);
    u_xlat15.xyz = u_xlat9.xyz * _AmbientColor.xyz;
    u_xlat0.xyz = (bool(u_xlatb3)) ? u_xlat0.xyz : u_xlat15.xyz;
    u_xlat0.xyz = fma_(vec3(u_xlat16_4.xyz), vec3(_AddIntensity), u_xlat0.xyz);
    u_xlat36 = max(u_xlat0.w, float(u_xlat16_40));
    u_xlatb3 = _AlphaToMaskAvailable!=0.0;
    u_xlati15 = int((float(0.0)>=_AlphaClipThreshold) ? 0xFFFFFFFFu : uint(0));
    u_xlat16_4.x = float(dFdx(u_xlat36));
    u_xlat16_16.x = float(dFdy(u_xlat36));
    u_xlat16_4.x = abs(u_xlat16_16.x) + abs(u_xlat16_4.x);
    u_xlat16_16.x = float(u_xlat36 + (-float(_AlphaClipThreshold)));
    u_xlat16_28.x = fma_((-u_xlat16_4.x), float(0.5), u_xlat16_16.x);
    u_xlat16_4.x = max(u_xlat16_4.x, float(9.99999975e-05));
    u_xlat16_4.x = u_xlat16_28.x / u_xlat16_4.x;
    u_xlat16_4.x = u_xlat16_4.x + float(1.0);
    u_xlat16_4.x = clamp(u_xlat16_4.x, 0.0, 1.0);
    u_xlati27 = ~(u_xlati15);
    u_xlati27 = u_xlatb3 ? u_xlati27 : int(0);
    u_xlat39 = float(u_xlat16_4.x) + -9.99999975e-05;
    u_xlat16_4.x = (u_xlati15 != 0) ? float(0.999899983) : float(u_xlat39);
    u_xlat16_4.x = (u_xlati27 != 0) ? u_xlat16_4.x : u_xlat16_16.x;
    u_xlatb15 = u_xlat16_4.x<float(0.0);
    if(((int(u_xlatb15) * int(0xffffffffu)))!=0){discard;}
    gl_FragColor.w = (u_xlatb3) ? float(u_xlat36) : float(1.0);
    gl_FragColor.xyz = vec3(u_xlat0.xyz);
}
`;var Xd={_1stShadowColor:["vec4",null],_1stShadowFather:["float",null],_1stShadowStep:["float",null],_1stShadowTex:["sampler2D",null],_2ndShadowColor:["vec4",null],_2ndShadowFather:["float",null],_2ndShadowStep:["float",null],_2ndShadowTex:["sampler2D",null],_AddIntensity:["float",null],_AdditionalLightsAttenuation:["vec4",1],_AdditionalLightsColor:["vec4",1],_AdditionalLightsCount:["vec4",null],_AdditionalLightsPosition:["vec4",1],_AdditionalLightsSpotDir:["vec4",1],_AdditionalShadowFadeParams:["vec4",null],_AdditionalShadowParams:["vec4",1],_AffectedAnisotropicByShadowStep:["float",null],_AffectedMatcapByShadowStep:["float",null],_AffectedRimByShadowStep:["float",null],_AffectedSpecularByShadowStep:["float",null],_AlphaClipThreshold:["float",null],_AlphaToMaskAvailable:["float",null],_AmbientColor:["vec4",null],_AmbientMode:["float",null],_AnisotropicColor:["vec4",null],_AnisotropicIntensity:["vec2",null],_AnisotropicSmoothness:["float",null],_ControlMap1:["sampler2D",null],_ControlMap2:["sampler2D",null],_DetailMask:["sampler2D",null],_DetailMask_ST:["vec4",null],_ExpNoiseRange:["vec4",null],_GlossMap:["sampler2D",null],_GlossMap_ST:["vec4",null],_HighlightMainColor:["vec4",null],_HighlightMainTex:["sampler2D",null],_HighlightSubColor:["vec4",null],_HighlightSubTex:["sampler2D",null],_InverseNormal:["vec3",null],_IsShadeEmissionLightColorContribution:["float",null],_JitterIntensity:["float",null],_KeyLightColor:["vec4",null],_MainColor:["vec4",null],_MainLightColor:["vec4",null],_MainLightIntensity:["float",null],_MainLightOffset:["vec3",null],_MainLightPosition:["vec4",null],_MainLightShadowParams:["vec4",null],_MainTex:["sampler2D",null],_MainTex_ST:["vec4",null],_MatcapBlendLevel:["float",null],_MatcapColor:["vec4",null],_MatcapTex:["sampler2D",null],_NormalScale:["float",null],_NormalTex:["sampler2D",null],_OutlineBlendFinalColor:["float",null],_OutlineClipThreshold:["float",null],_OutlineColor:["vec4",null],_OutlineDistance:["float",null],_OutlineMaskScale:["float",null],_OutlineWidth:["float",null],_OverrideMainLightColor:["float",null],_ReceiveShadowMappingAmount:["float",null],_RimColor:["vec4",null],_RimPower:["float",null],_RimSmoothness:["float",null],_SeparateHighlightRandom:["float",null],_ShadowBorderColor:["vec4",null],_ShadowBorderRange:["float",null],_SpecularColor:["vec4",null],_SpecularPower:["float",null],_SpecularSmoothness:["float",null],_SpecularXScaleYOffset:["vec2",null],_SphericalNormalCorrect:["float",null],_SphericalNormalCorrectOrigin:["vec3",null],_TimeParameters:["vec4",null],_Transparency:["float",null],_UVColor:["vec4",null],_UVOffsetNoiseRange:["vec4",null],_UVRotationNoiseRange:["vec4",null],_UVScaleNoiseRange:["vec4",null],_UVTexMask:["sampler2D",null],_UVTexMask_ST:["vec4",null],_UVintensity:["float",null],unity_LightData:["vec4",null],unity_LightIndices:["vec4",2],unity_OrthoParams:["vec4",null],unity_SHAb:["vec4",null],unity_SHAg:["vec4",null],unity_SHAr:["vec4",null],unity_WorldTransformParams:["vec4",null]},ml={_OverrideMainLightColor:0,_KeyLightColor:[1,1,1,0],_MainLightIntensity:1,_MainLightOffset:[0,0,.01,0],_AmbientMode:0,_AmbientColor:[1,1,1,0],_AddIntensity:1,_MainTex:"white",_MainColor:[1,1,1,0],_ControlMap1:"white",_ControlMap2:"white",_NormalTex:"bump",_NormalScale:1,_Transparency:1,_AlphaClipThreshold:.5,_UVTexMask:"white",_UVintensity:0,_UVColor:[0,0,0,0],_OutlineColor:[.5,.5,.5,0],_OutlineWidth:0,_OutlineDistance:1,_OutlineClipThreshold:0,_OutlineBlendFinalColor:1,_OutlineMaskScale:1,_SphericalNormalCorrect:0,_SphericalNormalCorrectOrigin:[0,0,0,0],_1stShadowTex:"black",_1stShadowColor:[1,1,1,0],_2ndShadowTex:"black",_2ndShadowColor:[1,1,1,0],_1stShadowStep:0,_1stShadowFather:0,_2ndShadowStep:-1,_2ndShadowFather:0,_ReceiveShadowMappingAmount:0,_ShadowBorderColor:[1,1,1,0],_ShadowBorderRange:0,_DetailMask:"black",_InverseNormal:[-1,1,1,0],_RimColor:[0,0,0,0],_RimPower:10,_RimSmoothness:1,_AffectedRimByShadowStep:1,_MatcapTex:"black",_MatcapColor:[0,0,0,1],_MatcapBlendLevel:1,_AffectedMatcapByShadowStep:1,_GlossMap:"white",_SpecularColor:[0,0,0,0],_SpecularPower:0,_SpecularXScaleYOffset:[1,0,0,0],_SpecularSmoothness:1,_AffectedSpecularByShadowStep:1,_AnisotropicColor:[0,0,0,0],_AnisotropicIntensity:[1,1,0,0],_AnisotropicSmoothness:1,_JitterIntensity:1,_AffectedAnisotropicByShadowStep:1},Y_={_AmbientMode:0,_AmbientColor:[1,1,1,0],_AddIntensity:1,_MainTex:"white",_MainColor:[1,1,1,1],_AlphaClipThreshold:1,_OverrideMainLightColor:0,_KeyLightColor:[1,1,1,0],_MainLightIntensity:1},J_={_OverrideMainLightColor:0,_KeyLightColor:[1,1,1,0],_MainLightIntensity:1,_MainLightOffset:[0,0,.01,0],_IsShadeEmissionLightColorContribution:1,_AmbientMode:0,_AmbientColor:[1,1,1,0],_AddIntensity:1,_MainTex:"white",_MainColor:[1,1,1,1],_ControlMap1:"white",_ControlMap2:"white",_NormalTex:"bump",_NormalScale:1,_Transparency:1,_AlphaClipThreshold:.5,_OutlineColor:[.5,.5,.5,0],_OutlineWidth:0,_OutlineDistance:1,_OutlineClipThreshold:0,_OutlineBlendFinalColor:1,_OutlineMaskScale:1,_SphericalNormalCorrect:0,_SphericalNormalCorrectOrigin:[0,0,0,0],_1stShadowTex:"black",_1stShadowColor:[1,1,1,0],_2ndShadowTex:"black",_2ndShadowColor:[1,1,1,0],_1stShadowStep:0,_1stShadowFather:0,_2ndShadowStep:-1,_2ndShadowFather:0,_ReceiveShadowMappingAmount:0,_ShadowBorderColor:[1,1,1,0],_ShadowBorderRange:0,_DetailMask:"black",_InverseNormal:[-1,1,1,0],_RimColor:[0,0,0,0],_RimPower:10,_RimSmoothness:1,_AffectedRimByShadowStep:1,_MatcapTex:"black",_MatcapColor:[0,0,0,1],_MatcapBlendLevel:1,_AffectedMatcapByShadowStep:1,_GlossMap:"white",_SpecularColor:[0,0,0,0],_SpecularPower:0,_SpecularXScaleYOffset:[1,0,0,0],_SpecularSmoothness:1,_AffectedSpecularByShadowStep:1,_AnisotropicColor:[0,0,0,0],_AnisotropicIntensity:[1,1,0,0],_AnisotropicSmoothness:1,_JitterIntensity:1,_AffectedAnisotropicByShadowStep:1},j_={_AmbientMode:0,_AmbientColor:[1,1,1,0],_AddIntensity:1,_OverrideMainLightColor:1,_KeyLightColor:[1,1,1,0],_MainLightIntensity:1,_MainLightOffset:[0,0,.01,0],_MainTex:"white",_MainColor:[1,1,1,1],_AlphaClipThreshold:.5,_HighlightMainTex:"white",_HighlightMainColor:[1,1,1,1],_HighlightSubTex:"black",_HighlightSubColor:[1,1,1,1],_SeparateHighlightRandom:0,_UVOffsetNoiseRange:[0,0,0,0],_UVScaleNoiseRange:[1,1,1,1],_UVRotationNoiseRange:[0,0,0,0],_ExpNoiseRange:[1,1,1,1],_MatcapTex:"black",_MatcapColor:[0,0,0,1],_MatcapBlendLevel:1};var Al="MELPOT/Toon/UberToonShader",xl="Character/ToonShader_CharacterEye",Zd="MELPOT/Toon/UberToonShader(HLSLMacros)",$d="MELPOT/Toon/UberToonShader_Eye",rm=2e3,iE=.5,aE=1,qd=[ft,mt,Ct],Yd=[Va,Ps,zs,Fs,On,Us,Ns,oa,Va],sE=[ja,up,cp,dp,hp,fp,pp,_p,ja],Kd=[In,np,ip,ap,sp,lp,op,rp],Ui=[zn,En,co,oo,ho,Ti,ro,lo,uo,fo,sa],rn={_MainLightPosition:{value:new de(0,1,0,0)},_MainLightColor:{value:new de(1,1,1,1)},unity_SHAr:{value:new de},unity_SHAg:{value:new de},unity_SHAb:{value:new de},_AlphaToMaskAvailable:{value:aE},_AdditionalLightsCount:{value:new de(0,0,0,0)},_AdditionalLightsPosition:{value:[new de]},_AdditionalLightsColor:{value:[new de]},_AdditionalLightsAttenuation:{value:[new de]},_AdditionalLightsSpotDir:{value:[new de]},_AdditionalShadowParams:{value:[new de]},_AdditionalShadowFadeParams:{value:new de},_MainLightShadowParams:{value:new de(0,0,0,0)},unity_LightData:{value:new de(0,0,1,0)},unity_LightIndices:{value:[new de,new de]},unity_OrthoParams:{value:new de(0,0,0,0)},unity_WorldTransformParams:{value:new de(0,0,0,1)},_TimeParameters:{value:new de(0,0,1,0)}};var lm="z";function um(a){lm=a}function gl(a){return lm==="z"?new C(a[0],a[1],-a[2]):new C(-a[0],a[1],a[2])}function cm(a){let[e,t,n]=a.lightEulerUnity.map(fn.degToRad),i=new Je().setFromEuler(new nn(e,t,n,"YXZ")),s=new C(0,0,1).applyQuaternion(i),o=gl([-s.x,-s.y,-s.z]).normalize();rn._MainLightPosition.value.set(o.x,o.y,o.z,0),rn._MainLightColor.value.set(...a.color,1),rn.unity_SHAr.value.set(0,0,0,a.ambientSH[0]),rn.unity_SHAg.value.set(0,0,0,a.ambientSH[1]),rn.unity_SHAb.value.set(0,0,0,a.ambientSH[2])}var Z_=new Map;function oE(a){let e=Z_.get(a);if(!e){let t={white:[255,255,255,255],black:[0,0,0,0],gray:[128,128,128,128],bump:[128,128,255,128]};e=new Nt(new Uint8Array(t[a]??t.white),1,1),e.needsUpdate=!0,Z_.set(a,e)}return e}function Jd(a,e,t,n=ml){let i={uObjectToWorld:{value:new Ae},uWorldToObject:{value:new Ae}};for(let s of a){if(s in rn){i[s]=rn[s];continue}let[o]=Xd[s],r=n[s];if(o==="sampler2D")i[s]={value:t.get(s)??oE(typeof r=="string"?r:"white")};else if(s.endsWith("_ST")){let l=e.textures[s.slice(0,-3)];i[s]={value:l?new de(l.scale[0],l.scale[1],l.offset[0],l.offset[1]):new de(1,1,0,0)}}else if(o==="float")i[s]={value:e.floats[s]??(typeof r=="number"?r:0)};else{let l=e.colors[s]??(Array.isArray(r)?r:[0,0,0,0]);s==="_MainLightOffset"?i[s]={value:gl([l[0],l[1],l[2]])}:s==="_SphericalNormalCorrectOrigin"?i[s]={value:new C(-l[0],l[1],l[2])}:o==="vec3"?i[s]={value:new C(l[0],l[1],l[2])}:o==="vec2"?i[s]={value:new he(l[0],l[1])}:i[s]={value:new de(l[0],l[1],l[2],l[3])}}}return i}function $_(a){return Object.keys(Xd).filter(e=>new RegExp(`\\b${e}\\b`).test(a))}function ds(a,e,...t){return{vert:a,frag:e,uniforms:[...new Set([...$_(a),...$_(e)])],samplers:Object.assign({},...t)}}var em={repeat:dn,clamp_to_edge:xn,mirrored_repeat:la},tm=new WeakMap;function nm(a,e){let t=new Map(a);for(let[n,i]of Object.entries(e)){let s=a.get(n);if(!s)continue;let o=JSON.stringify(i),r=tm.get(s);r||tm.set(s,r=new Map);let l=r.get(o);if(l){t.set(n,l);continue}let u=s.clone();u.wrapS=em[i.address]??s.wrapS,u.wrapT=em[i.address]??s.wrapT;let c=i.filter!=="nearest";u.magFilter=c?pt:At,u.minFilter=i.mip_filter==="nearest"?c?aa:po:i.mip_filter==="linear"?c?Kt:yi:c?pt:At,u.needsUpdate=!0,r.set(o,u),t.set(n,u)}return t}var im={[Al]:{forward:ds(O_,P_),outline:ds(z_,F_),defaults:ml},[Zd]:{forward:ds(k_,H_,Q_),outline:ds(V_,W_,G_,X_),defaults:J_}},am={[xl]:{forward:ds(U_,N_),defaults:Y_},[$d]:{forward:ds(K_,q_),defaults:j_}};function Eo(a,e,t=ml){let n=(i,s)=>e[i]??t[i]??s;a.stencilWrite=!0,a.stencilRef=n("_StencilReference",255),a.stencilFuncMask=n("_StencilReadMask",255),a.stencilWriteMask=n("_StencilWriteMask",255),a.stencilFunc=sE[n("_StencilComparison",8)]??ja,a.stencilZPass=Kd[n("_StencilPassFront",0)]??In,a.stencilFail=Kd[n("_StencilFailFront",0)]??In,a.stencilZFail=Kd[n("_StencilZFailFront",0)]??In}var jd=a=>a?{UNITY_TEXTURE_ROWS:""}:{};async function dm(a,e,t,n=!1){let i=new Map;await Promise.all(Object.entries(e.textures).map(async([m,_])=>{let E=await t(_.index);E.colorSpace!==Ye&&(E.colorSpace=Ye,E.needsUpdate=!0),i.set(m,E)}));let s=im[e.shader??""]??im[Al],o=s.defaults,r=e.floats,l=m=>r[m]??o[m]??0,u=new He({name:`${a} (ForwardLit)`,defines:jd(n),vertexShader:s.forward.vert,fragmentShader:s.forward.frag,uniforms:Jd(s.forward.uniforms,e,nm(i,s.forward.samplers),o),side:qd[l("_CullMode")]??Ct,depthWrite:l("_ZWriteMode")!==0,depthFunc:Yd[l("_ZTestMode")]??On,blending:gn,polygonOffset:l("_ZFactor")!==0||l("_ZUnits")!==0,polygonOffsetFactor:l("_ZFactor"),polygonOffsetUnits:l("_ZUnits")});Eo(u,r,o);let c=Ui[l("_BlendRGBSrc")]??En,d=Ui[l("_BlendRGBDst")]??zn,h=Ui[l("_BlendAlphaSrc")]??En,f=Ui[l("_BlendAlphaDst")]??zn,p=c===En&&d===zn,A=new He({name:`${a} (Outline)`,defines:jd(n),vertexShader:s.outline.vert,fragmentShader:s.outline.frag,uniforms:Jd(s.outline.uniforms,e,nm(i,s.outline.samplers),o),side:qd[l("_OutlineCullMode")]??mt,depthWrite:l("_ZWriteMode")!==0,depthFunc:Yd[l("_ZTestMode")]??On,blending:p?gn:Oi,blendSrc:c,blendDst:d,blendSrcAlpha:h,blendDstAlpha:f});return Eo(A,r,o),u.userData.unity=e,A.userData.unity=e,{forward:u,outline:A,queue:e.renderQueue>=0?e.renderQueue:rm}}async function hm(a,e,t,n=!1){let i=new Map;await Promise.all(Object.entries(e.textures).map(async([A,m])=>{let _=await t(m.index);_.colorSpace!==Ye&&(_.colorSpace=Ye,_.needsUpdate=!0),i.set(A,_)}));let s=am[e.shader??""]??am[xl],o=s.defaults,r=e.floats,l=A=>r[A]??o[A]??0,u=Ui[l("_BlendRGBSrc")]??En,c=Ui[l("_BlendRGBDst")]??zn,d=Ui[l("_BlendAlphaSrc")]??En,h=Ui[l("_BlendAlphaDst")]??zn,f=u===En&&c===zn,p=new He({name:`${a} (CharacterEye)`,defines:jd(n),vertexShader:s.forward.vert,fragmentShader:s.forward.frag,uniforms:Jd(s.forward.uniforms,e,i,o),side:qd[l("_CullMode")]??Ct,depthWrite:l("_ZWriteMode")!==0,depthFunc:Yd[l("_ZTestMode")]??On,blending:f?gn:Oi,blendSrc:u,blendDst:c,blendSrcAlpha:d,blendDstAlpha:h,polygonOffset:l("_ZFactor")!==0||l("_ZUnits")!==0,polygonOffsetFactor:l("_ZFactor"),polygonOffsetUnits:l("_ZUnits")});return Eo(p,r,o),p.userData.unity=e,{material:p,queue:e.renderQueue>=0?e.renderQueue:rm}}var sm=new C,om=new Je,rE=new C,lE=new C(1,1,1),fm=new WeakMap,pm=a=>fm.get(a)??null;function Ni(a,e){let t=e??a;fm.set(a,t);let n=(i,s,o,r,l)=>{let u=l.uniforms;u?.uObjectToWorld&&(t.matrixWorld.decompose(sm,om,rE),u.uObjectToWorld.value.compose(sm,om,lE),u.uWorldToObject.value.copy(u.uObjectToWorld.value).invert())};a.onBeforeRender=n}function _m(a,e,t){a.material=e.forward,a.renderOrder=e.queue;let n=a.clone(!1);return n.name=`${a.name}__outline`,n.material=e.outline,n.morphTargetInfluences=a.morphTargetInfluences,n.renderOrder=iE+e.queue,n.userData={...a.userData,toonOutlineOf:a.name},a.parent?.add(n),Ni(a,t),Ni(n,t),n}var uE=`
#include <common>
#include <uv_pars_vertex>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>

varying vec3 vNormalWS;
varying vec3 vPositionWS;
varying vec3 vViewDirWS;
varying vec2 vUv;
varying vec3 vNormalVS;

void main() {
  vUv = uv;

  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>

  vNormalWS = normalize(transformedNormal);

  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <project_vertex>

  vec4 worldPos = modelMatrix * vec4(transformed, 1.0);
  vPositionWS = worldPos.xyz;
  vViewDirWS = cameraPosition - worldPos.xyz;
  vNormalVS = normalize((viewMatrix * vec4(vNormalWS, 0.0)).xyz);
}
`;var cE=`
uniform sampler2D uMainTex;
uniform vec3 uMainColor;
uniform vec3 uLightColor;
uniform vec3 uAmbientColor;
uniform float uAmbientMode;
uniform float uClip;
varying vec2 vUv;

void main() {
  // UNITY_TEXTURE_ROWS: the texture holds Unity's bottom-up rows (see gameToonMaterial.ts)
  #ifdef UNITY_TEXTURE_ROWS
  vec3 col = texture2D(uMainTex, vec2(vUv.x, 1.0 - vUv.y)).rgb * uMainColor;
  #else
  vec3 col = texture2D(uMainTex, vUv).rgb * uMainColor;
  #endif
  float lum = dot(col, vec3(0.212672904, 0.715152204, 0.0721750036));
  float w = max(fwidth(lum), 0.0001);
  float coverage = clamp((lum - uClip) / w + 0.5, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  vec3 lit = col * uLightColor;
  gl_FragColor = vec4(uAmbientMode > 0.5 ? lit + uAmbientColor : lit * uAmbientColor, coverage);
}
`;function dE(a){a&&a.colorSpace!==Ye&&(a.colorSpace=Ye,a.needsUpdate=!0)}function mm(a,e){dE(a);let t=e?.color??[1,1,1];return new He({defines:e?.unityRows?{UNITY_TEXTURE_ROWS:""}:{},vertexShader:uE,fragmentShader:cE,uniforms:{uMainTex:{value:a},uMainColor:{value:new pe().setRGB(t[0],t[1],t[2],Dt)},uLightColor:{value:new pe(1,1,1)},uAmbientColor:{value:new pe(1,1,1)},uAmbientMode:{value:0},uClip:{value:e?.clip??.5}},alphaToCoverage:!0})}var hE={lightEulerUnity:[45,180,0],color:[1,1,1],ambientSH:[.167068-.011857,.209428-.017416,.287856-.02327]};function eh(){um("x"),cm(hE)}var fE=new Set([Al,Zd]),pE=new Set([xl,$d]),Am="Character/ToonShader_CharacterHighlight",_E=2e3;function yl(a){let e=!1;return a.traverse(t=>{let n=t.isMesh?t.material:null;n&&!Array.isArray(n)&&n.userData?.unity?.shader&&(e=!0)}),e}function mE(a){return{shader:a.shader??null,keywords:a.keywords??[],renderQueue:a.renderQueue??-1,floats:a.floats??{},colors:a.colors??{},textures:a.textures??{}}}async function El(a,e,t=!1){let n=[];a.traverse(o=>{(o.userData.active===!1||o.userData.rendererEnabled===!1)&&(o.visible=!1),o.isMesh&&(o.frustumCulled=!1,n.push(o))});let i=new Map;for(let o of n)if(o.userData.rootBone!==void 0||!o.parent)i.set(o,{node:o,index:0});else{let r=o.parent.children.filter(l=>l.isMesh);i.set(o,{node:o.parent,index:r.indexOf(o)})}let s={meshes:[],slots:[]};return await Promise.all(n.map(async o=>{let r=o.material;if(!r?.userData?.unity)return;let l=mE(r.userData.unity),{node:u,index:c}=i.get(o),d=u.userData.rootBone,h=d?a.getObjectByName(d)??null:null,f=l.renderQueue>=0?l.renderQueue:_E,p={node:u.name,category:typeof u.userData.meshCategory=="number"?u.userData.meshCategory:null,index:c,materials:[]},A=null;if(l.shader&&fE.has(l.shader)){let m=await dm(r.name,l,e,t);A=_m(o,m,h),A.morphTargetDictionary=void 0,A.frustumCulled=!1,p.materials.push(m.forward,m.outline)}else if(l.shader&&pE.has(l.shader)){let m=await hm(r.name,l,e,t);o.material=m.material,Ni(o,h),p.materials.push(m.material)}else if(l.shader===Am&&r.map){let m=mm(r.map,{clip:l.floats._AlphaClipThreshold??.5,unityRows:t});Eo(m,l.floats),o.material=m}else{o.visible=!1;return}o.renderOrder=f,s.slots.push(p),s.meshes.push({mesh:o,outline:A,order:f,src:r,objectSpace:o.onBeforeRender,plainHidden:l.shader===Am||/^EyeShadow/.test(u.name)})})),s}function AE(a,e){if(a.meshes)return e.filter(n=>a.meshes.some(i=>i.name===n.node&&i.materialIndexes.includes(n.index)));let t=a.parts??[];return e.filter(n=>n.category!==null&&t.includes(n.category))}function xm(a,e){let t=[];for(let n of AE(a,e))for(let i of n.materials){let s=i.uniforms;a.colors.forEach((o,r)=>s[o]&&t.push({u:s[o],kind:0,i:r})),a.floats.forEach((o,r)=>typeof s[o]?.value=="number"&&t.push({u:s[o],kind:1,i:r})),(a.vectors??[]).forEach((o,r)=>s[o]&&t.push({u:s[o],kind:o==="_MainLightOffset"?3:2,i:r}))}return t}var vl=class{saved=new Map;copies=new WeakMap;save(e){if(this.saved.has(e))return;let t=e.value;if(typeof t=="number"){this.saved.set(e,t);return}let n=this.copies.get(e);n&&n.constructor===t.constructor?n.copy(t):this.copies.set(e,n=t.clone()),this.saved.set(e,n)}reset(){for(let[e,t]of this.saved)typeof t=="number"?e.value=t:e.value.copy(t);this.saved.clear()}get dirty(){return this.saved.size>0}apply(e,t){for(let{u:n,kind:i,i:s}of t){if(i===1){let r=e.floats[s];if(r==null)continue;this.save(n),n.value=r;continue}let o=i===0?e.colors[s]:e.vectors[s];o&&(this.save(n),i===3?n.value.copy(gl([o[0],o[1],o[2]])):xE(n,o[0],o[1],o[2],o[3]))}}};function xE(a,e,t,n,i){let s=a.value;s.isVector4?s.set(e,t,n,i):s.isVector3?s.set(e,t,n):s.isVector2&&s.set(e,t)}function gm(a){let e=new Map,t=new Map,n=a.clone();return vm(a,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),r=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=r.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function vm(a,e,t){t(a,e);for(let n=0;n<a.children.length;n++)vm(a.children[n],e.children[n],t)}function gE(a){let e=null;return a.traverse(t=>{t.userData.faceBonesCopier&&(e=t.userData.faceBonesCopier)}),e}function bl(a,e=gE(a)){if(!e)return null;let t=([d,h])=>{let f=a.getObjectByName(d),p=a.getObjectByName(h);return f&&p?{face:f,body:p}:null},n=e.spine03?t(e.spine03):null,i=["neck","head","leftEye","rightEye"].map(d=>e[d]?t(e[d]):null).filter(d=>d!==null);if(!n&&!i.length)return null;let s=!1;for(let d=n?.face.parent??null;d&&!s;d=d.parent)s=d===n.body;let o=new Ae,r=new Ae,l=new C,u=new Je,c=new C;return()=>{n?.face.parent&&(n.face.parent.updateWorldMatrix(!0,!1),s||n.body.updateWorldMatrix(!0,!1),n.body.matrixWorld.decompose(l,u,c),o.compose(l,u,n.face.scale),r.copy(n.face.parent.matrixWorld).invert(),o.premultiply(r).decompose(n.face.position,n.face.quaternion,c));for(let{face:d,body:h}of i)d.quaternion.copy(h.quaternion)}}function ci(a,e,t,n,i){let o=2/Math.max(1e-4,n),r=o*i,l=1/(1+r+.48*r*r+.235*r*r*r),u=a.map((d,h)=>{let f=d-t[h],p=(e[h]+o*f)*i;return e[h]=(e[h]-o*p)*l,t[h]+(f+p)*l}),c=0;for(let d=0;d<a.length;d++)c+=(t[d]-a[d])*(u[d]-t[d]);if(c>0)for(let d=0;d<a.length;d++)u[d]=t[d],e[d]=0;for(let d=0;d<a.length;d++)a[d]=u[d]}function th(a,e){let t=(e-a)%360;return t>180&&(t-=360),t<-180&&(t+=360),t}var bo=Math.PI/180,Tl=180/Math.PI,vE=117549435e-46,yE=.99,ym=1/60,EE=2,Em=a=>a*a*(3-2*a);function bE(a,e){if(e<a.start||e>a.end)return 0;let t=1;return a.mixIn>1e-6&&(t*=Em(Math.min(1,Math.max(0,(e-a.start)/a.mixIn)))),a.mixOut>1e-6&&(t*=1-Em(Math.min(1,Math.max(0,(e-(a.end-a.mixOut))/a.mixOut)))),t}var Mm=(a,e)=>a[0]*e[0]+a[1]*e[1]+a[2]*e[2],Sl=a=>Math.sqrt(Mm(a,a)),nh=(a,e,t)=>[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t,a[2]+(e[2]-a[2])*t];function SE(a,e,t){let n=Sl(a),i=Sl(e);if(n<1e-5||i<1e-5)return nh(a,e,t);let s=Mm(a,e)/(n*i);if(s>1-1e-5)return nh(a,e,t);let o=[a[0]/n,a[1]/n,a[2]/n],r,l;s<-1+1e-5?(r=Math.abs(o[2])>Math.SQRT1_2?[0,-o[2],o[1]]:[-o[1],o[0],0],l=Math.PI*t):(r=xo(a,e),l=Math.acos(s)*t);let u=Sl(r);r=[r[0]/u,r[1]/u,r[2]/u];let c=xo(r,o),d=Math.cos(l),h=Math.sin(l),f=n+(i-n)*t;return[(o[0]*d+c[0]*h)*f,(o[1]*d+c[1]*h)*f,(o[2]*d+c[2]*h)*f]}function bm(a,e){let t=Math.hypot(e[0],e[1],e[2])||1,n=a*bo/2,i=Math.sin(n)/t;return[e[0]*i,e[1]*i,e[2]*i,Math.cos(n)]}function Sm(a){let[e,t,n,i]=a,s=Math.min(1,Math.max(-1,2*(i*e-t*n)));return[Math.asin(s)*Tl,Math.atan2(2*(i*t+e*n),1-2*(e*e+t*t))*Tl]}function Tm(a,e){let t=Math.sin(a*bo),n=Math.cos(a*bo),i=Math.sin(e*bo),s=Math.cos(e*bo);return[-t*i,-n,-t*s]}var Ml=class{traces=new Map;held=new Map;lastT=NaN;tracks;constructor(e){this.tracks=e}aim(e,t,n,i,s){let o=e-this.lastT,r=!(o>=0&&o<EE);r&&(this.traces.clear(),this.held.clear());let l=r?0:o;this.lastT=e;for(let u of this.tracks){let c=n.get(u.fixture);if(!c)continue;let d=null,h=null,f=0;for(let v of u.clips){let x=bE(v,e);if(!(x<vE))if(!d)d=v,f=x;else{h=v;break}}if(!d||f===0){let v=this.held.get(u.fixture);v&&v.writes===c.aimWrites?s.set(u.fixture,v.aim):this.held.delete(u.fixture);continue}let p=i.node(u.node);if(!p)continue;let A=this.traces.get(u);A||this.traces.set(u,A=[null,null]);for(let v=0;v<2;v++)A[v]&&A[v].clip!==d&&A[v].clip!==h&&(A[v]=null);let m=this.trace(A,d,e,t,l,i),_=h?this.trace(A,h,e,t,l,i):null,E=this.direction(u,c,_?nh(_,m,Math.min(1,Math.max(0,f))):m,p,f,!!_);s.set(u.fixture,E),this.held.set(u.fixture,{aim:E,writes:c.aimWrites})}return s}trace(e,t,n,i,s,o){let r=e.find(l=>l?.clip===t)??null;if(!r||r.pending){let l=t.start+(t.mixIn>1e-6?ym:0),u=!t.follow&&n-l>ym*1.5?this.point(t,i+l,o,!0):null;u??=this.point(t,i+n,o);let c=u.missing>0;if(r)return r.pos=u.pos,r.pending=c,r.pos;r={clip:t,pos:u.pos,vel:[0,0,0],reset:!1,pending:c};let d=e.indexOf(null);return d>=0&&(e[d]=r),r.pos}if(r.reset){let l=this.point(t,i+n,o);r.pos=l.pos,r.vel=[0,0,0],r.reset=!l.complete}else if(t.follow){let l=this.point(t,i+n,o);r.reset=!l.complete,ci(r.pos,r.vel,l.pos,t.smooth,s)}return r.pos}point(e,t,n,i=!1){let s=e.points,o=[0,0,0],r=!0,l=0;if(s.length===1){let u=n.bone(s[0][0],s[0][1],t);if(!u&&i)return null;u?o=[u[0],u[1],u[2]]:l++}else if(s.length>1){let u=0,c=[0,0,0];for(let[d,h,f]of s){let p=n.bone(d,h,t);if(!p){if(i)return null;r=!1,l++;continue}u+=f;for(let A=0;A<3;A++)c[A]+=p[A]*f}if(u===0)return{pos:o,complete:r,missing:l};o=[c[0]/u,c[1]/u,c[2]/u]}return e.zeroHeight&&(o[1]=0),{pos:o,complete:r,missing:l}}direction(e,t,n,i,s,o){let r=[n[0]-i.pos[0],n[1]-i.pos[1],n[2]-i.pos[2]],l=Sl(r);r=l>1e-5?[r[0]/l,r[1]/l,r[2]/l]:[0,0,0];let u=Qt(Fi(i.rot),r);s<yE&&!o&&(u=SE(this.currentDirection(e,t),u,s));let c=Math.atan2(u[0],u[2])*-Tl,d=Math.atan2(Math.hypot(u[0],u[2]),-u[1])*Tl;return[c,d]}currentDirection(e,t){if(e.cache||!t.j.pan||!t.j.tilt)return Tm(-t.s.tilt,-t.s.pan);let n=Sm(bm(t.s.pan,t.j.pan[1]))[1],i=Sm(bm(t.s.tilt,t.j.tilt[1]))[0];return Tm(i,n)}};var So=77,hs=a=>Math.floor(a/100)*11+a%100-12,Cl=11920929e-14,To=a=>a>1?1:a>=0?a:0,Cm=a=>a%1,ih=a=>{let e=Math.round(a);return Math.abs(a%1)===.5&&e%2!==0?e-1:e},wm=a=>a*a*(3-2*a);function TE(a,e){let t=a.length;if(!t)return 0;if(e<=a[0][0])return a[0][1];if(e>=a[t-1][0])return a[t-1][1];let n=0;for(;n<t-2&&e>a[n+1][0];)n++;let[i,s,,o]=a[n],[r,l,u]=a[n+1],c=r-i;if(c<=0)return l;let d=(e-i)/c,h=d*d,f=h*d;return(2*f-3*h+1)*s+(f-2*h+d)*o*c+(f-h)*u*c+(-2*f+3*h)*l}var wl=class{v=new Float32Array(So);init=new Uint8Array(So);fx;initGetter;constructor(e,t){this.fx=e,this.initGetter=t}get(e){let t=hs(e);return this.init[t]||(this.v[t]=this.initGetter(e),this.init[t]=1),this.v[t]}set(e,t){let n=hs(e),i=this.fx.rMin[n],s=this.fx.rLen[n],o=Math.abs(s)<Cl?0:To((t-i)/s);this.v[n]=i+s*o,this.init[n]=1}reset(e){let t=hs(e);this.v[t]=this.initGetter(e),this.init[t]=1}flush(e){this.fx.apply(e,this.v[hs(e)],this)}},ah=class{j;prog;eff;fadeStart=new Map;changedThis=new Set;changedPrev=new Set;s;rMin=new Float32Array(So);rLen=new Float32Array(So);def=new Float32Array(So);frame=0;dt=0;aimWrites=0;constructor(e){this.j=e;for(let t=1;t<=6;t++)for(let n=1;n<=11;n++){let i=t*100+n,s=hs(i),o=this.range(i);this.rMin[s]=o[1],this.rLen[s]=o[2],this.def[s]=this.defaultValue(i)}this.prog=new wl(this,t=>this.def[hs(t)]),this.eff=new wl(this,t=>this.prog.get(t)),this.resetSetter()}range(e){return e>=301&&e<=303?[0,0,1]:this.j.ranges[e]??[0,0,0]}defaultValue(e){if(e>=301&&e<=303)return this.j.color[e-301];let t=this.j.ranges[e];return t?t[1]+t[0]*t[2]:0}rangedValue(e){let t=this.j.ranges[e];return t?t[1]+t[0]*t[2]:0}index(e,t,n){if(!e)return 0;let i=this.j.ranges[t]??[0,0,0],s=Math.abs(i[2])<Cl?0:To((n-i[1])/i[2]);return Math.max(0,Math.min(e-1,Math.floor(s*e)))}resetSetter(){let e=t=>this.defaultValue(t);this.s={pan:e(201),tilt:e(202),roll:e(203),r:e(301),g:e(302),b:e(303),dim:e(101),beamScale:[e(403),e(404),e(405),e(401),e(402)],goboScale:[e(403),e(404),e(405),e(401),e(602),e(603),e(604),e(605)],beamBaseMapFactor:this.j.beamBaseMapFactor,goboBaseMapFactor:e(606),strobeSwitch:e(502),strobeSpeed:e(503),fresnel:e(505),zoomAtten:e(506),rangeAtten:e(507),rootBoost:[e(509),e(510),e(511)],goboAlpha:e(607),goboSrcBlend:ih(e(609)),beamTexG1:this.index(this.j.tex.gobo1BeamTextures.length,"gobo1BeamBaseTexture",e(608)),beamTexG2:this.index(this.j.tex.beamTextures.length,"501",e(601)),goboTex1:this.index(this.j.tex.gobo1Textures.length,"608",e(608)),goboTex2:this.index(this.j.tex.goboTextures.length,"601",e(601)),rollAngle:0,rotateFrame:-1,beamTex:null,goboTex:null,last:[-1,-1,-1,-1]},this.lateUpdate()}prepare(){this.prog.init.fill(0),this.eff.init.fill(0);for(let e=1;e<=6;e++)for(let t=1;t<=11;t++)this.prog.reset(e*100+t);this.fadeStart.clear(),this.changedThis.clear(),this.changedPrev.clear()}apply(e,t,n){let i=this.s;switch(e){case 101:i.dim=t;break;case 201:i.pan=t,this.aimWrites++;break;case 202:i.tilt=t,this.aimWrites++;break;case 203:i.roll=t;break;case 301:i.r=t;break;case 302:i.g=t;break;case 303:i.b=t;break;case 401:{this.setBeamRange(n),this.setGoboZoom(n);let s=this.range(401),o=this.range(606),r=Math.abs(s[2])<Cl?0:To((t-s[1])/s[2]);i.goboBaseMapFactor=o[1]+o[2]*(1-r);break}case 402:case 403:case 404:case 405:this.setBeamRange(n);break;case 501:i.beamTexG2=this.index(this.j.tex.beamTextures.length,"501",t);break;case 502:i.strobeSwitch=t;break;case 503:i.strobeSpeed=t;break;case 504:i.rotateFrame!==this.frame&&(i.rollAngle+=this.dt*t*.3),i.rotateFrame=this.frame;break;case 505:i.fresnel=t;break;case 506:i.zoomAtten=t;break;case 507:i.rangeAtten=t;break;case 509:i.rootBoost[0]=t;break;case 510:i.rootBoost[1]=t;break;case 511:i.rootBoost[2]=t;break;case 601:i.goboTex2=this.index(this.j.tex.goboTextures.length,"601",t),i.beamTexG2=this.index(this.j.tex.beamTextures.length,"501",t);break;case 602:case 603:case 604:case 605:this.setGoboZoom(n);break;case 607:i.goboAlpha=t;break;case 608:i.goboTex1=this.index(this.j.tex.gobo1Textures.length,"608",t),i.beamTexG1=this.index(this.j.tex.gobo1BeamTextures.length,"gobo1BeamBaseTexture",t);break;case 609:i.goboSrcBlend=ih(t);break;default:break}}setBeamRange(e){this.s.beamScale=[e.get(403),e.get(404),e.get(405),e.get(401),e.get(402)]}setGoboZoom(e){this.s.goboScale=[e.get(403),e.get(404),e.get(405),e.get(401),e.get(602),e.get(603),e.get(604),e.get(605)]}lateUpdate(){let e=this.s,t=this.j.tex,n=(i,s,o)=>i.length?i[s]??null:o;e.beamTexG1!==e.last[0]&&(e.beamTex=n(t.gobo1BeamTextures,e.beamTexG1,e.beamTex)),e.beamTexG2!==e.last[1]&&(e.beamTex=n(t.beamTextures,e.beamTexG2,e.beamTex)),e.goboTex1!==e.last[2]&&(e.goboTex=n(t.gobo1Textures,e.goboTex1,e.goboTex)),e.goboTex2!==e.last[3]&&(e.goboTex=n(t.goboTextures,e.goboTex2,e.goboTex)),e.last=[e.beamTexG1,e.beamTexG2,e.goboTex1,e.goboTex2]}addProgrammerValue(e,t,n,i){let s,o=!1;i&&this.changedPrev.has(e)?(s=this.fadeStart.get(e)??0,o=!0):s=this.prog.get(e);let r=n>=0?Math.min(n,1):0,l=s+r*(t-s);this.prog.set(e,l),o&&this.setFadeStart(e,l)}addEffectValue(e,t,n){let i=this.eff.get(e)+(t-this.prog.get(e))*n;this.eff.set(e,i),this.setFadeStart(e,i)}setFadeStart(e,t){this.fadeStart.set(e,t),this.changedThis.add(e)}swapEffectChanges(){let e=this.changedPrev;this.changedPrev=this.changedThis,this.changedThis=e,this.changedThis.clear()}},Rl=class{def;pos;col;foc;ind;delays;cur;fadeIn=!0;constructor(e,t,n){this.def=n,this.pos=t[9]>0?e/t[9]:0,this.col=t[10]>0?e/t[10]:0,this.foc=t[11]>0?e/t[11]:0,this.ind=t[12].filter(i=>i[2]!==0).map(i=>[i[0],i[1],e/i[2]]),this.delays=t[13],this.cur=e,this.simple=!this.delays.length&&!this.ind.length&&!(this.pos>0)&&!(this.col>0)&&!(this.foc>0)}convert(e,t){return t===0||e===0?e:e-t/(this.cur/e)}ci=!1;simple;get(e,t){if(this.ci=!1,this.simple)return t===601||t===607||t===608?1:Math.min(this.def,1);let n=0;for(let s of this.delays)if(s[0]===e&&s[1]===t){if(this.cur<s[2])return 0;n=s[2];break}if(t===601||t===607||t===608)return 1;for(let s of this.ind)if(s[0]===e&&s[1]===t)return this.ci=!0,Math.min(this.convert(s[2],n),1);let i=this.pos;if(this.pos>0){if(t>=200&&t<300)return this.ci=!0,Math.min(this.convert(i,n),1);i=this.col}else if(i=this.col,!(i>0)&&!(this.foc>0))return Math.min(this.convert(this.def,n),1);return t>=300&&t<400&&i>0?(this.ci=!0,Math.min(this.convert(i,n),1)):t>=400&&t<500&&this.foc>0?(this.ci=!0,Math.min(this.convert(this.foc,n),1)):Math.min(this.convert(this.def,n),1)}static settleTime(e){let t=Math.max(e[9],e[10],e[11],0);for(let n of e[12])t=Math.max(t,n[2]);for(let n of e[13])t=Math.max(t,n[2]);return t}},sh=class{j;vFx=[];vP=[];vV=[];eFx=[];eD=[];lightOn=new Set;constructor(e,t){this.j=e;for(let[n,i]of Object.entries(e.values)){let s=t.get(+n);if(s)for(let[o,r]of i)this.vFx.push(s),this.vP.push(o),this.vV.push(r),o===101&&r>0&&this.lightOn.add(+n)}for(let[n,i]of Object.entries(e.effects)){let s=t.get(+n);if(s)for(let o of i)this.eFx.push(s),this.eD.push(o)}}},oh=class a{clips;cues;fixtures;constructor(e,t){this.clips=e.clips,this.cues=e.cues.map(i=>new sh(i,t));let n=new Set;for(let i of this.cues){for(let s of i.vFx)n.add(s);for(let s of i.eFx)n.add(s)}this.fixtures=[...n]}static weight(e,t){if(t<e[0]||t>e[1])return 0;let n=1;return e[4]>1e-6&&(n*=wm(Math.min(1,Math.max(0,(t-e[0])/e[4])))),e[5]>1e-6&&(n*=1-wm(Math.min(1,Math.max(0,(t-(e[1]-e[5]))/e[5])))),n}plays(e){let t=[];for(let n of this.clips){if(n[0]>e)break;let i=a.weight(n,e);if(!(i>.001))continue;let s=Math.max(0,Math.min(this.cues.length-1,n[6]-1)),o=n[8]+(e-n[0])*n[3]+n[2];t.push({cue:this.cues[s],time:o,speedScale:n[7],w:new Rl(o,n,i),prevLightOn:s>=1?this.cues[s-1].lightOn:null})}return t.length>=2&&(t[0].w.fadeIn=!1),t}steadyUntil(e){let t=1/0;for(let n of this.clips){if(n[0]>e){t=Math.min(t,n[0]);break}if(e>n[1])continue;if(a.weight(n,e)<1)return null;let i=n[8]+(e-n[0])*n[3]+n[2],s=Rl.settleTime(n);if(i<s)return null;t=Math.min(t,n[1],n[5]>1e-6?n[1]-n[5]:n[1])}return t}};function ME(a,e,t,n){let[,i,s,o,r,l,u,c,d,h,f]=e,p=t/60*o*n;p>=f&&f>0&&(p=f);let A=Cm(p);if(r===1)A=1-A;else if(r===2||r===3){let T=ih(p-A)%2===0;r===2?A=T?A:1-A:A=T?1-A:A}let m=A+c,_=Cm(m),E=1;d>=Cl&&(m<0&&(_+=1),E=To(_/d));let v=a[i]?.subforms[s],x=v?To(TE(v,E)):0;return h?l+(1-x)*(u-l):l+x*(u-l)}var ki=1/60,CE=1/15,wE=2,RE=4,Il=class{tracks;fixtures;forms;time=-1/0;frame=0;beamIntensity=0;goboIntensity=0;snapshots=[];constructor(e,t,n){this.tracks=e.tracks.map(i=>new oh(i,t)),this.fixtures=[...t.values()],this.forms=n}start(e){for(let t of this.fixtures)t.resetSetter(),t.prepare();this.time=e-ki,this.frame=0,this.snapshots=[],this.snapshot()}snapshot(){this.snapshots.push({time:this.time,frame:this.frame,beam:this.beamIntensity,gobo:this.goboIntensity,fx:this.fixtures.map(e=>({prog:e.prog.v.slice(),progInit:e.prog.init.slice(),eff:e.eff.v.slice(),effInit:e.eff.init.slice(),fadeStart:new Map(e.fadeStart),changedThis:new Set(e.changedThis),changedPrev:new Set(e.changedPrev),s:Bl(e.s)}))})}rewind(e){let t=this.snapshots[0];for(let n of this.snapshots)n.time<=e&&(t=n);this.snapshots=this.snapshots.filter(n=>n.time<=t.time),this.fixtures.forEach((n,i)=>{let s=t.fx[i];n.prog.v.set(s.prog),n.prog.init.set(s.progInit),n.eff.v.set(s.eff),n.eff.init.set(s.effInit),n.fadeStart=new Map(s.fadeStart),n.changedThis=new Set(s.changedThis),n.changedPrev=new Set(s.changedPrev),n.s=Bl(s.s)}),this.time=t.time,this.frame=t.frame,this.beamIntensity=t.beam,this.goboIntensity=t.gobo}processFrame(e,t){this.frame++;for(let n of this.fixtures)n.frame=this.frame,n.dt=t;for(let n of this.tracks){let i=n.plays(e);for(let s of n.fixtures)s.swapEffectChanges();this.playCues(i)}for(let n of this.fixtures)n.lateUpdate()}playCues(e){for(let i of e){let{vFx:s,vP:o,vV:r}=i.cue,l=i.w;for(let u=0;u<o.length;u++){let c=s[u],d=o[u],h=l.get(c.j.id,d),f=l.ci;h<1&&!f&&l.fadeIn&&d!==101&&!i.prevLightOn?.has(c.j.id)&&(h=1),c.addProgrammerValue(d,r[u],h,f)}}for(let i of e){let{vFx:s,vP:o}=i.cue;for(let r=0;r<o.length;r++)s[r].prog.flush(o[r])}for(let i of e){let{eFx:s,eD:o}=i.cue;for(let r=0;r<o.length;r++)s[r].eff.reset(o[r][0])}for(let i of e){let{eFx:s,eD:o}=i.cue;for(let r=0;r<o.length;r++){let l=s[r],u=o[r];l.addEffectValue(u[0],ME(this.forms,u,i.time,i.speedScale),i.w.get(l.j.id,u[0]))}}for(let i of e){let{eFx:s,eD:o}=i.cue;for(let r=0;r<o.length;r++)s[r].eff.flush(o[r][0])}let t=0,n=0;for(let i of e)t+=i.cue.j.beam*i.w.def,n+=i.cue.j.gobo*i.w.def;this.beamIntensity=t,this.goboIntensity=n}advance(e,t=1/0){for(;this.time+ki<=e+1e-9;){if(performance.now()>t)return!1;let n=this.snapshots[this.snapshots.length-1];this.time>=n.time+RE&&this.snapshot();let i=e-this.time,s=1/0;for(let r of this.tracks){let l=r.steadyUntil(this.time);if(l===null){s=-1;break}s=Math.min(s,l)}let o;s>this.time+ki*2?o=this.time+ki*Math.max(1,Math.floor((Math.min(e,s-ki*.5)-this.time)/ki)):o=this.time+(i>wE?CE:ki),this.processFrame(o,o-this.time),this.time=o}return!0}stop(){for(let e of this.tracks)for(let t of e.cues){for(let n=0;n<t.eD.length;n++)t.eFx[n].eff.reset(t.eD[n][0]);for(let n=0;n<t.eD.length;n++)t.eFx[n].eff.flush(t.eD[n][0])}for(let e of this.fixtures)e.lateUpdate();this.beamIntensity=0,this.goboIntensity=0}},Bl=a=>({...a,beamScale:[...a.beamScale],goboScale:[...a.goboScale],rootBoost:[...a.rootBoost],last:[...a.last]}),Dl=class{data;fixtures=new Map;beamIntensity=0;goboIntensity=0;version=0;ready=!1;budgetMs=12;segments;load;timelines=new Map;player=null;playerSeg=-1;endStates=new Map;endJob=null;local=0;lookAt=null;aims=new Map;constructor(e,t,n){this.data=e,this.segments=ul(t,i=>i in e.timelines,e.fallback),this.load=n;for(let i of e.fixtures)i.kind!=="other"&&this.fixtures.set(i.id,new ah(i))}segmentAt(e){let t=-1;for(let n=0;n<this.segments.length;n++)this.segments[n].start<=e&&(t=n);return t}timeline(e){let t=this.segments[e]?.timeline;if(!t)return null;let n=this.data.timelines[t];if(!n)return null;let i=this.timelines.get(t);if(i!=="loading"){if(i!==void 0)return i;this.timelines.set(t,"loading"),this.load(n).then(s=>this.timelines.set(t,s)).catch(()=>this.timelines.set(t,null))}}restore(e){for(let[t,n]of e){let i=this.fixtures.get(t);i&&(i.s=Bl(n))}}snapshot(){let e=new Map;for(let[t,n]of this.fixtures)e.set(t,Bl(n.s));return e}segmentEnd(e,t){return this.segments[e+1]?this.segments[e+1].start-this.segments[e].start:this.lastClipEnd(t)}defaults(){for(let e of this.fixtures.values())e.resetSetter();return this.snapshot()}carriedState(e,t){let n=e-1;for(;n>=0;n--){let o=this.timeline(n);if(o===void 0)return;if(o)break}if(n<0)return this.defaults();let i=this.endStates.get(n);if(i)return i;let s=this.timeline(n);if(!this.endJob||this.endJob.seg!==n){let o=new Il(s,this.fixtures,this.data.forms);o.start(0),this.endJob={seg:n,player:o},this.player=null,this.playerSeg=-1}if(this.endJob.player.advance(this.segmentEnd(n,s),t))return this.finishSegment(n,this.endJob.player)}finishSegment(e,t){t.stop();let n=this.snapshot();return this.endStates.set(e,n),this.endJob?.seg===e&&(this.endJob=null),n}lastClipEnd(e){let t=0;for(let n of e.tracks)for(let i of n.clips)t=Math.max(t,i[1]);return t}update(e){let t=this.segmentAt(e);if(this.ready=!1,t<0)return;let n=performance.now()+this.budgetMs;if(this.player&&this.playerSeg>=0&&this.playerSeg!==t&&!this.endStates.has(this.playerSeg)){let o=this.playerSeg,r=this.timeline(o);r&&this.segmentEnd(o,r)-this.player.time<1&&(this.player.advance(this.segmentEnd(o,r)),this.finishSegment(o,this.player))}let i=e-this.segments[t].start;this.local=i;let s=this.timeline(t);if(s!==void 0){if(!s){if(this.playerSeg!==t){let o=this.carriedState(t,n);if(!o)return;this.restore(o),this.player=null,this.playerSeg=t,this.beamIntensity=0,this.goboIntensity=0,this.version++}this.ready=!0;return}this.playerSeg!==t||!this.player?(this.endJob=null,this.player=new Il(s,this.fixtures,this.data.forms),this.player.start(0),this.playerSeg=t):i<this.player.time-1e-6&&this.player.rewind(i),this.player.time+ki<=i+1e-9?(this.ready=this.player.advance(i,n),this.version++):this.ready=!0,this.beamIntensity=this.player.beamIntensity,this.goboIntensity=this.player.goboIntensity}}aim(e){this.aims.clear();let t=this.ready&&this.player?this.timeline(this.playerSeg):null;return t?.lookAts?.length?(this.lookAt?.tracks!==t.lookAts&&(this.lookAt=new Ml(t.lookAts)),this.lookAt.aim(this.local,this.segments[this.playerSeg].start,this.fixtures,e,this.aims)):this.aims}};var di={0:zn,1:En,2:co,3:oo,4:ho,5:Ti,6:ro,7:lo,8:uo,9:fo,10:sa},Rm=[ft,mt,Ct],fs=3,Hi={front:4,double:5,back:6,alpha:7},Ll=a=>Math.round(Math.min(1,Math.max(0,a))*255)/255,Bm=`
const mat4 S = mat4(-1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0);
`,IE=`
${Bm}
uniform vec4 _BaseMap_ST;
uniform float _BaseScroll;
uniform float _SourceDiameter;
uniform float _FresnelPower;
varying vec4 vT0;
varying vec4 vT1;
void main() {
  // BeamCylinder vertex program (Metal source in the shader bundle), unity_ObjectToWorld = S M S
  mat4 O2W = S * modelMatrix * S;
  mat4 W2O = inverse(O2W);
  vec4 P = vec4(-position.x, position.y, position.z, 1.0);
  vec3 Nn = vec3(-normal.x, normal.y, normal.z);
  vec3 cam = vec3(-cameraPosition.x, cameraPosition.y, cameraPosition.z);
  float x0 = min(P.y, 0.0);
  x0 = min(-x0, 1.0);
  vec3 x7 = P.yyy * O2W[1].xyz;
  float sn = sin(_BaseScroll);
  float cs = cos(_BaseScroll);
  vec3 r3 = vec3(-sn, cs, sn);
  vec4 x1 = vec4(dot(r3.yx, P.xz), P.y, dot(r3.zy, P.xz), 1.0);
  vec3 x2 = vec3(dot(r3.yx, Nn.xz), Nn.y, dot(r3.zy, Nn.xz));
  x7 = O2W[0].xyz * x1.x + x7;
  x7 = O2W[2].xyz * x1.z + x7;
  x7 = x7 + O2W[3].xyz;
  vec4 x4 = vec4(O2W[0].zxy * _SourceDiameter, 0.0);
  vec4 x5 = vec4(O2W[2].xyz * _SourceDiameter, 0.0);
  vec4 x3 = vec4(x4.y, O2W[1].x, x5.x, O2W[3].x);
  vec3 src;
  src.x = dot(x3, x1);
  vec4 x6 = vec4(x4.z, O2W[1].y, x5.y, O2W[3].y);
  src.y = dot(x6, x1);
  vec3 x6b = x4.yzx * x1.xxx - O2W[1].xyz;
  vec3 x5b = x5.xyz * x1.zzz + x6b;     // u_xlat5.xyw
  vec4 x4b = vec4(x4.x, O2W[1].z, x5.z, O2W[3].z);
  src.z = dot(x4b, x1);
  x7 = x7 - src;
  vec3 wpos = x0 * x7 + src;
  gl_Position = projectionMatrix * viewMatrix * (S * vec4(wpos, 1.0));
  vT0.xy = uv * _BaseMap_ST.xy + _BaseMap_ST.zw;
  vT0.z = 1.0;
  float x21 = clamp(-P.y, 0.0, 1.0);
  vT0.w = 1.0 - x21;
  x21 = min(x21 + x21, 1.0);
  vec3 o = x5b.y * W2O[1].xyz;
  o = W2O[0].xyz * x5b.x + o;
  o = W2O[2].xyz * x5b.z + o;
  vec3 x1v = -vec3(x1.x, 0.0, x1.z) + o;
  x1v = normalize(x1v);
  float d = dot(x2, x1v);
  x1v = normalize(x1v * d + x2);
  vec3 nw = vec3(dot(x1v, W2O[0].xyz), dot(x1v, W2O[1].xyz), dot(x1v, W2O[2].xyz));
  nw = nw * inversesqrt(max(dot(nw, nw), 1.17549435e-38));
  nw = normalize(nw);
  vec3 v = normalize(cam - wpos);
  float f = 1.0 - abs(dot(v, nw));
  f = exp2(log2(f) * _FresnelPower);
  vT1.xyz = wpos;
  vT1.w = x21 * (1.0 - f) + f;
}`,BE=`
uniform sampler2D _BaseMap;
uniform sampler2D _AddMap;
uniform vec4 _AddMap_ST;
uniform vec4 _AddMapScroll;
uniform vec4 _BaseColor;
uniform float _BaseMapFactor;
uniform float _Zoom;
uniform float _ExponentialAttenuation;
uniform float _RangeAttenPower;
uniform float _ZoomAttenPower;
uniform float _RootBoostRange;
uniform float _RootBoostAttenPower;
uniform float _RootBoostPower;
uniform float uTime;
uniform float global_BeamIntensity;
varying vec4 vT0;
varying vec4 vT1;
void main() {
  // BeamCylinder fragment program
  float x0 = clamp(1.0 - _RootBoostRange, 0.0, 1.0);
  float x4 = 1.0 - x0;
  x0 = -x0 + vT0.w;
  x4 = 1.0 / x4;
  x0 = clamp(x4 * x0, 0.0, 1.0);
  x4 = x0 * -2.0 + 3.0;
  x0 = x0 * x0 * x4;
  x0 = exp2(log2(x0) * _RootBoostAttenPower) * _RootBoostPower;
  x4 = (1.0 - vT1.w) * vT0.z;
  x0 = x4 * x0;
  vec2 x8 = _AddMapScroll.xy * uTime + vT1.xy;
  x8 = x8 * _AddMap_ST.xy + _AddMap_ST.zw;
  vec4 t1 = texture2D(_AddMap, vec2(x8.x, 1.0 - x8.y)) + texture2D(_BaseMap, vT0.xy);
  float f = max(global_BeamIntensity * _BaseMapFactor + _BaseMapFactor, 0.0);
  vec3 c2 = f * t1.xyz;
  vec4 bc = max(_BaseColor, vec4(0.01));
  vec3 col = c2 * bc.xyz + vec3(x0);
  float a2 = t1.w * bc.w;
  x4 = x4 * a2;
  vec2 x2 = -vT0.ww + vec2(1.0, 0.99989998);
  float x6 = ceil(x2.y);
  x6 = x6 * -2.0 + 3.0;
  float x10 = clamp(vT0.w * 10.0, 0.0, 1.0);
  float x2y = x6 * x10;
  x10 = _Zoom * 0.03 + 1.0;
  float x14 = log2(x10);
  float x2x = x2.x * x10 + 0.1;
  x10 = exp2(x14 * _ZoomAttenPower);
  float x2z = 1.0 / x10;
  x2x = x2x * x2y;
  x2y = x2z * x2y;
  x2x = x2y / x2x;
  x10 = exp2(log2(vT0.w) * _RangeAttenPower);
  x6 = x2y * x10 - x2x;
  x2x = _ExponentialAttenuation * x6 + x2x;
  x4 = x4 * x2x;
  gl_FragColor = vec4(clamp(vec3(x4) * col, 0.0, 1.0), clamp(x4, 0.0, 1.0));
}`,DE=`
varying vec3 vViewPos;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,LE=`
${Bm}
#include <packing>
uniform sampler2D uDepth;
uniform vec4 uViewport;   // x, y, width, height in drawing-buffer pixels
uniform vec2 uNearFar;
uniform mat4 uInvView;
uniform mat4 uWorldToObject;
uniform sampler2D _MainTex;
uniform vec4 _MainTex_ST;
uniform float _BaseMapFactor;
uniform float _BaseScroll;
uniform float _SourceDiameter;
uniform float _GoboMin;
uniform float _GoboMax;
uniform float _LightRange;
uniform float _NearAtten;
uniform vec4 _Color;
uniform vec2 _AlphaRemap;
uniform float _MulAlphaToRGB;
uniform float _AlphaCoefficient;
uniform float _SrcBlend;
uniform float _DstBlend;
uniform float global_GoboIntensity;
varying vec3 vViewPos;
void main() {
  // BeamDecal fragment program (the _IS_ANDROID variant: Fixture.UpdateDefaultOnlyValues, 0x4FAF3CC,
  // enables that keyword in this client). The scene position comes from the depth buffer as the game
  // reconstructs it from _LowResolutionDepthTex, then goes to Unity object space.
  vec2 suv = (gl_FragCoord.xy - uViewport.xy) / uViewport.zw;
  float depth = texture2D(uDepth, suv).x;
  float viewZ = perspectiveDepthToViewZ(depth, uNearFar.x, uNearFar.y);
  vec3 sceneView = vViewPos * (viewZ / vViewPos.z);
  vec3 o3 = (uWorldToObject * (uInvView * vec4(sceneView, 1.0))).xyz;
  vec3 ou = vec3(-o3.x, o3.y, o3.z);
  float sn = sin(_BaseScroll), cs = cos(_BaseScroll);
  vec3 p = vec3(cs * ou.x - sn * ou.z, ou.y, sn * ou.x + cs * ou.z);
  float w = (1.0 - _SourceDiameter) * -p.y + _SourceDiameter;
  vec2 uv = p.xz / w + 0.5;
  uv = uv * _MainTex_ST.xy + _MainTex_ST.zw;
  vec4 tex = texture2D(_MainTex, vec2(uv.x, 1.0 - uv.y));
  vec3 inside = -abs(p + vec3(0.0, 0.5, 0.0)) + vec3(w * 0.5, 0.5, w * 0.5);
  if (inside.x < 0.0 || inside.y < 0.0 || inside.z < 0.0) discard;
  float dist = -p.y * (_GoboMax - _GoboMin) + _GoboMin;
  float lr2 = _LightRange * _LightRange;
  float near = _LightRange * _NearAtten;
  float atten = clamp((-dist * dist + lr2) / (-near * near + lr2), 0.0, 1.0);
  float a = clamp(tex.w * _AlphaRemap.x + _AlphaRemap.y, 0.0, 1.0) * _Color.w * _AlphaCoefficient;
  float k = (a - 1.0) * _MulAlphaToRGB + 1.0;
  vec3 c = k * tex.xyz;
  // black texels: the game's normalize(0) is NaN, which its clamp turns into 0
  if (dot(c, c) <= 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, a); return; }
  vec3 s = 1.0 - c * inversesqrt(dot(c, c));
  vec3 inv = 1.0 - _Color.xyz;
  vec3 q = -s * inv + 1.0;
  vec3 lo = (-s * inv + 0.5) * 2.0 + _Color.xyz;
  vec3 hi = q * 2.0 + _Color.xyz - 1.0;
  vec3 ov = vec3(q.x > 0.5 ? hi.x : lo.x, q.y > 0.5 ? hi.y : lo.y, q.z > 0.5 ? hi.z : lo.z);
  float f = max(global_GoboIntensity * _BaseMapFactor + _BaseMapFactor, 0.0);
  vec3 rgb = clamp(atten * f * ov, 0.0, 1.0);
  float both = (_SrcBlend >= 1.0 ? 1.0 : 0.0) * (_DstBlend >= 1.0 ? 1.0 : 0.0);
  rgb *= both * -0.100000024 + 1.0;
  gl_FragColor = vec4(rgb * k, a);
}`,OE=`
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = vec3(-w.x, w.y, w.z); // Unity world space
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,PE=`
uniform sampler2D _Texture2D;
uniform sampler2D uNoise;
uniform float _Intensity;
uniform vec4 _BaseColor;
uniform float uTime;
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  // RS_DensyokuLight_2508 fragment program (SPHERE: RS_DensyokuSphereLight_2603)
  vec3 lin = _BaseColor.xyz;
  vec3 srgb = exp2(log2(abs(lin)) * 0.416666657) * 1.05499995 - 0.0549999997;
  srgb = vec3(lin.x <= 0.0031308 ? lin.x * 12.9232101 : srgb.x, lin.y <= 0.0031308 ? lin.y * 12.9232101 : srgb.y,
              lin.z <= 0.0031308 ? lin.z * 12.9232101 : srgb.z);
  vec3 c = srgb * texture2D(_Texture2D, vUv).xyz * _Intensity;
#ifdef SPHERE
  c = c * _BaseColor.w * 0.7;
#else
  vec3 x1 = -c * _BaseColor.w + 1.0;
  c = c * _BaseColor.w;
  x1 = x1 + x1;
  vec2 nuv = vWorld.xy * 0.2 + uTime * vec2(0.01, -0.03);
  vec3 n = texture2D(uNoise, vec2(nuv.x, 1.0 - nuv.y)).xyz;
  vec3 x4 = 1.0 - n;
  vec3 x3 = c * n;
  bvec3 lo = lessThanEqual(c, vec3(0.5));
  x3 = x3 + x3;
  x1 = -x1 * x4 + 1.0;
  vec3 hiMask = vec3(lo.x ? 0.0 : 1.0, lo.y ? 0.0 : 1.0, lo.z ? 0.0 : 1.0);
  vec3 loMask = vec3(lo.x ? 1.0 : 0.0, lo.y ? 1.0 : 0.0, lo.z ? 1.0 : 0.0);
  c = x3 * loMask + x1 * hiMask;
#endif
  gl_FragColor = vec4(c, _BaseColor.w);
}`,Mo=new Je,Im=new C;function rh(a,e,t){Mo.setFromAxisAngle(t,fn.degToRad(e)),a.quaternion.set(Mo.x,-Mo.y,-Mo.z,Mo.w)}var Ol=class{constructor(e,t,n,i){this.engine=e;this.textureBase=n;this.onLoad=i;let s=this.byPid;t.traverse(u=>{typeof u.userData.pid=="number"&&s.set(u.userData.pid,u)});for(let u of e.fixtures.values()){let c=u.j,d={fx:u},h=p=>p===void 0?void 0:s.get(p),f=p=>{let A=h(p);return A&&A.isMesh?A:void 0};for(let p of["pan","tilt"]){let A=c[p],m=h(A?.[0]);A&&m&&(d[p]={node:m,axis:new C(A[1][0],A[1][1],A[1][2]).normalize()})}if(d.beamNode=h(c.beam),d.goboNode=h(c.gobo),d.goboNode&&(d.goboRest=d.goboNode.position.clone()),c.kind==="beam"){let p=f(c.beamRenderer);p&&c.beamMaterial&&(d.beam={mesh:p,mat:this.beamMaterial(c,c.beamMaterial)});let A=f(c.goboRenderer);A&&c.goboMaterial&&(d.gobo={mesh:A,mat:this.decalMaterial(c.goboMaterial)},this.hasDecals=!0)}else if(c.kind==="color"){let p=f(c.beamRenderer);p&&c.beamMaterial&&(d.color={mesh:p,mat:this.densyokuMaterial(c.beamMaterial)})}for(let p of[d.beam,d.gobo,d.color])p&&(p.mesh.material=p.mat,p.mesh.visible=!1,p.mesh.layers.set(fs),p.mesh.frustumCulled=!1);(d.pan||d.tilt||d.beam||d.gobo||d.color)&&this.bound.push(d)}let o=new Set(e.data.ignoreDecal?.pids??[]),r=new Set(e.data.ignoreDecal?.paths??[]),l=new Set;t.traverse(u=>{if(o.has(u.userData.pid)||r.has(u.userData.renderer)){l.add(u);for(let c of u.children)c.userData.pid===void 0&&l.add(c)}}),t.traverse(u=>{let c=u;if(!c.isMesh||l.has(u)||u.layers.isEnabled(fs))return;let d=Array.isArray(c.material)?c.material:[c.material];if(!d.some(h=>h.transparent||!h.visible))if(c.renderOrder=-2,this.receivers.add(u),d.some(h=>this.alphaTested(h)))u.layers.enable(Hi.alpha),this.alphaReceivers.push(c);else{let h=d[0].side;u.layers.enable(h===ft?Hi.double:h===mt?Hi.back:Hi.front)}});for(let u of this.bound){if(!u.gobo)continue;let c=u.gobo.mat;c.transparent=!1,u.gobo.mesh.renderOrder=-1,c.depthTest=!0,c.depthFunc=oa}}bound=[];textures=new Map;loader=new yn;shared={uTime:{value:0},global_BeamIntensity:{value:0},global_GoboIntensity:{value:0},uDepth:{value:null},uViewport:{value:new de(0,0,1,1)},uNearFar:{value:new he(.05,200)},uInvView:{value:new Ae}};depthTarget=null;depthMaterials=new Map;sideDepth=[Ct,ft,mt].map(e=>new bt({colorWrite:!1,side:e}));alphaReceivers=[];depthKey=null;white=(()=>{let e=new Nt(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e})();hasDecals=!1;receivers=new Set;stats={beams:0,pools:0,colors:0};depthPasses=0;byPid=new Map;nodePoses=new Map;replaceReceivers(e,t){let n=new Set(t),i=this.alphaReceivers.length;this.alphaReceivers=this.alphaReceivers.filter(s=>!n.has(s)),this.alphaReceivers.length<i&&this.alphaReceivers.push(e),this.depthKey=null}get layer(){return fs}texture(e){if(!e)return null;let t=this.textures.get(e);if(!t){let n=this.engine.data.textures[e];if(!n)return null;t=this.loader.load(`${this.textureBase}/${n}`,()=>this.onLoad?.()),t.flipY=!1,t.colorSpace=Ye,t.wrapS=t.wrapT=dn,this.textures.set(e,t)}return t}st(e,t){let n=e.textures[t];return n?new de(n[1],n[2],n[3],n[4]):new de(1,1,0,0)}beamMaterial(e,t){let n=t.floats,i=t.colors;return new He({name:"dmx-beam",vertexShader:IE,fragmentShader:BE,uniforms:{_BaseMap:{value:this.texture(t.textures._BaseMap?.[0])},_BaseMap_ST:{value:this.st(t,"_BaseMap")},_AddMap:{value:this.texture(t.textures._AddMap?.[0])??new Nt(new Uint8Array([0,0,0,0]),1,1)},_AddMap_ST:{value:this.st(t,"_AddMap")},_AddMapScroll:{value:new de(...i._AddMapScroll??[0,0,0,0])},_BaseColor:{value:new de(1,1,1,0)},_BaseMapFactor:{value:e.beamBaseMapFactor},_BaseScroll:{value:0},_SourceDiameter:{value:n._SourceDiameter??.2},_Zoom:{value:n._Zoom??10},_FresnelPower:{value:n._FresnelPower??1},_ExponentialAttenuation:{value:e.expAtten},_RangeAttenPower:{value:n._RangeAttenPower??1},_ZoomAttenPower:{value:n._ZoomAttenPower??2},_RootBoostRange:{value:n._RootBoostRange??.1},_RootBoostAttenPower:{value:n._RootBoostAttenPower??2},_RootBoostPower:{value:n._RootBoostPower??2},uTime:this.shared.uTime,global_BeamIntensity:this.shared.global_BeamIntensity},transparent:!0,depthWrite:!1,depthTest:!0,side:Rm[n._CullMode??0]??ft,blending:Oi,blendSrc:di[n._BlendSrc??4],blendDst:di[n._BlendDst??1],blendSrcAlpha:di[n._BlendSrc??4],blendDstAlpha:di[n._BlendDst??1]})}decalMaterial(e){let t=e.floats,n=e.colors;return new He({name:"dmx-decal",vertexShader:DE,fragmentShader:LE,uniforms:{uWorldToObject:{value:new Ae},_MainTex:{value:this.texture(e.textures._MainTex?.[0])},_MainTex_ST:{value:this.st(e,"_MainTex")},_BaseMapFactor:{value:t._BaseMapFactor??1},_BaseScroll:{value:0},_SourceDiameter:{value:t._SourceDiameter??.2},_GoboMin:{value:t._GoboMin??0},_GoboMax:{value:t._GoboMax??17},_LightRange:{value:t._LightRange??17},_NearAtten:{value:t._NearAtten??.4},_Color:{value:new de(1,1,1,0)},_AlphaRemap:{value:new he(...(n._AlphaRemap??[1,0]).slice(0,2))},_MulAlphaToRGB:{value:t._MulAlphaToRGB??1},_AlphaCoefficient:{value:t._AlphaCoefficient??1},_SrcBlend:{value:t._SrcBlend??1},_DstBlend:{value:t._DstBlend??1},global_GoboIntensity:this.shared.global_GoboIntensity,uDepth:this.shared.uDepth,uViewport:this.shared.uViewport,uNearFar:this.shared.uNearFar,uInvView:this.shared.uInvView},transparent:!0,depthWrite:!1,depthTest:!1,side:Rm[t._Cull??1]??mt,blending:Oi,blendSrc:di[t._SrcBlend??1],blendDst:di[t._DstBlend??1],blendSrcAlpha:di[t._SrcBlend??1],blendDstAlpha:di[t._DstBlend??1]})}densyokuMaterial(e){let t=e.floats,n=(e.shader??"").includes("Sphere"),i=Object.entries(e.textures).find(([s])=>s.startsWith("_Texture2DAsset"))?.[1][0];return new He({name:"dmx-densyoku",vertexShader:OE,fragmentShader:PE,defines:n?{SPHERE:""}:{},uniforms:{_Texture2D:{value:this.texture(e.textures._Texture2D?.[0])},uNoise:{value:this.texture(i)},_Intensity:{value:t._Intensity??1},_BaseColor:{value:new de(1,1,1,0)},uTime:this.shared.uTime},transparent:!0,depthWrite:!1,side:n?ft:Ct,blending:Oi,blendSrc:Ti,blendDst:En})}pools=!0;freeUnusedDepth(){this.pools||!this.depthTarget||(this.depthTarget.dispose(),this.depthTarget=null,this.depthKey=null)}hide(){this.freeUnusedDepth();for(let e of this.bound)for(let t of[e.beam,e.gobo,e.color])t&&(t.mesh.visible=!1);this.stats={beams:0,pools:0,colors:0}}nodePose(e){let t=this.nodePoses.get(e);if(t===void 0){let n=this.byPid.get(e);if(t=null,n){let i=n.getWorldPosition(new C),s=n.getWorldQuaternion(new Je);t={pos:[-i.x,i.y,i.z],rot:[s.x,-s.y,-s.z,s.w]}}this.nodePoses.set(e,t)}return t}update(e,t){if(this.freeUnusedDepth(),this.shared.uTime.value=e,this.shared.global_BeamIntensity.value=this.engine.beamIntensity,this.shared.global_GoboIntensity.value=this.engine.goboIntensity,!this.engine.ready){this.hide();return}let n={beams:0,pools:0,colors:0};for(let i of this.bound){let s=i.fx.s,o=i.fx.j,r=t?.get(o.id),l=r?r[0]:s.pan,u=r?r[1]:s.tilt;i.pan&&rh(i.pan.node,l,i.pan.axis),i.tilt&&(i.tilt.node===i.pan?.node?(Im.copy(i.tilt.axis).applyQuaternion(new Je(i.tilt.node.quaternion.x,-i.tilt.node.quaternion.y,-i.tilt.node.quaternion.z,i.tilt.node.quaternion.w)),rh(i.tilt.node,u,Im.normalize())):rh(i.tilt.node,u,i.tilt.axis));let c=s.dim;if(c>o.minimumDim&&s.strobeSwitch!==0){let x=1+Math.min(Math.max(s.strobeSwitch,0),1)*(Math.cos(e*s.strobeSpeed*Math.PI*12)*.5+.5-1);c*=x>.9?x:0}let d=o.minimumDim<c,h=[Ll(s.r),Ll(s.g),Ll(s.b),Ll(c)],[f,p,A,m,_]=s.beamScale,v=2*Math.tan(fn.degToRad(m*.5))*_+f;if(i.beamNode&&i.beamNode.scale.set(v*p,_,v*A),i.beam){let x=i.beam.mat.uniforms;i.beam.mesh.visible=d||!!o.alwaysShowBeam,i.beam.mesh.visible&&n.beams++,x._BaseColor.value.set(h[0],h[1],h[2],h[3]),x._SourceDiameter.value=f/v,x._Zoom.value=m,x._BaseMapFactor.value=s.beamBaseMapFactor,x._BaseScroll.value=s.rollAngle,x._FresnelPower.value=s.fresnel,x._ZoomAttenPower.value=s.zoomAtten,x._RangeAttenPower.value=s.rangeAtten,x._RootBoostPower.value=s.rootBoost[0],x._RootBoostRange.value=s.rootBoost[1],x._RootBoostAttenPower.value=s.rootBoost[2],x._BaseMap.value=this.texture(s.beamTex)??this.white}if(i.goboNode||i.gobo){let[x,R,T,w,B,S,y]=s.goboScale,I=Math.tan(fn.degToRad(w*.5)),N=y-S,U=2*I*S+x,W=2*I*N+U,Z=(1+B)*W;if(i.goboNode&&(i.goboNode.scale.set(Math.max(1e-4,Z*R),Math.max(1e-4,N),Math.max(1e-4,Z*T)),i.goboNode.position.set(i.goboRest.x,-S,i.goboRest.z)),i.gobo){let V=i.gobo.mat.uniforms;i.gobo.mesh.visible=this.pools&&d&&s.goboAlpha>0&&s.goboSrcBlend!==0,i.gobo.mesh.visible&&n.pools++,V._Color.value.set(h[0],h[1],h[2],h[3]),V._SourceDiameter.value=U/W,V._GoboMin.value=S,V._GoboMax.value=y,V._BaseMapFactor.value=s.goboBaseMapFactor,V._BaseScroll.value=-s.rollAngle,V._AlphaCoefficient.value=s.goboAlpha,V._SrcBlend.value=s.goboSrcBlend;let q=di[s.goboSrcBlend];q!==void 0&&i.gobo.mat.blendSrc!==q&&(i.gobo.mat.blendSrc=q,i.gobo.mat.blendSrcAlpha=q),V._MainTex.value=this.texture(s.goboTex)??this.white}}i.color&&(i.color.mesh.visible=d,d&&n.colors++,i.color.mat.uniforms._BaseColor.value.set(h[0],h[1],h[2],h[3]))}this.stats=n}beforeRender(e,t,n,i){if(!this.hasDecals||!this.bound.some(p=>p.gobo?.mesh.visible))return;let s=e.getPixelRatio(),o=Math.max(1,Math.floor(i.z*s)),r=Math.max(1,Math.floor(i.w*s)),l=this.depthTarget;(!l||l.width!==o||l.height!==r)&&(l?.dispose(),l=new qt(o,r,{depthTexture:new ts(o,r),depthBuffer:!0}),l.depthTexture.type=Nn,this.depthTarget=l);let u=n,c=this.depthKey??(this.depthKey=new Float64Array(34)),d=u.matrixWorld.elements,h=u.projectionMatrix.elements,f=c[32]===o&&c[33]===r;for(let p=0;p<16&&f;p++)f=c[p]===d[p]&&c[16+p]===h[p];f||(c.set(d,0),c.set(h,16),c[32]=o,c[33]=r,this.drawDepth(e,t,u,l)),this.shared.uDepth.value=l.depthTexture,this.shared.uViewport.value.set(Math.floor(i.x*s),Math.floor(i.y*s),o,r),this.shared.uNearFar.value.set(u.near,u.far),this.shared.uInvView.value.copy(u.matrixWorld);for(let p of this.bound)p.gobo?.mesh.visible&&p.gobo.mat.uniforms.uWorldToObject.value.copy(p.gobo.mesh.matrixWorld).invert()}drawDepth(e,t,n,i){this.depthPasses++;let s=e.getRenderTarget(),o=n.layers.mask,r=t.background,l=t.overrideMaterial,u=e.autoClear;if(t.background=null,e.setRenderTarget(i),e.clear(!0,!0,!1),e.autoClear=!1,[Hi.front,Hi.double,Hi.back].forEach((d,h)=>{n.layers.set(d),t.overrideMaterial=this.sideDepth[h],e.render(t,n)}),this.alphaReceivers.length){t.overrideMaterial=null;let d=this.alphaReceivers.map(h=>h.material);for(let h of this.alphaReceivers)h.material=Array.isArray(h.material)?h.material.map(f=>this.depthMaterial(f)):this.depthMaterial(h.material);n.layers.set(Hi.alpha),e.render(t,n),this.alphaReceivers.forEach((h,f)=>h.material=d[f])}e.autoClear=u,e.setRenderTarget(s),t.overrideMaterial=l,t.background=r,n.layers.mask=o}alphaTested(e){let t=e;return t.isShaderMaterial&&t.userData.lightbake?(t.uniforms.uAlphaTest?.value??0)>0:(e.alphaTest??0)>0}depthMaterial(e){let t=this.depthMaterials.get(e);if(t)return t;let n=null,i=0,s=e;if(s.isShaderMaterial&&s.userData.lightbake){if(i=s.uniforms.uAlphaTest?.value??0,i>0){n=s.uniforms.uBase?.value??null;let o=s.uniforms.uRepeat?.value;n&&o&&(o.x!==1||o.y!==1||o.z!==0||o.w!==0)&&(n=n.clone(),n.repeat.set(o.x,o.y),n.offset.set(o.z,o.w),n.needsUpdate=!0)}}else{let o=e;i=o.alphaTest??0,i>0&&(n=o.map??null)}return t=new bt({colorWrite:!1,side:e.side,map:i>0?n:null,alphaTest:n?i:0}),this.depthMaterials.set(e,t),t}dispose(){this.depthTarget?.dispose();for(let e of this.depthMaterials.values())e.dispose();for(let e of this.sideDepth)e.dispose();for(let e of this.textures.values())e.dispose()}};var Dm=new Ae,Lm=new Ae,lh=class extends Sr{constructor(t,n){let i=[...new Set(t.map(l=>l.geometry))],s=0,o=0;for(let l of i)s+=l.attributes.position.count,o+=l.index?.count??0;super(t.length,s,o,n);this.sources=t;this.seen=new Float64Array(t.length*16).fill(NaN),this.shown=t.map(()=>!0);let r=new Map(i.map(l=>[l,this.addGeometry(l)]));for(let l of t)this.addInstance(r.get(l.geometry));this.frustumCulled=!1}seen;shown;sync(){Lm.copy(this.matrixWorld).invert();let t=this.seen;this.sources.forEach((n,i)=>{let s=Om(n,this.parent);s!==this.shown[i]&&this.setVisibleAt(i,this.shown[i]=s);let o=Dm.multiplyMatrices(Lm,n.matrixWorld).elements,r=!0;for(let l=0;l<16&&r;l++)r=t[i*16+l]===o[l];r||(t.set(o,i*16),this.setMatrixAt(i,Dm))})}onBeforeRender(t,n,i,s,o,r){this.sync(),super.onBeforeRender(t,n,i,s,o,r)}};function zE(a){let e=Object.entries(a.attributes).map(([t,n])=>{let i=n.array??n.data.array;return`${t}:${n.itemSize}:${n.normalized}:${i.constructor.name}`}).sort();return`${a.index?"i":"n"}|${e.join(",")}`}function Om(a,e){for(let t=a;t&&t!==e;t=t.parent)if(!t.visible)return!1;return!0}function Pm(a,e,t){a.updateMatrixWorld(!0);let n=new Map,i=l=>n.get(l)??(n.set(l,n.size),n.size-1),s=new Map;for(let l of e){let u=l.material;if(Array.isArray(u)||!u.visible||u.transparent||u.userData.glass||t.driven.has(u)||l.isSkinnedMesh||l.isInstancedMesh||Object.keys(l.geometry.morphAttributes).length||l.geometry.groups.length>1||l.layers.isEnabled(t.skipLayer)||!Om(l,a))continue;let c=t.sourceOf(u);if(!c)continue;let d=l.matrixWorld.determinant()<0,h=[i(c),l.renderOrder,l.layers.mask,d,zE(l.geometry)].join("|"),f=s.get(h);f||s.set(h,f=[]),f.push(l)}let o=new Set([...s.values()].filter(l=>l.length>1).flat()),r=new Set(e.filter(l=>!o.has(l)).map(l=>l.geometry));for(let l of s.values()){if(l.length<2)continue;let u=l[0],c=new lh(l,u.material);c.name=`batch:${u.material.name}`,c.renderOrder=u.renderOrder,c.layers.mask=u.layers.mask,u.matrixWorld.determinant()<0&&(c.scale.x=-1),a.add(c),c.updateMatrixWorld(),c.sync();for(let d of l)d.layers.disableAll(),r.has(d.geometry)||d.geometry.dispose();t.onBatch?.(c,l)}}async function Pl(a,e){let t=a.userData?.unity,n=a.map??null,i=t?.textures?._BaseMap??t?.textures?._MainTex;!n&&i&&(n=await e.getDependency("texture",i.index).catch(()=>null),n&&(n.colorSpace=Xe));let[s,o]=i?.scale??[1,1],[r,l]=i?.offset??[0,0];n&&(s!==1||o!==1||r!==0||l!==0)&&(n=n.clone(),n.repeat.set(s,o),n.offset.set(r,1-o-l),n.needsUpdate=!0);let u=t?.floats??{},c=t?.shader??"",d=t?.colors?._BaseColor??t?.colors?._Color,h=new bt({map:n,side:ft});return d&&h.color.setRGB(d[0],d[1],d[2],Xe),(u._Surface===1||/Transparent(?! Cutout)|Particles/.test(c))&&(h.transparent=!0,h.depthWrite=!1,h.opacity=d?.[3]??1,c.includes("Additive")&&(h.blending=Si)),(u._AlphaClip===1||c.includes("Cutout"))&&(h.alphaTest=u._Cutoff??.5),h}var FE=["Hips","LeftUpperLeg","RightUpperLeg","LeftLowerLeg","RightLowerLeg","LeftFoot","RightFoot","Spine","Chest","Neck","Head","LeftShoulder","RightShoulder","LeftUpperArm","RightUpperArm","LeftLowerArm","RightLowerArm","LeftHand","RightHand","LeftToes","RightToes","LeftEye","RightEye","Jaw","LeftThumbProximal","LeftThumbIntermediate","LeftThumbDistal","LeftIndexProximal","LeftIndexIntermediate","LeftIndexDistal","LeftMiddleProximal","LeftMiddleIntermediate","LeftMiddleDistal","LeftRingProximal","LeftRingIntermediate","LeftRingDistal","LeftLittleProximal","LeftLittleIntermediate","LeftLittleDistal","RightThumbProximal","RightThumbIntermediate","RightThumbDistal","RightIndexProximal","RightIndexIntermediate","RightIndexDistal","RightMiddleProximal","RightMiddleIntermediate","RightMiddleDistal","RightRingProximal","RightRingIntermediate","RightRingDistal","RightLittleProximal","RightLittleIntermediate","RightLittleDistal","UpperChest"];function zl(a){return FE[a]??null}function zm(a,e){let t=[];for(let n of a??[]){if(e<n.from||n.until!==null&&e>=n.until)continue;let i=!1;for(let[s,o]of n.visible){if(s>e)break;i=o!==0}i&&t.push(n)}return t}var Fm=a=>`3d_item_${String(a).padStart(9,"0")}`,UE=/^(MELPOT\/Toon\/|Character\/)/;async function Um(a){let e=a.scene,t=s=>a.parser.getDependency("texture",s),n=[];e.traverse(s=>{let o=s,r=o.isMesh?o.material:null,l=r&&!Array.isArray(r)?r.userData?.unity?.shader:void 0;l&&!UE.test(l)&&n.push(o)});let i=await Promise.all(n.map(s=>Pl(s.material,a.parser)));return yl(e)&&await El(e,t),n.forEach((s,o)=>{s.material=i[o],s.visible=s.userData.active!==!1&&s.userData.rendererEnabled!==!1}),e}var uh=/^unity_builtin_extra:10752$/,Nm=a=>`3d_prop_${String(a).padStart(3,"0")}`;function Fl(a,e){let t=null;for(let[n,i]of a){if(n>e)break;t=i}return t}function NE(a,e){return{visible:e>=a.from&&(a.until===null||e<a.until)&&(Fl(a.visible,e)??1)!==0,position:Fl(a.position,e),rotation:Fl(a.rotation,e)}}var Ul=class a{constructor(e,t,n){this.assetBase=t;this.invalidate=n;let i=[];e.updateMatrixWorld(!0),e.traverse(s=>{let o=s;if(o.isMesh&&/screen/i.test(o.name)){o.geometry.computeBoundingBox();let r=o.geometry.boundingBox.getCenter(new C);i.push({mesh:o,x:o.localToWorld(r).x})}}),i.sort((s,o)=>o.x-s.x);for(let s of i)this.screens.push({mesh:s.mesh,own:s.mesh.material,name:""})}screens=[];shown="";static cache=new Map;get count(){return this.screens.length}show(e){if(e===this.shown)return;this.shown=e;let t=e?e.split(","):[];this.screens.forEach((n,i)=>{let s=t[i]??"";if(s===n.name)return;if(n.name=s,!s){n.mesh.material=n.own;return}let o=s.replace(/\.[^.]+$/,""),r=n.own.side,l=`${o}|${r}`,u=a.cache.get(l);u||(u=new yn().loadAsync(`${this.assetBase}/tv/${o}.webp`).then(c=>(c.colorSpace=Xe,c.flipY=!1,new bt({map:c,side:r}))).catch(()=>null),a.cache.set(l,u)),u.then(c=>{n.name===s&&(n.mesh.material=c??n.own,this.invalidate())})})}};function km(a,e){return Fl(a.images??[],e)??""}function Hm(a,e,t,n){let i=NE(t,n);return i.position?a.position.fromArray(Sn(i.position)):a.position.copy(e.position),i.rotation?a.quaternion.fromArray(go(i.rotation)):a.quaternion.copy(e.quaternion),i.visible}async function Qm(a){let e=n=>a.parser.getDependency("texture",n),t=[];return a.scene.traverse(n=>{n.isMesh&&t.push(n)}),await Promise.all(t.map(async n=>{let i=n.material,s=i.userData?.unity;if(s?.shader===Wd){let o=s.textures??{},r=o._BaseMap;n.material=await _l(i.name,{floats:s.floats??{},colors:s.colors??{},textures:Object.fromEntries(Object.entries(o).map(([l,u])=>[l,u.index]))},e,r?[r.scale[0],r.scale[1],r.offset[0],r.offset[1]]:[1,1,0,0])}else{let o=n.material=await Pl(i,a.parser);uh.test(s?.shader??"")&&o.color.setRGB(1,1,1)}n.userData.rendererEnabled===!1&&(n.visible=!1)})),a.scene.traverse(n=>{n.userData.active===!1&&(n.visible=!1)}),a.scene}var Nl=3,kE=.001,Co={color:[.21568628,.21568628,.35294119],scale:.015,cutoff:.25,clamp:1.6,darkness:.5},HE=`
varying vec2 vXZ;
void main() {
  vXZ = position.xz; // the flat quad's own space: metres from the hips, unaffected by the mirror
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,QE=`
uniform vec2 uPoints[3];
uniform vec3 uColor;
uniform float uScale;
uniform float uCutoff;
uniform float uClamp;
uniform float uDarkness;
varying vec2 vXZ;
void main() {
  float f = 0.0;
  for (int i = 0; i < 3; i++) {
    vec2 d = vXZ - uPoints[i];
    f += uScale / max(dot(d, d), 1e-8);
  }
  float a = max(min(f, uClamp) - uCutoff, 0.0) * uDarkness;
  gl_FragColor = vec4(uColor, a);
}`,kl=class{mesh;uniforms;constructor(){this.uniforms={uPoints:{value:[new he,new he,new he]},uColor:{value:new C(...Co.color)},uScale:{value:Co.scale*Nl*Nl},uCutoff:{value:Co.cutoff},uClamp:{value:Co.clamp},uDarkness:{value:Co.darkness}};let e=new wi(Nl,Nl).rotateX(-Math.PI/2),t=new He({vertexShader:HE,fragmentShader:QE,uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!0,side:ft});this.mesh=new lt(e,t),this.mesh.name="footShadow",this.mesh.renderOrder=90,this.mesh.frustumCulled=!1,this.mesh.visible=!1}place(e,t,n,i,s,o){this.mesh.position.set(e.x,o+kE,e.z);let[r,l,u]=this.uniforms.uPoints.value;r.set(0,0),l.set((t.x+n.x)/2-e.x,(t.z+n.z)/2-e.z),u.set((i.x+s.x)/2-e.x,(i.z+s.z)/2-e.z)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function Vm(a,e){let t=!0;for(let[n,i]of a??[]){if(n>e)break;t=i!==0}return t}function xa([a,e,t]){let[n,i,s]=[a,e,t].map(f=>f*Math.PI/360),[o,r,l,u,c,d]=[Math.sin(n),Math.cos(n),Math.sin(i),Math.cos(i),Math.sin(s),Math.cos(s)],h=[u*o,l*r,-l*o,u*r];return[h[0]*d+h[1]*c,h[1]*d-h[0]*c,h[3]*c+h[2]*d,h[3]*d-h[2]*c]}function wo(a,e){let t=0,n=a.length-1,i=-1;for(;t<=n;){let s=t+n>>1;a[s][0]<=e?(i=s,t=s+1):n=s-1}return i}function Gm(a,e){let t=wo(a.switch,e);return t<0?null:[a.switch[t][1],a.switch[t][2]]}function Wm(a,e,t){let n=wo(a.switch,t);if(n<0)return null;let[,i,s]=a.switch[n];if(i===1){let o=e.find(r=>r.index===s);return o?{position:o.position,rotation:xa(o.euler),fov:o.fov}:null}if(i===4){let o=wo(a.cameraman,t);if(o<0)return null;let r=a.cameraman[o];return{position:[r[1],r[2],r[3]],rotation:[r[4],r[5],r[6],r[7]],fov:r[8]}}if(i===3){let o=wo(a.virtual,t);if(o<0)return null;let r=a.virtual[o],l=a.virtual[o+1]??r,u=l!==r&&l[0]-r[0]<.2?(t-r[0])/(l[0]-r[0]):0,c=wo(a.virtualFov,t);return{position:[r[1]+(l[1]-r[1])*u,r[2]+(l[2]-r[2])*u,r[3]+(l[3]-r[3])*u],rotation:Zr([r[4],r[5],r[6],r[7]],[l[4],l[5],l[6],l[7]],u),fov:c>=0?a.virtualFov[c][1]:40}}return null}var Vi=180/Math.PI,_s=.02,Rt={distance:5,followSpeed:.25,rotationRange:[60,180],boundSize:1,boundSizeRange:[.1,3],zoomAmountMultiplier:2,moveRadiusLimit:2,rotateAngleLimit:90,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:5e-4,nonTrace:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781}},Hl={min:[-5,-10],max:[5,10]},VE=[0,1,0,0],Ql=new nn(0,0,0,"YXZ"),GE=new Je,ps=(a,e,t)=>xa([a,e,t]);function WE(a){return Ql.setFromQuaternion(GE.set(a[0],a[1],a[2],a[3]),"YXZ"),[Ql.x*Vi,Ql.y*Vi,Ql.z*Vi]}var dh=(a,e)=>[a[0]-e[0],a[1]-e[1],a[2]-e[2]],ga=(a,e)=>[a[0]+e[0],a[1]+e[1],a[2]+e[2]],Vl=a=>Math.hypot(a[0],a[1],a[2]),ch=(a,e,t)=>Math.min(t,Math.max(e,a));function Xm(a,e){let t=a[3]<0?-1:1,n=[a[0]*t*e,a[1]*t*e,a[2]*t*e,1-e+a[3]*t*e],i=Math.hypot(n[0],n[1],n[2],n[3])||1;return[n[0]/i,n[1]/i,n[2]/i,n[3]/i]}var XE=a=>2*Math.acos(Math.min(1,Math.abs(a[3])))*Vi;function Km(a){if(!a)return!1;let e=a.hips;return e[0]>Hl.min[0]&&e[0]<Hl.max[0]&&e[2]>Hl.min[1]&&e[2]<Hl.max[1]}var Gl=class{boundSize=Rt.boundSize;gapRot=[0,0,0,1];gapVec=[0,0,0];f=[0,0];fVel=[0,0];fp=[0,0,0];fpVel=[0,0,0];camPos=[0,0,0];localRot=[0,0,0,1];tracing=!1;acc=0;lastT=NaN;reset(){this.tracing=!1,this.boundSize=Rt.boundSize,this.gapRot=[0,0,0,1],this.gapVec=[0,0,0],this.localRot=[0,0,0,1],this.lastT=NaN}worldRot(){return Lt(VE,this.localRot)}angles(e){let t=Qt(this.gapRot,Qt(Fi(this.worldRot()),dh(e,this.camPos))),n=ch(Math.atan2(t[1],t[2])*Vi,-Rt.rotationRange[0]/2,Rt.rotationRange[0]/2),i=ch(Math.atan2(t[0],t[2])*Vi,-Rt.rotationRange[1]/2,Rt.rotationRange[1]/2);return[this.f[0]+th(this.f[0],n),this.f[1]+th(this.f[1],i)]}snap(e,t){t&&(this.gapRot=[0,0,0,1],this.gapVec=[0,0,0]),this.localRot=[0,0,0,1],this.f=[0,0],this.camPos=ga(ga(e,this.gapVec),[0,0,Rt.distance]),this.fp=[...e],this.fpVel=[0,0,0];let n=this.angles(e);this.localRot=Lt(this.gapRot,ps(-n[0],n[1],0)),this.f=[...n],this.fVel=[0,0]}follow(e,t){let n=this.angles(e);for(let i of[0,1]){let s=[this.f[i]],o=[this.fVel[i]];ci(s,o,[n[i]],Rt.followSpeed,t),this.f[i]=s[0],this.fVel[i]=o[0]}this.localRot=Lt(this.gapRot,ps(-this.f[0],this.f[1],0)),ci(this.fp,this.fpVel,e,Rt.followSpeed,t),this.camPos=ga(ga(this.fp,this.gapVec),[0,0,Rt.distance])}get settling(){return this.tracing&&Math.hypot(this.fVel[0],this.fVel[1])+Vl(this.fpVel)>.001}step(e,t,n=0){let i=Rt.nonTrace;if(!Km(e))return this.tracing=!1,this.lastT=t,{position:i.position,rotation:ps(...i.euler),fov:i.fov};let s=t===this.lastT?Math.min(n,.1):t-this.lastT;if(this.lastT=t,!this.tracing||!(s>=0&&s<.5))this.acc=0,this.snap(e.head,!this.tracing),this.tracing=!0;else for(this.acc+=s;this.acc>=_s;this.acc-=_s)this.follow(e.head,_s);let o=Math.atan2(this.boundSize,Vl(dh(e.head,this.camPos)))*Vi*Rt.zoomAmountMultiplier;return{position:[...this.camPos],rotation:this.worldRot(),fov:o}}pan(e,t){let n=Xm(ps(-t,e,0),Rt.panSensitivity),[i,s]=WE(Lt(n,this.gapRot)),o=ps(i,s,0),r=XE(o);r>Rt.rotateAngleLimit&&(o=Xm(o,Rt.rotateAngleLimit/r)),this.gapRot=o}track(e,t){let n=Rt.trackSensitivity,i=[this.gapVec[0]-e*n,0,this.gapVec[2]-t*n],s=Vl(i);this.gapVec=s>Rt.moveRadiusLimit?[i[0]/s*Rt.moveRadiusLimit,0,i[2]/s*Rt.moveRadiusLimit]:i}zoom(e){this.boundSize=ch(this.boundSize-Rt.zoomSensitivity*e,...Rt.boundSizeRange)}},Qi={offset:[0,0,2.3],followSpeed:.25,bound:.3,fovSmooth:1,hiddenFov:60},Wl=class{pos=[0,0,0];vel=[0,0,0];fov=Qi.hiddenFov;fovVel=[0];acc=0;lastT=NaN;started=!1;step(e,t){let n=ps(0,180,0),i=t-this.lastT;if(this.lastT=t,!Km(e))return this.started?(this.fov=Qi.hiddenFov,{position:ga(this.pos,Qi.offset),rotation:n,fov:this.fov}):null;let s=()=>Math.atan2(Qi.bound,Vl(dh(e.head,ga(this.pos,Qi.offset))))*Vi*2;if(!this.started||!(i>=0&&i<.5))this.started=!0,this.pos=[...e.head],this.vel=[0,0,0],this.fov=s(),this.fovVel=[0],this.acc=0;else{for(this.acc+=i;this.acc>=_s;this.acc-=_s)ci(this.pos,this.vel,e.head,Qi.followSpeed,_s);let o=[this.fov];ci(o,this.fovVel,[s()],Qi.fovSmooth,i),this.fov=o[0]}return{position:ga(this.pos,Qi.offset),rotation:n,fov:this.fov}}},Xl=class{constructor(e,t,n){this.el=e;this.cam=t;this.changed=n;e.addEventListener("pointerdown",this.down),e.addEventListener("pointermove",this.move),e.addEventListener("pointerup",this.up),e.addEventListener("pointercancel",this.up),e.addEventListener("wheel",this.wheel,{passive:!1}),e.addEventListener("contextmenu",this.menu)}pointers=new Map;pinch=0;enabled=!1;dispose(){this.el.removeEventListener("pointerdown",this.down),this.el.removeEventListener("pointermove",this.move),this.el.removeEventListener("pointerup",this.up),this.el.removeEventListener("pointercancel",this.up),this.el.removeEventListener("wheel",this.wheel),this.el.removeEventListener("contextmenu",this.menu)}spread(){let[e,t]=[...this.pointers.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}down=e=>{this.enabled&&(this.el.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button}),this.pinch=this.spread())};move=e=>{let t=this.pointers.get(e.pointerId),n=this.cam();if(!this.enabled||!t||!n)return;let i=e.clientX-t.x,s=-(e.clientY-t.y);if(this.pointers.size>=2){n.track(i/this.pointers.size,s/this.pointers.size),t.x=e.clientX,t.y=e.clientY;let o=this.spread();n.zoom(o-this.pinch),this.pinch=o}else t.button===2?n.track(i,s):n.pan(i,s),t.x=e.clientX,t.y=e.clientY;this.changed()};up=e=>{this.pointers.delete(e.pointerId),this.pinch=this.spread()};wheel=e=>{let t=this.cam();if(!this.enabled||!t)return;e.preventDefault();let n=e.deltaMode===1?33:e.deltaMode===2?800:1;t.zoom(-e.deltaY*n),this.changed()};menu=e=>{this.enabled&&e.preventDefault()}};var qm={"01":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"02":{arena:{position:[0,.856,8.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,17],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"03":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"04":{arena:{position:[0,.856,8.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,17],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"06":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"07":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"09":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"10":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"11":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"12":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"13":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"14":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"15":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"16":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"18":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"19":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"21":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"22":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"23":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.54,11.23],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:1,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"24":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"25":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"26":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"27":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"28":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"29":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"30":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,42.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"31":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"32":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"33":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"34":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"35":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"36":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"37":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"38":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,13.5],euler:[-1.5,180,0],fov:65,fovRange:[50,70],moveRadiusLimit:1,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"39":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"40":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"41":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}}};function Ym(a){let e=a?.match(/(\d+)$/)?.[1];return e&&qm[e.padStart(2,"0")]||null}var hh=(a,e,t)=>Math.min(t,Math.max(e,a)),Ro=class{constructor(e){this.setting=e;let t=e.euler[1]*Math.PI/180;this.forward=[Math.sin(t),0,Math.cos(t)],this.right=[Math.cos(t),0,-Math.sin(t)],this.position=[...e.position],this.fov=e.fov}position;angle=[0,0];fov;forward;right;reset(){this.position=[...this.setting.position],this.angle=[0,0],this.fov=this.setting.fov}pan(e,t){let{panSensitivity:n,rotateAngleLimit:i}=this.setting;this.angle=[hh(this.angle[0]-t*n,-i,i),hh(this.angle[1]+e*n,-i,i)]}track(e,t){let{trackSensitivity:n,moveRadiusLimit:i,position:s}=this.setting,o=[0,1,2].map(u=>this.position[u]+(this.right[u]*e+this.forward[u]*t)*n-s[u]),r=Math.hypot(o[0],o[1],o[2]),l=r>i?i/r:1;this.position=[s[0]+o[0]*l,s[1]+o[1]*l,s[2]+o[2]*l]}zoom(e){this.fov=hh(this.fov-e/this.setting.zoomSensitivity,...this.setting.fovRange)}pose(){let[e,t,n]=this.setting.euler;return{position:this.position,rotation:xa([e+this.angle[0],t+this.angle[1],n]),fov:this.fov}}};function qE(a){let e=Object.keys(a.rest),t=new Map(e.map((o,r)=>[o,r])),n=e.map(o=>o?t.get(o.includes("/")?o.slice(0,o.lastIndexOf("/")):"")??0:-1),i=e.map(o=>{let r=a.rest[o];return{p:[r[0],r[1],r[2]],q:[r[3],r[4],r[5],r[6]]}}),s=a.rest[""];return{cam:a,paths:e,parents:n,rest:i,index:t,camNode:Math.max(0,e.findIndex(o=>o.endsWith("/Cam"))),rootQ:Lt([a.parent[3],a.parent[4],a.parent[5],a.parent[6]],[s[3],s[4],s[5],s[6]])}}function fh(a,e,t,n){let i=a.length/e;if(i<=1){for(let u=0;u<e;u++)n[u]=a[u];return n}let s=Math.min(Math.max(t,0),i-1),o=Math.floor(s),r=Math.min(o+1,i-1),l=s-o;for(let u=0;u<e;u++)n[u]=a[o*e+u]+(a[r*e+u]-a[o*e+u])*l;return n}function YE(a,e){let t=null;for(let n of a)if(n.start<=e)t=n;else break;return t??a[0]??null}var ph=(a,e)=>[a[0]+e[0],a[1]+e[1],a[2]+e[2]],Jm=(a,e)=>[a[0]-e[0],a[1]-e[1],a[2]-e[2]],jm=(a,e,t)=>[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t,a[2]+(e[2]-a[2])*t];function Zm(a,e){let t=YE(a.cam.clips,e),n=t?((Math.min(e,t.end)-t.start)*t.scale+t.clipIn-t.t0)*t.rate:0,i=[0,0,0],s=[0],o=a.paths.length,r=new Array(o),l=new Array(o),u=a.cam.fov;for(let c=0;c<o;c++){let d=a.rest[c].p,h=a.rest[c].q;if(t&&c>0){let p=a.paths[c],A=t.channels[`${p}/p`];A&&(d=fh(A,3,n,i).slice(0,3));let m=t.channels[`${p}/e`];m&&(h=xa(fh(m,3,n,i)));let _=t.channels[`${p}/fov`];_&&(u=fh(_,1,n,s)[0])}let f=a.parents[c];f<0?(r[c]=[0,0,0],l[c]=[0,0,0,1]):(r[c]=ph(r[f],Qt(l[f],d)),l[c]=Lt(l[f],h))}return{p:r,q:l,fov:u}}var JE=new Ae,Io=new Je,ms=new C,$m=new C,As=new C,jE=new C(0,1,0);function ZE(a){return As.set(a[0],a[1],a[2]),As.lengthSq()<1e-10?[0,0,0,1]:(As.normalize(),ms.crossVectors(jE,As),ms.lengthSq()<1e-12&&ms.set(1,0,0),ms.normalize(),$m.crossVectors(As,ms),Io.setFromRotationMatrix(JE.makeBasis(ms,$m,As)),[Io.x,Io.y,Io.z,Io.w])}var $E=a=>a*a*(3-2*a),Kl=class{constructor(e,t){this.liveBase=e;this.onLoad=t}pending=new Map;ready=new Map;trackers=[];lastKey="";lastT=NaN;load(e){this.ready.has(e)||this.pending.has(e)||this.pending.set(e,fetch(`${this.liveBase}/camera/${e}.json`).then(async t=>{if(t.status===404){this.ready.set(e,null);return}if(!t.ok)throw new Error(`HTTP ${t.status}`);let n=await t.json(),i=new Map(Object.entries(n.cameras).map(([s,o])=>[s,qE(o)]));this.ready.set(e,{json:n,rigs:i}),this.onLoad()}).catch(()=>new Promise(t=>setTimeout(t,3e3))).finally(()=>this.pending.delete(e)))}keep(e,t){for(let n of[...this.ready.keys()])n!==e&&n!==t&&this.ready.get(n)&&this.ready.delete(n);t&&this.load(t)}pose(e,t,n){let i=this.ready.get(e);if(!i)return this.load(e),null;let{json:s}=i,o=t-this.lastT;(e!==this.lastKey||!(o>=0&&o<.25))&&(this.trackers=[]),this.lastKey=e,this.lastT=t;let r=null,l=null,u=null;for(let f of s.active){if(f.start>t)break;u=f,t<f.end&&(r?l||(l=f):r=f)}if(r??=u,!r)return null;let c=l?1-$E(Math.min(1,Math.max(0,(t-l.start)/Math.max(1e-6,r.end-l.start)))):1,d=this.track(r,n,o),h=l?this.track(l,n,o):null;return this.trackers=this.trackers.filter(f=>f.clip===r||f.clip===l),l&&h&&l.camera===r.camera&&r.mode===0&&l.mode===0?this.build(i,r,t,jm(h,d,c),null):l&&h&&l.camera===r.camera&&r.mode===1&&l.mode===1&&r.aim===l.aim&&r.aimRoot===l.aimRoot?this.build(i,r,t,d,jm(h,d,c)):l&&h&&c<.5?this.build(i,l,t,h,l.mode===1?h:null):this.build(i,r,t,d,r.mode===1?d:null)}track(e,t,n){let{target:i,complete:s}=this.target(e,t),o=this.trackers.find(r=>r.clip===e);return o?s?e.update&&ci(o.pos,o.vel,i,e.smooth,n):(o.pos=[...i],o.vel=[0,0,0]):(o={clip:e,pos:[...i],vel:[0,0,0]},this.trackers.push(o)),o.pos}target(e,t){let n=e.complex?e.points:[],i=[0,0,0],s=!0;if(n.length===1){let o=t(n[0][0],n[0][1]);o?i=[...o]:s=!1}else if(n.length>1){let o=0,r=[0,0,0];for(let[l,u,c]of n){let d=t(l,u);if(!d){s=!1;continue}o+=c;for(let h=0;h<3;h++)r[h]+=d[h]*c}o>0&&(i=[r[0]/o,r[1]/o,r[2]/o])}return e.ignoreHeight&&(i[1]=0),{target:i,complete:s}}node(e,t){for(let[n,i]of e.rigs){if(t!==n&&!t.startsWith(`${n}/`))continue;let s=i.index.get(t.slice(n.length+1));if(s!==void 0)return{rig:i,i:s}}return null}build(e,t,n,i,s){let o=e.rigs.get(t.camera);if(!o)return null;let r=Zm(o,n),l=Qt(o.rootQ,r.p[o.camNode]);if(!s)return{position:ph(i,l),rotation:Lt(o.rootQ,r.q[o.camNode]),fov:r.fov};let u=s,c=this.node(e,t.aimRoot),d=this.node(e,t.aim);if(c&&d&&c.rig===d.rig){let h=c.rig===o?r:Zm(c.rig,n);u=ph(s,Qt(c.rig.rootQ,Jm(h.p[d.i],h.p[c.i])))}return{position:l,rotation:ZE(Jm(u,l)),fov:r.fov}}};var eb=`
attribute float aSize;
attribute float aFrame;
attribute vec3 aColor;
varying float vFrame;
varying vec3 vColor;
uniform float uScale;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(-mv.z, 0.01); // world-size billboards
  vFrame = aFrame;
  vColor = aColor;
}`,tb=`
uniform sampler2D uTex;
uniform vec2 uTiles;
uniform bool uTextured;
varying float vFrame;
varying vec3 vColor;
void main() {
  vec2 pc = gl_PointCoord; // y down, like the sheet's rows
  if (uTextured) {
    vec2 tile = vec2(mod(vFrame, uTiles.x), floor(vFrame / uTiles.x));
    vec4 t = texture2D(uTex, vec2((tile.x + pc.x) / uTiles.x, 1.0 - (tile.y + pc.y) / uTiles.y));
    gl_FragColor = vec4(t.rgb * vColor, t.a);
  } else {
    vec2 d = pc - 0.5;
    float r = dot(d, d) * 4.0;
    if (r > 1.0) discard;
    gl_FragColor = vec4(vColor, 1.0 - r);
  }
}`;function e0(a,e,t){let n=0;for(;n<a.length-2&&a[n+1][0]<=e;)n++;let i=a[n],s=a[Math.min(n+1,a.length-1)],o=s[0]>i[0]?Math.min(1,Math.max(0,(e-i[0])/(s[0]-i[0]))):0;for(let r=1;r<i.length;r++)t[r-1]=i[r]+(s[r]-i[r])*o;return t}var Yl=class{points;max;p;geom=new St;pos;size;frame;color;start;age;life;tmp=[0,0,0];samples=null;debt=0;constructor(e,t,n){this.max=e,this.p=t,this.pos=new Float32Array(e*3),this.size=new Float32Array(e),this.frame=new Float32Array(e),this.color=new Float32Array(e*3),this.start=new Float32Array(e*3),this.age=new Float32Array(e).fill(1/0),this.life=new Float32Array(e).fill(1),this.geom.setAttribute("position",new ut(this.pos,3)),this.geom.setAttribute("aSize",new ut(this.size,1)),this.geom.setAttribute("aFrame",new ut(this.frame,1)),this.geom.setAttribute("aColor",new ut(this.color,3)),this.points=new ss(this.geom,n),this.points.matrixAutoUpdate=!1,this.points.frustumCulled=!1}setSamples(e,t){this.samples=e,this.points.matrix.copy(t),this.points.matrixWorldNeedsUpdate=!0}step(e){let{lifetime:t,size:n,colors:i,rate:s,colorOverLifetime:o,sheet:r}=this.p,l=r?r.tiles[0]*r.tiles[1]:1;this.samples&&(this.debt+=s*e);for(let u=0;u<this.max;u++){if(this.age[u]+=e,this.age[u]>=this.life[u]&&this.samples&&this.debt>=1){this.debt-=1;let h=Math.floor(Math.random()*(this.samples.length/3))*3;this.pos.set([this.samples[h],this.samples[h+1],this.samples[h+2]],u*3),this.age[u]=0,this.life[u]=t[0]+Math.random()*(t[1]-t[0]),this.size[u]=n[0]+Math.random()*(n[1]-n[0]);let f=Math.random();for(let p=0;p<3;p++)this.start[u*3+p]=i[0][p]+(i[1][p]-i[0][p])*f}let c=this.age[u]/this.life[u],d=c>=1?this.tmp.fill(0):o?e0(o,c,this.tmp):this.tmp.fill(Math.sin(Math.PI*c));for(let h=0;h<3;h++)this.color[u*3+h]=this.start[u*3+h]*d[h];r&&c<1&&(this.frame[u]=Math.floor(e0(r.frameOverTime,c,this.tmp)[0]*r.cycles*l)%l)}this.debt=Math.min(this.debt,this.max);for(let u of["position","aSize","aFrame","aColor"])this.geom.getAttribute(u).needsUpdate=!0}dispose(){this.geom.dispose()}},Bo=a=>new Ae().fromArray(a),Jl=class{group=new Zt;material;clocks=[];trains=[];lastWall=NaN;constructor(e,t,n,i){this.group.name="timedAssets";let s=e.clocks[0]?.particles.sheet;this.material=new He({vertexShader:eb,fragmentShader:tb,transparent:!0,depthWrite:!1,blending:Si,uniforms:{uScale:{value:n.getSize(new he).y},uTex:{value:i},uTiles:{value:new he(...s?.tiles??[1,1])},uTextured:{value:!!i}}});for(let o of e.clocks){let r=o.roots.map(()=>new Yl(o.particles.max,o.particles,this.material));for(let u of r)this.group.add(u.points);let l=null;o.colon&&(l=new Yl(o.colon.max,o.particles,this.material),l.setSamples(o.colon.points,Bo(o.colon.matrix)),this.group.add(l.points)),this.clocks.push({json:o,slots:r,roots:o.roots.map(Bo),colon:l,shown:""})}for(let o of e.triggers){let r=t?.scene.getObjectByName(Ze.sanitizeNodeName(o.node));if(!r)continue;let l=new Zt;l.matrixAutoUpdate=!1,l.matrix.copy(Bo(o.parent));let u=r.clone();u.matrixAutoUpdate=!1,u.visible=!1,l.add(u),this.group.add(l),this.trains.push({json:o,obj:u,rest:Bo(o.rest)})}}resize(e,t){this.material.uniforms.uScale.value=e/(2*Math.tan(t*Math.PI/360))}update(e,t){for(let n of this.clocks){let i=Math.floor(e/60),s=Math.floor(i/60)%24,o=n.json.use24Hour?s:s%12,r=i%60,l=`${o}:${r}`;l!==n.shown&&(n.shown=l,[o>=10?Math.floor(o/10):null,o%10,Math.floor(r/10),r%10].forEach((c,d)=>{let h=c===null?null:n.json.digits[String(c)];n.slots[d].setSamples(h?h.points:null,h?n.roots[d].clone().multiply(Bo(h.matrix)):n.roots[d])}));for(let u of n.slots)u.step(t);n.colon?.step(t)}for(let n of this.trains){let{times:i,duration:s,curve:o}=n.json,r=i.find(p=>e>=p&&e<p+s);if(n.obj.visible=r!==void 0,r===void 0)continue;let l=e-r,u=o.times,c=0;for(;c<u.length-2&&u[c+1]<=l;)c++;let d=Math.min(1,Math.max(0,(l-u[c])/Math.max(1e-6,u[c+1]-u[c]))),h=o.position[c],f=o.position[c+1]??h;n.obj.matrix.copy(n.rest).setPosition(h[0]+(f[0]-h[0])*d,h[1]+(f[1]-h[1])*d,h[2]+(f[2]-h[2])*d),n.obj.matrixWorldNeedsUpdate=!0}this.lastWall=e}get animating(){return this.clocks.length>0&&Number.isFinite(this.lastWall)}dispose(){for(let e of this.clocks){for(let t of e.slots)t.dispose();e.colon?.dispose()}this.material.uniforms.uTex.value?.dispose(),this.material.dispose()}};function t0(a,e){return(((a.epochMsAtVideo0+e*1e3)/1e3+a.utcOffsetMinutes*60)%86400+86400)%86400}var jl={1021:"#68be8d",1022:"#ba2636",1023:"#e5a1c3",1031:"#f8b500",1032:"#5383c3",1033:"#e7609e",1041:"#a2d7dd",1042:"#fad764",1043:"#9d8de2",1051:"#1ebecd",1052:"#f08a5d",9012:"#ff9300",9013:"#cfed7d"},nb={1021:"Kozue",1022:"Tsuzuri",1023:"Megumi",1031:"Kaho",1032:"Sayaka",1033:"Rurino",1041:"Ginko",1042:"Kosuzu",1043:"Hime",1051:"Izumi",1052:"Ceras"},JS={...nb,9012:"Maika",9013:"Aoi"};var ib=`
attribute vec3 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,ab=`
precision highp float;
uniform sampler2D map;
varying vec2 vUv;
void main() {
  gl_FragColor = texture2D(map, vUv);
}`,Zl=class{constructor(e){this.renderer=e;this.quad.frustumCulled=!1,this.scene.add(this.quad)}scene=new ns;camera=new kn(-1,1,1,-1,0,1);material=new Br({vertexShader:ib,fragmentShader:ab,uniforms:{map:{value:null}},depthTest:!1,depthWrite:!1});quad=new lt(new wi(2,2),this.material);cap(e,t){let n=e.image,i=n?.width??0,s=n?.height??0;if(!t||!i||!s||Math.max(i,s)<=t||e.isCompressedTexture||e.mipmaps?.length)return e;let o=t/Math.max(i,s),r=Math.max(1,Math.round(i*o)),l=Math.max(1,Math.round(s*o)),u=e.colorSpace;e.colorSpace=Ye;let c=new qt(r,l,{depthBuffer:!1,generateMipmaps:!1}),d=new Uint8ClampedArray(r*l*4),h=this.renderer.getRenderTarget();return this.material.uniforms.map.value=e,this.renderer.setRenderTarget(c),this.renderer.render(this.scene,this.camera),this.renderer.readRenderTargetPixels(c,0,0,r,l,d),this.renderer.setRenderTarget(h),this.material.uniforms.map.value=null,c.dispose(),e.dispose(),typeof ImageBitmap<"u"&&e.image instanceof ImageBitmap&&e.image.close(),e.image=new ImageData(d,r,l),e.flipY=!1,e.colorSpace=u,e.needsUpdate=!0,e}dispose(){this.quad.geometry.dispose(),this.material.dispose()}};function $l(a){let e=[];for(let n of Object.values(a))n instanceof wt&&e.push(n);let t=a.uniforms;if(t)for(let n of Object.values(t))n?.value instanceof wt&&e.push(n.value);return e}function n0(a){let e=0;for(let t of a){let n=t.mipmaps;if(n?.length&&n[0]?.data){for(let o of n)e+=o.data.byteLength;continue}let i=t.image,s=t.generateMipmaps&&t.minFilter!==At&&t.minFilter!==pt;e+=(i?.width??0)*(i?.height??0)*4*(s?4/3:1)}return e}var rT=String(Te.VITE_ASSET_BASE_URL??"").replace(/\/+$/,""),lT=String(Te.BASE_URL||"/").replace(/\/?$/,"/"),uT=String(Te.VITE_REMOTE_ASSET_PREFIXES??"").split(",").map(a=>a.trim()).filter(Boolean);var i0="hasu-reader.devKey";function o0(a=!1){if(!(typeof window>"u"))try{let e=new URL(window.location.href),t=new URLSearchParams(e.hash.replace(/^#/,"")),n=t.get("devKey")??e.searchParams.get("devKey");if(n===null)return;if(n===""||n==="clear"||n==="off"?localStorage.removeItem(i0):localStorage.setItem(i0,n.trim()),e.searchParams.delete("devKey"),t.has("devKey")){t.delete("devKey");let i=t.toString();e.hash=i?`#${i}`:""}window.history.replaceState(null,"",e.toString()),a&&window.location.reload()}catch{}}o0(!1);typeof window<"u"&&window.addEventListener("hashchange",()=>o0(!0));var a0="hasu-reader.refreshAssets",s0="refreshAssets",cT=(()=>{if(typeof window>"u")return!1;let a=!1;try{a=sessionStorage.getItem(a0)==="1",sessionStorage.removeItem(a0)}catch{}try{let e=new URL(window.location.href);e.searchParams.has(s0)&&(a=!0,e.searchParams.delete(s0),window.history.replaceState(null,"",e.toString()))}catch{}return a})();var u0=(a,e)=>e&&e!==a?`${a}+${e}`:a,Gi=a=>a.split("+")[0],_h=a=>a.split("+")[1]??a,r0="3d_costume_";function xs(a){return Number(a.slice(r0.length+4,r0.length+8))}var sb=[1021,1022,1023,1031,1032,1033,1041,1042,1043,1051,1052,9012,9013];var mT=new RegExp(`^(\\d)(\\d\\d)([a-${String.fromCharCode(96+sb.length)}])(\\d{1,2})$`);function l0(a){return a.replace(/^expression_/,"").replace(/laught/g,"laugh").split("-").filter(e=>e&&!/^\d+$/.test(e)).sort()}var ob=(a,e)=>a.length===e.length&&a.every((t,n)=>t===e[n]);function rb(a){let e=[];for(let n=(1<<a.length)-1;n>0;n--)e.push(a.filter((i,s)=>n&1<<s));let t=n=>n.includes("close")?0:1;return e.sort((n,i)=>i.length-n.length||t(n)-t(i))}var lb={laugh:["happy","smile"],happy:["laugh","smile"],sad:["painful"],painful:["sad"],surprised:["surprise"],surprise:["surprised"]};function ub(a){let e=[a];return a.forEach((t,n)=>{for(let i of lb[t]??[])e.push(a.map((s,o)=>o===n?i:s).sort())}),e}function c0(a,e){let t=new Int16Array(Math.max(0,...a.expressions.map(l=>l.index+1))),n=e.expressions.filter(l=>l.enable&&e.face[l.key]).map(l=>({e:l,ws:l0(l.key)})),i=l=>l.normalize("NFKC").replace(/(\d+|[AB])$/,""),s=l=>n.find(u=>ob(u.ws,l)),o=l=>n.filter(u=>l.every(c=>u.ws.includes(c))&&(l.includes("close")||!u.ws.includes("close"))).sort((u,c)=>u.ws.length-c.ws.length)[0],r=l=>l&&s(["close","normal"])||s(["normal"])||n[0];for(let l of a.expressions){let u=l.enable?l.key:Od[a.character]?.[l.index]??"expression_normal",c=a.expressions.find(p=>p.enable&&p.key===u)??{...l,key:u,label:""},d=l0(c.key),f=n.find(p=>p.e.key===c.key)??(c.label?n.find(p=>i(p.e.label)===i(c.label)):void 0)??ub(d).map(p=>s(p)??o(p)).find(Boolean)??rb(d).map(s).find(Boolean)??r(d.includes("close"));t[l.index]=f?f.e.index:0}return t}function cb(a){let e=a.parser.json,t=a.parser.associations,n=r=>{let l=t.get(r);return l?.nodes!==void 0?e.nodes[l.nodes].name??"":null},i=r=>r.isMesh?[r.material]:r.children.filter(l=>l.isMesh&&n(l)===null).map(l=>l.material),s=new Map,o=(r,l)=>{for(let u of r.children){let c=n(u);if(c===null)continue;let d=l?`${l}/${c}`:c,h=i(u);u.userData.renderer?s.set(u.userData.renderer,h):h.length&&s.set(d,h),o(u,d)}};for(let r of a.scene.children)o(r,"");return s}var db=3e4,mh=15,hb=()=>typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,fb=5e3,pb=512,tu=a=>Array.isArray(a)?a:a?[a]:[];function _b(a,e){let t=new Set,n=i=>{for(let s of tu(i))for(let o of $l(s))t.add(o)};a.traverse(i=>n(i.isMesh?i.material:null));for(let i of e)n(i.costume),n(i.plain);return n0(t)}var mb=20,Ab=.25,xb=new he,gb=.4,vb=60,yb=.15,d0=new Ci,Eb=new Ae,eu=new yt,Do=new C,bb=new Mt,Sb=new Ae;function g0(a){let e=Ze.sanitizeNodeName,t=a.nodes[a.hips].name.slice(0,3),n={},i=[["spine03","UpperChest","Spine_03"],["neck","Neck","Neck"],["head","Head","Head"],["leftEye","LeftEye","LEye"],["rightEye","RightEye","REye"]];for(let[s,o,r]of i){let l=a.bones[o]??(o==="UpperChest"?a.bones.Chest:void 0);l!==void 0&&(n[s]=[e(`${t}_${r}`),e(a.nodes[l].name)])}return n}function Tb(a,e){let t=g0(e),n=t.spine03;if(!n||!a.getObjectByName(n[0])||!a.getObjectByName(n[1]))return null;let i=bl(a,t);return i?{copy:i,pairs:t}:null}var h0=["_MainLightPosition","_MainLightColor","unity_SHAr","unity_SHAg","unity_SHAb"];function f0(a){return a.flatMap(e=>[{mesh:e.mesh,src:e.exported,array:e.array},...e.outline?[{mesh:e.outline,src:[],array:!1}]:[]])}var p0=/^(Face|Eye|Brow|EyeHi|EyeShadow|EyeLens)/i,Lo=32,Mb=[0,1,2,3,4].map(()=>new C),_0=new C,m0=new Je,Cb=new C,wb=new C(1,1,1),Rb=new Ae,Ib=new Ae,A0=new Ae().makeScale(-1,1,1),x0=/^(EyeLens|EyeShadow)$/,Bb=[100,0,0],nu=class{constructor(e,t,n,i,s){this.container=e;this.store=t;this.index=n;this.assetBase=i;this.liveBase=s;let o=Ym(n.stage);this.fixedCams=o?{arena:new Ro(o.arena),stand:new Ro(o.stand)}:null,this.lips=new sl(s,n.chunkSeconds),this.subs=new rl(s,n.chunkSeconds),fetch(`${s}/expressions.json`).then(u=>u.ok?u.json():{}).then(u=>{this.expressions=u,this.invalidate()}).catch(()=>{}),fetch(`${s}/items.json`).then(u=>u.ok?u.json():null).then(u=>{u&&(this.items=u.members),this.invalidate()}).catch(()=>{}),n.timelineCameras?.length&&(this.timelineCams=new Kl(s,()=>this.invalidate())),n.camera&&fetch(`${s}/camera.json`).then(u=>u.ok?u.json():null).then(u=>{this.cameraTrack=u,this.invalidate()}).catch(()=>{}),fetch(`${i}/item/items.json`).then(u=>u.ok?u.json():null).then(u=>{u&&(this.itemTable=u.items),this.invalidate()}).catch(()=>{}),this.renderer=new yr({antialias:!0,stencil:!0}),eh(),this.renderer.setPixelRatio(this.pixelRatio()),this.renderer.outputColorSpace=Xe,this.loader.setKTX2Loader(this.ktx2.detectSupport(this.renderer)),this.useAstc=this.renderer.extensions.has("WEBGL_compressed_texture_astc"),this.bloomSupported=Aa.supported(this.renderer),this.mirrorCamera.matrixAutoUpdate=!1,this.mirrorCamera.matrixWorldAutoUpdate=!1,e.appendChild(this.renderer.domElement),this.renderer.domElement.style.display="block",this.controls=new Yr(this.camera,this.renderer.domElement),this.idolInput=new Xl(this.renderer.domElement,()=>this.lent?null:this.fanCamActive?this.idolCam:this.fixedView?this.fixedCams?.[this.fixedView]??null:null,()=>this.invalidate()),this.controls.enableDamping=!0,this.controls.target.set(0,1,0),this.controls.addEventListener("change",()=>this.invalidate()),this.controls.addEventListener("start",()=>this.cameraTouched=!0),this.scene.background=new pe("#10131b"),this.scene.add(new Lr("#ffffff","#2a2f3d",1.4));let r=new ls("#ffffff",1.6);r.position.set(3,8,6),this.scene.add(r),this.floor=new lt(new Ir(14,64),new bt({color:"#1b2030"})),this.floor.rotation.x=-Math.PI/2,this.scene.add(this.floor),this.grid=new Fr(28,28,"#3a4258","#262c3c"),this.grid.material.transparent=!0,this.grid.material.opacity=.6,this.scene.add(this.grid);let l=new Uint8Array([90,90,90,255,255,255,255,255]);this.gradient=new Nt(l,2,1,_t),this.gradient.magFilter=At,this.gradient.minFilter=At,this.gradient.needsUpdate=!0;for(let u of n.members){let c=new pe(jl[u.characterId]??"#ffffff"),d=new ca(new St,new Ri({color:c,depthTest:!1,transparent:!0}));d.renderOrder=1e3,this.scene.add(d);let h=u.footShadow?new kl:null;h&&this.scene.add(h.mesh);let f=u.costumes.map(p=>({...p,root:p.root??Bb,rootRotation:p.rootRotation??[0,0,0,1]}));this.members.set(u.characterId,{cid:u.characterId,name:u.name,costumes:f,worn:f,source:u.characterId,visibility:u.visibility??[],onStage:!0,rigs:new Map,ready:new Map,failed:new Set,active:null,skeleton:d,hips:new C,facing:new C(0,0,1),visible:!0,present:!1,drawn:!1,pose:null,bounds:new Mt(new C,0),height:0,heldItems:new Set,shadow:h,shadowChanges:u.footShadow})}this.resize(),this.setCamera("front")}renderer;scene=new ns;camera=new Bt(Lo,1,.05,200);controls;members=new Map;follow=null;fanCamActive=!1;idolCam=new Gl;fixedCams;fixedView=null;idolInput;targetCams=new Map;plain=!1;audience=new C(0,0,1);mirror=!1;time=0;loader=new Gr;ktx2=new ui;lips;subs;subBones=!0;expressions={};movingLights="full";faces="all";cullMembers=!1;culled={members:0,outlines:0};resolution=1;muscles=new Float32Array(Hn);aheadPos=[0,0,0];aheadRoot=[0,0,0];gradient;floor;grid;venue=null;venueRequested=!1;venueMeshes=[];venueSources=new WeakMap;venueBatched={batched:0,batches:0};venueClock={value:0};realtimeProbes=[];probesDirty=!1;probesRenderedAt=0;probesCapturedAt=NaN;venueHidden={};venuePaths=new Map;venueProbes=[];lighting=null;avatarWriter=new vl;dmx=null;dmxRender=null;dmxViewport=new de;venueSettled=!1;showStage=!1;disposed=!1;lastFrame=performance.now();dirty=!0;drawnT=NaN;drawnKey="";mirrorCamera=new Bt;bloom=!0;venueBloom=!0;bloomSupported;bloomPass=null;items={};itemTable={};timed=null;onAir=!1;cameraTrack=null;timelineCams=null;boneCache=new Map;lookAtEnv={bone:(e,t,n)=>this.boneWorldAt(e,t,n),node:e=>this.dmxRender?.nodePose(e)??null};aimMuscles=new Float32Array(Hn);roomBox=null;lastPreset="front";cameraTouched=!1;roomProps=[];itemHolders=new Map;avatars=new Map;faceJsons=new Map;humanScales=new Map;faceReady=new Map;slotPos=[0,0,0];lowMemory=hb();lastRigSweep=0;freedRigs=0;textureCap=this.lowMemory?pb:0;useAstc;capper=null;dispose(){for(let e of this.realtimeProbes)e.dispose();this.realtimeProbes=[],this.idolInput.dispose(),this.disposed=!0,this.controls.dispose(),this.bloomPass?.dispose(),this.capper?.dispose(),this.ktx2.dispose();for(let e of this.members.values())e.shadow?.dispose();this.timed?.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}pixelRatio(){return Math.min(window.devicePixelRatio,2)*this.resolution}setResolution(e){e!==this.resolution&&(this.resolution=e,this.renderer.setPixelRatio(this.pixelRatio()),this.resize())}resize(){if(this.lent)return;let e=this.container.clientWidth||1,t=this.container.clientHeight||1;this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.layout(),!this.disposed&&this.time&&this.render(),this.invalidate()}layout(){let{x:e,y:t}=this.renderer.getSize(new he);return this.camera.aspect=Math.max(1,e)/Math.max(1,t),this.camera.updateProjectionMatrix(),{w:e,h:t}}render(){let{w:e,h:t}=this.layout(),n=this.bloom&&this.venueBloom&&this.bloomSupported&&!!this.venue?.visible;!n&&this.bloomPass&&(this.bloomPass.dispose(),this.bloomPass=null);let i=s=>{if(!n)return this.renderer.render(this.scene,s);this.bloomPass??=new Aa(Aa.samples(this.renderer)),this.bloomPass.render(this.renderer,this.scene,s,e,t)};this.culled={members:0,outlines:0},this.camera.updateMatrixWorld(),this.renderer.setViewport(0,0,e,t),this.prepareView(this.camera),this.dmxViewport.set(0,0,e,t),this.scene.matrixWorldAutoUpdate=!1;try{if(!this.mirror){this.updateWorld(),this.venue?.visible&&this.dmxRender?.beforeRender(this.renderer,this.scene,this.camera,this.dmxViewport),i(this.camera);return}let s=this.mirrorCamera;s.fov=this.camera.fov,s.near=this.camera.near,s.far=this.camera.far,s.aspect=this.camera.aspect,s.updateProjectionMatrix(),s.matrixWorld.copy(A0).multiply(this.camera.matrixWorld).multiply(A0),s.matrixWorldInverse.copy(s.matrixWorld).invert();let o=rn._MainLightPosition.value;o.x=-o.x,this.scene.scale.x=-1;try{this.updateWorld(),this.venue?.visible&&this.dmxRender?.beforeRender(this.renderer,this.scene,s,this.dmxViewport),i(s)}finally{this.scene.scale.x=1,o.x=-o.x,this.updateWorld()}}finally{this.scene.matrixWorldAutoUpdate=!0}}updateWorld(){this.scene.matrixWorldAutoUpdate=!0,this.scene.updateMatrixWorld(),this.scene.matrixWorldAutoUpdate=!1}prepareView(e){let t=this.cullMembers;t&&d0.setFromProjectionMatrix(Eb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let n=this.culled;for(let i of this.members.values()){let s=i.active?.model;if(!s||!i.drawn)continue;let o=!t||!i.active.warm||i.bounds.radius<=0||d0.intersectsSphere(i.bounds);o||n.members++,s.visible=o,s.visible&&(i.active.warm=!0);let r=t&&s.visible&&i.bounds.radius>0&&this.pxTall(i.height,i.bounds.center,e)<vb;r&&n.outlines++;for(let l of i.active.looks)l.outline&&(l.outline.visible=(l.outlineOn??!0)&&!r)}}fanCam(e){e!==null&&this.fixedView&&(this.fixedView=null),this.follow=e,this.fanCamActive=e!==null,this.idolCam.reset(),this.idolInput.enabled=this.fanCamActive||this.fixedView!==null,this.controls.enabled=!this.fanCamActive&&!this.onAir&&!this.fixedView,this.fanCamActive||(this.camera.fov=Lo,this.camera.up.set(0,1,0),this.camera.updateProjectionMatrix(),this.setCamera(this.lastPreset)),this.invalidate()}focusTarget(e){let t=this.members.get(e),n=this.boneWorld(e,10);return t?.present&&n?{head:n,hips:[-t.hips.x,t.hips.y,t.hips.z]}:null}get fixedViews(){return this.fixedCams?["arena","stand"]:[]}setFixedView(e){e&&!this.fixedCams||(e&&(this.onAir&&this.setOnAir(!1),this.fanCamActive&&(this.fanCamActive=!1,this.follow=null),this.fixedCams[e].reset()),this.fixedView=e,this.idolInput.enabled=e!==null||this.fanCamActive,this.controls.enabled=!e&&!this.fanCamActive&&!this.onAir,e||(this.camera.fov=Lo,this.camera.up.set(0,1,0),this.camera.updateProjectionMatrix(),this.setCamera(this.lastPreset)),this.invalidate())}setCamera(e){this.fixedView&&(this.fixedView=null,this.idolInput.enabled=this.fanCamActive,this.controls.enabled=!this.fanCamActive&&!this.onAir,this.camera.fov=Lo,this.camera.up.set(0,1,0),this.camera.updateProjectionMatrix()),this.onAir&&this.setOnAir(!1),this.lastPreset=e,this.cameraTouched=!1;let t=new C(0,1,0),n=this.audience.clone().setY(0).normalize(),i=new C().crossVectors(new C(0,1,0),n),s={front:n.clone().multiplyScalar(12).add(new C(0,1.4,0)),back:n.clone().multiplyScalar(-12).add(new C(0,1.8,0)),left:i.clone().multiplyScalar(-11).add(new C(0,1.4,0)),right:i.clone().multiplyScalar(11).add(new C(0,1.4,0)),top:n.clone().multiplyScalar(.01).add(new C(0,16,0))}[e];if(this.follow!==null){let l=this.members.get(this.follow);l&&(t.set(l.hips.x,1,l.hips.z),s.multiplyScalar(.45).add(new C(l.hips.x,.3,l.hips.z)))}let o=this.showStage&&this.venue?this.roomBox:null,r=this.index.cameras?.[0];if(o&&r&&e==="front"&&this.follow===null){let[l,u]=r.euler.map(fn.degToRad),c=Sn([Math.sin(u)*Math.cos(l),-Math.sin(l),Math.cos(u)*Math.cos(l)]);s.fromArray(Sn(r.position)),t.copy(s).addScaledVector(new C(...c),Math.max(1,Math.abs(s.z)))}else if(o){let l=s.clone().sub(t),u=1;for(let c of["x","y","z"]){let d=l[c]>0?o.max[c]-.3-t[c]:o.min[c]+.3-t[c];Math.abs(l[c])>1e-6&&l[c]*d>=0&&(u=Math.min(u,d/l[c]))}s.copy(t).addScaledVector(l,Math.max(.01,u))}this.camera.position.copy(s),this.controls.target.copy(t),this.controls.update()}visibleAt(e,t){let n=!0;for(let i of e.visibility){if(i.t>t)break;n=i.visible}return n}onStageMembers(){return new Set([...this.members.values()].filter(e=>e.onStage).map(e=>e.cid))}stageRoot(e,t,n,i,s){let o=this.humanScales.get(Gi(t.costume))??1,r=this.entryAt(e.costumes,n)?.costume,l=o;if(r&&r!==Gi(t.costume)){let h=this.humanScales.get(r);if(h===void 0)return null;l=h}let u=i[0],c=i[2];if(e.source!==e.cid){if(!this.store.samplePosition(e.cid,n,this.slotPos))return null;u=this.slotPos[0],c=this.slotPos[2]}let d=Qt(t.rootRotation,[u*l,i[1]*o,c*l]);for(let h=0;h<3;h++)s[h]=t.root[h]+d[h];return s}stageRotation(e,t){return Lt(e.rootRotation,t)}positionAt(e,t,n){let i=this.members.get(e),s=i&&this.members.get(i.source),o=i&&s&&this.visibleAt(i,t)&&this.visibleAt(s,t)?this.costumeEntryAt(i,t):null;if(!o||!this.humanScales.has(Gi(o.costume))||!this.store.samplePosition(i.source,t,this.aheadPos))return!1;let r=this.stageRoot(i,o,t,this.aheadPos,this.aheadRoot);return r?(n.set(-r[0],r[1],r[2]),!0):!1}entryAt(e,t){let n=null;for(let i of e)t>=i.from-.5&&(n=i);return n??e[0]??null}costumeEntryAt(e,t){let n=this.entryAt(e.worn,t);return n&&e.worn!==e.costumes&&e.failed.has(n.costume)?this.entryAt(e.costumes,t):n}setCast(e){for(let t of this.members.values()){let n=e.get(t.cid);if(t.worn=n?.costume||n?.head?t.costumes.map(s=>({...s,costume:u0(n.costume??s.costume,n.head)})):t.costumes,t.source=n?.source!==void 0&&this.members.has(n.source)?n.source:t.cid,n?.costume)for(let s of new Set(t.costumes.map(o=>o.costume)))this.avatar(s).catch(()=>{});let i=new Set([...t.costumes,...t.worn].map(s=>s.costume));for(let[s,o]of t.ready)!i.has(s)&&!o.loading&&this.unloadRig(t,s,o)}this.invalidate()}avatar(e){let t=this.avatars.get(e);return t||(t=fetch(`${new URL("/api/hasu/avatar/",this.assetBase)}${Number(e.slice(11))+3e9}.json`).then(n=>{if(!n.ok)throw new Error(`avatar ${n.status}`);return n.json()}),t.then(n=>{this.humanScales.set(e,n.scale),this.invalidate()},()=>setTimeout(()=>this.avatars.delete(e),3e3)),this.avatars.set(e,t)),t}faceJson(e){let t=this.faceJsons.get(e);if(!t){let n=!1;t=fetch(`${new URL("/api/hasu/face/",this.assetBase)}${Number(e.slice(11))+3e9}.json`).then(i=>{if(i.ok)return i.json();if(i.status!==404)throw new Error(`HTTP ${i.status}`);return null}).catch(()=>(n=!0,setTimeout(()=>this.faceJsons.delete(e),3e3),null)),t.then(i=>{n||this.faceReady.set(e,i),this.invalidate()}),this.faceJsons.set(e,t)}return t}faceExpression(e,t,n){let i=d_(this.expressions[String(t.cid)],n),s=this.entryAt(t.costumes,n)?.costume;if(!s||!e.face||xs(s)===xs(e.faceCostume))return i;if(e.remap?.from!==s||!e.remap.table){let r=this.faceReady.get(s);r===void 0&&this.faceJson(s),e.remap={from:s,table:r?c0(r,e.face.face):null}}let o=e.remap.table;return o?{next:o[i.next]??0,last:o[i.last]??0,w:i.w}:i}recordedCostume(e){let t=this.members.get(e);return t?(this.entryAt(t.costumes,this.time)??t.costumes[0])?.costume??null:null}costumeAt(e,t){return this.costumeEntryAt(e,t)?.costume??null}async loadModel(e){let t=`${this.assetBase}/costume/${e}`,n=[...this.useAstc?[`${t}/${e}_astc.glb`]:[],`${new URL("/api/hasu/model/",this.assetBase)}${Number(e.slice(11))+3e9}.glb`];for(let i of n)try{let s=await this.loader.loadAsync(i);if(this.disposed)return null;let o=this.textureCap,r=o?this.capper??=new Zl(this.renderer):null,l=d=>s.parser.getDependency("texture",d).then(h=>r&&!this.disposed?r.cap(h,o):h),u=s.scene.userData.textureRows==="unity",c=yl(s.scene)?await El(s.scene,l,u):null;return{model:s.scene,game:c,astc:u}}catch(s){if(i===n[n.length-1])throw s;(!i.endsWith("_astc.glb")||!String(s).includes("404"))&&console.warn(`[live] ${e}: ${i} failed, using the plain GLB`,s)}return null}loadRig(e,t){if(!e.rigs.has(t)){let n=Gi(t),i=(async()=>{let s=await this.avatar(n),o=new jr(s,this.index.twistDistribution!==!1);this.humanScales.set(n,s.scale);let r={costume:t,faceCostume:n,facePairs:null,solver:o,model:null,loading:!0,nodes:s.nodes.map(()=>null),copyFaceBones:null,face:null,sub:{move:[],rotate:[]},subRest:{move:[],rotate:[]},subBones:null,looks:[],lookKey:"",slots:[],trackBindings:new Map,lastUsed:performance.now(),textureBytes:0,astc:!1};e.ready.set(t,r),this.invalidate();let l=await this.buildModel(t,s,e.name,jl[e.cid]??"#ffffff");if(this.disposed)return r.loading=!1,r;if(l){let{model:u}=l;r.astc=l.astc,r.looks=l.looks,r.slots=l.slots,r.faceCostume=l.faceCostume,r.copyFaceBones=l.copyFaceBones,r.facePairs=l.facePairs,u.visible=!1,this.scene.add(u);let c=h=>u.getObjectByName(Ze.sanitizeNodeName(h))??null,d={move:(s.subBones?.move??[]).map(c),rotate:(s.subBones?.rotate??[]).map(c)};r.nodes=s.nodes.map(h=>c(h.name)),r.face=l.face?new ol(l.face,u):null,r.sub=d,r.subRest={move:d.move.map(h=>h?.position.clone()??null),rotate:d.rotate.map(h=>h?.quaternion.clone()??null)},r.subBones=this.index.twistDistribution!==!1?il(u):null,r.lookKey="",r.model=u,r.textureBytes=_b(u,r.looks)}return r.loading=!1,this.invalidate(),r})().catch(s=>(console.warn(`[live] ${e.name} ${t}:`,s),e.failed.add(t),null));e.rigs.set(t,i)}return e.rigs.get(t)}async buildModel(e,t,n,i){let s=Gi(e),o=_h(e)!==s?_h(e):null,r=o?Promise.all([this.loadModel(o),this.avatar(o),this.faceJson(o)]).catch(v=>(console.warn(`[live] ${n} head ${o}:`,v),null)):null,l=o?null:this.faceJson(s),[u,c]=await Promise.all([this.loadModel(s),r]),[d,h,f]=c?.[0]?c:[null,null,null];if(!u||this.disposed)return null;let{model:p,game:A}=u,m=jl[xs(d?o:s)]??i,_={model:p,astc:u.astc,looks:A?this.gameLooks(A,m,u.astc):this.toonify(p,m),slots:A?.slots??[],copyFaceBones:null,facePairs:null,faceCostume:s,face:null},E=Tb(p,t);if(_.copyFaceBones=E?.copy??null,_.facePairs=E?.pairs??null,d&&h){let v=d.game?this.gameLooks(d.game,m,d.astc):this.toonify(d.model,m),x=this.graftHead(_,e,t,d.model,v,d.game?.slots??[],h);x&&(_.faceCostume=o,_.copyFaceBones=x.copyFaceBones,_.facePairs=x.copyFaceBones?x.pairs:null)}return _.face=_.faceCostume===o?f:await(l??this.faceJson(s)),_}async previewModel(e){for(let i of this.members.values()){let s=i.ready.get(e);if(s?.model&&!s.loading)return this.cloneRig(s)}let t=await this.avatar(Gi(e)),n=await this.buildModel(e,t,"preview","#ffffff");return n?(this.applyLook(n.looks,!1),{model:n.model,face:n.face,copyFaceBones:n.copyFaceBones,faceCostume:n.faceCostume,subBones:il(n.model),cutouts:f0(n.looks),free:()=>this.freeParts([n.model],n.looks)}):null}cloneRig(e){let t=e.model,n=new Set(this.itemHolders.values()),i=t.children.filter(f=>n.has(f));for(let f of i)t.remove(f);let s=gm(t),o=new Map,r=(f,p)=>{o.set(f,p),f.children.forEach((A,m)=>r(A,p.children[m]))};r(t,s);for(let f of i)t.add(f);s.position.set(0,0,0),s.quaternion.identity(),s.scale.set(1,1,1),s.visible=!0,e.sub.move.forEach((f,p)=>f&&e.subRest.move[p]&&o.get(f).position.copy(e.subRest.move[p])),e.sub.rotate.forEach((f,p)=>f&&e.subRest.rotate[p]&&o.get(f).quaternion.copy(e.subRest.rotate[p]));let l=[],u=f=>{let p=f.clone(),A=f.uniforms,m=p.uniforms;if(A)for(let _ in A)rn[_]&&A[_]===rn[_]?m[_]=rn[_]:A[_].value?.isTexture&&(m[_].value=A[_].value);return l.push(p),p},c=(f,p)=>{let A=pm(f);A&&Ni(p,o.get(A)??null)},d=e.looks.map(f=>{let p=o.get(f.mesh),A=f.outline?o.get(f.outline):null,m=f.costume.map(u);return A&&(A.material=u(f.outline.material),A.morphTargetInfluences=p.morphTargetInfluences,c(f.outline,A)),f.objectSpace&&c(f.mesh,p),{...f,mesh:p,outline:A,costume:m,plain:m,objectSpace:f.objectSpace?p.onBeforeRender:null}});this.applyLook(d,!1);let h=new Set;return s.traverse(f=>{let p=f.skeleton;p&&h.add(p)}),this.clones.add(s),{model:s,face:e.face?.face??null,copyFaceBones:e.facePairs?bl(s,e.facePairs):null,faceCostume:e.faceCostume,subBones:il(s),cutouts:f0(d),free:()=>{if(this.clones.delete(s),![...this.members.values()].some(p=>[...p.ready.values()].includes(e)))return this.freeParts([s],d);for(let p of l)p.dispose();for(let p of h)p.dispose()}}}clones=new Set;lent=!1;lendRenderer(e){this.lent=!0;let t=this.controls.enabled;this.controls.enabled=!1,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));let n=h0.map(o=>rn[o].value.clone());eh();let i=this.renderer.domElement,s={parent:i.parentElement??this.container,next:i.nextSibling};return e.appendChild(i),{renderer:this.renderer,release:()=>{this.lent&&(this.lent=!1,!this.disposed&&(this.controls.enabled=t,h0.forEach((o,r)=>rn[o].value.copy(n[r])),this.renderer.setPixelRatio(this.pixelRatio()),s.parent.insertBefore(i,s.next),this.renderer.setScissorTest(!1),this.renderer.autoClear=!0,this.resize()))}}}graftHead(e,t,n,i,s,o,r){let l=e.model,u=Ze.sanitizeNodeName,c=n.nodes[n.hips].name.replace(/Hips$/,""),d=r.nodes[r.hips].name.replace(/Hips$/,""),h=X=>X.startsWith(d)?c+X.slice(d.length):X,f=new Set([...r.nodes.map(X=>X.name),...r.subBones?.move??[],...r.subBones?.rotate??[]].map(u)),p=X=>f.has(X.name)?l.getObjectByName(u(h(X.name)))??null:null,A=X=>X.name.startsWith("3d_face"),m=X=>new Set(X.filter(z=>z.category===1).map(z=>z.node)),_=(X,z)=>{for(let Y=X;Y;Y=Y.parent)if(z.includes(Y))return!0;return!1};i.updateWorldMatrix(!0,!0);let E=m(o),v=null;i.traverse(X=>{!v&&A(X)&&(v=X)});let x=s.filter(X=>{let z=X.mesh;return z.isSkinnedMesh&&(E.has(z.name)||/^Hair/.test(z.name))}),R=v?s.filter(X=>_(X.mesh,[v])):[],T=new Set;for(let X of x){let z=X.mesh,Y=z.geometry.getAttribute("skinIndex"),fe=z.geometry.getAttribute("skinWeight");if(!Y||!fe)continue;let se=[Y.getX,Y.getY,Y.getZ,Y.getW],Ce=[fe.getX,fe.getY,fe.getZ,fe.getW];for(let Ie=0;Ie<Y.count;Ie++)for(let Oe=0;Oe<4;Oe++)if(Ce[Oe].call(fe,Ie)>0)for(let $e=z.skeleton.bones[se[Oe].call(Y,Ie)];$e&&$e!==i&&!T.has($e)&&!p($e);$e=$e.parent)T.add($e)}let w=[...T].filter(X=>!T.has(X.parent));v&&w.push(v);let B=w.map(X=>{let z=X.parent;for(;z&&z!==i&&!p(z);)z=z.parent;return z&&z!==i?z:null});if(!v||B.includes(null))return console.warn(`[live] ${t}: the head's ${v?"hair bones don't hang from the body":"costume has no face rig"}; keeping the outfit's own`),this.freeParts([i],s,[l]),null;let S=new Map(x.map(X=>{let z=X.mesh.userData.rootBone??X.mesh.parent?.userData.rootBone;return[X,z?i.getObjectByName(u(z))??null:null]})),y=m(e.slots),I=[];l.traverse(X=>{(A(X)||X.isMesh&&(y.has(X.name)||/^Hair/.test(X.name)))&&I.push(X)});let N=e.looks.filter(X=>_(X.mesh,I));for(let X of N)X.outline&&I.push(X.outline);e.looks=e.looks.filter(X=>!N.includes(X)),e.slots=e.slots.filter(X=>!y.has(X.node)&&!N.some(z=>z.mesh.name===X.node));for(let X of I)X.removeFromParent();w.forEach((X,z)=>{let Y=B[z],fe=Y.matrixWorld.clone().invert().multiply(X.matrixWorld);p(Y).add(X),fe.decompose(X.position,X.quaternion,X.scale)});let U=l.getObjectByName("Cos")?.parent??l,W=l.getObjectByName(u(n.nodes[n.hips].name))??l,Z=new Map,V=X=>{let z=Z.get(X.skeleton);z||(z=new is(X.skeleton.bones.map(Y=>T.has(Y)?Y:p(Y)??W),X.skeleton.boneInverses),Z.set(X.skeleton,z)),X.bind(z,X.bindMatrix)},q=X=>!!X&&tu(X.material).some(z=>z.uniforms?.uObjectToWorld);for(let X of x){U.add(X.mesh),X.outline&&U.add(X.outline);for(let Y of[X.mesh,X.outline])Y?.isSkinnedMesh&&V(Y);let z=S.get(X);if(z&&q(X.mesh)){let Y=T.has(z)?z:p(z);Ni(X.mesh,Y),X.objectSpace=X.mesh.onBeforeRender,q(X.outline)&&Ni(X.outline,Y)}}let k=[...x,...R];e.looks.push(...k);let ne=new Set(k.map(X=>X.mesh.name));e.slots.push(...o.filter(X=>ne.has(X.node))),this.freeParts(I,N,[l]),this.freeParts([i],s.filter(X=>!k.includes(X)),[l]);let ie={};for(let[X,z]of Object.entries(g0(r)))ie[X]=[z[0],u(h(z[1]))];let _e=ie.spine03;return{copyFaceBones:_e&&l.getObjectByName(_e[0])&&l.getObjectByName(_e[1])?bl(l,ie):null,pairs:ie}}toonify(e,t){let n=new pe(t).lerp(new pe("#ffffff"),.35),i=[];return e.traverse(s=>{let o=s;if(!o.isMesh)return;if(o.frustumCulled=!1,x0.test(o.name)||x0.test(o.parent?.name??"")){o.visible=!1;return}let r=Array.isArray(o.material),l=r?o.material:[o.material],u={mesh:o,array:r,costume:[],plain:[],exported:[],outline:null,order:0,objectSpace:null};for(let c of l){let d=c,h={map:d.map??null,transparent:d.transparent,opacity:d.opacity,alphaTest:d.alphaTest,side:d.side,depthWrite:d.depthWrite},p=p0.test(o.name)||p0.test(d.name)?new bt(h):new no({...h,gradientMap:this.gradient});p.name=d.name;let A=this.plainMaterial(d,n);/EyeHi|Highlight|Lens/i.test(d.name)&&(p.blending=Si,p.depthWrite=!1,A.visible=!1),u.costume.push(p),u.plain.push(A),u.exported.push(p)}o.material=r?u.costume:u.costume[0],i.push(u)}),i}plainMaterial(e,t){let n=new no({map:e.map??null,transparent:e.transparent,opacity:e.opacity,alphaTest:e.alphaTest,side:e.side,depthWrite:e.depthWrite,color:t,gradientMap:this.gradient});return n.name=`${e.name} (plain)`,n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
	diffuseColor.a *= texture2D( map, vMapUv ).a;
#endif`)},n.customProgramCacheKey=()=>"live-plain-alpha",n}gameLooks(e,t,n=!1){let i=new pe(t).lerp(new pe("#ffffff"),.35);return e.meshes.map(o=>{let r=o.src;n&&r.map&&(r.map.repeat.set(1,-1),r.map.offset.set(0,1));let l=this.plainMaterial(r,i);return l.visible=!o.plainHidden,{mesh:o.mesh,array:!1,costume:[o.mesh.material],plain:[l],exported:[r],outline:o.outline,order:o.order,objectSpace:o.objectSpace}})}setStage(e){this.showStage=e;let t=this.index.stage;e&&t&&!this.venueRequested&&(this.venueRequested=!0,this.loader.loadAsync(`${this.assetBase}/stage/${t}.glb`).then(async n=>{if(await this.prepareVenue(n),this.disposed)return;this.venue=n.scene,this.scene.add(n.scene);let i=new yt().setFromObject(n.scene),s=i.getSize(new C);s.x<20&&s.z<20&&(this.roomBox=i,!this.onAir&&this.follow===null&&!this.cameraTouched&&this.setCamera(this.lastPreset)),Promise.allSettled([this.loadStageLighting(),this.loadDmx(n.scene)]).then(o=>{for(let r of o)r.status==="rejected"&&console.warn(`[live] stage ${t}:`,r.reason);this.batchVenue(n.scene)}),this.loadProps(n.scene),this.loadTimed(t)}).catch(n=>console.warn(`[live] stage ${t}:`,n)).finally(()=>{this.venueSettled=!0,this.applyStage()})),this.applyStage()}get stageLoading(){return this.showStage&&this.venueRequested&&!this.venueSettled}applyStage(){this.invalidate();let e=this.showStage&&!!this.venue;this.venue&&(this.venue.visible=e),this.floor.visible=!e,this.grid.visible=!e}async prepareVenue(e,t=!1){t||(this.venueBloom=e.scene.userData.bloom!==!1);let n=new bt({visible:!1}),i=x=>e.parser.getDependency("texture",x),s=e.parser,o=async x=>{let R=await Promise.all(x.map(w=>s.loadImageSource(w,s.textureLoader))),T=new es(R.map(w=>w.image));return T.colorSpace=Ye,T.needsUpdate=!0,T},r=[],l=Aa.supported(this.renderer),u=(await Promise.all((e.scene.userData.reflectionProbes??[]).map(async x=>{if(x.realtime){let R=new dl(x.name,x.realtime,x.intensity,x.position,x.boxSize,x.importance,l);return r.push(R),R.probe}return x.faces?{name:x.name,intensity:x.intensity,cube:await o(x.faces),flip:-1,position:x.position,boxSize:x.boxSize,importance:x.importance,users:new Set}:null}))).filter(x=>!!x),c=e.scene.userData.skyboxReflection,d=c?{name:"skybox",intensity:c.intensity,cube:await o(c.faces),flip:-1,users:new Set}:c===!1?{name:"skybox (none)",intensity:0,cube:null,flip:-1,users:new Set}:void 0;if(t)for(let x of r)x.dispose();else{this.venueProbes=u;for(let x of this.realtimeProbes)x.dispose();this.realtimeProbes=r,this.probesDirty=!0}let h=[];e.scene.traverse(x=>{x.isMesh&&h.push(x)}),e.scene.updateMatrixWorld(!0);let f=x=>(x.geometry.boundingBox||x.geometry.computeBoundingBox(),x.geometry.boundingBox.clone().applyMatrix4(x.matrixWorld)),p=e.scene.userData.mainLight,A=t?this.venueHidden:this.venueHidden={},m=async(x,R,T)=>{x.dispose();let w=x.userData.unityShader??"";if(x.userData.additive)return n;if(Hd(x))return I_(x,i,T,R?p:void 0);if(B_(x))return _l(x.name,x.userData.unity,i);if(Qd(x)&&(u.length||d))return y_(x);if(w_(x))return R_(x,i);if(Vd(x))return b_(x,i,this.venueClock,R?p:void 0);if(T_(x)||Gd(x))return C_(x,i,this.venueClock);let B=uh.test(w),S=w==="Unlit/Color";if(w==="Universal Render Pipeline/Unlit"||B||S){let y=S?x.userData.unity?.colors?._Color??[1,1,1,1]:B?[1,1,1]:x.color.toArray(),I=new bt({name:x.name,map:S?null:x.map,color:new pe().setRGB(y[0],y[1],y[2],Xe),transparent:x.transparent,opacity:x.opacity,alphaTest:x.alphaTest,side:x.side,depthWrite:x.depthWrite});return x.alphaTest>0&&(I.opacity=1),I}return A[w||"(no shader)"]=(A[w||"(no shader)"]??0)+1,n},_=x=>x.userData.layer??(x.userData.pid===void 0&&x.userData.renderer===void 0?x.parent?.userData.layer:0)??0,E=new Map,v=new Map;await Promise.all(h.map(async x=>{let R=Array.isArray(x.material)?x.material:[x.material],T=x_(p,_(x)),w=g_(u,f(x),d),B=await Promise.all(R.map(async S=>{let y=v_(S)?w:void 0,I=`${S.uuid}|${T}|${y?v.get(y)??v.set(y,v.size).get(y):""}`;E.has(I)||E.set(I,m(S,T,y));let N=await E.get(I);if(N===n)return N;if(N.userData.glass)return E_(N,y);if(N.userData.ocean)return S_(N,y,!!x.geometry.attributes.tangent);let U=N.userData.lightbake||N.userData.roomBg||N.userData.skyDome||N.userData.unlitGraph?D_(N):N.clone();return N.userData.unlitGraph&&(U.uniforms.uTime=this.venueClock),N.userData.lightbake&&y&&pl(U,y),this.venueSources.set(U,N),U}));x.material=Array.isArray(x.material)?B:B[0]})),t||(this.venueMeshes=h),e.scene.traverse(x=>{x.userData.rendererEnabled===!1&&(x.visible=!1)}),t||(this.venuePaths=cb(e))}async loadTimed(e){if(!this.index.dateTime)return;let t=await Promise.resolve(new Response(null,{status:404})).then(o=>o.ok?o.json():null).catch(()=>null);if(!t||this.disposed)return;let n=t.triggers.length?await this.loader.loadAsync(`${this.assetBase}/stage/${e}_timed.glb`).catch(()=>null):null;n&&await this.prepareVenue(n,!0);let i=t.clocks[0]?.particles.texture,s=i?await new yn().loadAsync(`${this.assetBase}/stage/${i}`).catch(()=>null):null;if(s&&(s.colorSpace=Ye),this.disposed)return s?.dispose();this.timed=new Jl(t,n,this.renderer,s),this.scene.add(this.timed.group),this.invalidate()}async loadProps(e){if(!this.index.props)return;let t=await Promise.resolve(new Response(null,{status:404})).then(i=>i.ok?i.json():null).catch(()=>null);if(!t||this.disposed)return;let n=new Map;for(let i of t.props)if(!n.has(i.prop)){let s=Nm(i.prop);n.set(i.prop,this.loader.loadAsync(`${this.assetBase}/prop/${s}/${s}.glb`).then(Qm).catch(o=>(console.warn(`[live] prop ${s}:`,o),null)))}for(let i of t.props){let s=await n.get(i.prop);if(!s||this.disposed)continue;let o=s.clone(),r=o.children[0]??o;e.add(o);let l=i.images?.length?new Ul(o,this.assetBase,()=>this.invalidate()):null;this.roomProps.push({entry:i,root:r,rest:{position:r.position.clone(),quaternion:r.quaternion.clone()},screens:l})}this.invalidate()}captureProbes(e){if(!this.realtimeProbes.length||!this.venue)return;let t=!!this.lighting&&e!==this.probesCapturedAt;if(!this.probesDirty&&!t)return;let n=performance.now();if(!this.probesDirty&&n-this.probesRenderedAt<100){this.dirty=!0;return}let i=this.scene.matrixWorldAutoUpdate;this.scene.matrixWorldAutoUpdate=!1;for(let s of this.realtimeProbes)s.capture(this.renderer,this.scene,this.venue);this.scene.matrixWorldAutoUpdate=i,this.probesDirty=!1,this.probesRenderedAt=n,this.probesCapturedAt=e}async loadStageLighting(){let e=await fetch(`${this.liveBase}/renderers.json`).then(n=>n.ok?n.json():null).catch(()=>null);if(!e||this.disposed)return;let t=this.venuePaths;this.lighting=new hl(e,this.index.timelines,n=>t.get(n)??[],this.liveBase,(n,i)=>this.applyAvatarTrack(n,i),()=>this.invalidate()),this.probesDirty=!0,this.lighting.probeTarget={own:n=>this.venueProbes.find(i=>i.name===n)?.intensity,set:(n,i)=>{for(let s of this.venueProbes)if(s.name===n)for(let o of s.users)o.uniforms.uEnvIntensity.value=i??s.intensity}},this.invalidate()}applyAvatarTrack(e,t){for(let n of e.characters??[]){let i=this.members.get(n)?.active;if(!i?.slots.length)continue;let s=i.trackBindings.get(e);s||i.trackBindings.set(e,s=xm(e,i.slots)),this.avatarWriter.apply(t,s)}}async loadDmx(e){let t=await fetch(`${this.liveBase}/dmx.json`).then(i=>i.ok?i.json():null).catch(()=>null);if(!t||this.disposed)return;let n=i=>fetch(`${this.liveBase}/${i}`).then(s=>s.ok?s.json():null).finally(()=>this.invalidate());this.dmx=new Dl(t,this.index.timelines,n),this.dmxRender=new Ol(this.dmx,e,this.liveBase,()=>this.invalidate()),this.invalidate();for(let i of[this.camera,this.mirrorCamera])i.layers.enable(fs)}batchVenue(e){if(!this.disposed){try{Pm(e,this.venueMeshes,{sourceOf:t=>this.venueSources.get(t),driven:this.lighting?.drivenMaterials()??new Set,skipLayer:fs,onBatch:(t,n)=>{this.dmxRender?.replaceReceivers(t,n),this.venueBatched={batched:this.venueBatched.batched+n.length,batches:this.venueBatched.batches+1}}})}catch(t){console.warn("[live] venue batching:",t)}this.invalidate()}}get lights(){return this.dmx?{engine:this.dmx,renderer:this.dmxRender}:null}setLook(e,t){let n=t?"plain":"costume";e.lookKey!==n&&(e.lookKey=n,this.applyLook(e.looks,t))}applyLook(e,t){for(let n of e){let i=t?n.plain:n.costume;n.mesh.material=n.array?i:i[0],n.objectSpace&&(n.mesh.onBeforeRender=t?()=>{}:n.objectSpace),n.outline&&(n.outline.visible=n.outlineOn=!t),n.mesh.renderOrder=n.order,n.outline&&(n.outline.renderOrder=n.order+.5)}}nextOnStage(e,t){if(this.visibleAt(e,t))return t;for(let n of e.visibility)if(n.visible&&n.t>=t)return n.t;return 1/0}preload(e=0){if(this.lowMemory){for(let i of this.members.values()){let s=this.costumeAt(i,e);s&&this.visibleAt(i,e)&&this.loadRig(i,s)}return}let t=[],n=[];for(let i of this.members.values()){let s=this.costumeAt(i,e),o=this.visibleAt(i,e),r=this.nextOnStage(i,e);for(let l of i.worn)if(o&&l.costume===s)t.push(this.loadRig(i,l.costume));else{let u=l.costume===s?r:Math.max(r,l.from);n.push({m:i,costume:l.costume,sortKey:u})}}n.sort((i,s)=>i.sortKey-s.sortKey),Promise.all(t).then(async()=>{let i=0,s=async()=>{for(;!this.disposed&&i<n.length;){let o=n[i++];o.m.worn.some(r=>r.costume===o.costume)&&await this.loadRig(o.m,o.costume)}};await Promise.all([s(),s()])})}memberBounds(e,t,n,i){eu.makeEmpty(),t.solver.globalPositions(n).forEach((s,o)=>{t.solver.hipsAncestors.has(o)||eu.expandByPoint(Do.set(-s[0],s[1],s[2]))}),eu.getBoundingSphere(e.bounds),e.bounds.radius+=gb,eu.getSize(Do),e.height=Math.max(Do.x,Do.y,Do.z)+yb,i.updateWorldMatrix(!0,!1);for(let s of e.heldItems){let o=s.userData.sphere;s.visible&&o&&e.bounds.union(bb.copy(o).applyMatrix4(Sb.multiplyMatrices(i.matrixWorld,s.matrix)))}}pxTall(e,t,n){let i=Math.max(.1,n.position.distanceTo(t));return e/(2*i*Math.tan(fn.degToRad(n.fov/2)))*this.renderer.getSize(xb).y}setVisible(e,t){let n=this.members.get(e);n&&(n.visible=t),this.invalidate()}rigsLoading(){let e=0;for(let t of this.members.values())for(let n of t.ready.values())n.loading&&e++;return e}diagnostics(){let e=0,t=0,n=0;for(let o of this.members.values())for(let r of o.ready.values())r.model&&(e++,r.astc&&t++,n+=r.textureBytes);let i=this.renderer.info.memory,s=this.renderer.domElement;return{motion:this.store.stats(),lip:this.lips.stats(),sub:this.subs.stats(),rigs:e,textureMB:n/1e6,astcRigs:t,textureCap:this.textureCap,rigsFreed:this.freedRigs,lowMemory:this.lowMemory,geometries:i.geometries,textures:i.textures,drawCalls:this.renderer.info.render.calls,canvas:`${s.width}\xD7${s.height}`,venue:this.showStage,venueBatched:this.venueBatched,venueHidden:this.venueHidden,culled:this.cullMembers?this.culled:null}}loadedModels(){let e=0,t=0,n=0;for(let i of this.members.values())for(let s of new Set(i.worn.map(o=>o.costume))){t++;let o=i.ready.get(s);o&&!o.loading?o.model?e++:n++:i.failed.has(s)&&n++}return{loaded:e,total:t,missing:n}}pendingStageModels(e){let t=[];for(let n of this.members.values()){if(!n.visible||!this.visibleAt(n,e))continue;let i=this.costumeAt(n,e);if(!i||n.failed.has(i))continue;let s=n.ready.get(i);(!s||s.loading)&&t.push(n.name)}return t}applyPose(e,t){let{solver:n,nodes:i}=e;for(let r of n.hipsAncestors){let l=i[r];l&&(l.position.set(0,0,0),l.quaternion.identity())}let s=n.av.hips;t.localR.forEach((r,l)=>{let u=i[l];if(!u||n.hipsAncestors.has(l))return;let c=go(r);u.quaternion.set(c[0],c[1],c[2],c[3])});let o=i[s];if(o){let r=Sn(t.hipsT);o.position.set(r[0],r[1],r[2])}e.copyFaceBones?.()}placeItems(e,t,n,i){let s=t.model,o=new Set,r=this.members.get(e.source)??e;for(let l of i&&s?zm(this.items[String(r.cid)],n):[]){let u=r.costumes[0]?.costume;for(let p of r.costumes)p.from<=l.from&&(u=p.costume);if(u!==this.entryAt(r.costumes,n)?.costume)continue;let c=this.itemTable[String(l.item)],d=c?zl(c.bone):null,h=d!==null?t.nodes[t.solver.av.bones[d]??-1]:null;if(!h||!s)continue;let f=this.itemHolder(e.cid,l.item);f.parent!==s&&s.add(f),h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(_0,m0,Cb),f.matrix.copy(Ib.copy(s.matrixWorld).invert()).multiply(Rb.compose(_0,m0,wb)),f.matrixWorldNeedsUpdate=!0,f.visible=!0,o.add(f)}for(let l of e.heldItems)o.has(l)||(l.visible=!1);e.heldItems=o}neededCostumes(e,t){let n=this.nextOnStage(e,t)<t+mh?this.costumeEntryAt(e,t)?.costume??null:null,i=e.worn.find(o=>o.from>t&&o.from<t+mh),s=i&&this.nextOnStage(e,i.from)<i.from+mh?i.costume:null;return{current:n,next:s}}sweepRigs(e){let t=performance.now();if(!(t-this.lastRigSweep<fb)){this.lastRigSweep=t;for(let n of this.members.values()){let{current:i,next:s}=this.neededCostumes(n,e);for(let[o,r]of n.ready)o===i||o===s||!r.loading&&r.model&&t-r.lastUsed>db&&this.unloadRig(n,o,r)}}}unloadRig(e,t,n){let i=n.model;if(!i)return;let s=new Set(this.itemHolders.values());for(let o of[...i.children])s.has(o)&&(i.remove(o),o.visible=!1,e.heldItems.delete(o));this.scene.remove(i),this.freeParts([i],n.looks),e.active===n&&(e.active=null),e.ready.delete(t),e.rigs.delete(t),this.freedRigs++}freeParts(e,t,n=[]){let i=new Set,s=new Set,o=new Set,r=new Set,l=h=>{for(let f of tu(h))if(!s.has(f)){s.add(f);for(let p of $l(f))o.add(p)}};for(let h of e)h.traverse(f=>{let p=f;if(!p.isMesh)return;i.add(p.geometry),l(p.material);let A=f.skeleton;A&&r.add(A)});for(let h of t)l(h.costume),l(h.plain),l(h.exported);o.delete(this.gradient);let u=h=>{for(let f of tu(h))for(let p of $l(f))o.delete(p)},c=h=>{let f=h;if(!f.isMesh)return;u(f.material),i.delete(f.geometry);let p=h.skeleton;p&&r.delete(p)};this.scene.traverse(c);for(let h of[...n,...this.clones])h.traverse(c);let d=new Set(t);for(let h of this.members.values())for(let f of h.ready.values())for(let p of f.looks)d.has(p)||(u(p.costume),u(p.plain),u(p.exported));for(let h of i)h.dispose();for(let h of s)h.dispose();for(let h of o)h.dispose();for(let h of r)h.dispose()}placeShadow(e,t,n){let i=(o,r)=>{let l=t.nodes[t.solver.av.bones[o]??-1];return l?(l.updateWorldMatrix(!0,!1),r.setFromMatrixPosition(l.matrixWorld),!0):!1},s=Mb;i("Hips",s[0])&&i("LeftFoot",s[1])&&i("RightFoot",s[3])&&(i("LeftToes",s[2])||s[2].copy(s[1]),i("RightToes",s[4])||s[4].copy(s[3]),e.shadow.place(s[0],s[1],s[2],s[3],s[4],n.root[1]),e.shadow.mesh.visible=!0)}preloadItems(e){for(let t of this.items[String(e.source)]??[])this.itemHolder(e.cid,t.item)}itemHolder(e,t){let n=`${e}:${t}`,i=this.itemHolders.get(n);if(!i){let s=new Zt;s.name=`item:${n}`,s.matrixAutoUpdate=!1,s.visible=!1,i=s,this.itemHolders.set(n,s);let o=Fm(t);this.loader.loadAsync(`${this.assetBase}/item/${o}/${o}.glb`).then(Um).then(r=>{this.disposed||(r.updateMatrixWorld(!0),s.userData.sphere=new yt().setFromObject(r).getBoundingSphere(new Mt),s.add(r),this.invalidate())}).catch(r=>console.warn(`[live] item ${o}:`,r))}return i}drawSkeleton(e,t,n,i){if(e.skeleton.visible=i,!i)return;let s=t.solver.globalPositions(n),o=t.solver.av,r=[];o.nodes.forEach((c,d)=>{if(c.parent<0||t.solver.hipsAncestors.has(c.parent))return;let h=Sn(s[c.parent]),f=Sn(s[d]);r.push(...h,...f)});let l=e.skeleton.geometry,u=l.getAttribute("position");!u||u.count*3!==r.length?l.setAttribute("position",new Et(r,3)):(u.array.set(r),u.needsUpdate=!0),l.computeBoundingSphere()}facesFor(e){return this.faces==="all"?!0:this.faces==="off"?!1:(n=>this.pxTall(Ab,e.hips,n)>=mb)(this.camera)}invalidate(){this.dirty=!0}needsUpdate(e){return this.store.prefetch(e),this.lips.prefetch(e),this.subBones&&this.subs.prefetch(e),this.lent?!1:this.dirty||e!==this.drawnT||this.settingsKey()!==this.drawnKey}settingsKey(){return[this.plain,this.mirror,this.follow,this.fanCamActive,this.subBones,this.movingLights,this.faces,this.bloom,this.cullMembers,this.store.version,this.lips.version,this.subs.version].join()}update(e){if(this.disposed||this.lent)return;this.lowMemory&&this.sweepRigs(e),this.dirty=!1,this.drawnT=e,this.drawnKey=this.settingsKey(),this.time=e,this.store.prefetch(e),this.lips.prefetch(e),this.subBones&&this.subs.prefetch(e);for(let s of this.members.values()){s.drawn=!1;let o=this.costumeEntryAt(s,e);if(!o)continue;let r=o.costume;s.onStage=this.visibleAt(s,e);let l=this.neededCostumes(s,e);if(l.current&&(this.loadRig(s,r),this.preloadItems(s)),l.next){this.loadRig(s,l.next);let E=s.ready.get(l.next);E&&(E.lastUsed=performance.now())}let u=s.ready.get(r)??null;u&&l.current&&(u.lastUsed=performance.now());for(let E of s.ready.values())E!==u&&E.model&&(E.model.visible=!1);s.shadow&&(s.shadow.mesh.visible=!1);let c=s.source===s.cid?s:this.members.get(s.source),d=s.onStage&&(c===s||this.visibleAt(c,e))?this.store.sample(c.cid,e,this.muscles):null,h=d&&u?this.stageRoot(s,o,e,d.pos,[0,0,0]):null;if(s.present=!!d&&(!u||!!h),!u||!d||!h){u?.model&&(u.model.visible=!1),s.skeleton.visible=!1,s.pose=null;continue}let f=this.stageRotation(o,d.rot),p=u.solver.solve(d.muscles,h,f);s.pose=p,s.bounds.radius=0;let A=Sn(h);s.hips.set(A[0],A[1],A[2]);let m=go(f),_=new C(0,0,1).applyQuaternion(new Je(m[0],m[1],m[2],m[3])).setY(0);if(_.lengthSq()>1e-6&&s.facing.copy(_.normalize()),u.model){let E=s.visible;if(u.model.visible=E,s.drawn=E,E){this.setLook(u,this.plain),this.applyPose(u,p);let v=this.subBones?this.subs.sample(c.cid,e,d.blend):null,x=xs(Gi(r))===xs(this.entryAt(c.costumes,e)?.costume??r);v?(u.sub.move.forEach((R,T)=>{R&&(x?R.position.set(-v.pos[T*3],v.pos[T*3+1],v.pos[T*3+2]):u.subRest.move[T]&&R.position.copy(u.subRest.move[T]))}),u.sub.rotate.forEach((R,T)=>{R&&R.quaternion.set(v.rot[T*4],-v.rot[T*4+1],-v.rot[T*4+2],v.rot[T*4+3])})):u.subBones?u.subBones():(u.sub.move.forEach((R,T)=>R&&u.subRest.move[T]&&R.position.copy(u.subRest.move[T])),u.sub.rotate.forEach((R,T)=>R&&u.subRest.rotate[T]&&R.quaternion.copy(u.subRest.rotate[T]))),u.face&&this.facesFor(s)?(u.face.apply(this.faceExpression(u,c,e),this.lips.sample(c.cid,e),h_(s.cid,e)),u.faceResting=!1):u.face&&!u.faceResting&&(u.face.rest(),u.faceResting=!0)}this.placeItems(s,u,e,E),this.cullMembers&&E&&this.memberBounds(s,u,p,u.model),s.shadow&&E&&Vm(s.shadowChanges,e)&&this.placeShadow(s,u,o)}this.drawSkeleton(s,u,p,s.visible&&!u.model),s.active=u}if(this.boneCache.clear(),this.avatarWriter.reset(),this.venue?.visible){this.venueClock.value=e;for(let s of this.roomProps)s.root.visible=Hm(s.root,s.rest,s.entry,e),s.screens?.show(km(s.entry,e));this.lighting?.update(e),this.captureProbes(e),this.dmxRender&&(this.dmxRender.pools=this.movingLights==="full"),this.movingLights==="off"?this.dmxRender?.hide():(this.dmx?.update(e),this.dmxRender?.update(e,this.dmx?.aim(this.lookAtEnv)),this.dmx&&!this.dmx.ready&&(this.dirty=!0))}let t=performance.now(),n=(t-this.lastFrame)/1e3,i=n>.25?1/60:Math.min(.1,n);if(this.lastFrame=t,this.timed&&this.index.dateTime&&(this.timed.group.visible=!!this.venue?.visible,this.timed.group.visible&&(this.timed.resize(this.renderer.domElement.height,this.camera.fov),this.timed.update(t0(this.index.dateTime,e),i),this.timed.animating&&(this.dirty=!0))),this.follow!==null&&!this.fanCamActive&&!this.fixedView){let s=this.members.get(this.follow);if(s?.present){let r=new C(s.hips.x,this.controls.target.y,s.hips.z).sub(this.controls.target).multiplyScalar(.15);this.controls.target.add(r),this.camera.position.add(r),r.lengthSq()>1e-8&&(this.dirty=!0)}}if(this.fanCamActive&&this.follow!==null){let s=this.focusTarget(this.follow);this.applyCameraPose(this.idolCam.step(s,e,i)),s&&this.controls.target.set(-s.head[0],s.head[1],s.head[2]),this.idolCam.settling&&(this.dirty=!0)}else this.fixedView&&this.fixedCams?this.applyCameraPose(this.fixedCams[this.fixedView].pose()):this.onAir&&(this.cameraTrack||this.timelineCams)?this.applyBroadcastCamera(e):this.controls.update();this.render()}setOnAir(e){e!==this.onAir&&(e&&this.fixedView&&(this.fixedView=null,this.idolInput.enabled=this.fanCamActive),this.onAir=e,this.controls.enabled=!e,e||(this.camera.fov=Lo,this.camera.up.set(0,1,0),this.camera.updateProjectionMatrix(),this.setCamera(this.lastPreset)),this.invalidate())}timelinePose(e){let t=this.timelineCams;if(!t)return null;let n=this.index.timelineCameras??[],i=this.index.timelines,s=-1;for(let u=0;u<i.length;u++)i[u].start<=e&&(s=u);let o=i[s],r=i[s+1],l=o&&n.includes(o.timeline)?o.timeline:null;return t.keep(l,r&&n.includes(r.timeline)&&r.start-e<30?r.timeline:null),l?t.pose(l,e-o.start,(u,c)=>this.boneWorld(u,c)):null}boneWorld(e,t){let n=this.members.get(e),i=n?.active;if(!n?.present||!n.pose||!i)return null;this.boneCache.has(e)||this.boneCache.set(e,i.solver.globalPositions(n.pose));let s=zl(t),o=s===null?void 0:i.solver.av.bones[s];return o===void 0?null:this.boneCache.get(e)?.[o]??null}boneWorldAt(e,t,n){if(Math.abs(n-this.time)<1e-6)return this.boneWorld(e,t);let i=this.members.get(e),s=i?.active,o=i&&this.members.get(i.source),r=i&&o&&s&&this.visibleAt(i,n)&&this.visibleAt(o,n)?this.costumeEntryAt(i,n):null;if(!r)return null;let l=this.store.sample(o.cid,n,this.aimMuscles),u=l&&this.stageRoot(i,r,n,l.pos,[0,0,0]);if(!l||!u)return null;let c=zl(t),d=c===null?void 0:s.solver.av.bones[c];return d===void 0?null:s.solver.globalPositions(s.solver.solve(l.muscles,u,this.stageRotation(r,l.rot)))[d]??null}applyBroadcastCamera(e){if(this.index.camera&&!this.cameraTrack)return;let[t,n]=this.cameraTrack?Gm(this.cameraTrack,e)??[0,0]:[10,0],i;if(t===10)i=this.timelinePose(e);else if(t===2){let s=this.targetCams.get(n);s||this.targetCams.set(n,s=new Wl),i=s.step(this.focusTarget(Math.floor(n/100)),e)}else i=Wm(this.cameraTrack,this.index.cameras??[],e);i&&this.applyCameraPose(i)}applyCameraPose(e){let t=Sn(e.position),n=Sn(Qt(e.rotation,[0,0,1])),i=Sn(Qt(e.rotation,[0,1,0]));this.camera.position.set(t[0],t[1],t[2]),this.camera.up.set(i[0],i[1],i[2]),this.camera.lookAt(t[0]+n[0],t[1]+n[1],t[2]+n[2]),this.controls.target.set(t[0]+n[0]*3,t[1]+n[1]*3,t[2]+n[2]*3),this.camera.fov!==e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix())}};function eM(a,e){let t,n,i,s=0,o=!1,r=!1,l,u,c=0,d=e+"/fes-20260330";function h(){t&&t.needsUpdate(i+s)&&t.update(i+s)}function f(){cancelAnimationFrame(l),o&&!r&&t&&(h(),l=requestAnimationFrame(f))}function p(){c++,cancelAnimationFrame(l),u?.disconnect(),t?.dispose(),t=null}return{dispose:p,resize(){t?.resize()},setVisible(A){o=A,A&&t?.resize(),f()},setPlaying(A){r=A,f()},seek(A){s=A,h()},playbackFrame(A){s=A,h()},setCamera(A){t?.setOnAir(A!=="orbit"),f()},resetOrbit(){t?.setCamera("front"),f()},freeView:{state:()=>({distance:t.controls.getDistance()}),setDistance(A){let m=t.controls.target;t.camera.position.sub(m).setLength(Math.min(80,Math.max(.2,A))).add(m),t.controls.update()}},async load(A,{onProgress:m}){p();let _=c;s=0;let E=await fetch(d+"/index.json");if(!E.ok)throw Error("Fes index "+E.status);let v=await E.json();if(_!==c)return;i=v.timelines[0].start,n=new al(d,v),n.prefetch(i),t=new nu(a,n,v,e,d),t.useAstc=!1,u=new ResizeObserver(()=>t?.resize()),u.observe(a),t.setCast(new Map(v.members.map((T,w)=>[T.characterId,{costume:"3d_costume_"+(A.performers[w].costume-3e9)}])));let x=v.timelines[0].timeline;t.timelineCams.keep(null,x),t.setOnAir(!0),t.setStage(!0),t.preload(i);let R=performance.now()+12e4;for(;_===c;){h();let T=t.loadedModels();if(m({done:T.loaded,total:T.total+1}),T.missing)throw Error("Fes costume unavailable");if(n.isReady(i)&&!t.stageLoading&&!t.pendingStageModels(i).length&&T.loaded>=2&&t.venue&&t.dmx&&t.lighting&&t.cameraTrack&&t.timelineCams.ready.get(x))break;if(performance.now()>R)throw Error("Fes stage load timeout");await new Promise(w=>setTimeout(w,120))}f()},diagnostics(){return t?.diagnostics()}}}export{eM as create};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
