// Fes x LIVE playback based on Hasu Web Reader (LiveStage and motion).
var Te={};var pi=class{constructor(e,t,n,i=!0){this.name=e;this.urlFor=t;this.parse=n;this.missingIsFinal=i}ready=new Map;inflight=new Map;failedUntil=new Map;center=Number.NaN;centerSince=0;abortedCount=0;version=0;get(e){return this.ready.get(e)?.value}has(e){return this.ready.has(e)}prefetch(e){let t=performance.now();if(e!==this.center){this.center=e,this.centerSince=t;for(let[n,i]of this.inflight)Math.abs(n-e)>1&&(i.abort(),this.inflight.delete(n),this.abortedCount++);for(let n of[...this.ready.keys()])Math.abs(n-e)>3&&this.ready.delete(n)}if(!(t-this.centerSince<100))for(let n of[e,e+1,e-1]){if(this.inflight.size>=2)break;this.start(n,t)}}start(e,t){if(e<0||this.ready.has(e)||this.inflight.has(e)||(this.failedUntil.get(e)??0)>t)return;let n=this.urlFor(e);if(!n)return;let i=new AbortController;this.inflight.set(e,i),fetch(n,{signal:i.signal}).then(s=>s.status===404&&this.missingIsFinal?(this.failedUntil.set(e,1/0),null):s.ok?s.arrayBuffer():Promise.reject(new Error(`HTTP ${s.status}`))).then(s=>{this.inflight.get(e)===i&&(this.inflight.delete(e),s&&(Math.abs(e-this.center)>3||(this.ready.set(e,{value:this.parse(s),bytes:s.byteLength}),this.version++)))}).catch(s=>{this.inflight.get(e)===i&&this.inflight.delete(e),!i.signal.aborted&&(console.warn(`[live] ${this.name} chunk ${e}:`,s),this.failedUntil.set(e,performance.now()+3e3))})}stats(){let e=0;for(let t of this.ready.values())e+=t.bytes;return{ready:this.ready.size,inflight:this.inflight.size,bytes:e,aborted:this.abortedCount}}};var ha={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fa={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},w0=0,Ch=1,R0=2;var Xf=1,I0=2,Zn=3,Ct=0,mt=1,ft=2,gn=0,za=1,Si=2,wh=3,Rh=4,Oi=5,ta=100,B0=101,D0=102,L0=103,O0=104,zn=200,En=201,oo=202,ro=203,Ti=204,sa=205,lo=206,co=207,uo=208,ho=209,fo=210,P0=211,z0=212,F0=213,U0=214,Ps=0,Va=1,zs=2,On=3,Fs=4,oa=5,Us=6,Ns=7,Kf=0,N0=1,k0=2,bi=0,H0=1,Q0=2,V0=3,G0=4,W0=5,X0=6,K0=7,Ih="attached",q0="detached",qf=300,ra=301,Ga=302,Nc=303,kc=304,Nr=306,hn=1e3,xn=1001,la=1002,At=1003,po=1004;var yi=1005;var pt=1006,aa=1007;var Kt=1008;var xt=1009,Yf=1010,Jf=1011,ks=1012,Du=1013,Nn=1014,Ot=1015,Yt=1016,Lu=1017,Ou=1018,Wa=1020,jf=35902,Zf=1021,$f=1022,_t=1023,ep=1024,tp=1025,Fa=1026,Xa=1027,oi=1028,kr=1029,Pi=1030,Pu=1031;var zu=1033,dr=33776,Ua=33777,hr=33778,Na=33779,Hs=35840,Hc=35841,Qs=35842,Qc=35843,Vs=36196,Gs=37492,Ws=37496,Ka=37808,Vc=37809,Gc=37810,Wc=37811,qa=37812,Xc=37813,Kc=37814,qc=37815,Yc=37816,Jc=37817,jc=37818,Zc=37819,$c=37820,eu=37821,ka=36492,tu=36494,Xs=36495,np=36283,nu=36284,iu=36285,au=36286;var Ya=2300,Ja=2301,ac=2302,Bh=2400,Dh=2401,Lh=2402,Y0=2500;var ip=0,Hr=1,_o=2,J0=3200,j0=3201;var Fu=0,Z0=1,Je="",Ke="srgb",Dt="srgb-linear",Qr="linear",at="srgb",ap=0,In=7680,sp=7681,op=7682,rp=7683,lp=34055,cp=34056,up=5386,dp=512,hp=513,fp=514,pp=515,_p=516,mp=517,Ap=518,ja=519,$0=512,eA=513,tA=514,xp=515,nA=516,iA=517,aA=518,sA=519,su=35044;var Oh="300 es",$n=2e3,fr=2001,ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,Ds=Math.PI/180,Za=180/Math.PI;function Ln(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[a&255]+Gt[a>>8&255]+Gt[a>>16&255]+Gt[a>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Ht(a,e,t){return Math.max(e,Math.min(t,a))}function Uu(a,e){return(a%e+e)%e}function oA(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function rA(a,e,t){return a!==e?(t-a)/(e-a):0}function Ls(a,e,t){return(1-t)*a+t*e}function lA(a,e,t,n){return Ls(a,e,1-Math.exp(-t*n))}function cA(a,e=1){return e-Math.abs(Uu(a,e*2)-e)}function uA(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function dA(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function hA(a,e){return a+Math.floor(Math.random()*(e-a+1))}function fA(a,e){return a+Math.random()*(e-a)}function pA(a){return a*(.5-Math.random())}function _A(a){a!==void 0&&(Ph=a);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mA(a){return a*Ds}function AA(a){return a*Za}function xA(a){return(a&a-1)===0&&a!==0}function gA(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function vA(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function yA(a,e,t,n,i){let s=Math.cos,o=Math.sin,r=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),h=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":a.set(r*u,l*d,l*h,r*c);break;case"YZY":a.set(l*h,r*u,l*d,r*c);break;case"ZXZ":a.set(l*d,l*h,r*u,r*c);break;case"XZX":a.set(r*u,l*p,l*f,r*c);break;case"YXY":a.set(l*f,r*u,l*p,r*c);break;case"ZYZ":a.set(l*p,l*f,r*u,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function it(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var $t={DEG2RAD:Ds,RAD2DEG:Za,generateUUID:Ln,clamp:Ht,euclideanModulo:Uu,mapLinear:oA,inverseLerp:rA,lerp:Ls,damp:lA,pingpong:cA,smoothstep:uA,smootherstep:dA,randInt:hA,randFloat:fA,randFloatSpread:pA,seededRandom:_A,degToRad:mA,radToDeg:AA,isPowerOfTwo:xA,ceilPowerOfTwo:gA,floorPowerOfTwo:vA,setQuaternionFromProperEuler:yA,normalize:it,denormalize:Dn},fe=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class a{constructor(e,t,n,i,s,o,r,l,c){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,r,l,c)}set(e,t,n,i,s,o,r,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=r,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],A=i[0],m=i[3],_=i[6],E=i[1],y=i[4],x=i[7],I=i[2],T=i[5],w=i[8];return s[0]=o*A+r*E+l*I,s[3]=o*m+r*y+l*T,s[6]=o*_+r*x+l*w,s[1]=c*A+u*E+d*I,s[4]=c*m+u*y+d*T,s[7]=c*_+u*x+d*w,s[2]=h*A+f*E+p*I,s[5]=h*m+f*y+p*T,s[8]=h*_+f*x+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*r*c-n*s*u+n*r*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],u=e[8],d=u*o-r*c,h=r*l-u*s,f=c*s-o*l,p=t*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/p;return e[0]=d*A,e[1]=(i*c-u*n)*A,e[2]=(r*n-i*o)*A,e[3]=h*A,e[4]=(u*t-i*l)*A,e[5]=(i*s-r*t)*A,e[6]=f*A,e[7]=(n*l-c*t)*A,e[8]=(o*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,r){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*r)+o+e,-i*c,i*l,-i*(-c*o+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sc=new Ue;function gp(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Ks(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function EA(){let a=Ks("canvas");return a.style.display="block",a}var zh={};function Is(a){a in zh||(zh[a]=!0,console.warn(a))}function bA(a,e,t){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function SA(a){let e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function TA(a){let e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var He={enabled:!0,workingColorSpace:Dt,spaces:{},convert:function(a,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(a.r=ei(a.r),a.g=ei(a.g),a.b=ei(a.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(a.applyMatrix3(this.spaces[e].toXYZ),a.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(a.r=Ha(a.r),a.g=Ha(a.g),a.b=Ha(a.b))),a},fromWorkingColorSpace:function(a,e){return this.convert(a,this.workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Je?Qr:this.spaces[a].transfer},getLuminanceCoefficients:function(a,e=this.workingColorSpace){return a.fromArray(this.spaces[e].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,e,t){return a.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function ei(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ha(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Fh=[.64,.33,.3,.6,.15,.06],Uh=[.2126,.7152,.0722],Nh=[.3127,.329],kh=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);He.define({[Dt]:{primaries:Fh,whitePoint:Nh,transfer:Qr,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:Uh,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:Fh,whitePoint:Nh,transfer:at,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:Uh,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});var ya,ou=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ya===void 0&&(ya=Ks("canvas")),ya.width=e.width,ya.height=e.height;let n=ya.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ya}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ei(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},MA=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:MA++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?s.push(oc(i[o].image)):s.push(oc(i[o]))}else s=oc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function oc(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?ou.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var CA=0,wt=class a extends ti{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=xn,i=xn,s=pt,o=Kt,r=_t,l=xt,c=a.DEFAULT_ANISOTROPY,u=Je){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:CA++}),this.uuid=Ln(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=qf;wt.DEFAULT_ANISOTROPY=1;var ce=class a{constructor(e=0,t=0,n=0,i=1){a.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],A=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-A)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+A)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(f+1)/2,I=(_+1)/2,T=(u+h)/4,w=(d+A)/4,B=(p+m)/4;return y>x&&y>I?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=w/n):x>I?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=B/i):I<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(I),n=w/s,i=B/s),this.set(n,i,s,t),this}let E=Math.sqrt((m-p)*(m-p)+(d-A)*(d-A)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-p)/E,this.y=(d-A)/E,this.z=(h-u)/E,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ru=class extends ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ce(0,0,e,t),this.scissorTest=!1,this.viewport=new ce(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new wt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends ru{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qs=class extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,r){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],p=s[o+2],A=s[o+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(r===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=A;return}if(d!==A||l!==h||c!==f||u!==p){let m=1-r,_=l*h+c*f+u*p+d*A,E=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){let I=Math.sqrt(y),T=Math.atan2(I,_*E);m=Math.sin(m*T)/I,r=Math.sin(r*T)/I}let x=r*E;if(l=l*m+h*x,c=c*m+f*x,u=u*m+p*x,d=d*m+A*x,m===1-r){let I=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=I,c*=I,u*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let r=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=r*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-r*f,e[t+2]=c*p+u*f+r*h-l*d,e[t+3]=u*p-r*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,r=Math.cos,l=Math.sin,c=r(n/2),u=r(i/2),d=r(s/2),h=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],r=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+r+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>r&&n>d){let f=2*Math.sqrt(1+n-r-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(r>d){let f=2*Math.sqrt(1+r-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-r);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,r=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*r+i*c-s*l,this._y=i*u+o*l+s*r-n*c,this._z=s*u+o*c+n*l-i*r,this._w=o*u-n*r-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,r=o*e._w+n*e._x+i*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-r*r;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,r),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class a{constructor(e=0,t=0,n=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,r=e.z,l=e.w,c=2*(o*i-r*n),u=2*(r*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-r*u,this.y=n+l*u+r*c-s*d,this.z=i+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,r=t.y,l=t.z;return this.x=i*l-s*r,this.y=s*o-n*l,this.z=n*r-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new M,Qh=new Pe,yt=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(s,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),Fo.subVectors(this.max,ys),Ea.subVectors(e.a,ys),ba.subVectors(e.b,ys),Sa.subVectors(e.c,ys),_i.subVectors(ba,Ea),mi.subVectors(Sa,ba),Xi.subVectors(Ea,Sa);let t=[0,-_i.z,_i.y,0,-mi.z,mi.y,0,-Xi.z,Xi.y,_i.z,0,-_i.x,mi.z,0,-mi.x,Xi.z,0,-Xi.x,-_i.y,_i.x,0,-mi.y,mi.x,0,-Xi.y,Xi.x,0];return!lc(t,Ea,ba,Sa,Fo)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,Ea,ba,Sa,Fo))?!1:(Uo.crossVectors(_i,mi),t=[Uo.x,Uo.y,Uo.z],lc(t,Ea,ba,Sa,Fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xn=[new M,new M,new M,new M,new M,new M,new M,new M],Cn=new M,zo=new yt,Ea=new M,ba=new M,Sa=new M,_i=new M,mi=new M,Xi=new M,ys=new M,Fo=new M,Uo=new M,Ki=new M;function lc(a,e,t,n,i){for(let s=0,o=a.length-3;s<=o;s+=3){Ki.fromArray(a,s);let r=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>r)return!1}return!0}var wA=new yt,Es=new M,cc=new M,Mt=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wA.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Es,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(cc)),this.expandByPoint(Es.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new M,uc=new M,No=new M,Ai=new M,dc=new M,ko=new M,hc=new M,Mi=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){uc.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(uc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(No),r=Ai.dot(this.direction),l=-Ai.dot(No),c=Ai.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-r,h=o*r-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let A=1/u;d*=A,h*=A,f=d*(d+o*h+2*r)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+r)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+r)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+r)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+r)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+r)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(uc).addScaledVector(No,h),f}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,r,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(r=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(r=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,i,s){dc.subVectors(t,e),ko.subVectors(n,e),hc.crossVectors(dc,ko);let o=this.direction.dot(hc),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let l=r*this.direction.dot(ko.crossVectors(Ai,ko));if(l<0)return null;let c=r*this.direction.dot(dc.cross(Ai));if(c<0||l+c>o)return null;let u=-r*Ai.dot(hc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class a{constructor(e,t,n,i,s,o,r,l,c,u,d,h,f,p,A,m){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,r,l,c,u,d,h,f,p,A,m)}set(e,t,n,i,s,o,r,l,c,u,d,h,f,p,A,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=r,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=f,_[7]=p,_[11]=A,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ta.setFromMatrixColumn(e,0).length(),s=1/Ta.setFromMatrixColumn(e,1).length(),o=1/Ta.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=r*u,A=r*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-A*c,t[9]=-r*l,t[2]=A-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,A=c*d;t[0]=h+A*r,t[4]=p*r-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-r,t[2]=f*r-p,t[6]=A+h*r,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,A=c*d;t[0]=h-A*r,t[4]=-o*d,t[8]=p+f*r,t[1]=f+p*r,t[5]=o*u,t[9]=A-h*r,t[2]=-o*c,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=r*u,A=r*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+A,t[1]=l*d,t[5]=A*c+h,t[9]=f*c-p,t[2]=-c,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=r*l,A=r*c;t[0]=l*u,t[4]=A-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-r*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-A*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=r*l,A=r*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+A,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=r*u,t[10]=A*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(RA,e,IA)}lookAt(e,t,n){let i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(n,un),xi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(n,un)),xi.normalize(),Ho.crossVectors(un,xi),i[0]=xi.x,i[4]=Ho.x,i[8]=un.x,i[1]=xi.y,i[5]=Ho.y,i[9]=un.y,i[2]=xi.z,i[6]=Ho.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],A=n[6],m=n[10],_=n[14],E=n[3],y=n[7],x=n[11],I=n[15],T=i[0],w=i[4],B=i[8],S=i[12],g=i[1],R=i[5],U=i[9],F=i[13],L=i[2],V=i[6],k=i[10],X=i[14],N=i[3],$=i[7],te=i[11],re=i[15];return s[0]=o*T+r*g+l*L+c*N,s[4]=o*w+r*R+l*V+c*$,s[8]=o*B+r*U+l*k+c*te,s[12]=o*S+r*F+l*X+c*re,s[1]=u*T+d*g+h*L+f*N,s[5]=u*w+d*R+h*V+f*$,s[9]=u*B+d*U+h*k+f*te,s[13]=u*S+d*F+h*X+f*re,s[2]=p*T+A*g+m*L+_*N,s[6]=p*w+A*R+m*V+_*$,s[10]=p*B+A*U+m*k+_*te,s[14]=p*S+A*F+m*X+_*re,s[3]=E*T+y*g+x*L+I*N,s[7]=E*w+y*R+x*V+I*$,s[11]=E*B+y*U+x*k+I*te,s[15]=E*S+y*F+x*X+I*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],r=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],A=e[7],m=e[11],_=e[15];return p*(+s*l*d-i*c*d-s*r*h+n*c*h+i*r*f-n*l*f)+A*(+t*l*f-t*c*h+s*o*h-i*o*f+i*c*u-s*l*u)+m*(+t*c*d-t*r*f-s*o*d+n*o*f+s*r*u-n*c*u)+_*(-i*r*u-t*l*d+t*r*h+i*o*d-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],A=e[13],m=e[14],_=e[15],E=d*m*c-A*h*c+A*l*f-r*m*f-d*l*_+r*h*_,y=p*h*c-u*m*c-p*l*f+o*m*f+u*l*_-o*h*_,x=u*A*c-p*d*c+p*r*f-o*A*f-u*r*_+o*d*_,I=p*d*l-u*A*l-p*r*h+o*A*h+u*r*m-o*d*m,T=t*E+n*y+i*x+s*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return e[0]=E*w,e[1]=(A*h*s-d*m*s-A*i*f+n*m*f+d*i*_-n*h*_)*w,e[2]=(r*m*s-A*l*s+A*i*c-n*m*c-r*i*_+n*l*_)*w,e[3]=(d*l*s-r*h*s-d*i*c+n*h*c+r*i*f-n*l*f)*w,e[4]=y*w,e[5]=(u*m*s-p*h*s+p*i*f-t*m*f-u*i*_+t*h*_)*w,e[6]=(p*l*s-o*m*s-p*i*c+t*m*c+o*i*_-t*l*_)*w,e[7]=(o*h*s-u*l*s+u*i*c-t*h*c-o*i*f+t*l*f)*w,e[8]=x*w,e[9]=(p*d*s-u*A*s-p*n*f+t*A*f+u*n*_-t*d*_)*w,e[10]=(o*A*s-p*r*s+p*n*c-t*A*c-o*n*_+t*r*_)*w,e[11]=(u*r*s-o*d*s-u*n*c+t*d*c+o*n*f-t*r*f)*w,e[12]=I*w,e[13]=(u*A*i-p*d*i+p*n*h-t*A*h-u*n*m+t*d*m)*w,e[14]=(p*r*i-o*A*i-p*n*l+t*A*l+o*n*m-t*r*m)*w,e[15]=(o*d*i-u*r*i+u*n*l-t*d*l-o*n*h+t*r*h)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,r=e.y,l=e.z,c=s*o,u=s*r;return this.set(c*o+n,c*r-i*l,c*l+i*r,0,c*r+i*l,u*r+n,u*l-i*o,0,c*l-i*r,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,r=t._z,l=t._w,c=s+s,u=o+o,d=r+r,h=s*c,f=s*u,p=s*d,A=o*u,m=o*d,_=r*d,E=l*c,y=l*u,x=l*d,I=n.x,T=n.y,w=n.z;return i[0]=(1-(A+_))*I,i[1]=(f+x)*I,i[2]=(p-y)*I,i[3]=0,i[4]=(f-x)*T,i[5]=(1-(h+_))*T,i[6]=(m+E)*T,i[7]=0,i[8]=(p+y)*w,i[9]=(m-E)*w,i[10]=(1-(h+A))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ta.set(i[0],i[1],i[2]).length(),o=Ta.set(i[4],i[5],i[6]).length(),r=Ta.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],wn.copy(this);let c=1/s,u=1/o,d=1/r;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,t.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=r,this}makePerspective(e,t,n,i,s,o,r=$n){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),f,p;if(r===$n)f=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(r===fr)f=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,r=$n){let l=this.elements,c=1/(t-e),u=1/(n-i),d=1/(o-s),h=(t+e)*c,f=(n+i)*u,p,A;if(r===$n)p=(o+s)*d,A=-2*d;else if(r===fr)p=s*d,A=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=A,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ta=new M,wn=new pe,RA=new M(0,0,0),IA=new M(1,1,1),xi=new M,Ho=new M,un=new M,Vh=new pe,Gh=new Pe,an=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],r=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ht(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},BA=0,Wh=new M,Ma=new Pe,qn=new pe,Qo=new M,bs=new M,DA=new M,LA=new Pe,Xh=new M(1,0,0),Kh=new M(0,1,0),qh=new M(0,0,1),Yh={type:"added"},OA={type:"removed"},Ca={type:"childadded",child:null},fc={type:"childremoved",child:null},gt=class a extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BA++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new M,t=new an,n=new Pe,i=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Ue}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(Kh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(Kh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(bs,Qo,this.up):qn.lookAt(Qo,bs,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),Ma.setFromRotationMatrix(qn),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(OA),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,DA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,LA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(e.materials,this.material[l]));i.material=r}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let l=this.animations[r];i.animations.push(s(e.animations,l))}}if(t){let r=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(r){let l=[];for(let c in r){let u=r[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};gt.DEFAULT_UP=new M(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new M,Yn=new M,pc=new M,Jn=new M,wa=new M,Ra=new M,Jh=new M,_c=new M,mc=new M,Ac=new M,xc=new ce,gc=new ce,vc=new ce,na=class a{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Rn.subVectors(e,t),i.cross(Rn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Rn.subVectors(i,t),Yn.subVectors(n,t),pc.subVectors(e,t);let o=Rn.dot(Rn),r=Rn.dot(Yn),l=Rn.dot(pc),c=Yn.dot(Yn),u=Yn.dot(pc),d=o*c-r*r;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-r*u)*h,p=(o*u-r*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,i,s,o,r,l){return this.getBarycoord(e,t,n,i,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(r,Jn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return xc.setScalar(0),gc.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,n),vc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(xc,s.x),o.addScaledVector(gc,s.y),o.addScaledVector(vc,s.z),o}static isFrontFacing(e,t,n,i){return Rn.subVectors(n,t),Yn.subVectors(e,t),Rn.cross(Yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Rn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,r;wa.subVectors(i,n),Ra.subVectors(s,n),_c.subVectors(e,n);let l=wa.dot(_c),c=Ra.dot(_c);if(l<=0&&c<=0)return t.copy(n);mc.subVectors(e,i);let u=wa.dot(mc),d=Ra.dot(mc);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(wa,o);Ac.subVectors(e,s);let f=wa.dot(Ac),p=Ra.dot(Ac);if(p>=0&&f<=p)return t.copy(s);let A=f*c-l*p;if(A<=0&&c>=0&&p<=0)return r=c/(c-p),t.copy(n).addScaledVector(Ra,r);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Jh.subVectors(s,i),r=(d-u)/(d-u+(f-p)),t.copy(i).addScaledVector(Jh,r);let _=1/(m+A+h);return o=A*_,r=h*_,t.copy(n).addScaledVector(wa,o).addScaledVector(Ra,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function yc(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=He.workingColorSpace){if(e=Uu(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=yc(o,s,e+1/3),this.g=yc(o,s,e),this.b=yc(o,s,e-1/3)}return He.toWorkingColorSpace(this,i),this}setStyle(e,t=Ke){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=vp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return He.fromWorkingColorSpace(Wt.copy(this),e),Math.round(Ht(Wt.r*255,0,255))*65536+Math.round(Ht(Wt.g*255,0,255))*256+Math.round(Ht(Wt.b*255,0,255))}getHexString(e=Ke){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(Wt.copy(this),t);let n=Wt.r,i=Wt.g,s=Wt.b,o=Math.max(n,i,s),r=Math.min(n,i,s),l,c,u=(r+o)/2;if(r===o)l=0,c=0;else{let d=o-r;switch(c=u<=.5?d/(o+r):d/(2-o-r),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Ke){He.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,i=Wt.b;return e!==Ke?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Vo);let n=Ls(gi.h,Vo.h,t),i=Ls(gi.s,Vo.s,t),s=Ls(gi.l,Vo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new me;me.NAMES=vp;var PA=0,sn=class extends ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PA++}),this.uuid=Ln(),this.name="",this.blending=za,this.side=Ct,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ti,this.blendDst=sa,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=On,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=In,this.stencilZFail=In,this.stencilZPass=In,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==za&&(n.blending=this.blending),this.side!==Ct&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ti&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==ta&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==On&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ja&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==In&&(n.stencilFail=this.stencilFail),this.stencilZFail!==In&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==In&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let r in s){let l=s[r];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bt=class extends sn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new M,Go=new fe,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=Ot,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==su&&(e.usage=this.usage),e}};var Ar=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},zA=0,An=new pe,Ec=new gt,Ia=new M,dn=new yt,Ss=new yt,Ut=new M,St=class a extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zA++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gp(e)?xr:Ar)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ia).negate(),this.translate(Ia.x,Ia.y,Ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let r=t[s];Ss.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(dn.min,Ss.min),dn.expandByPoint(Ut),Ut.addVectors(dn.max,Ss.max),dn.expandByPoint(Ut)):(dn.expandByPoint(Ss.min),dn.expandByPoint(Ss.max))}dn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){let r=t[s],l=this.morphTargetsRelative;for(let c=0,u=r.count;c<u;c++)Ut.fromBufferAttribute(r,c),l&&(Ia.fromBufferAttribute(e,c),Ut.add(Ia)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),r=[],l=[];for(let B=0;B<n.count;B++)r[B]=new M,l[B]=new M;let c=new M,u=new M,d=new M,h=new fe,f=new fe,p=new fe,A=new M,m=new M;function _(B,S,g){c.fromBufferAttribute(n,B),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,g),h.fromBufferAttribute(s,B),f.fromBufferAttribute(s,S),p.fromBufferAttribute(s,g),u.sub(c),d.sub(c),f.sub(h),p.sub(h);let R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(A.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(R),r[B].add(A),r[S].add(A),r[g].add(A),l[B].add(m),l[S].add(m),l[g].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let B=0,S=E.length;B<S;++B){let g=E[B],R=g.start,U=g.count;for(let F=R,L=R+U;F<L;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new M,x=new M,I=new M,T=new M;function w(B){I.fromBufferAttribute(i,B),T.copy(I);let S=r[B];y.copy(S),y.sub(I.multiplyScalar(I.dot(S))).normalize(),x.crossVectors(T,S);let R=x.dot(l[B])<0?-1:1;o.setXYZW(B,y.x,y.y,y.z,R)}for(let B=0,S=E.length;B<S;++B){let g=E[B],R=g.start,U=g.count;for(let F=R,L=R+U;F<L;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new M,s=new M,o=new M,r=new M,l=new M,c=new M,u=new M,d=new M;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),A=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),r.fromBufferAttribute(n,p),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,m),r.add(u),l.add(u),c.add(u),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(r,l){let c=r.array,u=r.itemSize,d=r.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let A=0,m=l.length;A<m;A++){r.isInterleavedBufferAttribute?f=l[A]*r.data.stride+r.offset:f=l[A]*u;for(let _=0;_<u;_++)h[p++]=c[f++]}return new ct(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let r in i){let l=i[r],c=e(l,n);t.setAttribute(r,c)}let s=this.morphAttributes;for(let r in s){let l=[],c=s[r];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let r=0,l=o.length;r<l;r++){let c=o[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new pe,qi=new Mi,Wo=new Mt,Zh=new M,Xo=new M,Ko=new M,qo=new M,bc=new M,Yo=new M,$h=new M,Jo=new M,lt=class extends gt{constructor(e=new St,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let r=this.morphTargetInfluences;if(s&&r){Yo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=r[l],d=s[l];u!==0&&(bc.fromBufferAttribute(d,e),o?Yo.addScaledVector(bc,u):Yo.addScaledVector(bc.sub(t),u))}t.add(Yo)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(Wo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Wo,Zh)===null||qi.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(jh.copy(s).invert(),qi.copy(e.ray).applyMatrix4(jh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let p=0,A=h.length;p<A;p++){let m=h[p],_=o[m.materialIndex],E=Math.max(m.start,f.start),y=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let x=E,I=y;x<I;x+=3){let T=r.getX(x),w=r.getX(x+1),B=r.getX(x+2);i=jo(this,_,e,n,c,u,d,T,w,B),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),A=Math.min(r.count,f.start+f.count);for(let m=p,_=A;m<_;m+=3){let E=r.getX(m),y=r.getX(m+1),x=r.getX(m+2);i=jo(this,o,e,n,c,u,d,E,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,A=h.length;p<A;p++){let m=h[p],_=o[m.materialIndex],E=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=E,I=y;x<I;x+=3){let T=x,w=x+1,B=x+2;i=jo(this,_,e,n,c,u,d,T,w,B),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),A=Math.min(l.count,f.start+f.count);for(let m=p,_=A;m<_;m+=3){let E=m,y=m+1,x=m+2;i=jo(this,o,e,n,c,u,d,E,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function FA(a,e,t,n,i,s,o,r){let l;if(e.side===mt?l=n.intersectTriangle(o,s,i,!0,r):l=n.intersectTriangle(i,s,o,e.side===Ct,r),l===null)return null;Jo.copy(r),Jo.applyMatrix4(a.matrixWorld);let c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:a}}function jo(a,e,t,n,i,s,o,r,l,c){a.getVertexPosition(r,Xo),a.getVertexPosition(l,Ko),a.getVertexPosition(c,qo);let u=FA(a,e,t,n,Xo,Ko,qo,$h);if(u){let d=new M;na.getBarycoord($h,Xo,Ko,qo,d),i&&(u.uv=na.getInterpolatedAttribute(i,r,l,c,d,new fe)),s&&(u.uv1=na.getInterpolatedAttribute(s,r,l,c,d,new fe)),o&&(u.normal=na.getInterpolatedAttribute(o,r,l,c,d,new M),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:r,b:l,c,normal:new M,materialIndex:0};na.getNormal(Xo,Ko,qo,h.normal),u.face=h,u.barycoord=d}return u}var Ys=class a extends St{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let r=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(d,2));function p(A,m,_,E,y,x,I,T,w,B,S){let g=x/w,R=I/B,U=x/2,F=I/2,L=T/2,V=w+1,k=B+1,X=0,N=0,$=new M;for(let te=0;te<k;te++){let re=te*R-F;for(let Me=0;Me<V;Me++){let q=Me*g-U;$[A]=q*E,$[m]=re*y,$[_]=L,c.push($.x,$.y,$.z),$[A]=0,$[m]=0,$[_]=T>0?1:-1,u.push($.x,$.y,$.z),d.push(Me/w),d.push(1-te/B),X+=1}}for(let te=0;te<B;te++)for(let re=0;re<w;re++){let Me=h+re+V*te,q=h+re+V*(te+1),H=h+(re+1)+V*(te+1),J=h+(re+1)+V*te;l.push(Me,q,J),l.push(q,H,J),N+=6}r.addGroup(f,N,S),f+=N,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $a(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(a){let e={};for(let t=0;t<a.length;t++){let n=$a(a[t]);for(let i in n)e[i]=n[i]}return e}function UA(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function yp(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var NA={clone:$a,merge:jt},kA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends sn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kA,this.fragmentShader=HA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$a(e.uniforms),this.uniformsGroups=UA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gr=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new M,ef=new fe,tf=new fe,Bt=class extends gr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ba=-90,Da=1,Js=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Ba,Da,e,t);i.layers=this.layers,this.add(i);let s=new Bt(Ba,Da,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Ba,Da,e,t);o.layers=this.layers,this.add(o);let r=new Bt(Ba,Da,e,t);r.layers=this.layers,this.add(r);let l=new Bt(Ba,Da,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Ba,Da,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,r,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,r,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,r),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},es=class extends wt{constructor(e,t,n,i,s,o,r,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ra,super(e,t,n,i,s,o,r,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},js=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new es(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ys(5,5,5),s=new Qe({name:"CubemapFromEquirect",uniforms:$a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mt,blending:gn});s.uniforms.tEquirect.value=t;let o=new lt(i,s),r=t.minFilter;return t.minFilter===Kt&&(t.minFilter=pt),new Js(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Sc=new M,QA=new M,VA=new Ue,Bn=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Sc.subVectors(n,t).cross(QA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||VA.getNormalMatrix(e),i=this.coplanarPoint(Sc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Mt,Zo=new M,Ci=class{constructor(e=new Bn,t=new Bn,n=new Bn,i=new Bn,s=new Bn,o=new Bn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){let n=this.planes,i=e.elements,s=i[0],o=i[1],r=i[2],l=i[3],c=i[4],u=i[5],d=i[6],h=i[7],f=i[8],p=i[9],A=i[10],m=i[11],_=i[12],E=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,h-c,m-f,x-_).normalize(),n[1].setComponents(l+s,h+c,m+f,x+_).normalize(),n[2].setComponents(l+o,h+u,m+p,x+E).normalize(),n[3].setComponents(l-o,h-u,m-p,x-E).normalize(),n[4].setComponents(l-r,h-d,m-A,x-y).normalize(),t===$n)n[5].setComponents(l+r,h+d,m+A,x+y).normalize();else if(t===fr)n[5].setComponents(r,d,A,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Zo.x=i.normal.x>0?e.max.x:e.min.x,Zo.y=i.normal.y>0?e.max.y:e.min.y,Zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ep(){let a=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function GA(a){let e=new WeakMap;function t(r,l){let c=r.array,u=r.usage,d=c.byteLength,h=a.createBuffer();a.bindBuffer(l,h),a.bufferData(l,c,u),r.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,c){let u=l.array,d=l.updateRanges;if(a.bindBuffer(c,r),d.length===0)a.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],A=d[f];A.start<=p.start+p.count+1?p.count=Math.max(p.count,A.start+A.count-p.start):(++h,d[h]=A)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let A=d[f];a.bufferSubData(c,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);let l=e.get(r);l&&(a.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let u=e.get(r);(!u||u.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:s,update:o}}var wi=class a extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,r=Math.floor(n),l=Math.floor(i),c=r+1,u=l+1,d=e/r,h=t/l,f=[],p=[],A=[],m=[];for(let _=0;_<u;_++){let E=_*h-o;for(let y=0;y<c;y++){let x=y*d-s;p.push(x,-E,0),A.push(0,0,1),m.push(y/r),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let E=0;E<r;E++){let y=E+c*_,x=E+c*(_+1),I=E+1+c*(_+1),T=E+1+c*_;f.push(y,x,T),f.push(x,I,T)}this.setIndex(f),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(A,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}},WA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,XA=`#ifdef USE_ALPHAHASH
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
#endif`,KA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jA=`#ifdef USE_AOMAP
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
#endif`,ZA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$A=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zx=`uniform bool receiveShadow;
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
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qx=`PhysicalMaterial material;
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
#endif`,Vx=`struct PhysicalMaterial {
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
}`,Gx=`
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e1=`#if defined( USE_POINTS_UV )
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
#endif`,t1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`#ifdef USE_MORPHTARGETS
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
#endif`,r1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W1=`uniform sampler2D t2D;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,Z1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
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
}`,ig=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,Ag=`#define TOON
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
}`,xg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:WA,alphahash_pars_fragment:XA,alphamap_fragment:KA,alphamap_pars_fragment:qA,alphatest_fragment:YA,alphatest_pars_fragment:JA,aomap_fragment:jA,aomap_pars_fragment:ZA,batching_pars_vertex:$A,batching_vertex:ex,begin_vertex:tx,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:ax,bumpmap_pars_fragment:sx,clipping_planes_fragment:ox,clipping_planes_pars_fragment:rx,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:ux,color_pars_fragment:dx,color_pars_vertex:hx,color_vertex:fx,common:px,cube_uv_reflection_fragment:_x,defaultnormal_vertex:mx,displacementmap_pars_vertex:Ax,displacementmap_vertex:xx,emissivemap_fragment:gx,emissivemap_pars_fragment:vx,colorspace_fragment:yx,colorspace_pars_fragment:Ex,envmap_fragment:bx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:Tx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Fx,envmap_vertex:Cx,fog_vertex:wx,fog_pars_vertex:Rx,fog_fragment:Ix,fog_pars_fragment:Bx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Lx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Px,lights_pars_begin:zx,lights_toon_fragment:Ux,lights_toon_pars_fragment:Nx,lights_phong_fragment:kx,lights_phong_pars_fragment:Hx,lights_physical_fragment:Qx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Gx,lights_fragment_maps:Wx,lights_fragment_end:Xx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:qx,logdepthbuf_pars_vertex:Yx,logdepthbuf_vertex:Jx,map_fragment:jx,map_pars_fragment:Zx,map_particle_fragment:$x,map_particle_pars_fragment:e1,metalnessmap_fragment:t1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:a1,morphnormal_vertex:s1,morphtarget_pars_vertex:o1,morphtarget_vertex:r1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:u1,normal_pars_vertex:d1,normal_vertex:h1,normalmap_pars_fragment:f1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:m1,iridescence_pars_fragment:A1,opaque_fragment:x1,packing:g1,premultiplied_alpha_fragment:v1,project_vertex:y1,dithering_fragment:E1,dithering_pars_fragment:b1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:C1,shadowmap_vertex:w1,shadowmask_pars_fragment:R1,skinbase_vertex:I1,skinning_pars_vertex:B1,skinning_vertex:D1,skinnormal_vertex:L1,specularmap_fragment:O1,specularmap_pars_fragment:P1,tonemapping_fragment:z1,tonemapping_pars_fragment:F1,transmission_fragment:U1,transmission_pars_fragment:N1,uv_pars_fragment:k1,uv_pars_vertex:H1,uv_vertex:Q1,worldpos_vertex:V1,background_vert:G1,background_frag:W1,backgroundCube_vert:X1,backgroundCube_frag:K1,cube_vert:q1,cube_frag:Y1,depth_vert:J1,depth_frag:j1,distanceRGBA_vert:Z1,distanceRGBA_frag:$1,equirect_vert:eg,equirect_frag:tg,linedashed_vert:ng,linedashed_frag:ig,meshbasic_vert:ag,meshbasic_frag:sg,meshlambert_vert:og,meshlambert_frag:rg,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:hg,meshphong_frag:fg,meshphysical_vert:pg,meshphysical_frag:_g,meshtoon_vert:mg,meshtoon_frag:Ag,points_vert:xg,points_frag:gg,shadow_vert:vg,shadow_frag:yg,sprite_vert:Eg,sprite_frag:bg},ae={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Un={basic:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new me(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:jt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:jt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new me(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:jt([ae.points,ae.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:jt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:jt([ae.common,ae.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:jt([ae.sprite,ae.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:jt([ae.common,ae.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:jt([ae.lights,ae.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Un.physical={uniforms:jt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var $o={r:0,b:0,g:0},Ji=new an,Sg=new pe;function Tg(a,e,t,n,i,s,o){let r=new me(0),l=s===!0?0:1,c,u,d=null,h=0,f=null;function p(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function A(E){let y=!1,x=p(E);x===null?_(r,l):x&&x.isColor&&(_(x,1),y=!0);let I=a.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(a.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(E,y){let x=p(y);x&&(x.isCubeTexture||x.mapping===Nr)?(u===void 0&&(u=new lt(new Ys(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:$a(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ji.copy(y.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(Ji)),u.material.toneMapped=He.getTransfer(x.colorSpace)!==at,(d!==x||h!==x.version||f!==a.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,f=a.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new lt(new wi(2,2),new Qe({name:"BackgroundMaterial",uniforms:$a(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=He.getTransfer(x.colorSpace)!==at,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,f=a.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function _(E,y){E.getRGB($o,yp(a)),n.buffers.color.setClear($o.r,$o.g,$o.b,y,o)}return{getClearColor:function(){return r},setClearColor:function(E,y=1){r.set(E),l=y,_(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,_(r,l)},render:A,addToRenderList:m}}function Mg(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function r(g,R,U,F,L){let V=!1,k=d(F,U,R);s!==k&&(s=k,c(s.object)),V=f(g,F,U,L),V&&p(g,F,U,L),L!==null&&e.update(L,a.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(g,R,U,F),L!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return a.createVertexArray()}function c(g){return a.bindVertexArray(g)}function u(g){return a.deleteVertexArray(g)}function d(g,R,U){let F=U.wireframe===!0,L=n[g.id];L===void 0&&(L={},n[g.id]=L);let V=L[R.id];V===void 0&&(V={},L[R.id]=V);let k=V[F];return k===void 0&&(k=h(l()),V[F]=k),k}function h(g){let R=[],U=[],F=[];for(let L=0;L<t;L++)R[L]=0,U[L]=0,F[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:F,object:g,attributes:{},index:null}}function f(g,R,U,F){let L=s.attributes,V=R.attributes,k=0,X=U.getAttributes();for(let N in X)if(X[N].location>=0){let te=L[N],re=V[N];if(re===void 0&&(N==="instanceMatrix"&&g.instanceMatrix&&(re=g.instanceMatrix),N==="instanceColor"&&g.instanceColor&&(re=g.instanceColor)),te===void 0||te.attribute!==re||re&&te.data!==re.data)return!0;k++}return s.attributesNum!==k||s.index!==F}function p(g,R,U,F){let L={},V=R.attributes,k=0,X=U.getAttributes();for(let N in X)if(X[N].location>=0){let te=V[N];te===void 0&&(N==="instanceMatrix"&&g.instanceMatrix&&(te=g.instanceMatrix),N==="instanceColor"&&g.instanceColor&&(te=g.instanceColor));let re={};re.attribute=te,te&&te.data&&(re.data=te.data),L[N]=re,k++}s.attributes=L,s.attributesNum=k,s.index=F}function A(){let g=s.newAttributes;for(let R=0,U=g.length;R<U;R++)g[R]=0}function m(g){_(g,0)}function _(g,R){let U=s.newAttributes,F=s.enabledAttributes,L=s.attributeDivisors;U[g]=1,F[g]===0&&(a.enableVertexAttribArray(g),F[g]=1),L[g]!==R&&(a.vertexAttribDivisor(g,R),L[g]=R)}function E(){let g=s.newAttributes,R=s.enabledAttributes;for(let U=0,F=R.length;U<F;U++)R[U]!==g[U]&&(a.disableVertexAttribArray(U),R[U]=0)}function y(g,R,U,F,L,V,k){k===!0?a.vertexAttribIPointer(g,R,U,L,V):a.vertexAttribPointer(g,R,U,F,L,V)}function x(g,R,U,F){A();let L=F.attributes,V=U.getAttributes(),k=R.defaultAttributeValues;for(let X in V){let N=V[X];if(N.location>=0){let $=L[X];if($===void 0&&(X==="instanceMatrix"&&g.instanceMatrix&&($=g.instanceMatrix),X==="instanceColor"&&g.instanceColor&&($=g.instanceColor)),$!==void 0){let te=$.normalized,re=$.itemSize,Me=e.get($);if(Me===void 0)continue;let q=Me.buffer,H=Me.type,J=Me.bytesPerElement,_e=H===a.INT||H===a.UNSIGNED_INT||$.gpuType===Du;if($.isInterleavedBufferAttribute){let se=$.data,we=se.stride,Be=$.offset;if(se.isInstancedInterleavedBuffer){for(let Oe=0;Oe<N.locationSize;Oe++)_(N.location+Oe,se.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Oe=0;Oe<N.locationSize;Oe++)m(N.location+Oe);a.bindBuffer(a.ARRAY_BUFFER,q);for(let Oe=0;Oe<N.locationSize;Oe++)y(N.location+Oe,re/N.locationSize,H,te,we*J,(Be+re/N.locationSize*Oe)*J,_e)}else{if($.isInstancedBufferAttribute){for(let se=0;se<N.locationSize;se++)_(N.location+se,$.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let se=0;se<N.locationSize;se++)m(N.location+se);a.bindBuffer(a.ARRAY_BUFFER,q);for(let se=0;se<N.locationSize;se++)y(N.location+se,re/N.locationSize,H,te,re*J,re/N.locationSize*se*J,_e)}}else if(k!==void 0){let te=k[X];if(te!==void 0)switch(te.length){case 2:a.vertexAttrib2fv(N.location,te);break;case 3:a.vertexAttrib3fv(N.location,te);break;case 4:a.vertexAttrib4fv(N.location,te);break;default:a.vertexAttrib1fv(N.location,te)}}}}E()}function I(){B();for(let g in n){let R=n[g];for(let U in R){let F=R[U];for(let L in F)u(F[L].object),delete F[L];delete R[U]}delete n[g]}}function T(g){if(n[g.id]===void 0)return;let R=n[g.id];for(let U in R){let F=R[U];for(let L in F)u(F[L].object),delete F[L];delete R[U]}delete n[g.id]}function w(g){for(let R in n){let U=n[R];if(U[g.id]===void 0)continue;let F=U[g.id];for(let L in F)u(F[L].object),delete F[L];delete U[g.id]}}function B(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:B,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:A,enableAttribute:m,disableUnusedAttributes:E}}function Cg(a,e,t){let n;function i(c){n=c}function s(c,u){a.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(a.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function r(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let p=0;p<d;p++)f+=u[p];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let p=0;for(let A=0;A<d;A++)p+=u[A]*h[A];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function wg(a,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==_t&&n.convert(w)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(w){let B=w===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==xt&&n.convert(w)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ot&&!B)}function l(w){if(w==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),p=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),_=a.getParameter(a.MAX_VERTEX_ATTRIBS),E=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),y=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,T=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:A,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:I,maxSamples:T}}function Rg(a){let e=this,t=null,n=0,i=!1,s=!1,o=new Bn,r=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,A=d.clipIntersection,m=d.clipShadows,_=a.get(d);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let E=s?0:n,y=E*4,x=_.clippingState||null;l.value=x,x=u(p,h,y,f);for(let I=0;I!==y;++I)x[I]=t[I];_.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let A=d!==null?d.length:0,m=null;if(A!==0){if(m=l.value,p!==!0||m===null){let _=f+A*4,E=h.matrixWorldInverse;r.getNormalMatrix(E),(m===null||m.length<_)&&(m=new Float32Array(_));for(let y=0,x=f;y!==A;++y,x+=4)o.copy(d[y]).applyMatrix4(E,r),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}function Ig(a){let e=new WeakMap;function t(o,r){return r===Nc?o.mapping=ra:r===kc&&(o.mapping=Ga),o}function n(o){if(o&&o.isTexture){let r=o.mapping;if(r===Nc||r===kc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new js(l.height);return c.fromEquirectangularTexture(a,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let r=o.target;r.removeEventListener("dispose",i);let l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var kn=class extends gr{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,r=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=u*this.view.offsetY,l=r-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pa=4,nf=[.125,.215,.35,.446,.526,.582],ia=20,Tc=new kn,af=new me,Mc=null,Cc=0,wc=0,Rc=!1,ea=(1+Math.sqrt(5))/2,La=1/ea,sf=[new M(-ea,La,0),new M(ea,La,0),new M(-La,0,ea),new M(La,0,ea),new M(0,ea,-La),new M(0,ea,La),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)],vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Mc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mc,Cc,wc),this._renderer.xr.enabled=Rc,e.scissorTest=!1,er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ra||e.mapping===Ga?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pt,minFilter:pt,generateMipmaps:!1,type:Yt,format:_t,colorSpace:Dt,depthBuffer:!1},i=of(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(s)),this._blurMaterial=Dg(s,e,t)}return i}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Tc)}_sceneToCubeUV(e,t,n,i){let r=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(af),u.toneMapping=bi,u.autoClear=!1;let f=new bt({name:"PMREM.Background",side:mt,depthWrite:!1,depthTest:!1}),p=new lt(new Ys,f),A=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,A=!0):(f.color.copy(af),A=!0);for(let _=0;_<6;_++){let E=_%3;E===0?(r.up.set(0,l[_],0),r.lookAt(c[_],0,0)):E===1?(r.up.set(0,0,l[_]),r.lookAt(0,c[_],0)):(r.up.set(0,l[_],0),r.lookAt(0,0,c[_]));let y=this._cubeSize;er(i,E*y,_>2?y:0,y,y),u.setRenderTarget(i),A&&u.render(p,r),u.render(e,r)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ra||e.mapping===Ga;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;let l=this._cubeSize;er(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Tc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=sf[(i-s-1)%sf.length];this._blur(e,s-1,s,o,r)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,r){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new lt(this._lodPlanes[i],c),h=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ia-1),A=s/p,m=isFinite(s)?1+Math.floor(u*A):ia;m>ia&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ia}`);let _=[],E=0;for(let w=0;w<ia;++w){let B=w/A,S=Math.exp(-B*B/2);_.push(S),w===0?E+=S:w<m&&(E+=2*S)}for(let w=0;w<_.length;w++)_[w]=_[w]/E;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=_,h.latitudinal.value=o==="latitudinal",r&&(h.poleAxis.value=r);let{_lodMax:y}=this;h.dTheta.value=p,h.mipInt.value=y-n;let x=this._sizeLods[i],I=3*x*(i>y-Pa?i-y+Pa:0),T=4*(this._cubeSize-x);er(t,I,T,3*x,2*x),l.setRenderTarget(t),l.render(d,Tc)}};function Bg(a){let e=[],t=[],n=[],i=a,s=a-Pa+1+nf.length;for(let o=0;o<s;o++){let r=Math.pow(2,i);t.push(r);let l=1/r;o>a-Pa?l=nf[o-a+Pa-1]:o===0&&(l=0),n.push(l);let c=1/(r-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,p=6,A=3,m=2,_=1,E=new Float32Array(A*p*f),y=new Float32Array(m*p*f),x=new Float32Array(_*p*f);for(let T=0;T<f;T++){let w=T%3*2/3-1,B=T>2?0:-1,S=[w,B,0,w+2/3,B,0,w+2/3,B+1,0,w,B,0,w+2/3,B+1,0,w,B+1,0];E.set(S,A*p*T),y.set(h,m*p*T);let g=[T,T,T,T,T,T];x.set(g,_*p*T)}let I=new St;I.setAttribute("position",new ct(E,A)),I.setAttribute("uv",new ct(y,m)),I.setAttribute("faceIndex",new ct(x,_)),e.push(I),i>Pa&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function of(a,e,t){let n=new qt(a,e,t);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function Dg(a,e,t){let n=new Float32Array(ia),i=new M(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:ia,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function rf(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function lf(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Nu(){return`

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
	`}function Lg(a){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){let l=r.mapping,c=l===Nc||l===kc,u=l===ra||l===Ga;if(c||u){let d=e.get(r),h=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==h)return t===null&&(t=new vr(a)),d=c?t.fromEquirectangular(r,d):t.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),d.texture;if(d!==void 0)return d.texture;{let f=r.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new vr(a)),d=c?t.fromEquirectangular(r):t.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),r.addEventListener("dispose",s),d.texture):null}}}return r}function i(r){let l=0,c=6;for(let u=0;u<c;u++)r[u]!==void 0&&l++;return l===c}function s(r){let l=r.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Og(a){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Pg(a,e,t,n){let i={},s=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);for(let p in h.morphAttributes){let A=h.morphAttributes[p];for(let m=0,_=A.length;m<_;m++)e.remove(A[m])}h.removeEventListener("dispose",o),delete i[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function r(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],a.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let A=f[p];for(let m=0,_=A.length;m<_;m++)e.update(A[m],a.ARRAY_BUFFER)}}function c(d){let h=[],f=d.index,p=d.attributes.position,A=0;if(f!==null){let E=f.array;A=f.version;for(let y=0,x=E.length;y<x;y+=3){let I=E[y+0],T=E[y+1],w=E[y+2];h.push(I,T,T,w,w,I)}}else if(p!==void 0){let E=p.array;A=p.version;for(let y=0,x=E.length/3-1;y<x;y+=3){let I=y+0,T=y+1,w=y+2;h.push(I,T,T,w,w,I)}}else return;let m=new(gp(h)?xr:Ar)(h,1);m.version=A;let _=s.get(d);_&&e.remove(_),s.set(d,m)}function u(d){let h=s.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:r,update:l,getWireframeAttribute:u}}function zg(a,e,t){let n;function i(h){n=h}let s,o;function r(h){s=h.type,o=h.bytesPerElement}function l(h,f){a.drawElements(n,f,s,h*o),t.update(f,n,1)}function c(h,f,p){p!==0&&(a.drawElementsInstanced(n,f,s,h*o,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_];t.update(m,n,1)}function d(h,f,p,A){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<h.length;_++)c(h[_]/o,f[_],A[_]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,A,0,p);let _=0;for(let E=0;E<p;E++)_+=f[E]*A[E];t.update(_,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Fg(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,r){switch(t.calls++,o){case a.TRIANGLES:t.triangles+=r*(s/3);break;case a.LINES:t.lines+=r*(s/2);break;case a.LINE_STRIP:t.lines+=r*(s-1);break;case a.LINE_LOOP:t.lines+=r*s;break;case a.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ug(a,e,t){let n=new WeakMap,i=new ce;function s(o,r,l){let c=o.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(r);if(h===void 0||h.count!==d){let S=function(){w.dispose(),n.delete(r),r.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let f=r.morphAttributes.position!==void 0,p=r.morphAttributes.normal!==void 0,A=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],_=r.morphAttributes.normal||[],E=r.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),A===!0&&(y=3);let x=r.attributes.position.count*y,I=1;x>e.maxTextureSize&&(I=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*I*4*d),w=new _r(T,x,I,d);w.type=Ot,w.needsUpdate=!0;let B=y*4;for(let g=0;g<d;g++){let R=m[g],U=_[g],F=E[g],L=x*I*4*g;for(let V=0;V<R.count;V++){let k=V*B;f===!0&&(i.fromBufferAttribute(R,V),T[L+k+0]=i.x,T[L+k+1]=i.y,T[L+k+2]=i.z,T[L+k+3]=0),p===!0&&(i.fromBufferAttribute(U,V),T[L+k+4]=i.x,T[L+k+5]=i.y,T[L+k+6]=i.z,T[L+k+7]=0),A===!0&&(i.fromBufferAttribute(F,V),T[L+k+8]=i.x,T[L+k+9]=i.y,T[L+k+10]=i.z,T[L+k+11]=F.itemSize===4?i.w:1)}}h={count:d,texture:w,size:new fe(x,I)},n.set(r,h),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,t);else{let f=0;for(let A=0;A<c.length;A++)f+=c[A];let p=r.morphTargetsRelative?1:1-f;l.getUniforms().setValue(a,"morphTargetBaseInfluence",p),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",h.size)}return{update:s}}function Ng(a,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function o(){i=new WeakMap}function r(l){let c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var ts=class extends wt{constructor(e,t,n,i,s,o,r,l,c,u=Fa){if(u!==Fa&&u!==Xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Fa&&(n=Nn),n===void 0&&u===Xa&&(n=Wa),super(null,i,s,o,r,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:At,this.minFilter=l!==void 0?l:At,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bp=new wt,cf=new ts(1,1),Sp=new _r,Tp=new qs,Mp=new es,uf=[],df=[],hf=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);function cs(a,e,t){let n=a[0];if(n<=0||n>0)return a;let i=e*t,s=uf[i];if(s===void 0&&(s=new Float32Array(i),uf[i]=s),e!==0){n.toArray(s,0);for(let o=1,r=0;o!==e;++o)r+=t,a[o].toArray(s,r)}return s}function Pt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function zt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function Vr(a,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function kg(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function Hg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;a.uniform2fv(this.addr,e),zt(t,e)}}function Qg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;a.uniform3fv(this.addr,e),zt(t,e)}}function Vg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;a.uniform4fv(this.addr,e),zt(t,e)}}function Gg(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Pt(t,n))return;pf.set(n),a.uniformMatrix2fv(this.addr,!1,pf),zt(t,n)}}function Wg(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Pt(t,n))return;ff.set(n),a.uniformMatrix3fv(this.addr,!1,ff),zt(t,n)}}function Xg(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Pt(t,n))return;hf.set(n),a.uniformMatrix4fv(this.addr,!1,hf),zt(t,n)}}function Kg(a,e){let t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function qg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;a.uniform2iv(this.addr,e),zt(t,e)}}function Yg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;a.uniform3iv(this.addr,e),zt(t,e)}}function Jg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;a.uniform4iv(this.addr,e),zt(t,e)}}function jg(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function Zg(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;a.uniform2uiv(this.addr,e),zt(t,e)}}function $g(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;a.uniform3uiv(this.addr,e),zt(t,e)}}function ev(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;a.uniform4uiv(this.addr,e),zt(t,e)}}function tv(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(cf.compareFunction=xp,s=cf):s=bp,t.setTexture2D(e||s,i)}function nv(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Tp,i)}function iv(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mp,i)}function av(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Sp,i)}function sv(a){switch(a){case 5126:return kg;case 35664:return Hg;case 35665:return Qg;case 35666:return Vg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return Kg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Jg;case 5125:return jg;case 36294:return Zg;case 36295:return $g;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return av}}function ov(a,e){a.uniform1fv(this.addr,e)}function rv(a,e){let t=cs(e,this.size,2);a.uniform2fv(this.addr,t)}function lv(a,e){let t=cs(e,this.size,3);a.uniform3fv(this.addr,t)}function cv(a,e){let t=cs(e,this.size,4);a.uniform4fv(this.addr,t)}function uv(a,e){let t=cs(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function dv(a,e){let t=cs(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function hv(a,e){let t=cs(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function fv(a,e){a.uniform1iv(this.addr,e)}function pv(a,e){a.uniform2iv(this.addr,e)}function _v(a,e){a.uniform3iv(this.addr,e)}function mv(a,e){a.uniform4iv(this.addr,e)}function Av(a,e){a.uniform1uiv(this.addr,e)}function xv(a,e){a.uniform2uiv(this.addr,e)}function gv(a,e){a.uniform3uiv(this.addr,e)}function vv(a,e){a.uniform4uiv(this.addr,e)}function yv(a,e,t){let n=this.cache,i=e.length,s=Vr(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||bp,s[o])}function Ev(a,e,t){let n=this.cache,i=e.length,s=Vr(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Tp,s[o])}function bv(a,e,t){let n=this.cache,i=e.length,s=Vr(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Mp,s[o])}function Sv(a,e,t){let n=this.cache,i=e.length,s=Vr(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Sp,s[o])}function Tv(a){switch(a){case 5126:return ov;case 35664:return rv;case 35665:return lv;case 35666:return cv;case 35674:return uv;case 35675:return dv;case 35676:return hv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return _v;case 35669:case 35673:return mv;case 5125:return Av;case 36294:return xv;case 36295:return gv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tv(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let r=i[s];r.setValue(e,t[r.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function _f(a,e){a.seq.push(e),a.map[e.id]=e}function Mv(a,e,t){let n=a.name,i=n.length;for(Ic.lastIndex=0;;){let s=Ic.exec(n),o=Ic.lastIndex,r=s[1],l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===i){_f(t,c===void 0?new lu(r,a,e):new cu(r,a,e));break}else{let d=t.map[r];d===void 0&&(d=new uu(r),_f(t,d)),t=d}}}var Qa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Mv(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let r=t[s],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function mf(a,e,t){let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}var Cv=37297,wv=0;function Rv(a,e){let t=a.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let r=o+1;n.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return n.join(`
`)}var Af=new Ue;function Iv(a){He._getMatrix(Af,He.workingColorSpace,a);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(a)){case Qr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function xf(a,e,t){let n=a.getShaderParameter(e,a.COMPILE_STATUS),i=a.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Rv(a.getShaderSource(e),o)}else return i}function Bv(a,e){let t=Iv(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dv(a,e){let t;switch(e){case H0:t="Linear";break;case Q0:t="Reinhard";break;case V0:t="Cineon";break;case G0:t="ACESFilmic";break;case X0:t="AgX";break;case K0:t="Neutral";break;case W0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tr=new M;function Lv(){He.getLuminanceCoefficients(tr);let a=tr.x.toFixed(4),e=tr.y.toFixed(4),t=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ov(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Pv(a){let e=[];for(let t in a){let n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zv(a,e){let t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=a.getActiveAttrib(e,i),o=s.name,r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),t[o]={type:s.type,location:a.getAttribLocation(e,o),locationSize:r}}return t}function Bs(a){return a!==""}function gf(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vf(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(a){return a.replace(Fv,Nv)}var Uv=new Map;function Nv(a,e){let t=ke[e];if(t===void 0){let n=Uv.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return du(t)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(a){return a.replace(kv,Hv)}function Hv(a,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ef(a){let e=`precision ${a.precision} float;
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
#define LOW_PRECISION`),e}function Qv(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Xf?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===I0?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function Vv(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case ra:case Ga:e="ENVMAP_TYPE_CUBE";break;case Nr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gv(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Ga:e="ENVMAP_MODE_REFRACTION";break}return e}function Wv(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Kf:e="ENVMAP_BLENDING_MULTIPLY";break;case N0:e="ENVMAP_BLENDING_MIX";break;case k0:e="ENVMAP_BLENDING_ADD";break}return e}function Xv(a){let e=a.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Kv(a,e,t,n){let i=a.getContext(),s=t.defines,o=t.vertexShader,r=t.fragmentShader,l=Qv(t),c=Vv(t),u=Gv(t),d=Wv(t),h=Xv(t),f=Ov(t),p=Pv(s),A=i.createProgram(),m,_,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bs).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bs).join(`
`),_.length>0&&(_+=`
`)):(m=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),_=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ke.tonemapping_pars_fragment:"",t.toneMapping!==bi?Dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Bv("linearToOutputTexel",t.outputColorSpace),Lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),o=du(o),o=gf(o,t),o=vf(o,t),r=du(r),r=gf(r,t),r=vf(r,t),o=yf(o),r=yf(r),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=E+m+o,x=E+_+r,I=mf(i,i.VERTEX_SHADER,y),T=mf(i,i.FRAGMENT_SHADER,x);i.attachShader(A,I),i.attachShader(A,T),t.index0AttributeName!==void 0?i.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(A,0,"position"),i.linkProgram(A);function w(R){if(a.debug.checkShaderErrors){let U=i.getProgramInfoLog(A).trim(),F=i.getShaderInfoLog(I).trim(),L=i.getShaderInfoLog(T).trim(),V=!0,k=!0;if(i.getProgramParameter(A,i.LINK_STATUS)===!1)if(V=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,A,I,T);else{let X=xf(i,I,"vertex"),N=xf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(A,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+X+`
`+N)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||L==="")&&(k=!1);k&&(R.diagnostics={runnable:V,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:L,prefix:_}})}i.deleteShader(I),i.deleteShader(T),B=new Qa(i,A),S=zv(i,A)}let B;this.getUniforms=function(){return B===void 0&&w(this),B};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=i.getProgramParameter(A,Cv)),g},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wv++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=I,this.fragmentShader=T,this}var qv=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fu(e),t.set(e,n)),n}},fu=class{constructor(e){this.id=qv++,this.code=e,this.usedTimes=0}};function Yv(a,e,t,n,i,s,o){let r=new mr,l=new hu,c=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,g,R,U,F){let L=U.fog,V=F.geometry,k=S.isMeshStandardMaterial?U.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),N=X&&X.mapping===Nr?X.image.height:null,$=p[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,re=te!==void 0?te.length:0,Me=0;V.morphAttributes.position!==void 0&&(Me=1),V.morphAttributes.normal!==void 0&&(Me=2),V.morphAttributes.color!==void 0&&(Me=3);let q,H,J,_e;if($){let nt=Un[$];q=nt.vertexShader,H=nt.fragmentShader}else q=S.vertexShader,H=S.fragmentShader,l.update(S),J=l.getVertexShaderID(S),_e=l.getFragmentShaderID(S);let se=a.getRenderTarget(),we=a.state.buffers.depth.getReversed(),Be=F.isInstancedMesh===!0,Oe=F.isBatchedMesh===!0,$e=!!S.map,qe=!!S.matcap,Tt=!!X,z=!!S.aoMap,_n=!!S.lightMap,Ge=!!S.bumpMap,We=!!S.normalMap,Re=!!S.displacementMap,ut=!!S.emissiveMap,Ce=!!S.metalnessMap,C=!!S.roughnessMap,v=S.anisotropy>0,Q=S.clearcoat>0,j=S.dispersion>0,ee=S.iridescence>0,Y=S.sheen>0,be=S.transmission>0,le=v&&!!S.anisotropyMap,Ae=Q&&!!S.clearcoatMap,Ye=Q&&!!S.clearcoatNormalMap,ne=Q&&!!S.clearcoatRoughnessMap,xe=ee&&!!S.iridescenceMap,Ie=ee&&!!S.iridescenceThicknessMap,De=Y&&!!S.sheenColorMap,ge=Y&&!!S.sheenRoughnessMap,Xe=!!S.specularMap,Ne=!!S.specularColorMap,ot=!!S.specularIntensityMap,D=be&&!!S.transmissionMap,oe=be&&!!S.thicknessMap,K=!!S.gradientMap,Z=!!S.alphaMap,he=S.alphaTest>0,ue=!!S.alphaHash,ze=!!S.extensions,vt=bi;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(vt=a.toneMapping);let Vt={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:q,fragmentShader:H,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:_e,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&F._colorsTexture!==null,instancing:Be,instancingColor:Be&&F.instanceColor!==null,instancingMorph:Be&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?a.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Dt,alphaToCoverage:!!S.alphaToCoverage,map:$e,matcap:qe,envMap:Tt,envMapMode:Tt&&X.mapping,envMapCubeUVHeight:N,aoMap:z,lightMap:_n,bumpMap:Ge,normalMap:We,displacementMap:h&&Re,emissiveMap:ut,normalMapObjectSpace:We&&S.normalMapType===Z0,normalMapTangentSpace:We&&S.normalMapType===Fu,metalnessMap:Ce,roughnessMap:C,anisotropy:v,anisotropyMap:le,clearcoat:Q,clearcoatMap:Ae,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ne,dispersion:j,iridescence:ee,iridescenceMap:xe,iridescenceThicknessMap:Ie,sheen:Y,sheenColorMap:De,sheenRoughnessMap:ge,specularMap:Xe,specularColorMap:Ne,specularIntensityMap:ot,transmission:be,transmissionMap:D,thicknessMap:oe,gradientMap:K,opaque:S.transparent===!1&&S.blending===za&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:he,alphaHash:ue,combine:S.combine,mapUv:$e&&A(S.map.channel),aoMapUv:z&&A(S.aoMap.channel),lightMapUv:_n&&A(S.lightMap.channel),bumpMapUv:Ge&&A(S.bumpMap.channel),normalMapUv:We&&A(S.normalMap.channel),displacementMapUv:Re&&A(S.displacementMap.channel),emissiveMapUv:ut&&A(S.emissiveMap.channel),metalnessMapUv:Ce&&A(S.metalnessMap.channel),roughnessMapUv:C&&A(S.roughnessMap.channel),anisotropyMapUv:le&&A(S.anisotropyMap.channel),clearcoatMapUv:Ae&&A(S.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&A(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&A(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&A(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&A(S.iridescenceThicknessMap.channel),sheenColorMapUv:De&&A(S.sheenColorMap.channel),sheenRoughnessMapUv:ge&&A(S.sheenRoughnessMap.channel),specularMapUv:Xe&&A(S.specularMap.channel),specularColorMapUv:Ne&&A(S.specularColorMap.channel),specularIntensityMapUv:ot&&A(S.specularIntensityMap.channel),transmissionMapUv:D&&A(S.transmissionMap.channel),thicknessMapUv:oe&&A(S.thicknessMap.channel),alphaMapUv:Z&&A(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(We||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&($e||Z),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Me,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:a.shadowMap.enabled&&R.length>0,shadowMapType:a.shadowMap.type,toneMapping:vt,decodeVideoTexture:$e&&S.map.isVideoTexture===!0&&He.getTransfer(S.map.colorSpace)===at,decodeVideoTextureEmissive:ut&&S.emissiveMap.isVideoTexture===!0&&He.getTransfer(S.emissiveMap.colorSpace)===at,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ft,flipSided:S.side===mt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ze&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&S.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function _(S){let g=[];if(S.shaderID?g.push(S.shaderID):(g.push(S.customVertexShaderID),g.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)g.push(R),g.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(E(g,S),y(g,S),g.push(a.outputColorSpace)),g.push(S.customProgramCacheKey),g.join()}function E(S,g){S.push(g.precision),S.push(g.outputColorSpace),S.push(g.envMapMode),S.push(g.envMapCubeUVHeight),S.push(g.mapUv),S.push(g.alphaMapUv),S.push(g.lightMapUv),S.push(g.aoMapUv),S.push(g.bumpMapUv),S.push(g.normalMapUv),S.push(g.displacementMapUv),S.push(g.emissiveMapUv),S.push(g.metalnessMapUv),S.push(g.roughnessMapUv),S.push(g.anisotropyMapUv),S.push(g.clearcoatMapUv),S.push(g.clearcoatNormalMapUv),S.push(g.clearcoatRoughnessMapUv),S.push(g.iridescenceMapUv),S.push(g.iridescenceThicknessMapUv),S.push(g.sheenColorMapUv),S.push(g.sheenRoughnessMapUv),S.push(g.specularMapUv),S.push(g.specularColorMapUv),S.push(g.specularIntensityMapUv),S.push(g.transmissionMapUv),S.push(g.thicknessMapUv),S.push(g.combine),S.push(g.fogExp2),S.push(g.sizeAttenuation),S.push(g.morphTargetsCount),S.push(g.morphAttributeCount),S.push(g.numDirLights),S.push(g.numPointLights),S.push(g.numSpotLights),S.push(g.numSpotLightMaps),S.push(g.numHemiLights),S.push(g.numRectAreaLights),S.push(g.numDirLightShadows),S.push(g.numPointLightShadows),S.push(g.numSpotLightShadows),S.push(g.numSpotLightShadowsWithMaps),S.push(g.numLightProbes),S.push(g.shadowMapType),S.push(g.toneMapping),S.push(g.numClippingPlanes),S.push(g.numClipIntersection),S.push(g.depthPacking)}function y(S,g){r.disableAll(),g.supportsVertexTextures&&r.enable(0),g.instancing&&r.enable(1),g.instancingColor&&r.enable(2),g.instancingMorph&&r.enable(3),g.matcap&&r.enable(4),g.envMap&&r.enable(5),g.normalMapObjectSpace&&r.enable(6),g.normalMapTangentSpace&&r.enable(7),g.clearcoat&&r.enable(8),g.iridescence&&r.enable(9),g.alphaTest&&r.enable(10),g.vertexColors&&r.enable(11),g.vertexAlphas&&r.enable(12),g.vertexUv1s&&r.enable(13),g.vertexUv2s&&r.enable(14),g.vertexUv3s&&r.enable(15),g.vertexTangents&&r.enable(16),g.anisotropy&&r.enable(17),g.alphaHash&&r.enable(18),g.batching&&r.enable(19),g.dispersion&&r.enable(20),g.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),g.fog&&r.enable(0),g.useFog&&r.enable(1),g.flatShading&&r.enable(2),g.logarithmicDepthBuffer&&r.enable(3),g.reverseDepthBuffer&&r.enable(4),g.skinning&&r.enable(5),g.morphTargets&&r.enable(6),g.morphNormals&&r.enable(7),g.morphColors&&r.enable(8),g.premultipliedAlpha&&r.enable(9),g.shadowMapEnabled&&r.enable(10),g.doubleSided&&r.enable(11),g.flipSided&&r.enable(12),g.useDepthPacking&&r.enable(13),g.dithering&&r.enable(14),g.transmission&&r.enable(15),g.sheen&&r.enable(16),g.opaque&&r.enable(17),g.pointsUvs&&r.enable(18),g.decodeVideoTexture&&r.enable(19),g.decodeVideoTextureEmissive&&r.enable(20),g.alphaToCoverage&&r.enable(21),S.push(r.mask)}function x(S){let g=p[S.type],R;if(g){let U=Un[g];R=NA.clone(U.uniforms)}else R=S.uniforms;return R}function I(S,g){let R;for(let U=0,F=u.length;U<F;U++){let L=u[U];if(L.cacheKey===g){R=L,++R.usedTimes;break}}return R===void 0&&(R=new Kv(a,g,S,s),u.push(R)),R}function T(S){if(--S.usedTimes===0){let g=u.indexOf(S);u[g]=u[u.length-1],u.pop(),S.destroy()}}function w(S){l.remove(S)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:I,releaseProgram:T,releaseShaderCache:w,programs:u,dispose:B}}function Jv(){let a=new WeakMap;function e(o){return a.has(o)}function t(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function n(o){a.delete(o)}function i(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function jv(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function bf(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Sf(){let a=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d,h,f,p,A,m){let _=a[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:f,groupOrder:p,renderOrder:d.renderOrder,z:A,group:m},a[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=f,_.groupOrder=p,_.renderOrder=d.renderOrder,_.z=A,_.group=m),e++,_}function r(d,h,f,p,A,m){let _=o(d,h,f,p,A,m);f.transmission>0?n.push(_):f.transparent===!0?i.push(_):t.push(_)}function l(d,h,f,p,A,m){let _=o(d,h,f,p,A,m);f.transmission>0?n.unshift(_):f.transparent===!0?i.unshift(_):t.unshift(_)}function c(d,h){t.length>1&&t.sort(d||jv),n.length>1&&n.sort(h||bf),i.length>1&&i.sort(h||bf)}function u(){for(let d=e,h=a.length;d<h;d++){let f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:r,unshift:l,finish:u,sort:c}}function Zv(){let a=new WeakMap;function e(n,i){let s=a.get(n),o;return s===void 0?(o=new Sf,a.set(n,[o])):i>=s.length?(o=new Sf,s.push(o)):o=s[i],o}function t(){a=new WeakMap}return{get:e,dispose:t}}function $v(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new me};break;case"SpotLight":t={position:new M,direction:new M,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new M,halfWidth:new M,halfHeight:new M};break}return a[e.id]=t,t}}}function ey(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var ty=0;function ny(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function iy(a){let e=new $v,t=ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new M);let i=new M,s=new pe,o=new pe;function r(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,A=0,m=0,_=0,E=0,y=0,x=0,I=0,T=0,w=0;c.sort(ny);for(let S=0,g=c.length;S<g;S++){let R=c[S],U=R.color,F=R.intensity,L=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=U.r*F,d+=U.g*F,h+=U.b*F;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],F);w++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,N=t.get(R);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize=X.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,E++}n.directional[f]=k,f++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(U).multiplyScalar(F),k.distance=L,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[A]=k;let X=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,X.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[A]=X.matrix,R.castShadow){let N=t.get(R);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize=X.mapSize,n.spotShadow[A]=N,n.spotShadowMap[A]=V,x++}A++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(U).multiplyScalar(F),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=k,m++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let X=R.shadow,N=t.get(R);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize=X.mapSize,N.shadowCameraNear=X.camera.near,N.shadowCameraFar=X.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=R.shadow.matrix,y++}n.point[p]=k,p++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(F),k.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[_]=k,_++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let B=n.hash;(B.directionalLength!==f||B.pointLength!==p||B.spotLength!==A||B.rectAreaLength!==m||B.hemiLength!==_||B.numDirectionalShadows!==E||B.numPointShadows!==y||B.numSpotShadows!==x||B.numSpotMaps!==I||B.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=A,n.rectArea.length=m,n.point.length=p,n.hemi.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,B.directionalLength=f,B.pointLength=p,B.spotLength=A,B.rectAreaLength=m,B.hemiLength=_,B.numDirectionalShadows=E,B.numPointShadows=y,B.numSpotShadows=x,B.numSpotMaps=I,B.numLightProbes=w,n.version=ty++)}function l(c,u){let d=0,h=0,f=0,p=0,A=0,m=u.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let y=c[_];if(y.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let x=n.hemi[A];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),A++}}}return{setup:r,setupView:l,state:n}}function Tf(a){let e=new iy(a),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function r(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function ay(a){let e=new WeakMap;function t(i,s=0){let o=e.get(i),r;return o===void 0?(r=new Tf(a),e.set(i,[r])):s>=o.length?(r=new Tf(a),o.push(r)):r=o[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}var pu=class extends sn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends sn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`;function ry(a,e,t){let n=new Ci,i=new fe,s=new fe,o=new ce,r=new pu({depthPacking:j0}),l=new _u,c={},u=t.maxTextureSize,d={[Ct]:mt,[mt]:Ct,[ft]:ft},h=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:sy,fragmentShader:oy}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new lt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xf;let _=this.type;this.render=function(T,w,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=a.getRenderTarget(),g=a.getActiveCubeFace(),R=a.getActiveMipmapLevel(),U=a.state;U.setBlending(gn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=_!==Zn&&this.type===Zn,L=_===Zn&&this.type!==Zn;for(let V=0,k=T.length;V<k;V++){let X=T[V],N=X.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let $=N.getFrameExtents();if(i.multiply($),s.copy(N.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/$.x),i.x=s.x*$.x,N.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/$.y),i.y=s.y*$.y,N.mapSize.y=s.y)),N.map===null||F===!0||L===!0){let re=this.type!==Zn?{minFilter:At,magFilter:At}:{};N.map!==null&&N.map.dispose(),N.map=new qt(i.x,i.y,re),N.map.texture.name=X.name+".shadowMap",N.camera.updateProjectionMatrix()}a.setRenderTarget(N.map),a.clear();let te=N.getViewportCount();for(let re=0;re<te;re++){let Me=N.getViewport(re);o.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),U.viewport(o),N.updateMatrices(X,re),n=N.getFrustum(),x(w,B,N.camera,X,this.type)}N.isPointLightShadow!==!0&&this.type===Zn&&E(N,B),N.needsUpdate=!1}_=this.type,m.needsUpdate=!1,a.setRenderTarget(S,g,R)};function E(T,w){let B=e.update(A);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qt(i.x,i.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,a.setRenderTarget(T.mapPass),a.clear(),a.renderBufferDirect(w,null,B,h,A,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,a.setRenderTarget(T.map),a.clear(),a.renderBufferDirect(w,null,B,f,A,null)}function y(T,w,B,S){let g=null,R=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)g=R;else if(g=B.isPointLight===!0?l:r,a.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=g.uuid,F=w.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let V=L[F];V===void 0&&(V=g.clone(),L[F]=V,w.addEventListener("dispose",I)),g=V}if(g.visible=w.visible,g.wireframe=w.wireframe,S===Zn?g.side=w.shadowSide!==null?w.shadowSide:w.side:g.side=w.shadowSide!==null?w.shadowSide:d[w.side],g.alphaMap=w.alphaMap,g.alphaTest=w.alphaTest,g.map=w.map,g.clipShadows=w.clipShadows,g.clippingPlanes=w.clippingPlanes,g.clipIntersection=w.clipIntersection,g.displacementMap=w.displacementMap,g.displacementScale=w.displacementScale,g.displacementBias=w.displacementBias,g.wireframeLinewidth=w.wireframeLinewidth,g.linewidth=w.linewidth,B.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let U=a.properties.get(g);U.light=B}return g}function x(T,w,B,S,g){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&g===Zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);let F=e.update(T),L=T.material;if(Array.isArray(L)){let V=F.groups;for(let k=0,X=V.length;k<X;k++){let N=V[k],$=L[N.materialIndex];if($&&$.visible){let te=y(T,$,S,g);T.onBeforeShadow(a,T,w,B,F,te,N),a.renderBufferDirect(B,null,F,te,T,N),T.onAfterShadow(a,T,w,B,F,te,N)}}}else if(L.visible){let V=y(T,L,S,g);T.onBeforeShadow(a,T,w,B,F,V,null),a.renderBufferDirect(B,null,F,V,T,null),T.onAfterShadow(a,T,w,B,F,V,null)}}let U=T.children;for(let F=0,L=U.length;F<L;F++)x(U[F],w,B,S,g)}function I(T){T.target.removeEventListener("dispose",I);for(let B in c){let S=c[B],g=T.target.uuid;g in S&&(S[g].dispose(),delete S[g])}}}var ly={[Ps]:Va,[zs]:Us,[Fs]:Ns,[On]:oa,[Va]:Ps,[Us]:zs,[Ns]:Fs,[oa]:On};function cy(a,e){function t(){let D=!1,oe=new ce,K=null,Z=new ce(0,0,0,0);return{setMask:function(he){K!==he&&!D&&(a.colorMask(he,he,he,he),K=he)},setLocked:function(he){D=he},setClear:function(he,ue,ze,vt,Vt){Vt===!0&&(he*=vt,ue*=vt,ze*=vt),oe.set(he,ue,ze,vt),Z.equals(oe)===!1&&(a.clearColor(he,ue,ze,vt),Z.copy(oe))},reset:function(){D=!1,K=null,Z.set(-1,0,0,0)}}}function n(){let D=!1,oe=!1,K=null,Z=null,he=null;return{setReversed:function(ue){if(oe!==ue){let ze=e.get("EXT_clip_control");oe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let vt=he;he=null,this.setClear(vt)}oe=ue},getReversed:function(){return oe},setTest:function(ue){ue?se(a.DEPTH_TEST):we(a.DEPTH_TEST)},setMask:function(ue){K!==ue&&!D&&(a.depthMask(ue),K=ue)},setFunc:function(ue){if(oe&&(ue=ly[ue]),Z!==ue){switch(ue){case Ps:a.depthFunc(a.NEVER);break;case Va:a.depthFunc(a.ALWAYS);break;case zs:a.depthFunc(a.LESS);break;case On:a.depthFunc(a.LEQUAL);break;case Fs:a.depthFunc(a.EQUAL);break;case oa:a.depthFunc(a.GEQUAL);break;case Us:a.depthFunc(a.GREATER);break;case Ns:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Z=ue}},setLocked:function(ue){D=ue},setClear:function(ue){he!==ue&&(oe&&(ue=1-ue),a.clearDepth(ue),he=ue)},reset:function(){D=!1,K=null,Z=null,he=null,oe=!1}}}function i(){let D=!1,oe=null,K=null,Z=null,he=null,ue=null,ze=null,vt=null,Vt=null;return{setTest:function(nt){D||(nt?se(a.STENCIL_TEST):we(a.STENCIL_TEST))},setMask:function(nt){oe!==nt&&!D&&(a.stencilMask(nt),oe=nt)},setFunc:function(nt,Tn,Gn){(K!==nt||Z!==Tn||he!==Gn)&&(a.stencilFunc(nt,Tn,Gn),K=nt,Z=Tn,he=Gn)},setOp:function(nt,Tn,Gn){(ue!==nt||ze!==Tn||vt!==Gn)&&(a.stencilOp(nt,Tn,Gn),ue=nt,ze=Tn,vt=Gn)},setLocked:function(nt){D=nt},setClear:function(nt){Vt!==nt&&(a.clearStencil(nt),Vt=nt)},reset:function(){D=!1,oe=null,K=null,Z=null,he=null,ue=null,ze=null,vt=null,Vt=null}}}let s=new t,o=new n,r=new i,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],p=null,A=!1,m=null,_=null,E=null,y=null,x=null,I=null,T=null,w=new me(0,0,0),B=0,S=!1,g=null,R=null,U=null,F=null,L=null,V=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,N=a.getParameter(a.VERSION);N.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=X>=1):N.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=X>=2);let $=null,te={},re=a.getParameter(a.SCISSOR_BOX),Me=a.getParameter(a.VIEWPORT),q=new ce().fromArray(re),H=new ce().fromArray(Me);function J(D,oe,K,Z){let he=new Uint8Array(4),ue=a.createTexture();a.bindTexture(D,ue),a.texParameteri(D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(D,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let ze=0;ze<K;ze++)D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY?a.texImage3D(oe,0,a.RGBA,1,1,Z,0,a.RGBA,a.UNSIGNED_BYTE,he):a.texImage2D(oe+ze,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,he);return ue}let _e={};_e[a.TEXTURE_2D]=J(a.TEXTURE_2D,a.TEXTURE_2D,1),_e[a.TEXTURE_CUBE_MAP]=J(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[a.TEXTURE_2D_ARRAY]=J(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),_e[a.TEXTURE_3D]=J(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),se(a.DEPTH_TEST),o.setFunc(On),Ge(!1),We(Ch),se(a.CULL_FACE),z(gn);function se(D){u[D]!==!0&&(a.enable(D),u[D]=!0)}function we(D){u[D]!==!1&&(a.disable(D),u[D]=!1)}function Be(D,oe){return d[D]!==oe?(a.bindFramebuffer(D,oe),d[D]=oe,D===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=oe),D===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=oe),!0):!1}function Oe(D,oe){let K=f,Z=!1;if(D){K=h.get(oe),K===void 0&&(K=[],h.set(oe,K));let he=D.textures;if(K.length!==he.length||K[0]!==a.COLOR_ATTACHMENT0){for(let ue=0,ze=he.length;ue<ze;ue++)K[ue]=a.COLOR_ATTACHMENT0+ue;K.length=he.length,Z=!0}}else K[0]!==a.BACK&&(K[0]=a.BACK,Z=!0);Z&&a.drawBuffers(K)}function $e(D){return p!==D?(a.useProgram(D),p=D,!0):!1}let qe={[ta]:a.FUNC_ADD,[B0]:a.FUNC_SUBTRACT,[D0]:a.FUNC_REVERSE_SUBTRACT};qe[L0]=a.MIN,qe[O0]=a.MAX;let Tt={[zn]:a.ZERO,[En]:a.ONE,[oo]:a.SRC_COLOR,[Ti]:a.SRC_ALPHA,[fo]:a.SRC_ALPHA_SATURATE,[uo]:a.DST_COLOR,[lo]:a.DST_ALPHA,[ro]:a.ONE_MINUS_SRC_COLOR,[sa]:a.ONE_MINUS_SRC_ALPHA,[ho]:a.ONE_MINUS_DST_COLOR,[co]:a.ONE_MINUS_DST_ALPHA,[P0]:a.CONSTANT_COLOR,[z0]:a.ONE_MINUS_CONSTANT_COLOR,[F0]:a.CONSTANT_ALPHA,[U0]:a.ONE_MINUS_CONSTANT_ALPHA};function z(D,oe,K,Z,he,ue,ze,vt,Vt,nt){if(D===gn){A===!0&&(we(a.BLEND),A=!1);return}if(A===!1&&(se(a.BLEND),A=!0),D!==Oi){if(D!==m||nt!==S){if((_!==ta||x!==ta)&&(a.blendEquation(a.FUNC_ADD),_=ta,x=ta),nt)switch(D){case za:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Si:a.blendFunc(a.ONE,a.ONE);break;case wh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Rh:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case za:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Si:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case wh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Rh:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,y=null,I=null,T=null,w.set(0,0,0),B=0,m=D,S=nt}return}he=he||oe,ue=ue||K,ze=ze||Z,(oe!==_||he!==x)&&(a.blendEquationSeparate(qe[oe],qe[he]),_=oe,x=he),(K!==E||Z!==y||ue!==I||ze!==T)&&(a.blendFuncSeparate(Tt[K],Tt[Z],Tt[ue],Tt[ze]),E=K,y=Z,I=ue,T=ze),(vt.equals(w)===!1||Vt!==B)&&(a.blendColor(vt.r,vt.g,vt.b,Vt),w.copy(vt),B=Vt),m=D,S=!1}function _n(D,oe){D.side===ft?we(a.CULL_FACE):se(a.CULL_FACE);let K=D.side===mt;oe&&(K=!K),Ge(K),D.blending===za&&D.transparent===!1?z(gn):z(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let Z=D.stencilWrite;r.setTest(Z),Z&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ut(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(a.SAMPLE_ALPHA_TO_COVERAGE):we(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(D){g!==D&&(D?a.frontFace(a.CW):a.frontFace(a.CCW),g=D)}function We(D){D!==w0?(se(a.CULL_FACE),D!==R&&(D===Ch?a.cullFace(a.BACK):D===R0?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):we(a.CULL_FACE),R=D}function Re(D){D!==U&&(k&&a.lineWidth(D),U=D)}function ut(D,oe,K){D?(se(a.POLYGON_OFFSET_FILL),(F!==oe||L!==K)&&(a.polygonOffset(oe,K),F=oe,L=K)):we(a.POLYGON_OFFSET_FILL)}function Ce(D){D?se(a.SCISSOR_TEST):we(a.SCISSOR_TEST)}function C(D){D===void 0&&(D=a.TEXTURE0+V-1),$!==D&&(a.activeTexture(D),$=D)}function v(D,oe,K){K===void 0&&($===null?K=a.TEXTURE0+V-1:K=$);let Z=te[K];Z===void 0&&(Z={type:void 0,texture:void 0},te[K]=Z),(Z.type!==D||Z.texture!==oe)&&($!==K&&(a.activeTexture(K),$=K),a.bindTexture(D,oe||_e[D]),Z.type=D,Z.texture=oe)}function Q(){let D=te[$];D!==void 0&&D.type!==void 0&&(a.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{a.compressedTexImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{a.compressedTexImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{a.texSubImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{a.texSubImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ye(){try{a.texStorage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{a.texStorage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{a.texImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{a.texImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(D){q.equals(D)===!1&&(a.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function ge(D){H.equals(D)===!1&&(a.viewport(D.x,D.y,D.z,D.w),H.copy(D))}function Xe(D,oe){let K=c.get(oe);K===void 0&&(K=new WeakMap,c.set(oe,K));let Z=K.get(D);Z===void 0&&(Z=a.getUniformBlockIndex(oe,D.name),K.set(D,Z))}function Ne(D,oe){let Z=c.get(oe).get(D);l.get(oe)!==Z&&(a.uniformBlockBinding(oe,Z,D.__bindingPointIndex),l.set(oe,Z))}function ot(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),u={},$=null,te={},d={},h=new WeakMap,f=[],p=null,A=!1,m=null,_=null,E=null,y=null,x=null,I=null,T=null,w=new me(0,0,0),B=0,S=!1,g=null,R=null,U=null,F=null,L=null,q.set(0,0,a.canvas.width,a.canvas.height),H.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:se,disable:we,bindFramebuffer:Be,drawBuffers:Oe,useProgram:$e,setBlending:z,setMaterial:_n,setFlipSided:Ge,setCullFace:We,setLineWidth:Re,setPolygonOffset:ut,setScissorTest:Ce,activeTexture:C,bindTexture:v,unbindTexture:Q,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:xe,texImage3D:Ie,updateUBOMapping:Xe,uniformBlockBinding:Ne,texStorage2D:Ye,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:be,compressedTexSubImage2D:le,compressedTexSubImage3D:Ae,scissor:De,viewport:ge,reset:ot}}function Mf(a,e,t,n){let i=uy(n);switch(t){case Zf:return a*e;case ep:return a*e;case tp:return a*e*2;case oi:return a*e/i.components*i.byteLength;case kr:return a*e/i.components*i.byteLength;case Pi:return a*e*2/i.components*i.byteLength;case Pu:return a*e*2/i.components*i.byteLength;case $f:return a*e*3/i.components*i.byteLength;case _t:return a*e*4/i.components*i.byteLength;case zu:return a*e*4/i.components*i.byteLength;case dr:case Ua:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case hr:case Na:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Qc:return Math.max(a,16)*Math.max(e,8)/4;case Hs:case Qs:return Math.max(a,8)*Math.max(e,8)/2;case Vs:case Gs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ws:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case eu:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case ka:case tu:case Xs:return Math.ceil(a/4)*Math.ceil(e/4)*16;case np:case nu:return Math.ceil(a/4)*Math.ceil(e/4)*8;case iu:case au:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uy(a){switch(a){case xt:case Yf:return{byteLength:1,components:1};case ks:case Jf:case Yt:return{byteLength:2,components:1};case Lu:case Ou:return{byteLength:2,components:4};case Nn:case Du:case Ot:return{byteLength:4,components:1};case jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function dy(a,e,t,n,i,s,o){let r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,v){return f?new OffscreenCanvas(C,v):Ks("canvas")}function A(C,v,Q){let j=1,ee=Ce(C);if((ee.width>Q||ee.height>Q)&&(j=Q/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(j*ee.width),be=Math.floor(j*ee.height);d===void 0&&(d=p(Y,be));let le=v?p(Y,be):d;return le.width=Y,le.height=be,le.getContext("2d").drawImage(C,0,0,Y,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+be+")."),le}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function m(C){return C.generateMipmaps}function _(C){a.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?a.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function y(C,v,Q,j,ee=!1){if(C!==null){if(a[C]!==void 0)return a[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=v;if(v===a.RED&&(Q===a.FLOAT&&(Y=a.R32F),Q===a.HALF_FLOAT&&(Y=a.R16F),Q===a.UNSIGNED_BYTE&&(Y=a.R8)),v===a.RED_INTEGER&&(Q===a.UNSIGNED_BYTE&&(Y=a.R8UI),Q===a.UNSIGNED_SHORT&&(Y=a.R16UI),Q===a.UNSIGNED_INT&&(Y=a.R32UI),Q===a.BYTE&&(Y=a.R8I),Q===a.SHORT&&(Y=a.R16I),Q===a.INT&&(Y=a.R32I)),v===a.RG&&(Q===a.FLOAT&&(Y=a.RG32F),Q===a.HALF_FLOAT&&(Y=a.RG16F),Q===a.UNSIGNED_BYTE&&(Y=a.RG8)),v===a.RG_INTEGER&&(Q===a.UNSIGNED_BYTE&&(Y=a.RG8UI),Q===a.UNSIGNED_SHORT&&(Y=a.RG16UI),Q===a.UNSIGNED_INT&&(Y=a.RG32UI),Q===a.BYTE&&(Y=a.RG8I),Q===a.SHORT&&(Y=a.RG16I),Q===a.INT&&(Y=a.RG32I)),v===a.RGB_INTEGER&&(Q===a.UNSIGNED_BYTE&&(Y=a.RGB8UI),Q===a.UNSIGNED_SHORT&&(Y=a.RGB16UI),Q===a.UNSIGNED_INT&&(Y=a.RGB32UI),Q===a.BYTE&&(Y=a.RGB8I),Q===a.SHORT&&(Y=a.RGB16I),Q===a.INT&&(Y=a.RGB32I)),v===a.RGBA_INTEGER&&(Q===a.UNSIGNED_BYTE&&(Y=a.RGBA8UI),Q===a.UNSIGNED_SHORT&&(Y=a.RGBA16UI),Q===a.UNSIGNED_INT&&(Y=a.RGBA32UI),Q===a.BYTE&&(Y=a.RGBA8I),Q===a.SHORT&&(Y=a.RGBA16I),Q===a.INT&&(Y=a.RGBA32I)),v===a.RGB&&Q===a.UNSIGNED_INT_5_9_9_9_REV&&(Y=a.RGB9_E5),v===a.RGBA){let be=ee?Qr:He.getTransfer(j);Q===a.FLOAT&&(Y=a.RGBA32F),Q===a.HALF_FLOAT&&(Y=a.RGBA16F),Q===a.UNSIGNED_BYTE&&(Y=be===at?a.SRGB8_ALPHA8:a.RGBA8),Q===a.UNSIGNED_SHORT_4_4_4_4&&(Y=a.RGBA4),Q===a.UNSIGNED_SHORT_5_5_5_1&&(Y=a.RGB5_A1)}return(Y===a.R16F||Y===a.R32F||Y===a.RG16F||Y===a.RG32F||Y===a.RGBA16F||Y===a.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(C,v){let Q;return C?v===null||v===Nn||v===Wa?Q=a.DEPTH24_STENCIL8:v===Ot?Q=a.DEPTH32F_STENCIL8:v===ks&&(Q=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Nn||v===Wa?Q=a.DEPTH_COMPONENT24:v===Ot?Q=a.DEPTH_COMPONENT32F:v===ks&&(Q=a.DEPTH_COMPONENT16),Q}function I(C,v){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==At&&C.minFilter!==pt?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function T(C){let v=C.target;v.removeEventListener("dispose",T),B(v),v.isVideoTexture&&u.delete(v)}function w(C){let v=C.target;v.removeEventListener("dispose",w),g(v)}function B(C){let v=n.get(C);if(v.__webglInit===void 0)return;let Q=C.source,j=h.get(Q);if(j){let ee=j[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(C),Object.keys(j).length===0&&h.delete(Q)}n.remove(C)}function S(C){let v=n.get(C);a.deleteTexture(v.__webglTexture);let Q=C.source,j=h.get(Q);delete j[v.__cacheKey],o.memory.textures--}function g(C){let v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ee=0;ee<v.__webglFramebuffer[j].length;ee++)a.deleteFramebuffer(v.__webglFramebuffer[j][ee]);else a.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&a.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)a.deleteFramebuffer(v.__webglFramebuffer[j]);else a.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&a.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&a.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&a.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&a.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=C.textures;for(let j=0,ee=Q.length;j<ee;j++){let Y=n.get(Q[j]);Y.__webglTexture&&(a.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(Q[j])}n.remove(C)}let R=0;function U(){R=0}function F(){let C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function L(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function V(C,v){let Q=n.get(C);if(C.isVideoTexture&&Re(C),C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(Q,C,v);return}}t.bindTexture(a.TEXTURE_2D,Q.__webglTexture,a.TEXTURE0+v)}function k(C,v){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){H(Q,C,v);return}t.bindTexture(a.TEXTURE_2D_ARRAY,Q.__webglTexture,a.TEXTURE0+v)}function X(C,v){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){H(Q,C,v);return}t.bindTexture(a.TEXTURE_3D,Q.__webglTexture,a.TEXTURE0+v)}function N(C,v){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){J(Q,C,v);return}t.bindTexture(a.TEXTURE_CUBE_MAP,Q.__webglTexture,a.TEXTURE0+v)}let $={[hn]:a.REPEAT,[xn]:a.CLAMP_TO_EDGE,[la]:a.MIRRORED_REPEAT},te={[At]:a.NEAREST,[po]:a.NEAREST_MIPMAP_NEAREST,[yi]:a.NEAREST_MIPMAP_LINEAR,[pt]:a.LINEAR,[aa]:a.LINEAR_MIPMAP_NEAREST,[Kt]:a.LINEAR_MIPMAP_LINEAR},re={[$0]:a.NEVER,[sA]:a.ALWAYS,[eA]:a.LESS,[xp]:a.LEQUAL,[tA]:a.EQUAL,[aA]:a.GEQUAL,[nA]:a.GREATER,[iA]:a.NOTEQUAL};function Me(C,v){if(v.type===Ot&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===pt||v.magFilter===aa||v.magFilter===yi||v.magFilter===Kt||v.minFilter===pt||v.minFilter===aa||v.minFilter===yi||v.minFilter===Kt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(C,a.TEXTURE_WRAP_S,$[v.wrapS]),a.texParameteri(C,a.TEXTURE_WRAP_T,$[v.wrapT]),(C===a.TEXTURE_3D||C===a.TEXTURE_2D_ARRAY)&&a.texParameteri(C,a.TEXTURE_WRAP_R,$[v.wrapR]),a.texParameteri(C,a.TEXTURE_MAG_FILTER,te[v.magFilter]),a.texParameteri(C,a.TEXTURE_MIN_FILTER,te[v.minFilter]),v.compareFunction&&(a.texParameteri(C,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(C,a.TEXTURE_COMPARE_FUNC,re[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===At||v.minFilter!==yi&&v.minFilter!==Kt||v.type===Ot&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");a.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function q(C,v){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",T));let j=v.source,ee=h.get(j);ee===void 0&&(ee={},h.set(j,ee));let Y=L(v);if(Y!==C.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ee[Y].usedTimes++;let be=ee[C.__cacheKey];be!==void 0&&(ee[C.__cacheKey].usedTimes--,be.usedTimes===0&&S(v)),C.__cacheKey=Y,C.__webglTexture=ee[Y].texture}return Q}function H(C,v,Q){let j=a.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=a.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=a.TEXTURE_3D);let ee=q(C,v),Y=v.source;t.bindTexture(j,C.__webglTexture,a.TEXTURE0+Q);let be=n.get(Y);if(Y.version!==be.__version||ee===!0){t.activeTexture(a.TEXTURE0+Q);let le=He.getPrimaries(He.workingColorSpace),Ae=v.colorSpace===Je?null:He.getPrimaries(v.colorSpace),Ye=v.colorSpace===Je||le===Ae?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,v.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,v.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ne=A(v.image,!1,i.maxTextureSize);ne=ut(v,ne);let xe=s.convert(v.format,v.colorSpace),Ie=s.convert(v.type),De=y(v.internalFormat,xe,Ie,v.colorSpace,v.isVideoTexture);Me(j,v);let ge,Xe=v.mipmaps,Ne=v.isVideoTexture!==!0,ot=be.__version===void 0||ee===!0,D=Y.dataReady,oe=I(v,ne);if(v.isDepthTexture)De=x(v.format===Xa,v.type),ot&&(Ne?t.texStorage2D(a.TEXTURE_2D,1,De,ne.width,ne.height):t.texImage2D(a.TEXTURE_2D,0,De,ne.width,ne.height,0,xe,Ie,null));else if(v.isDataTexture)if(Xe.length>0){Ne&&ot&&t.texStorage2D(a.TEXTURE_2D,oe,De,Xe[0].width,Xe[0].height);for(let K=0,Z=Xe.length;K<Z;K++)ge=Xe[K],Ne?D&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,ge.width,ge.height,xe,Ie,ge.data):t.texImage2D(a.TEXTURE_2D,K,De,ge.width,ge.height,0,xe,Ie,ge.data);v.generateMipmaps=!1}else Ne?(ot&&t.texStorage2D(a.TEXTURE_2D,oe,De,ne.width,ne.height),D&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ne.width,ne.height,xe,Ie,ne.data)):t.texImage2D(a.TEXTURE_2D,0,De,ne.width,ne.height,0,xe,Ie,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ne&&ot&&t.texStorage3D(a.TEXTURE_2D_ARRAY,oe,De,Xe[0].width,Xe[0].height,ne.depth);for(let K=0,Z=Xe.length;K<Z;K++)if(ge=Xe[K],v.format!==_t)if(xe!==null)if(Ne){if(D)if(v.layerUpdates.size>0){let he=Mf(ge.width,ge.height,v.format,v.type);for(let ue of v.layerUpdates){let ze=ge.data.subarray(ue*he/ge.data.BYTES_PER_ELEMENT,(ue+1)*he/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,ue,ge.width,ge.height,1,xe,ze)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,0,ge.width,ge.height,ne.depth,xe,ge.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,K,De,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?D&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,0,ge.width,ge.height,ne.depth,xe,Ie,ge.data):t.texImage3D(a.TEXTURE_2D_ARRAY,K,De,ge.width,ge.height,ne.depth,0,xe,Ie,ge.data)}else{Ne&&ot&&t.texStorage2D(a.TEXTURE_2D,oe,De,Xe[0].width,Xe[0].height);for(let K=0,Z=Xe.length;K<Z;K++)ge=Xe[K],v.format!==_t?xe!==null?Ne?D&&t.compressedTexSubImage2D(a.TEXTURE_2D,K,0,0,ge.width,ge.height,xe,ge.data):t.compressedTexImage2D(a.TEXTURE_2D,K,De,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?D&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,ge.width,ge.height,xe,Ie,ge.data):t.texImage2D(a.TEXTURE_2D,K,De,ge.width,ge.height,0,xe,Ie,ge.data)}else if(v.isDataArrayTexture)if(Ne){if(ot&&t.texStorage3D(a.TEXTURE_2D_ARRAY,oe,De,ne.width,ne.height,ne.depth),D)if(v.layerUpdates.size>0){let K=Mf(ne.width,ne.height,v.format,v.type);for(let Z of v.layerUpdates){let he=ne.data.subarray(Z*K/ne.data.BYTES_PER_ELEMENT,(Z+1)*K/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,xe,Ie,he)}v.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,xe,Ie,ne.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,De,ne.width,ne.height,ne.depth,0,xe,Ie,ne.data);else if(v.isData3DTexture)Ne?(ot&&t.texStorage3D(a.TEXTURE_3D,oe,De,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,xe,Ie,ne.data)):t.texImage3D(a.TEXTURE_3D,0,De,ne.width,ne.height,ne.depth,0,xe,Ie,ne.data);else if(v.isFramebufferTexture){if(ot)if(Ne)t.texStorage2D(a.TEXTURE_2D,oe,De,ne.width,ne.height);else{let K=ne.width,Z=ne.height;for(let he=0;he<oe;he++)t.texImage2D(a.TEXTURE_2D,he,De,K,Z,0,xe,Ie,null),K>>=1,Z>>=1}}else if(Xe.length>0){if(Ne&&ot){let K=Ce(Xe[0]);t.texStorage2D(a.TEXTURE_2D,oe,De,K.width,K.height)}for(let K=0,Z=Xe.length;K<Z;K++)ge=Xe[K],Ne?D&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,xe,Ie,ge):t.texImage2D(a.TEXTURE_2D,K,De,xe,Ie,ge);v.generateMipmaps=!1}else if(Ne){if(ot){let K=Ce(ne);t.texStorage2D(a.TEXTURE_2D,oe,De,K.width,K.height)}D&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,xe,Ie,ne)}else t.texImage2D(a.TEXTURE_2D,0,De,xe,Ie,ne);m(v)&&_(j),be.__version=Y.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function J(C,v,Q){if(v.image.length!==6)return;let j=q(C,v),ee=v.source;t.bindTexture(a.TEXTURE_CUBE_MAP,C.__webglTexture,a.TEXTURE0+Q);let Y=n.get(ee);if(ee.version!==Y.__version||j===!0){t.activeTexture(a.TEXTURE0+Q);let be=He.getPrimaries(He.workingColorSpace),le=v.colorSpace===Je?null:He.getPrimaries(v.colorSpace),Ae=v.colorSpace===Je||be===le?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,v.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,v.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ye=v.isCompressedTexture||v.image[0].isCompressedTexture,ne=v.image[0]&&v.image[0].isDataTexture,xe=[];for(let Z=0;Z<6;Z++)!Ye&&!ne?xe[Z]=A(v.image[Z],!0,i.maxCubemapSize):xe[Z]=ne?v.image[Z].image:v.image[Z],xe[Z]=ut(v,xe[Z]);let Ie=xe[0],De=s.convert(v.format,v.colorSpace),ge=s.convert(v.type),Xe=y(v.internalFormat,De,ge,v.colorSpace),Ne=v.isVideoTexture!==!0,ot=Y.__version===void 0||j===!0,D=ee.dataReady,oe=I(v,Ie);Me(a.TEXTURE_CUBE_MAP,v);let K;if(Ye){Ne&&ot&&t.texStorage2D(a.TEXTURE_CUBE_MAP,oe,Xe,Ie.width,Ie.height);for(let Z=0;Z<6;Z++){K=xe[Z].mipmaps;for(let he=0;he<K.length;he++){let ue=K[he];v.format!==_t?De!==null?Ne?D&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,ue.width,ue.height,De,ue.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,Xe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,ue.width,ue.height,De,ge,ue.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,Xe,ue.width,ue.height,0,De,ge,ue.data)}}}else{if(K=v.mipmaps,Ne&&ot){K.length>0&&oe++;let Z=Ce(xe[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,oe,Xe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){Ne?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,xe[Z].width,xe[Z].height,De,ge,xe[Z].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,xe[Z].width,xe[Z].height,0,De,ge,xe[Z].data);for(let he=0;he<K.length;he++){let ze=K[he].image[Z].image;Ne?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,ze.width,ze.height,De,ge,ze.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,Xe,ze.width,ze.height,0,De,ge,ze.data)}}else{Ne?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,De,ge,xe[Z]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,De,ge,xe[Z]);for(let he=0;he<K.length;he++){let ue=K[he];Ne?D&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,De,ge,ue.image[Z]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,Xe,De,ge,ue.image[Z])}}}m(v)&&_(a.TEXTURE_CUBE_MAP),Y.__version=ee.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function _e(C,v,Q,j,ee,Y){let be=s.convert(Q.format,Q.colorSpace),le=s.convert(Q.type),Ae=y(Q.internalFormat,be,le,Q.colorSpace),Ye=n.get(v),ne=n.get(Q);if(ne.__renderTarget=v,!Ye.__hasExternalTextures){let xe=Math.max(1,v.width>>Y),Ie=Math.max(1,v.height>>Y);ee===a.TEXTURE_3D||ee===a.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,Ae,xe,Ie,v.depth,0,be,le,null):t.texImage2D(ee,Y,Ae,xe,Ie,0,be,le,null)}t.bindFramebuffer(a.FRAMEBUFFER,C),We(v)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,j,ee,ne.__webglTexture,0,Ge(v)):(ee===a.TEXTURE_2D||ee>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,j,ee,ne.__webglTexture,Y),t.bindFramebuffer(a.FRAMEBUFFER,null)}function se(C,v,Q){if(a.bindRenderbuffer(a.RENDERBUFFER,C),v.depthBuffer){let j=v.depthTexture,ee=j&&j.isDepthTexture?j.type:null,Y=x(v.stencilBuffer,ee),be=v.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,le=Ge(v);We(v)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,le,Y,v.width,v.height):Q?a.renderbufferStorageMultisample(a.RENDERBUFFER,le,Y,v.width,v.height):a.renderbufferStorage(a.RENDERBUFFER,Y,v.width,v.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,be,a.RENDERBUFFER,C)}else{let j=v.textures;for(let ee=0;ee<j.length;ee++){let Y=j[ee],be=s.convert(Y.format,Y.colorSpace),le=s.convert(Y.type),Ae=y(Y.internalFormat,be,le,Y.colorSpace),Ye=Ge(v);Q&&We(v)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ye,Ae,v.width,v.height):We(v)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ye,Ae,v.width,v.height):a.renderbufferStorage(a.RENDERBUFFER,Ae,v.width,v.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function we(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);let ee=j.__webglTexture,Y=Ge(v);if(v.depthTexture.format===Fa)We(v)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ee,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ee,0);else if(v.depthTexture.format===Xa)We(v)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ee,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Be(C){let v=n.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=j}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");we(v.__webglFramebuffer,C)}else if(Q){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(a.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=a.createRenderbuffer(),se(v.__webglDepthbuffer[j],C,!1);else{let ee=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[j];a.bindRenderbuffer(a.RENDERBUFFER,Y),a.framebufferRenderbuffer(a.FRAMEBUFFER,ee,a.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=a.createRenderbuffer(),se(v.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ee),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,ee)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Oe(C,v,Q){let j=n.get(C);v!==void 0&&_e(j.__webglFramebuffer,C,C.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),Q!==void 0&&Be(C)}function $e(C){let v=C.texture,Q=n.get(C),j=n.get(v);C.addEventListener("dispose",w);let ee=C.textures,Y=C.isWebGLCubeRenderTarget===!0,be=ee.length>1;if(be||(j.__webglTexture===void 0&&(j.__webglTexture=a.createTexture()),j.__version=v.version,o.memory.textures++),Y){Q.__webglFramebuffer=[];for(let le=0;le<6;le++)if(v.mipmaps&&v.mipmaps.length>0){Q.__webglFramebuffer[le]=[];for(let Ae=0;Ae<v.mipmaps.length;Ae++)Q.__webglFramebuffer[le][Ae]=a.createFramebuffer()}else Q.__webglFramebuffer[le]=a.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){Q.__webglFramebuffer=[];for(let le=0;le<v.mipmaps.length;le++)Q.__webglFramebuffer[le]=a.createFramebuffer()}else Q.__webglFramebuffer=a.createFramebuffer();if(be)for(let le=0,Ae=ee.length;le<Ae;le++){let Ye=n.get(ee[le]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=a.createTexture(),o.memory.textures++)}if(C.samples>0&&We(C)===!1){Q.__webglMultisampledFramebuffer=a.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){let Ae=ee[le];Q.__webglColorRenderbuffer[le]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,Q.__webglColorRenderbuffer[le]);let Ye=s.convert(Ae.format,Ae.colorSpace),ne=s.convert(Ae.type),xe=y(Ae.internalFormat,Ye,ne,Ae.colorSpace,C.isXRRenderTarget===!0),Ie=Ge(C);a.renderbufferStorageMultisample(a.RENDERBUFFER,Ie,xe,C.width,C.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+le,a.RENDERBUFFER,Q.__webglColorRenderbuffer[le])}a.bindRenderbuffer(a.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=a.createRenderbuffer(),se(Q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Y){t.bindTexture(a.TEXTURE_CUBE_MAP,j.__webglTexture),Me(a.TEXTURE_CUBE_MAP,v);for(let le=0;le<6;le++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)_e(Q.__webglFramebuffer[le][Ae],C,v,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae);else _e(Q.__webglFramebuffer[le],C,v,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(v)&&_(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let le=0,Ae=ee.length;le<Ae;le++){let Ye=ee[le],ne=n.get(Ye);t.bindTexture(a.TEXTURE_2D,ne.__webglTexture),Me(a.TEXTURE_2D,Ye),_e(Q.__webglFramebuffer,C,Ye,a.COLOR_ATTACHMENT0+le,a.TEXTURE_2D,0),m(Ye)&&_(a.TEXTURE_2D)}t.unbindTexture()}else{let le=a.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(le=C.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(le,j.__webglTexture),Me(le,v),v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)_e(Q.__webglFramebuffer[Ae],C,v,a.COLOR_ATTACHMENT0,le,Ae);else _e(Q.__webglFramebuffer,C,v,a.COLOR_ATTACHMENT0,le,0);m(v)&&_(le),t.unbindTexture()}C.depthBuffer&&Be(C)}function qe(C){let v=C.textures;for(let Q=0,j=v.length;Q<j;Q++){let ee=v[Q];if(m(ee)){let Y=E(C),be=n.get(ee).__webglTexture;t.bindTexture(Y,be),_(Y),t.unbindTexture()}}}let Tt=[],z=[];function _n(C){if(C.samples>0){if(We(C)===!1){let v=C.textures,Q=C.width,j=C.height,ee=a.COLOR_BUFFER_BIT,Y=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,be=n.get(C),le=v.length>1;if(le)for(let Ae=0;Ae<v.length;Ae++)t.bindFramebuffer(a.FRAMEBUFFER,be.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ae,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,be.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ae,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ae=0;Ae<v.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=a.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=a.STENCIL_BUFFER_BIT)),le){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,be.__webglColorRenderbuffer[Ae]);let Ye=n.get(v[Ae]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Ye,0)}a.blitFramebuffer(0,0,Q,j,0,0,Q,j,ee,a.NEAREST),l===!0&&(Tt.length=0,z.length=0,Tt.push(a.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Tt.push(Y),z.push(Y),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,z)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),le)for(let Ae=0;Ae<v.length;Ae++){t.bindFramebuffer(a.FRAMEBUFFER,be.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ae,a.RENDERBUFFER,be.__webglColorRenderbuffer[Ae]);let Ye=n.get(v[Ae]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,be.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ae,a.TEXTURE_2D,Ye,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let v=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[v])}}}function Ge(C){return Math.min(i.maxSamples,C.samples)}function We(C){let v=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(C){let v=o.render.frame;u.get(C)!==v&&(u.set(C,v),C.update())}function ut(C,v){let Q=C.colorSpace,j=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Q!==Dt&&Q!==Je&&(He.getTransfer(Q)===at?(j!==_t||ee!==xt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),v}function Ce(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=N,this.rebindTextures=Oe,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=_n,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=We}function hy(a,e){function t(n,i=Je){let s,o=He.getTransfer(i);if(n===xt)return a.UNSIGNED_BYTE;if(n===Lu)return a.UNSIGNED_SHORT_4_4_4_4;if(n===Ou)return a.UNSIGNED_SHORT_5_5_5_1;if(n===jf)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Yf)return a.BYTE;if(n===Jf)return a.SHORT;if(n===ks)return a.UNSIGNED_SHORT;if(n===Du)return a.INT;if(n===Nn)return a.UNSIGNED_INT;if(n===Ot)return a.FLOAT;if(n===Yt)return a.HALF_FLOAT;if(n===Zf)return a.ALPHA;if(n===$f)return a.RGB;if(n===_t)return a.RGBA;if(n===ep)return a.LUMINANCE;if(n===tp)return a.LUMINANCE_ALPHA;if(n===Fa)return a.DEPTH_COMPONENT;if(n===Xa)return a.DEPTH_STENCIL;if(n===oi)return a.RED;if(n===kr)return a.RED_INTEGER;if(n===Pi)return a.RG;if(n===Pu)return a.RG_INTEGER;if(n===zu)return a.RGBA_INTEGER;if(n===dr||n===Ua||n===hr||n===Na)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hs||n===Hc||n===Qs||n===Qc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Hs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vs||n===Gs||n===Ws)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vs||n===Gs)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ws)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===Vc||n===Gc||n===Wc||n===qa||n===Xc||n===Kc||n===qc||n===Yc||n===Jc||n===jc||n===Zc||n===$c||n===eu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ka)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eu)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===tu||n===Xs)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ka)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xs)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===np||n===nu||n===iu||n===au)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ka)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===iu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===au)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wa?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}var mu=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fy={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,n),_=this._getHandJoint(c,A);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(fy)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new wt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qe({vertexShader:py,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends ti{constructor(e,t){super();let n=this,i=null,s=1,o=null,r="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,A=new Au,m=t.getContextAttributes(),_=null,E=null,y=[],x=[],I=new fe,T=null,w=new Bt;w.viewport=new ce;let B=new Bt;B.viewport=new ce;let S=[w,B],g=new mu,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=y[H];return J===void 0&&(J=new Os,y[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=y[H];return J===void 0&&(J=new Os,y[H]=J),J.getGripSpace()},this.getHand=function(H){let J=y[H];return J===void 0&&(J=new Os,y[H]=J),J.getHandSpace()};function F(H){let J=x.indexOf(H.inputSource);if(J===-1)return;let _e=y[J];_e!==void 0&&(_e.update(H.inputSource,H.frame,c||o),_e.dispatchEvent({type:H.type,data:H.inputSource}))}function L(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",V);for(let H=0;H<y.length;H++){let J=x[H];J!==null&&(x[H]=null,y[H].disconnect(J))}R=null,U=null,A.reset(),e.setRenderTarget(_),f=null,h=null,d=null,i=null,E=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",L),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),i.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new qt(f.framebufferWidth,f.framebufferHeight,{format:_t,type:xt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,_e=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=m.stencil?Xa:Fa,_e=m.stencil?Wa:Nn);let we={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};d=new XRWebGLBinding(i,t),h=d.createProjectionLayer(we),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new qt(h.textureWidth,h.textureHeight,{format:_t,type:xt,depthTexture:new ts(h.textureWidth,h.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(r),q.setContext(i),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function V(H){for(let J=0;J<H.removed.length;J++){let _e=H.removed[J],se=x.indexOf(_e);se>=0&&(x[se]=null,y[se].disconnect(_e))}for(let J=0;J<H.added.length;J++){let _e=H.added[J],se=x.indexOf(_e);if(se===-1){for(let Be=0;Be<y.length;Be++)if(Be>=x.length){x.push(_e),se=Be;break}else if(x[Be]===null){x[Be]=_e,se=Be;break}if(se===-1)break}let we=y[se];we&&we.connect(_e)}}let k=new M,X=new M;function N(H,J,_e){k.setFromMatrixPosition(J.matrixWorld),X.setFromMatrixPosition(_e.matrixWorld);let se=k.distanceTo(X),we=J.projectionMatrix.elements,Be=_e.projectionMatrix.elements,Oe=we[14]/(we[10]-1),$e=we[14]/(we[10]+1),qe=(we[9]+1)/we[5],Tt=(we[9]-1)/we[5],z=(we[8]-1)/we[0],_n=(Be[8]+1)/Be[0],Ge=Oe*z,We=Oe*_n,Re=se/(-z+_n),ut=Re*-z;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ut),H.translateZ(Re),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),we[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ce=Oe+Re,C=$e+Re,v=Ge-ut,Q=We+(se-ut),j=qe*$e/C*Ce,ee=Tt*$e/C*Ce;H.projectionMatrix.makePerspective(v,Q,j,ee,Ce,C),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function $(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let J=H.near,_e=H.far;A.texture!==null&&(A.depthNear>0&&(J=A.depthNear),A.depthFar>0&&(_e=A.depthFar)),g.near=B.near=w.near=J,g.far=B.far=w.far=_e,(R!==g.near||U!==g.far)&&(i.updateRenderState({depthNear:g.near,depthFar:g.far}),R=g.near,U=g.far),w.layers.mask=H.layers.mask|2,B.layers.mask=H.layers.mask|4,g.layers.mask=w.layers.mask|B.layers.mask;let se=H.parent,we=g.cameras;$(g,se);for(let Be=0;Be<we.length;Be++)$(we[Be],se);we.length===2?N(g,w,B):g.projectionMatrix.copy(w.projectionMatrix),te(H,g,se)};function te(H,J,_e){_e===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(_e.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Za*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(g)};let re=null;function Me(H,J){if(u=J.getViewerPose(c||o),p=J,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let se=!1;_e.length!==g.cameras.length&&(g.cameras.length=0,se=!0);for(let Be=0;Be<_e.length;Be++){let Oe=_e[Be],$e=null;if(f!==null)$e=f.getViewport(Oe);else{let Tt=d.getViewSubImage(h,Oe);$e=Tt.viewport,Be===0&&(e.setRenderTargetTextures(E,Tt.colorTexture,h.ignoreDepthValues?void 0:Tt.depthStencilTexture),e.setRenderTarget(E))}let qe=S[Be];qe===void 0&&(qe=new Bt,qe.layers.enable(Be),qe.viewport=new ce,S[Be]=qe),qe.matrix.fromArray(Oe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Oe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set($e.x,$e.y,$e.width,$e.height),Be===0&&(g.matrix.copy(qe.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),se===!0&&g.cameras.push(qe)}let we=i.enabledFeatures;if(we&&we.includes("depth-sensing")){let Be=d.getDepthInformation(_e[0]);Be&&Be.isValid&&Be.texture&&A.init(e,Be,i.renderState)}}for(let _e=0;_e<y.length;_e++){let se=x[_e],we=y[_e];se!==null&&we!==void 0&&we.update(se,J,c||o)}re&&re(H,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let q=new Ep;q.setAnimationLoop(Me),this.setAnimationLoop=function(H){re=H},this.dispose=function(){}}},ji=new an,my=new pe;function Ay(a,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,yp(a)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,E,y,x){_.isMeshBasicMaterial||_.isMeshLambertMaterial?s(m,_):_.isMeshToonMaterial?(s(m,_),d(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_)):_.isMeshStandardMaterial?(s(m,_),h(m,_),_.isMeshPhysicalMaterial&&f(m,_,x)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),A(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&r(m,_)):_.isPointsMaterial?l(m,_,E,y):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===mt&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===mt&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let E=e.get(_),y=E.envMap,x=E.envMapRotation;y&&(m.envMap.value=y,ji.copy(x),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(ji)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function r(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,E,y){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*E,m.scale.value=y*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,E){m.ior.value=_.ior,_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===mt&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function A(m,_){let E=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xy(a,e,t,n){let i={},s={},o=[],r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,y){let x=y.program;n.uniformBlockBinding(E,x)}function c(E,y){let x=i[E.id];x===void 0&&(p(E),x=u(E),i[E.id]=x,E.addEventListener("dispose",m));let I=y.program;n.updateUBOMapping(E,I);let T=e.render.frame;s[E.id]!==T&&(h(E),s[E.id]=T)}function u(E){let y=d();E.__bindingPointIndex=y;let x=a.createBuffer(),I=E.__size,T=E.usage;return a.bindBuffer(a.UNIFORM_BUFFER,x),a.bufferData(a.UNIFORM_BUFFER,I,T),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,y,x),x}function d(){for(let E=0;E<r;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){let y=i[E.id],x=E.uniforms,I=E.__cache;a.bindBuffer(a.UNIFORM_BUFFER,y);for(let T=0,w=x.length;T<w;T++){let B=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,g=B.length;S<g;S++){let R=B[S];if(f(R,T,S,I)===!0){let U=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],L=0;for(let V=0;V<F.length;V++){let k=F[V],X=A(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,a.bufferSubData(a.UNIFORM_BUFFER,U+L,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,L),L+=X.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,U,R.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(E,y,x,I){let T=E.value,w=y+"_"+x;if(I[w]===void 0)return typeof T=="number"||typeof T=="boolean"?I[w]=T:I[w]=T.clone(),!0;{let B=I[w];if(typeof T=="number"||typeof T=="boolean"){if(B!==T)return I[w]=T,!0}else if(B.equals(T)===!1)return B.copy(T),!0}return!1}function p(E){let y=E.uniforms,x=0,I=16;for(let w=0,B=y.length;w<B;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let g=0,R=S.length;g<R;g++){let U=S[g],F=Array.isArray(U.value)?U.value:[U.value];for(let L=0,V=F.length;L<V;L++){let k=F[L],X=A(k),N=x%I,$=N%X.boundary,te=N+$;x+=$,te!==0&&I-te<X.storage&&(x+=I-te),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=X.storage}}}let T=x%I;return T>0&&(x+=I-T),E.__size=x,E.__cache={},this}function A(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function m(E){let y=E.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),a.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function _(){for(let E in i)a.deleteBuffer(i[E]);o=[],i={},s={}}return{bind:l,update:c,dispose:_}}var yr=class{constructor(e={}){let{canvas:t=EA(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),A=new Int32Array(4),m=null,_=null,E=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=bi,this.toneMappingExposure=1;let x=this,I=!1,T=0,w=0,B=null,S=-1,g=null,R=new ce,U=new ce,F=null,L=new me(0),V=0,k=t.width,X=t.height,N=1,$=null,te=null,re=new ce(0,0,k,X),Me=new ce(0,0,k,X),q=!1,H=new Ci,J=!1,_e=!1,se=new pe,we=new pe,Be=new M,Oe=new ce,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function Tt(){return B===null?N:1}let z=n;function _n(b,O){return t.getContext(b,O)}try{let b={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ue,!1),z===null){let O="webgl2";if(z=_n(O,b),z===null)throw _n(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ge,We,Re,ut,Ce,C,v,Q,j,ee,Y,be,le,Ae,Ye,ne,xe,Ie,De,ge,Xe,Ne,ot,D;function oe(){Ge=new Og(z),Ge.init(),Ne=new hy(z,Ge),We=new wg(z,Ge,e,Ne),Re=new cy(z,Ge),We.reverseDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),ut=new Fg(z),Ce=new Jv,C=new dy(z,Ge,Re,Ce,We,Ne,ut),v=new Ig(x),Q=new Lg(x),j=new GA(z),ot=new Mg(z,j),ee=new Pg(z,j,ut,ot),Y=new Ng(z,ee,j,ut),De=new Ug(z,We,C),ne=new Rg(Ce),be=new Yv(x,v,Q,Ge,We,ot,ne),le=new Ay(x,Ce),Ae=new Zv,Ye=new ay(Ge),Ie=new Tg(x,v,Q,Re,Y,f,l),xe=new ry(x,Y,We),D=new xy(z,ut,We,Re),ge=new Cg(z,Ge,ut),Xe=new zg(z,Ge,ut),ut.programs=be.programs,x.capabilities=We,x.extensions=Ge,x.properties=Ce,x.renderLists=Ae,x.shadowMap=xe,x.state=Re,x.info=ut}oe();let K=new xu(x,z);this.xr=K,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=Ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(b){b!==void 0&&(N=b,this.setSize(k,X,!1))},this.getSize=function(b){return b.set(k,X)},this.setSize=function(b,O,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,X=O,t.width=Math.floor(b*N),t.height=Math.floor(O*N),G===!0&&(t.style.width=b+"px",t.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(k*N,X*N).floor()},this.setDrawingBufferSize=function(b,O,G){k=b,X=O,N=G,t.width=Math.floor(b*G),t.height=Math.floor(O*G),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(re)},this.setViewport=function(b,O,G,W){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,O,G,W),Re.viewport(R.copy(re).multiplyScalar(N).round())},this.getScissor=function(b){return b.copy(Me)},this.setScissor=function(b,O,G,W){b.isVector4?Me.set(b.x,b.y,b.z,b.w):Me.set(b,O,G,W),Re.scissor(U.copy(Me).multiplyScalar(N).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(b){Re.setScissorTest(q=b)},this.setOpaqueSort=function(b){$=b},this.setTransparentSort=function(b){te=b},this.getClearColor=function(b){return b.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(b=!0,O=!0,G=!0){let W=0;if(b){let P=!1;if(B!==null){let ie=B.texture.format;P=ie===zu||ie===Pu||ie===kr}if(P){let ie=B.texture.type,de=ie===xt||ie===Nn||ie===ks||ie===Wa||ie===Lu||ie===Ou,ve=Ie.getClearColor(),ye=Ie.getClearAlpha(),Le=ve.r,Fe=ve.g,Ee=ve.b;de?(p[0]=Le,p[1]=Fe,p[2]=Ee,p[3]=ye,z.clearBufferuiv(z.COLOR,0,p)):(A[0]=Le,A[1]=Fe,A[2]=Ee,A[3]=ye,z.clearBufferiv(z.COLOR,0,A))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT),G&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ae.dispose(),Ye.dispose(),Ce.dispose(),v.dispose(),Q.dispose(),Y.dispose(),ot.dispose(),D.dispose(),be.dispose(),K.dispose(),K.removeEventListener("sessionstart",gh),K.removeEventListener("sessionend",vh),Wi.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let b=ut.autoReset,O=xe.enabled,G=xe.autoUpdate,W=xe.needsUpdate,P=xe.type;oe(),ut.autoReset=b,xe.enabled=O,xe.autoUpdate=G,xe.needsUpdate=W,xe.type=P}function ue(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ze(b){let O=b.target;O.removeEventListener("dispose",ze),vt(O)}function vt(b){Vt(b),Ce.remove(b)}function Vt(b){let O=Ce.get(b).programs;O!==void 0&&(O.forEach(function(G){be.releaseProgram(G)}),b.isShaderMaterial&&be.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,G,W,P,ie){O===null&&(O=$e);let de=P.isMesh&&P.matrixWorld.determinant()<0,ve=S0(b,O,G,W,P);Re.setMaterial(W,de);let ye=G.index,Le=1;if(W.wireframe===!0){if(ye=ee.getWireframeAttribute(G),ye===void 0)return;Le=2}let Fe=G.drawRange,Ee=G.attributes.position,je=Fe.start*Le,rt=(Fe.start+Fe.count)*Le;ie!==null&&(je=Math.max(je,ie.start*Le),rt=Math.min(rt,(ie.start+ie.count)*Le)),ye!==null?(je=Math.max(je,0),rt=Math.min(rt,ye.count)):Ee!=null&&(je=Math.max(je,0),rt=Math.min(rt,Ee.count));let dt=rt-je;if(dt<0||dt===1/0)return;ot.setup(P,W,ve,G,ye);let tn,et=ge;if(ye!==null&&(tn=j.get(ye),et=Xe,et.setIndex(tn)),P.isMesh)W.wireframe===!0?(Re.setLineWidth(W.wireframeLinewidth*Tt()),et.setMode(z.LINES)):et.setMode(z.TRIANGLES);else if(P.isLine){let Se=W.linewidth;Se===void 0&&(Se=1),Re.setLineWidth(Se*Tt()),P.isLineSegments?et.setMode(z.LINES):P.isLineLoop?et.setMode(z.LINE_LOOP):et.setMode(z.LINE_STRIP)}else P.isPoints?et.setMode(z.POINTS):P.isSprite&&et.setMode(z.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)et.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))et.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let Se=P._multiDrawStarts,Wn=P._multiDrawCounts,tt=P._multiDrawCount,Mn=ye?j.get(ye).bytesPerElement:1,va=Ce.get(W).currentProgram.getUniforms();for(let cn=0;cn<tt;cn++)va.setValue(z,"_gl_DrawID",cn),et.render(Se[cn]/Mn,Wn[cn])}else if(P.isInstancedMesh)et.renderInstances(je,dt,P.count);else if(G.isInstancedBufferGeometry){let Se=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Wn=Math.min(G.instanceCount,Se);et.renderInstances(je,dt,Wn)}else et.render(je,dt)};function nt(b,O,G){b.transparent===!0&&b.side===ft&&b.forceSinglePass===!1?(b.side=mt,b.needsUpdate=!0,Po(b,O,G),b.side=Ct,b.needsUpdate=!0,Po(b,O,G),b.side=ft):Po(b,O,G)}this.compile=function(b,O,G=null){G===null&&(G=b),_=Ye.get(G),_.init(O),y.push(_),G.traverseVisible(function(P){P.isLight&&P.layers.test(O.layers)&&(_.pushLight(P),P.castShadow&&_.pushShadow(P))}),b!==G&&b.traverseVisible(function(P){P.isLight&&P.layers.test(O.layers)&&(_.pushLight(P),P.castShadow&&_.pushShadow(P))}),_.setupLights();let W=new Set;return b.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let ie=P.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let ve=ie[de];nt(ve,G,P),W.add(ve)}else nt(ie,G,P),W.add(ie)}),y.pop(),_=null,W},this.compileAsync=function(b,O,G=null){let W=this.compile(b,O,G);return new Promise(P=>{function ie(){if(W.forEach(function(de){Ce.get(de).currentProgram.isReady()&&W.delete(de)}),W.size===0){P(b);return}setTimeout(ie,10)}Ge.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Tn=null;function Gn(b){Tn&&Tn(b)}function gh(){Wi.stop()}function vh(){Wi.start()}let Wi=new Ep;Wi.setAnimationLoop(Gn),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(b){Tn=b,K.setAnimationLoop(b),b===null?Wi.stop():Wi.start()},K.addEventListener("sessionstart",gh),K.addEventListener("sessionend",vh),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,O,B),_=Ye.get(b,y.length),_.init(O),y.push(_),we.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H.setFromProjectionMatrix(we),_e=this.localClippingEnabled,J=ne.init(this.clippingPlanes,_e),m=Ae.get(b,E.length),m.init(),E.push(m),K.enabled===!0&&K.isPresenting===!0){let ie=x.xr.getDepthSensingMesh();ie!==null&&ic(ie,O,-1/0,x.sortObjects)}ic(b,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort($,te),qe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,qe&&Ie.addToRenderList(m,b),this.info.render.frame++,J===!0&&ne.beginShadows();let G=_.state.shadowsArray;xe.render(G,b,O),J===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,P=m.transmissive;if(_.setupLights(),O.isArrayCamera){let ie=O.cameras;if(P.length>0)for(let de=0,ve=ie.length;de<ve;de++){let ye=ie[de];Eh(W,P,b,ye)}qe&&Ie.render(b);for(let de=0,ve=ie.length;de<ve;de++){let ye=ie[de];yh(m,b,ye,ye.viewport)}}else P.length>0&&Eh(W,P,b,O),qe&&Ie.render(b),yh(m,b,O);B!==null&&(C.updateMultisampleRenderTarget(B),C.updateRenderTargetMipmap(B)),b.isScene===!0&&b.onAfterRender(x,b,O),ot.resetDefaultState(),S=-1,g=null,y.pop(),y.length>0?(_=y[y.length-1],J===!0&&ne.setGlobalState(x.clippingPlanes,_.state.camera)):_=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function ic(b,O,G,W){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)_.pushLight(b),b.castShadow&&_.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||H.intersectsSprite(b)){W&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);let de=Y.update(b),ve=b.material;ve.visible&&m.push(b,de,ve,G,Oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||H.intersectsObject(b))){let de=Y.update(b),ve=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Oe.copy(de.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(ve)){let ye=de.groups;for(let Le=0,Fe=ye.length;Le<Fe;Le++){let Ee=ye[Le],je=ve[Ee.materialIndex];je&&je.visible&&m.push(b,de,je,G,Oe.z,Ee)}}else ve.visible&&m.push(b,de,ve,G,Oe.z,null)}}let ie=b.children;for(let de=0,ve=ie.length;de<ve;de++)ic(ie[de],O,G,W)}function yh(b,O,G,W){let P=b.opaque,ie=b.transmissive,de=b.transparent;_.setupLightsView(G),J===!0&&ne.setGlobalState(x.clippingPlanes,G),W&&Re.viewport(R.copy(W)),P.length>0&&Oo(P,O,G),ie.length>0&&Oo(ie,O,G),de.length>0&&Oo(de,O,G),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Eh(b,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[W.id]===void 0&&(_.state.transmissionRenderTarget[W.id]=new qt(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Yt:xt,minFilter:Kt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));let ie=_.state.transmissionRenderTarget[W.id],de=W.viewport||R;ie.setSize(de.z,de.w);let ve=x.getRenderTarget();x.setRenderTarget(ie),x.getClearColor(L),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),qe&&Ie.render(G);let ye=x.toneMapping;x.toneMapping=bi;let Le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),J===!0&&ne.setGlobalState(x.clippingPlanes,W),Oo(b,G,W),C.updateMultisampleRenderTarget(ie),C.updateRenderTargetMipmap(ie),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ee=0,je=O.length;Ee<je;Ee++){let rt=O[Ee],dt=rt.object,tn=rt.geometry,et=rt.material,Se=rt.group;if(et.side===ft&&dt.layers.test(W.layers)){let Wn=et.side;et.side=mt,et.needsUpdate=!0,bh(dt,G,W,tn,et,Se),et.side=Wn,et.needsUpdate=!0,Fe=!0}}Fe===!0&&(C.updateMultisampleRenderTarget(ie),C.updateRenderTargetMipmap(ie))}x.setRenderTarget(ve),x.setClearColor(L,V),Le!==void 0&&(W.viewport=Le),x.toneMapping=ye}function Oo(b,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let P=0,ie=b.length;P<ie;P++){let de=b[P],ve=de.object,ye=de.geometry,Le=W===null?de.material:W,Fe=de.group;ve.layers.test(G.layers)&&bh(ve,O,G,ye,Le,Fe)}}function bh(b,O,G,W,P,ie){b.onBeforeRender(x,O,G,W,P,ie),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),P.onBeforeRender(x,O,G,W,b,ie),P.transparent===!0&&P.side===ft&&P.forceSinglePass===!1?(P.side=mt,P.needsUpdate=!0,x.renderBufferDirect(G,O,W,P,b,ie),P.side=Ct,P.needsUpdate=!0,x.renderBufferDirect(G,O,W,P,b,ie),P.side=ft):x.renderBufferDirect(G,O,W,P,b,ie),b.onAfterRender(x,O,G,W,P,ie)}function Po(b,O,G){O.isScene!==!0&&(O=$e);let W=Ce.get(b),P=_.state.lights,ie=_.state.shadowsArray,de=P.state.version,ve=be.getParameters(b,P.state,ie,O,G),ye=be.getProgramCacheKey(ve),Le=W.programs;W.environment=b.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(b.isMeshStandardMaterial?Q:v).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",ze),Le=new Map,W.programs=Le);let Fe=Le.get(ye);if(Fe!==void 0){if(W.currentProgram===Fe&&W.lightsStateVersion===de)return Th(b,ve),Fe}else ve.uniforms=be.getUniforms(b),b.onBeforeCompile(ve,x),Fe=be.acquireProgram(ve,ye),Le.set(ye,Fe),W.uniforms=ve.uniforms;let Ee=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=ne.uniform),Th(b,ve),W.needsLights=M0(b),W.lightsStateVersion=de,W.needsLights&&(Ee.ambientLightColor.value=P.state.ambient,Ee.lightProbe.value=P.state.probe,Ee.directionalLights.value=P.state.directional,Ee.directionalLightShadows.value=P.state.directionalShadow,Ee.spotLights.value=P.state.spot,Ee.spotLightShadows.value=P.state.spotShadow,Ee.rectAreaLights.value=P.state.rectArea,Ee.ltc_1.value=P.state.rectAreaLTC1,Ee.ltc_2.value=P.state.rectAreaLTC2,Ee.pointLights.value=P.state.point,Ee.pointLightShadows.value=P.state.pointShadow,Ee.hemisphereLights.value=P.state.hemi,Ee.directionalShadowMap.value=P.state.directionalShadowMap,Ee.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Ee.spotShadowMap.value=P.state.spotShadowMap,Ee.spotLightMatrix.value=P.state.spotLightMatrix,Ee.spotLightMap.value=P.state.spotLightMap,Ee.pointShadowMap.value=P.state.pointShadowMap,Ee.pointShadowMatrix.value=P.state.pointShadowMatrix),W.currentProgram=Fe,W.uniformsList=null,Fe}function Sh(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Qa.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Th(b,O){let G=Ce.get(b);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function S0(b,O,G,W,P){O.isScene!==!0&&(O=$e),C.resetTextureUnits();let ie=O.fog,de=W.isMeshStandardMaterial?O.environment:null,ve=B===null?x.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Dt,ye=(W.isMeshStandardMaterial?Q:v).get(W.envMap||de),Le=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Fe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!G.morphAttributes.position,je=!!G.morphAttributes.normal,rt=!!G.morphAttributes.color,dt=bi;W.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(dt=x.toneMapping);let tn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,et=tn!==void 0?tn.length:0,Se=Ce.get(W),Wn=_.state.lights;if(J===!0&&(_e===!0||b!==g)){let mn=b===g&&W.id===S;ne.setState(W,b,mn)}let tt=!1;W.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Wn.state.version||Se.outputColorSpace!==ve||P.isBatchedMesh&&Se.batching===!1||!P.isBatchedMesh&&Se.batching===!0||P.isBatchedMesh&&Se.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&Se.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&Se.instancing===!1||!P.isInstancedMesh&&Se.instancing===!0||P.isSkinnedMesh&&Se.skinning===!1||!P.isSkinnedMesh&&Se.skinning===!0||P.isInstancedMesh&&Se.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Se.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Se.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Se.instancingMorph===!1&&P.morphTexture!==null||Se.envMap!==ye||W.fog===!0&&Se.fog!==ie||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==ne.numPlanes||Se.numIntersection!==ne.numIntersection)||Se.vertexAlphas!==Le||Se.vertexTangents!==Fe||Se.morphTargets!==Ee||Se.morphNormals!==je||Se.morphColors!==rt||Se.toneMapping!==dt||Se.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Se.__version=W.version);let Mn=Se.currentProgram;tt===!0&&(Mn=Po(W,O,P));let va=!1,cn=!1,gs=!1,ht=Mn.getUniforms(),Fn=Se.uniforms;if(Re.useProgram(Mn.program)&&(va=!0,cn=!0,gs=!0),W.id!==S&&(S=W.id,cn=!0),va||g!==b){Re.buffers.depth.getReversed()?(se.copy(b.projectionMatrix),SA(se),TA(se),ht.setValue(z,"projectionMatrix",se)):ht.setValue(z,"projectionMatrix",b.projectionMatrix),ht.setValue(z,"viewMatrix",b.matrixWorldInverse);let hi=ht.map.cameraPosition;hi!==void 0&&hi.setValue(z,Be.setFromMatrixPosition(b.matrixWorld)),We.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ht.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),g!==b&&(g=b,cn=!0,gs=!0)}if(P.isSkinnedMesh){ht.setOptional(z,P,"bindMatrix"),ht.setOptional(z,P,"bindMatrixInverse");let mn=P.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),ht.setValue(z,"boneTexture",mn.boneTexture,C))}P.isBatchedMesh&&(ht.setOptional(z,P,"batchingTexture"),ht.setValue(z,"batchingTexture",P._matricesTexture,C),ht.setOptional(z,P,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",P._indirectTexture,C),ht.setOptional(z,P,"batchingColorTexture"),P._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",P._colorsTexture,C));let vs=G.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&De.update(P,G,Mn),(cn||Se.receiveShadow!==P.receiveShadow)&&(Se.receiveShadow=P.receiveShadow,ht.setValue(z,"receiveShadow",P.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Fn.envMap.value=ye,Fn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Fn.envMapIntensity.value=O.environmentIntensity),cn&&(ht.setValue(z,"toneMappingExposure",x.toneMappingExposure),Se.needsLights&&T0(Fn,gs),ie&&W.fog===!0&&le.refreshFogUniforms(Fn,ie),le.refreshMaterialUniforms(Fn,W,N,X,_.state.transmissionRenderTarget[b.id]),Qa.upload(z,Sh(Se),Fn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qa.upload(z,Sh(Se),Fn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ht.setValue(z,"center",P.center),ht.setValue(z,"modelViewMatrix",P.modelViewMatrix),ht.setValue(z,"normalMatrix",P.normalMatrix),ht.setValue(z,"modelMatrix",P.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let mn=W.uniformsGroups;for(let hi=0,fi=mn.length;hi<fi;hi++){let Mh=mn[hi];D.update(Mh,Mn),D.bind(Mh,Mn)}}return Mn}function T0(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function M0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,O,G){Ce.get(b.texture).__webglTexture=O,Ce.get(b.depthTexture).__webglTexture=G;let W=Ce.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){let G=Ce.get(b);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,G=0){B=b,T=O,w=G;let W=!0,P=null,ie=!1,de=!1;if(b){let ye=Ce.get(b);if(ye.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(z.FRAMEBUFFER,null),W=!1;else if(ye.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(ye.__hasExternalTextures)C.rebindTextures(b,Ce.get(b.texture).__webglTexture,Ce.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ee=b.depthTexture;if(ye.__boundDepthTexture!==Ee){if(Ee!==null&&Ce.has(Ee)&&(b.width!==Ee.image.width||b.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}let Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);let Fe=Ce.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?P=Fe[O][G]:P=Fe[O],ie=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?P=Ce.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?P=Fe[G]:P=Fe,R.copy(b.viewport),U.copy(b.scissor),F=b.scissorTest}else R.copy(re).multiplyScalar(N).floor(),U.copy(Me).multiplyScalar(N).floor(),F=q;if(Re.bindFramebuffer(z.FRAMEBUFFER,P)&&W&&Re.drawBuffers(b,P),Re.viewport(R),Re.scissor(U),Re.setScissorTest(F),ie){let ye=Ce.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,ye.__webglTexture,G)}else if(de){let ye=Ce.get(b.texture),Le=O||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,G||0,Le)}S=-1},this.readRenderTargetPixels=function(b,O,G,W,P,ie,de){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){Re.bindFramebuffer(z.FRAMEBUFFER,ve);try{let ye=b.texture,Le=ye.format,Fe=ye.type;if(!We.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-W&&G>=0&&G<=b.height-P&&z.readPixels(O,G,W,P,Ne.convert(Le),Ne.convert(Fe),ie)}finally{let ye=B!==null?Ce.get(B).__webglFramebuffer:null;Re.bindFramebuffer(z.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(b,O,G,W,P,ie,de){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){let ye=b.texture,Le=ye.format,Fe=ye.type;if(!We.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-W&&G>=0&&G<=b.height-P){Re.bindFramebuffer(z.FRAMEBUFFER,ve);let Ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.bufferData(z.PIXEL_PACK_BUFFER,ie.byteLength,z.STREAM_READ),z.readPixels(O,G,W,P,Ne.convert(Le),Ne.convert(Fe),0);let je=B!==null?Ce.get(B).__webglFramebuffer:null;Re.bindFramebuffer(z.FRAMEBUFFER,je);let rt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bA(z,rt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ie),z.deleteBuffer(Ee),z.deleteSync(rt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,G=0){b.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);let W=Math.pow(2,-G),P=Math.floor(b.image.width*W),ie=Math.floor(b.image.height*W),de=O!==null?O.x:0,ve=O!==null?O.y:0;C.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,G,0,0,de,ve,P,ie),Re.unbindTexture()},this.copyTextureToTexture=function(b,O,G=null,W=null,P=0){b.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],O=arguments[2],P=arguments[3]||0,G=null);let ie,de,ve,ye,Le,Fe,Ee,je,rt,dt=b.isCompressedTexture?b.mipmaps[P]:b.image;G!==null?(ie=G.max.x-G.min.x,de=G.max.y-G.min.y,ve=G.isBox3?G.max.z-G.min.z:1,ye=G.min.x,Le=G.min.y,Fe=G.isBox3?G.min.z:0):(ie=dt.width,de=dt.height,ve=dt.depth||1,ye=0,Le=0,Fe=0),W!==null?(Ee=W.x,je=W.y,rt=W.z):(Ee=0,je=0,rt=0);let tn=Ne.convert(O.format),et=Ne.convert(O.type),Se;O.isData3DTexture?(C.setTexture3D(O,0),Se=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Se=z.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Se=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Wn=z.getParameter(z.UNPACK_ROW_LENGTH),tt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Mn=z.getParameter(z.UNPACK_SKIP_PIXELS),va=z.getParameter(z.UNPACK_SKIP_ROWS),cn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,dt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,dt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ye),z.pixelStorei(z.UNPACK_SKIP_ROWS,Le),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Fe);let gs=b.isDataArrayTexture||b.isData3DTexture,ht=O.isDataArrayTexture||O.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Fn=Ce.get(b),vs=Ce.get(O),mn=Ce.get(Fn.__renderTarget),hi=Ce.get(vs.__renderTarget);Re.bindFramebuffer(z.READ_FRAMEBUFFER,mn.__webglFramebuffer),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let fi=0;fi<ve;fi++)gs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(b).__webglTexture,P,Fe+fi),b.isDepthTexture?(ht&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(O).__webglTexture,P,rt+fi),z.blitFramebuffer(ye,Le,ie,de,Ee,je,ie,de,z.DEPTH_BUFFER_BIT,z.NEAREST)):ht?z.copyTexSubImage3D(Se,P,Ee,je,rt+fi,ye,Le,ie,de):z.copyTexSubImage2D(Se,P,Ee,je,rt+fi,ye,Le,ie,de);Re.bindFramebuffer(z.READ_FRAMEBUFFER,null),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ht?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Se,P,Ee,je,rt,ie,de,ve,tn,et,dt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Se,P,Ee,je,rt,ie,de,ve,tn,dt.data):z.texSubImage3D(Se,P,Ee,je,rt,ie,de,ve,tn,et,dt):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,P,Ee,je,ie,de,tn,et,dt.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,P,Ee,je,dt.width,dt.height,tn,dt.data):z.texSubImage2D(z.TEXTURE_2D,P,Ee,je,ie,de,tn,et,dt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Wn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,tt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Mn),z.pixelStorei(z.UNPACK_SKIP_ROWS,va),z.pixelStorei(z.UNPACK_SKIP_IMAGES,cn),P===0&&O.generateMipmaps&&z.generateMipmap(Se),Re.unbindTexture()},this.copyTextureToTexture3D=function(b,O,G=null,W=null,P=0){return b.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,b=arguments[2],O=arguments[3],P=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,G,W,P)},this.initRenderTarget=function(b){Ce.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){T=0,w=0,B=null,Re.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var ns=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new M,$s=class a{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Cf=new M,wf=new ce,Rf=new ce,gy=new M,If=new pe,nr=new M,Bc=new Mt,Bf=new pe,Dc=new Mi,Er=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nr),this.boundingBox.expandByPoint(nr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nr),this.boundingSphere.expandByPoint(nr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bc.copy(this.boundingSphere),Bc.applyMatrix4(i),e.ray.intersectsSphere(Bc)!==!1&&(Bf.copy(i).invert(),Dc.copy(e.ray).applyMatrix4(Bf),!(this.boundingBox!==null&&Dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ce,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;wf.fromBufferAttribute(i.attributes.skinIndex,e),Rf.fromBufferAttribute(i.attributes.skinWeight,e),Cf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Rf.getComponent(s);if(o!==0){let r=wf.getComponent(s);If.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),t.addScaledVector(gy.copy(Cf).applyMatrix4(If),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},eo=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nt=class extends wt{constructor(e=null,t=1,n=1,i,s,o,r,l,c=At,u=At,d,h){super(null,o,r,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Df=new pe,vy=new pe,is=class a{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let r=e[s]?e[s].matrixWorld:vy;Df.multiplyMatrices(r,t[s]),Df.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nt(t,e,e,_t,Ot);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new eo),this.bones.push(o),this.boneInverses.push(new pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let r=n[i];e.boneInverses.push(r.toArray())}return e}},ca=class extends ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oa=new pe,Lf=new pe,ir=[],Of=new yt,yy=new pe,Ts=new lt,Ms=new Mt,br=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oa),Of.copy(e.boundingBox).applyMatrix4(Oa),this.boundingBox.union(Of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oa),Ms.copy(e.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let r=0;r<n.length;r++)n[r]=i[o+r]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),e.ray.intersectsSphere(Ms)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Oa),Lf.multiplyMatrices(n,Oa),Ts.matrixWorld=Lf,Ts.raycast(e,ir);for(let o=0,r=ir.length;o<r;o++){let l=ir[o];l.instanceId=s,l.object=this,t.push(l)}ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nt(new Float32Array(i*this.count),i,this.count,oi,Ot));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let r=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=r,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Lc(a,e){return a-e}function Ey(a,e){return a.z-e.z}function by(a,e){return e.z-a.z}var gu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let r=s[this.index];o.push(r),this.index++,r.start=e,r.count=t,r.z=n,r.index=i}reset(){this.list.length=0,this.index=0}},nn=new pe,Sy=new me(1,1,1),Oc=new Ci,ar=new yt,Zi=new Mt,Cs=new M,Pf=new M,Ty=new M,Pc=new gu,Xt=new lt,sr=[];function My(a,e,t=0){let n=e.itemSize;if(a.isInterleavedBufferAttribute||a.array.constructor!==e.array.constructor){let i=a.count;for(let s=0;s<i;s++)for(let o=0;o<n;o++)e.setComponent(s+t,o,a.getComponent(s,o))}else e.array.set(a.array,t*n);e.needsUpdate=!0}function $i(a,e){if(a.constructor!==e.constructor){let t=Math.min(a.length,e.length);for(let n=0;n<t;n++)e[n]=a[n]}else{let t=Math.min(a.length,e.length);e.set(new a.constructor(a.buffer,0,t))}}var Sr=class extends lt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,n=t*2,i){super(new St,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Nt(t,e,e,_t,Ot);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Nt(t,e,e,kr,Nn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Nt(t,e,e,_t,Ot);n.colorSpace=He.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:r,itemSize:l,normalized:c}=o,u=new r.constructor(n*l),d=new ct(u,l,c);t.setAttribute(s,d)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new ct(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,nn),this.getBoundingBoxAt(s,ar).applyMatrix4(nn),e.union(ar)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,nn),this.getBoundingSphereAt(s,Zi).applyMatrix4(nn),e.union(Zi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Lc),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;nn.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Sy.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Lc),l=this._availableGeometryIds.shift(),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),o=t.getIndex(),r=this._geometryInfo[e];if(i&&o.count>r.reservedIndexCount||t.attributes.position.count>r.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=r.vertexStart,c=r.reservedVertexCount;r.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let d=t.getAttribute(u),h=n.getAttribute(u);My(d,h,l);let f=d.itemSize;for(let p=d.count,A=c;p<A;p++){let m=l+p;for(let _=0;_<f;_++)h.setComponent(m,_,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,c*f)}if(i){let u=r.indexStart,d=r.reservedIndexCount;r.indexCount=t.getIndex().count;for(let h=0;h<o.count;h++)s.setX(u+h,l+o.getX(h));for(let h=o.count,f=d;h<f;h++)s.setX(u+h,l);s.needsUpdate=!0,s.addUpdateRange(u,r.reservedIndexCount)}return r.start=i?r.indexStart:r.vertexStart,r.count=i?r.indexCount:r.vertexCount,r.boundingBox=null,t.boundingBox!==null&&(r.boundingBox=t.boundingBox.clone()),r.boundingSphere=null,t.boundingSphere!==null&&(r.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,r)=>r).sort((o,r)=>n[o].vertexStart-n[r].vertexStart),s=this.geometry;for(let o=0,r=n.length;o<r;o++){let l=i[o],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=c,f=s.index,p=f.array,A=e-d;for(let m=u;m<u+h;m++)p[m]=p[m]+A;f.array.copyWithin(t,u,u+h),f.addUpdateRange(t,h),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:d}=c,h=s.attributes;for(let f in h){let p=h[f],{array:A,itemSize:m}=p;A.copyWithin(e*m,u*m,(u+d)*m),p.addUpdateRange(e*m,d*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new yt,o=n.index,r=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;o&&(u=o.getX(u)),s.expandByPoint(Cs.fromBufferAttribute(r,u))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new Mt;this.getBoundingBoxAt(e,ar),ar.getCenter(s.center);let o=n.index,r=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let d=c;o&&(d=o.getX(d)),Cs.fromBufferAttribute(r,d),l=Math.max(l,s.center.distanceToSquared(Cs))}s.radius=Math.sqrt(l),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){let n=this._instanceInfo,i=this._matricesTexture,s=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?this:(t.toArray(s,e*16),i.needsUpdate=!0,this)}getMatrixAt(e,t){let n=this._instanceInfo,i=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?null:t.fromArray(i,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,s=this._instanceInfo;return e>=s.length||s[e].active===!1?this:(t.toArray(i,e*4),n.needsUpdate=!0,this)}getColorAt(e,t){let n=this._colorsTexture.image.data,i=this._instanceInfo;return e>=i.length||i[e].active===!1?null:t.fromArray(n,e*4)}setVisibleAt(e,t){let n=this._instanceInfo;return e>=n.length||n[e].active===!1||n[e].visible===t?this:(n[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){let n=this._instanceInfo,i=this._geometryInfo;return e>=n.length||n[e].active===!1||t>=i.length||i[t].active===!1?null:(n[e].geometryIndex=t,this)}getGeometryIdAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Lc);t[t.length-1]===n.length;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);$i(this._multiDrawCounts,i),$i(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,r=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),$i(o.image.data,this._indirectTexture.image.data),r.dispose(),this._initMatricesTexture(),$i(r.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),$i(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(r=>r.active);if(Math.max(...n.map(r=>r.vertexStart+r.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new St,this._initializeGeometry(s));let o=this.geometry;s.index&&$i(s.index.array,o.index.array);for(let r in s.attributes)$i(s.attributes[r].array,o.attributes[r].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Xt.material=this.material,Xt.geometry.index=o.index,Xt.geometry.attributes=o.attributes,Xt.geometry.boundingBox===null&&(Xt.geometry.boundingBox=new yt),Xt.geometry.boundingSphere===null&&(Xt.geometry.boundingSphere=new Mt);for(let r=0,l=n.length;r<l;r++){if(!n[r].visible||!n[r].active)continue;let c=n[r].geometryIndex,u=i[c];Xt.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(r,Xt.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,Xt.geometry.boundingBox),this.getBoundingSphereAt(c,Xt.geometry.boundingSphere),Xt.raycast(e,sr);for(let d=0,h=sr.length;d<h;d++){let f=sr[d];f.object=this,f.batchId=r,t.push(f)}sr.length=0}Xt.material=null,Xt.geometry.index=null,Xt.geometry.attributes={},Xt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),r=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,d=this._geometryInfo,h=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data;h&&(nn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Oc.setFromProjectionMatrix(nn,e.coordinateSystem));let A=0;if(this.sortObjects){nn.copy(this.matrixWorld).invert(),Cs.setFromMatrixPosition(n.matrixWorld).applyMatrix4(nn),Pf.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(nn);for(let E=0,y=l.length;E<y;E++)if(l[E].visible&&l[E].active){let x=l[E].geometryIndex;this.getMatrixAt(E,nn),this.getBoundingSphereAt(x,Zi).applyMatrix4(nn);let I=!1;if(h&&(I=!Oc.intersectsSphere(Zi)),!I){let T=d[x],w=Ty.subVectors(Zi.center,Cs).dot(Pf);Pc.push(T.start,T.count,w,E)}}let m=Pc.list,_=this.customSort;_===null?m.sort(s.transparent?by:Ey):_.call(this,m,n);for(let E=0,y=m.length;E<y;E++){let x=m[E];c[A]=x.start*r,u[A]=x.count,p[A]=x.index,A++}Pc.reset()}else for(let m=0,_=l.length;m<_;m++)if(l[m].visible&&l[m].active){let E=l[m].geometryIndex,y=!1;if(h&&(this.getMatrixAt(m,nn),this.getBoundingSphereAt(E,Zi).applyMatrix4(nn),y=!Oc.intersectsSphere(Zi)),!y){let x=d[E];c[A]=x.start*r,u[A]=x.count,p[A]=m,A++}}f.needsUpdate=!0,this._multiDrawCount=A,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,o){this.onBeforeRender(e,null,i,s,o)}},Ri=class extends sn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tr=new M,Mr=new M,zf=new pe,ws=new Mi,or=new Mt,zc=new M,Ff=new M,as=class extends gt{constructor(e=new St,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Tr.fromBufferAttribute(t,i-1),Mr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Tr.distanceTo(Mr);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(i),or.radius+=s,e.ray.intersectsSphere(or)===!1)return;zf.copy(i).invert(),ws.copy(e.ray).applyMatrix4(zf);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let A=f,m=p-1;A<m;A+=c){let _=u.getX(A),E=u.getX(A+1),y=rr(this,e,ws,l,_,E);y&&t.push(y)}if(this.isLineLoop){let A=u.getX(p-1),m=u.getX(f),_=rr(this,e,ws,l,A,m);_&&t.push(_)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let A=f,m=p-1;A<m;A+=c){let _=rr(this,e,ws,l,A,A+1);_&&t.push(_)}if(this.isLineLoop){let A=rr(this,e,ws,l,p-1,f);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}};function rr(a,e,t,n,i,s){let o=a.geometry.attributes.position;if(Tr.fromBufferAttribute(o,i),Mr.fromBufferAttribute(o,s),t.distanceSqToSegment(Tr,Mr,zc,Ff)>n)return;zc.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(zc);if(!(l<e.near||l>e.far))return{distance:l,point:Ff.clone().applyMatrix4(a.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:a}}var Uf=new M,Nf=new M,ua=class extends as{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Uf.fromBufferAttribute(t,i),Nf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Uf.distanceTo(Nf);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cr=class extends as{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends sn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kf=new pe,vu=new Mi,lr=new Mt,cr=new M,ss=class extends gt{constructor(e=new St,t=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(i),lr.radius+=s,e.ray.intersectsSphere(lr)===!1)return;kf.copy(i).invert(),vu.copy(e.ray).applyMatrix4(kf);let r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,A=f;p<A;p++){let m=c.getX(p);cr.fromBufferAttribute(d,m),Hf(cr,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,A=f;p<A;p++)cr.fromBufferAttribute(d,p),Hf(cr,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}};function Hf(a,e,t,n,i,s,o){let r=vu.distanceSqToPoint(a);if(r<t){let l=new M;vu.closestPointToPoint(a,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends wt{constructor(e,t,n,i,s,o,r,l,c,u,d,h){super(null,o,r,l,c,u,i,s,d,h),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},wr=class extends da{constructor(e,t,n,i,s,o){super(e,t,n,s,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=xn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rr=class extends da{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ra),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}};var Ir=class a extends St{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],r=[],l=[],c=new M,u=new fe;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),r.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(r,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Br=class extends Qe{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},os=class extends sn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends os{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var no=class extends sn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new me(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function ur(a,e,t){return!a||!t&&a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Cy(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function wy(a){function e(i,s){return a[i]-a[s]}let t=a.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Qf(a,e,t){let n=a.length,i=new a.constructor(n);for(let s=0,o=0;o!==n;++s){let r=t[s]*e;for(let l=0;l!==e;++l)i[o++]=a[r+l]}return i}function Cp(a,e,t,n){let i=1,s=a[0];for(;s!==void 0&&s[n]===void 0;)s=a[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=a[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=a[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=a[i++];while(s!==void 0)}var Ii=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let r=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let r=t[1];e<r&&(n=2,s=r);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let r=n+o>>>1;e<t[r]?o=r:n=r+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yu=class extends Ii{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,r=i[s],l=i[o];if(r===void 0)switch(this.getSettings_().endingStart){case Dh:s=e,r=2*t-n;break;case Lh:s=i.length-2,r=t+i[s]-i[s+1];break;default:s=e,r=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=e,l=2*n-t;break;case Lh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-r),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),A=p*p,m=A*p,_=-h*m+2*h*A-h*p,E=(1+h)*m+(-1.5-2*h)*A+(-.5+h)*p+1,y=(-1-f)*m+(1.5+f)*A+.5*p,x=f*m-f*A;for(let I=0;I!==r;++I)s[I]=_*o[u+I]+E*o[c+I]+y*o[l+I]+x*o[d+I];return s}},Eu=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==r;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},bu=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let r=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*r,o*r)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let r=0;r!==s;r++){let l=n[r];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,l,o),e=!1;break}o=l}if(i!==void 0&&Cy(i))for(let r=0,l=i.length;r!==l;++r){let c=i[r];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ac,s=e.length-1,o=1;for(let r=1;r<s;++r){let l=!1,c=e[r],u=e[r+1];if(c!==u&&(r!==1||c!==e[0]))if(i)l=!0;else{let d=r*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let A=t[d+p];if(A!==t[h+p]||A!==t[f+p]){l=!0;break}}}if(l){if(r!==o){e[o]=e[r];let d=r*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let r=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[r+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ja;var Bi=class extends vn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ya;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends vn{};Dr.prototype.ValueTypeName="color";var ni=class extends vn{};ni.prototype.ValueTypeName="number";var Su=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=(n-t)/(i-t),c=e*r;for(let u=c+r;c!==u;c+=4)Pe.slerpFlat(s,0,o,c-r,o,c,l);return s}},ii=class extends vn{InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends vn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ya;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends vn{};ai.prototype.ValueTypeName="vector";var io=class{constructor(e="",t=-1,n=[],i=Y0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,r=n.length;o!==r;++o)t.push(Iy(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(vn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let r=0;r<s;r++){let l=[],c=[];l.push((r+s-1)%s,r,(r+1)%s),c.push(0,1,0);let u=wy(l);l=Qf(l,1,u),c=Qf(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ni(".morphTargetInfluences["+t[r].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let r=0,l=e.length;r<l;r++){let c=e[r],u=c.name.match(s);if(u&&u.length>1){let d=u[1],h=i[d];h||(i[d]=h=[]),h.push(c)}}let o=[];for(let r in i)o.push(this.CreateFromMorphTargetSequence(r,i[r],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,f,p,A){if(f.length!==0){let m=[],_=[];Cp(f,m,_,p),m.length!==0&&A.push(new d(h,m,_))}},i=[],s=e.name||"default",o=e.fps||30,r=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let A=0;A<h[p].morphTargets.length;A++)f[h[p].morphTargets[A]]=-1;for(let A in f){let m=[],_=[];for(let E=0;E!==h[p].morphTargets.length;++E){let y=h[p];m.push(y.time),_.push(y.morphTarget===A?1:0)}i.push(new ni(".morphTargetInfluence["+A+"]",m,_))}l=f.length*o}else{let f=".bones["+t[d].name+"]";n(ai,f+".position",h,"pos",i),n(ii,f+".quaternion",h,"rot",i),n(ai,f+".scale",h,"scl",i)}}return i.length===0?null:new this(s,l,i,r)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ry(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ni;case"vector":case"vector2":case"vector3":case"vector4":return ai;case"color":return Dr;case"quaternion":return ii;case"bool":case"boolean":return Bi;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function Iy(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ry(a.type);if(a.times===void 0){let t=[],n=[];Cp(a.keys,t,n,"value"),a.times=t,a.values=n}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}var Ei={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},Tu=class{constructor(e,t,n){let i=this,s=!1,o=0,r=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){r++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,r),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,r),o===r&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}},By=new Tu,Pn=class{constructor(e){this.manager=e!==void 0?e:By,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pn.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn={},Mu=class extends Error{constructor(e,t){super(e),this.response=t}},si=class extends Pn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ei.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:i});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),r=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=jn[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,A=0,m=new ReadableStream({start(_){E();function E(){d.read().then(({done:y,value:x})=>{if(y)_.close();else{A+=x.byteLength;let I=new ProgressEvent("progress",{lengthComputable:p,loaded:A,total:f});for(let T=0,w=u.length;T<w;T++){let B=u[T];B.onProgress&&B.onProgress(I)}_.enqueue(x),E()}},y=>{_.error(y)})}}});return new Response(m)}else throw new Mu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,r));case"json":return c.json();default:if(r===void 0)return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(r),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ei.add(e,c);let u=jn[e];delete jn[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=jn[e];if(u===void 0)throw this.manager.itemError(e),c;delete jn[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Cu=class extends Pn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ei.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let r=Ks("img");function l(){u(),Ei.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){u(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),s.manager.itemStart(e),r.src=e,r}};var yn=class extends Pn{constructor(e){super(e)}load(e,t,n,i){let s=new wt,o=new Cu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(r){s.image=r,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},rs=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lr=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fc=new pe,Vf=new M,Gf=new M,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wu=class extends ao{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Za*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Or=class extends rs{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wf=new pe,Rs=new M,Uc=new M,Ru=class extends ao{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rs),Uc.copy(n.position),Uc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uc),n.updateMatrixWorld(),i.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Wf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wf)}},Pr=class extends rs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Iu=class extends ao{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Li=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zr=class extends Pn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ei.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader;let l=fetch(e,r).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ei.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ei.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Ei.add(e,l),s.manager.itemStart(e)}};var ku="\\[\\]\\.:\\/",Dy=new RegExp("["+ku+"]","g"),Hu="[^"+ku+"]",Ly="[^"+ku.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",Hu),Py=/(WCOD+)?/.source.replace("WCOD",Ly),zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Uy=new RegExp("^"+Oy+Py+zy+Fy+"$"),Ny=["material","materials","bones","map"],Bu=class{constructor(e,t,n){let i=n||Ze.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ze=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dy,"")}static parseTrackName(e){let t=Uy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ny.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let r=s[o];if(r.name===t||r.uuid===t)return r;let l=n(r.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Bu;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kb=new Float32Array(1);var so=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fr=class extends ua{constructor(e=10,t=10,n=4473924,i=8947848){n=new me(n),i=new me(i);let s=t/2,o=e/t,r=e/2,l=[],c=[];for(let h=0,f=0,p=-r;h<=t;h++,p+=o){l.push(-r,0,p,r,0,p),l.push(p,0,-r,p,0,r);let A=h===s?n:i;A.toArray(c,f),f+=3,A.toArray(c,f),f+=3,A.toArray(c,f),f+=3,A.toArray(c,f),f+=3}let u=new St;u.setAttribute("position",new Et(l,3)),u.setAttribute("color",new Et(c,3));let d=new Ri({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ur=class extends ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Qu(a,e){if(e===ip)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(e===_o||e===Hr){let t=a.getIndex();if(t===null){let o=[],r=a.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)o.push(l);a.setIndex(o),t=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}let n=t.count-2,i=[];if(e===_o)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=a.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),a}var Gr=class extends Pn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new cd(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Li.extractUrlBase(e);o=Li.resolveURL(c,this.path)}else o=Li.extractUrlBase(e);this.manager.itemStart(e);let r=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new si(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},r)}catch(u){r(u)}},n,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},r={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Dp){try{o[Ve.KHR_BINARY_GLTF]=new ud(e)}catch(d){i&&i(d);return}s=JSON.parse(o[Ve.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ad(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case Ve.KHR_MATERIALS_UNLIT:o[d]=new Ku;break;case Ve.KHR_DRACO_MESH_COMPRESSION:o[d]=new dd(s,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:o[d]=new hd;break;case Ve.KHR_MESH_QUANTIZATION:o[d]=new fd;break;default:h.indexOf(d)>=0&&r[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(r),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function ky(){let a={};return{get:function(e){return a[e]},add:function(e,t){a[e]=t},remove:function(e){delete a[e]},removeAll:function(){a={}}}}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xu=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new me(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Dt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ls(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Pr(u),c.distance=d;break;case"spot":c=new Or(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ri(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return n._getNodeRef(t.cache,r,l)})}},Ku=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return bt}extendParams(e,t,n){let i=[];e.color=new me(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Dt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ke))}return Promise.all(i)}},qu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let r=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(r,r)}return Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ju=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let r=o.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Dt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ke)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let r=o.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(r[0],r[1],r[2],Dt),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let r=o.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(r[0],r[1],r[2],Dt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ke)),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},od=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],r=i.images[o.source],l=n.textureLoader;if(r.uri){let c=n.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},rd=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],r=i.images[o.source],l=n.textureLoader;if(r.uri){let c=n.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ld=class{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(r){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,d=i.byteStride,h=new Uint8Array(r,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,i.mode,i.filter),f})})}else return null}},cd=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,r=[],l={};for(let c in o)r.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let p of d){let A=new pe,m=new M,_=new Pe,E=new M(1,1,1),y=new br(p.geometry,p.material,h);for(let x=0;x<h;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,x),l.SCALE&&E.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,A.compose(m,_,E));for(let x in l)if(x==="_COLOR_0"){let I=l[x];y.instanceColor=new ca(I.array,I.itemSize,I.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,l[x]);gt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Dp="glTF",mo=12,wp={JSON:1313821514,BIN:5130562},ud=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-mo,s=new DataView(e,mo),o=0;for(;o<i;){let r=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===wp.JSON){let c=new Uint8Array(e,mo+o,r);this.content=n.decode(c)}else if(l===wp.BIN){let c=mo+o;this.body=e.slice(c,c+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},l={},c={};for(let u in o){let d=_d[u]||u.toLowerCase();r[d]=o[u]}for(let u in e.attributes){let d=_d[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],f=us[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){i.decodeDracoFile(u,function(f){for(let p in f.attributes){let A=f.attributes[p],m=l[p];m!==void 0&&(A.normalized=m)}d(f)},r,c,Dt,h)})})}},hd=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fd=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},Wr=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=r*2,c=r*3,u=i-t,d=(n-t)/u,h=d*d,f=h*d,p=e*c,A=p-c,m=-2*f+3*h,_=f-h,E=1-m,y=_-h+d;for(let x=0;x!==r;x++){let I=o[A+x+r],T=o[A+x+l]*u,w=o[p+x+r],B=o[p+x]*u;s[x]=E*I+y*T+m*w+_*B}return s}},Hy=new Pe,pd=class extends Wr{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Hy.fromArray(s).normalize().toArray(s),s}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rp={9728:At,9729:pt,9984:po,9985:aa,9986:yi,9987:Kt},Ip={33071:xn,33648:la,10497:hn},Vu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Qy={CUBICSPLINE:void 0,LINEAR:Ja,STEP:Ya},Gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vy(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ct})),a.DefaultMaterial}function pa(a,e,t){for(let n in t.extensions)a[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(a,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(a.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gy(a,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(a);let o=[],r=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):a.attributes.position;o.push(h)}if(i){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):a.attributes.normal;r.push(h)}if(s){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):a.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return n&&(a.morphAttributes.position=u),i&&(a.morphAttributes.normal=d),s&&(a.morphAttributes.color=h),a.morphTargetsRelative=!0,a})}function Wy(a,e){if(a.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)a.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(a.morphTargetInfluences.length===t.length){a.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)a.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xy(a){let e,t=a.extensions&&a.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wu(t.attributes):e=a.indices+":"+Wu(a.attributes)+":"+a.mode,a.targets!==void 0)for(let n=0,i=a.targets.length;n<i;n++)e+=":"+Wu(a.targets[n]);return e}function Wu(a){let e="",t=Object.keys(a).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+a[t[n]]+";";return e}function md(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ky(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var qy=new pe,Ad=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ky,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let r=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(r)===!0;let l=r.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=r.indexOf("Firefox")>-1,o=s?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new yn(this.options.manager):this.textureLoader=new zr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new si(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let r={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return pa(s,r,i),ri(r,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(let l of r.scenes)l.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let r=0,l=o.length;r<l;r++)e[o[r]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,r)=>{let l=this.associations.get(o);l!=null&&this.associations.set(r,l);for(let[c,u]of o.children.entries())s(u,r.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Li.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Vu[i.type],r=us[i.componentType],l=i.normalized===!0,c=new r(i.count*o);return Promise.resolve(new ct(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let r=o[0],l=Vu[i.type],c=us[i.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,A,m;if(f&&f!==d){let _=Math.floor(h/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,y=t.cache.get(E);y||(A=new c(r,_*f,i.count*f/u),y=new Zs(A,f/u),t.cache.add(E,y)),m=new $s(y,l,h%f/u,p)}else r===null?A=new c(i.count*l):A=new c(r,h,i.count*l),m=new ct(A,l,p);if(i.sparse!==void 0){let _=Vu.SCALAR,E=us[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,I=new E(o[1],y,i.sparse.count*_),T=new c(o[2],x,i.sparse.count*l);r!==null&&(m=new ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,B=I.length;w<B;w++){let S=I[w];if(m.setX(S,T[w*l]),l>=2&&m.setY(S,T[w*l+1]),l>=3&&m.setZ(S,T[w*l+2]),l>=4&&m.setW(S,T[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],r=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(r=l)}return this.loadTextureImage(e,s,r)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],r=s.images[t],l=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||r.name||"",u.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(u.name=r.uri);let h=(s.samplers||{})[o.sampler]||{};return u.magFilter=Rp[h.magFilter]||pt,u.minFilter=Rp[h.minFilter]||Kt,u.wrapS=Ip[h.wrapS]||hn,u.wrapT=Ip[h.wrapT]||hn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==At&&u.minFilter!==pt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],r=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let h=new Blob([d],{type:o.mimeType});return l=r.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(d){return new Promise(function(h,f){let p=h;t.isImageBitmapLoader===!0&&(p=function(A){let m=new wt(A);m.needsUpdate=!0,h(m)}),t.load(Li.resolveURL(d,s.path),p,void 0,f)})}).then(function(d){return c===!0&&r.revokeObjectURL(l),ri(d,o),d.userData.mimeType=o.mimeType||Ky(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let r=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(r){let l=s.associations.get(o);o=s.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let r="PointsMaterial:"+n.uuid,l=this.cache.get(r);l||(l=new to,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(r,l)),n=l}else if(e.isLine){let r="LineBasicMaterial:"+n.uuid,l=this.cache.get(r);l||(l=new Ri,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(r,l)),n=l}if(i||s||o){let r="ClonedMaterial:"+n.uuid+":";i&&(r+="derivative-tangents:"),s&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return os}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,r={},l=s.extensions||{},c=[];if(l[Ve.KHR_MATERIALS_UNLIT]){let d=i[Ve.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(r,s,t))}else{let d=s.pbrMetallicRoughness||{};if(r.color=new me(1,1,1),r.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;r.color.setRGB(h[0],h[1],h[2],Dt),r.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(r,"map",d.baseColorTexture,Ke)),r.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,r.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(r,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(r,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,r)})))}s.doubleSided===!0&&(r.side=ft);let u=s.alphaMode||Gu.OPAQUE;if(u===Gu.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,u===Gu.MASK&&(r.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==bt&&(c.push(t.assignTexture(r,"normalMap",s.normalTexture)),r.normalScale=new fe(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;r.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==bt&&(c.push(t.assignTexture(r,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==bt){let d=s.emissiveFactor;r.emissive=new me().setRGB(d[0],d[1],d[2],Dt)}return s.emissiveTexture!==void 0&&o!==bt&&c.push(t.assignTexture(r,"emissiveMap",s.emissiveTexture,Ke)),Promise.all(c).then(function(){let d=new o(r);return s.name&&(d.name=s.name),ri(d,s),t.associations.set(d,{materials:e}),s.extensions&&pa(i,d,s),d})}createUniqueName(e){let t=Ze.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(r){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(l){return Bp(l,r,t)})}let o=[];for(let r=0,l=e.length;r<l;r++){let c=e[r],u=Xy(c),d=i[u];if(d)o.push(d.promise);else{let h;c.extensions&&c.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=Bp(new St,c,t),i[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,r=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Vy(this.cache):this.getDependency("material",o[l].material);r.push(u)}return r.push(t.loadGeometries(o)),Promise.all(r).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let A=u[f],m=o[f],_,E=c[f];if(m.mode===bn.TRIANGLES||m.mode===bn.TRIANGLE_STRIP||m.mode===bn.TRIANGLE_FAN||m.mode===void 0)_=s.isSkinnedMesh===!0?new Er(A,E):new lt(A,E),_.isSkinnedMesh===!0&&_.normalizeSkinWeights(),m.mode===bn.TRIANGLE_STRIP?_.geometry=Qu(_.geometry,Hr):m.mode===bn.TRIANGLE_FAN&&(_.geometry=Qu(_.geometry,_o));else if(m.mode===bn.LINES)_=new ua(A,E);else if(m.mode===bn.LINE_STRIP)_=new as(A,E);else if(m.mode===bn.LINE_LOOP)_=new Cr(A,E);else if(m.mode===bn.POINTS)_=new ss(A,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&Wy(_,s),_.name=t.createUniqueName(s.name||"mesh_"+e),ri(_,s),m.extensions&&pa(i,_,m),t.assignFinalMaterial(_),d.push(_)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&pa(i,d[0],s),d[0];let h=new Zt;s.extensions&&pa(i,h,s),t.associations.set(h,{meshes:e});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt($t.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new kn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,r=[],l=[];for(let c=0,u=o.length;c<u;c++){let d=o[c];if(d){r.push(d);let h=new pe;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new is(r,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],r=[],l=[],c=[],u=[];for(let d=0,h=i.channels.length;d<h;d++){let f=i.channels[d],p=i.samplers[f.sampler],A=f.target,m=A.node,_=i.parameters!==void 0?i.parameters[p.input]:p.input,E=i.parameters!==void 0?i.parameters[p.output]:p.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),r.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",E)),c.push(p),u.push(A))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],p=d[2],A=d[3],m=d[4],_=[];for(let E=0,y=h.length;E<y;E++){let x=h[E],I=f[E],T=p[E],w=A[E],B=m[E];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let S=n._createAnimationTracks(x,I,T,w,B);if(S)for(let g=0;g<S.length;g++)_.push(S[g])}return new io(s,void 0,_)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let l=0,c=i.weights.length;l<c;l++)r.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],r=i.children||[];for(let c=0,u=r.length;c<u;c++)o.push(n.getDependency("node",r[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,qy)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",r=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&r.push(l),s.camera!==void 0&&r.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){r.push(c)}),this.nodeCache[e]=Promise.all(r).then(function(c){let u;if(s.isBone===!0?u=new eo:c.length>1?u=new Zt:c.length===1?u=c[0]:u=new gt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=o),ri(u,s),s.extensions&&pa(n,u,s),s.matrix!==void 0){let d=new pe;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Zt;n.name&&(s.name=i.createUniqueName(n.name)),ri(s,n),n.extensions&&pa(t,s,n);let o=n.nodes||[],r=[];for(let l=0,c=o.length;l<c;l++)r.push(i.getDependency("node",o[l]));return Promise.all(r).then(function(l){for(let u=0,d=l.length;u<d;u++)s.add(l[u]);let c=u=>{let d=new Map;for(let[h,f]of i.associations)(h instanceof sn||h instanceof wt)&&d.set(h,f);return u.traverse(h=>{let f=i.associations.get(h);f!=null&&d.set(h,f)}),d};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],r=e.name?e.name:e.uuid,l=[];zi[s.path]===zi.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(r);let c;switch(zi[s.path]){case zi.weights:c=ni;break;case zi.rotation:c=ii;break;case zi.position:case zi.scale:c=ai;break;default:switch(n.itemSize){case 1:c=ni;break;case 2:case 3:default:c=ai;break}break}let u=i.interpolation!==void 0?Qy[i.interpolation]:Ja,d=this._getArrayFromAccessor(n);for(let h=0,f=l.length;h<f;h++){let p=new c(l[h]+"."+zi[s.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=md(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ii?pd:Wr;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Yy(a,e,t){let n=e.attributes,i=new yt;if(n.POSITION!==void 0){let r=t.json.accessors[n.POSITION],l=r.min,c=r.max;if(l!==void 0&&c!==void 0){if(i.set(new M(l[0],l[1],l[2]),new M(c[0],c[1],c[2])),r.normalized){let u=md(us[r.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let r=new M,l=new M;for(let c=0,u=s.length;c<u;c++){let d=s[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,p=h.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),h.normalized){let A=md(us[h.componentType]);l.multiplyScalar(A)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}a.boundingBox=i;let o=new Mt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=o}function Bp(a,e,t){let n=e.attributes,i=[];function s(o,r){return t.getDependency("accessor",o).then(function(l){a.setAttribute(r,l)})}for(let o in n){let r=_d[o]||o.toLowerCase();r in a.attributes||i.push(s(n[o],r))}if(e.indices!==void 0&&!a.index){let o=t.getDependency("accessor",e.indices).then(function(r){a.setIndex(r)});i.push(o)}return He.workingColorSpace!==Dt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${He.workingColorSpace}" not supported.`),ri(a,e),Yy(a,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Gy(a,e.targets,t):a})}var Xr=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:i,msg:s,transfer:o}=this.queue.shift();this.workersResolve[e]=i,this.workers[e].postMessage(s,o)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let i=this._getIdleWorker();i!==-1?(this._initWorker(i),this.workerStatus|=1<<i,this.workersResolve[i]=n,this.workers[i].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var xd=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},_a=class{constructor(e,t,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=i,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t){t===void 0&&(t=0);let n=this._offset,i=0;for(;this._dataView.getUint8(this._offset)!==t&&i<e;)i++,this._offset++;return i<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}},jb=new Uint8Array([0]),en=[171,75,84,88,32,50,48,187,13,10,26,10];function Lp(a){return new TextDecoder().decode(a)}function Op(a){let e=new Uint8Array(a.buffer,a.byteOffset,en.length);if(e[0]!==en[0]||e[1]!==en[1]||e[2]!==en[2]||e[3]!==en[3]||e[4]!==en[4]||e[5]!==en[5]||e[6]!==en[6]||e[7]!==en[7]||e[8]!==en[8]||e[9]!==en[9]||e[10]!==en[10]||e[11]!==en[11])throw new Error("Missing KTX 2.0 identifier.");let t=new xd,n=17*Uint32Array.BYTES_PER_ELEMENT,i=new _a(a,en.length,n,!0);t.vkFormat=i._nextUint32(),t.typeSize=i._nextUint32(),t.pixelWidth=i._nextUint32(),t.pixelHeight=i._nextUint32(),t.pixelDepth=i._nextUint32(),t.layerCount=i._nextUint32(),t.faceCount=i._nextUint32();let s=i._nextUint32();t.supercompressionScheme=i._nextUint32();let o=i._nextUint32(),r=i._nextUint32(),l=i._nextUint32(),c=i._nextUint32(),u=i._nextUint64(),d=i._nextUint64(),h=new _a(a,en.length+n,3*s*8,!0);for(let X=0;X<s;X++)t.levels.push({levelData:new Uint8Array(a.buffer,a.byteOffset+h._nextUint64(),h._nextUint64()),uncompressedByteLength:h._nextUint64()});let f=new _a(a,o,r,!0),p={vendorId:f._skip(4)._nextUint16(),descriptorType:f._nextUint16(),versionNumber:f._nextUint16(),descriptorBlockSize:f._nextUint16(),colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},A=(p.descriptorBlockSize/4-6)/4;for(let X=0;X<A;X++){let N={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&N.channelType?(N.sampleLower=f._nextInt32(),N.sampleUpper=f._nextInt32()):(N.sampleLower=f._nextUint32(),N.sampleUpper=f._nextUint32()),p.samples[X]=N}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(p);let m=new _a(a,l,c,!0);for(;m._offset<c;){let X=m._nextUint32(),N=m._scan(X),$=Lp(N);if(t.keyValue[$]=m._nextUint8Array(X-N.byteLength-1),$.match(/^ktx/i)){let te=Lp(t.keyValue[$]);t.keyValue[$]=te.substring(0,te.lastIndexOf("\0"))}m._skip(X%4?4-X%4:0)}if(d<=0)return t;let _=new _a(a,u,d,!0),E=_._nextUint16(),y=_._nextUint16(),x=_._nextUint32(),I=_._nextUint32(),T=_._nextUint32(),w=_._nextUint32(),B=[];for(let X=0;X<s;X++)B.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let S=u+_._offset,g=S+x,R=g+I,U=R+T,F=new Uint8Array(a.buffer,a.byteOffset+S,x),L=new Uint8Array(a.buffer,a.byteOffset+g,I),V=new Uint8Array(a.buffer,a.byteOffset+R,T),k=new Uint8Array(a.buffer,a.byteOffset+U,w);return t.globalData={endpointCount:E,selectorCount:y,imageDescs:B,endpointsData:F,selectorsData:L,tablesData:V,extendedData:k},t}var gd,li,yd,vd={env:{emscripten_notify_memory_growth:function(a){yd=new Uint8Array(li.exports.memory.buffer)}}},Kr=class{init(){return gd||(gd=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Pp).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,vd)).then(this._init):WebAssembly.instantiate(Buffer.from(Pp,"base64"),vd).then(this._init),gd)}_init(e){li=e.instance,vd.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!li)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,i=li.exports.malloc(n);yd.set(e,i),t=t||Number(li.exports.ZSTD_findDecompressedSize(i,n));let s=li.exports.malloc(t),o=li.exports.ZSTD_decompress(s,t,i,n),r=yd.slice(s,s+o);return li.exports.free(i),li.exports.free(s),r}},Pp="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ";var zp="display-p3",Fp="display-p3-linear";var Ed=new WeakMap,bd=0,Sd,ci=class a extends Pn{constructor(e){super(e),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Xr,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return this.workerConfig={astcSupported:await e.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await e.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await e.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await e.hasFeatureAsync("texture-compression-bc"),bptcSupported:await e.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await e.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-bc"),bptcSupported:e.hasFeature("texture-compression-bptc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let e=new si(this.manager);e.setPath(this.transcoderPath),e.setWithCredentials(this.withCredentials);let t=e.loadAsync("basis_transcoder.js"),n=new si(this.manager);n.setPath(this.transcoderPath),n.setResponseType("arraybuffer"),n.setWithCredentials(this.withCredentials);let i=n.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([t,i]).then(([s,o])=>{let r=a.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(a.EngineFormat),"let _EngineType = "+JSON.stringify(a.EngineType),"let _TranscoderFormat = "+JSON.stringify(a.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(a.BasisFormat),"/* basis_transcoder.js */",s,"/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let c=new Worker(this.workerSourceURL),u=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:u},[u]),c})}),bd>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),bd++}return this.transcoderPending}load(e,t,n,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let s=new si(this.manager);s.setResponseType("arraybuffer"),s.setWithCredentials(this.withCredentials),s.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Ed.has(e))return Ed.get(e).promise.then(t).catch(n);this._createTexture(e).then(i=>t?t(i):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:i,data:{faces:s,width:o,height:r,format:l,type:c,dfdFlags:u}}=e;if(n==="error")return Promise.reject(i);let d;if(t.faceCount===6)d=new Rr(s,l,c);else{let h=s[0].mipmaps;d=t.layerCount>1?new wr(h,o,r,t.layerCount,l,c):new da(h,o,r,l,c)}return d.minFilter=s[0].mipmaps.length===1?pt:Kt,d.magFilter=pt,d.generateMipmaps=!1,d.needsUpdate=!0,d.colorSpace=e_(t),d.premultiplyAlpha=!!(u&1),d}async _createTexture(e,t={}){let n=Op(new Uint8Array(e)),i=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||i&&!this.workerConfig.astcHDRSupported))return i3(n);let o=t,r=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:o},[e])).then(l=>this._createTextureFrom(l.data,n));return Ed.set(e,{promise:r}),r}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),bd--,this}};ci.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};ci.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};ci.EngineFormat={RGBAFormat:_t,RGBA_ASTC_4x4_Format:Ka,RGB_BPTC_UNSIGNED_Format:Xs,RGBA_BPTC_Format:ka,RGBA_ETC2_EAC_Format:Ws,RGBA_PVRTC_4BPPV1_Format:Qs,RGBA_S3TC_DXT5_Format:Na,RGB_ETC1_Format:Vs,RGB_ETC2_Format:Gs,RGB_PVRTC_4BPPV1_Format:Hs,RGBA_S3TC_DXT1_Format:Ua};ci.EngineType={UnsignedByteType:xt,HalfFloatType:Yt,FloatType:Ot};ci.BasisWorker=function(){let a,e,t,n=_EngineFormat,i=_EngineType,s=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(p){let A=p.data;switch(A.type){case"init":a=A.config,r(A.transcoderBinary);break;case"transcode":e.then(()=>{try{let{faces:m,buffers:_,width:E,height:y,hasAlpha:x,format:I,type:T,dfdFlags:w}=l(A.buffer);self.postMessage({type:"transcode",id:A.id,data:{faces:m,width:E,height:y,hasAlpha:x,format:I,type:T,dfdFlags:w}},_)}catch(m){console.error(m),self.postMessage({type:"error",id:A.id,error:m.message})}});break}});function r(p){e=new Promise(A=>{t={wasmBinary:p,onRuntimeInitialized:A},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(p){let A=new t.KTX2File(new Uint8Array(p));function m(){A.close(),A.delete()}if(!A.isValid())throw m(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let _;if(A.isUASTC())_=o.UASTC;else if(A.isETC1S())_=o.ETC1S;else if(A.isHDR())_=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let E=A.getWidth(),y=A.getHeight(),x=A.getLayers()||1,I=A.getLevels(),T=A.getFaces(),w=A.getHasAlpha(),B=A.getDFDFlags(),{transcoderFormat:S,engineFormat:g,engineType:R}=d(_,E,y,w);if(!E||!y||!I)throw m(),new Error("THREE.KTX2Loader:	Invalid texture");if(!A.startTranscoding())throw m(),new Error("THREE.KTX2Loader: .startTranscoding failed");let U=[],F=[];for(let L=0;L<T;L++){let V=[];for(let k=0;k<I;k++){let X=[],N,$;for(let re=0;re<x;re++){let Me=A.getImageLevelInfo(k,re,L);L===0&&k===0&&re===0&&(Me.origWidth%4!==0||Me.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),I>1?(N=Me.origWidth,$=Me.origHeight):(N=Me.width,$=Me.height);let q=new Uint8Array(A.getImageTranscodedSizeInBytes(k,re,0,S)),H=A.transcodeImage(q,k,re,L,S,0,-1,-1);if(R===i.HalfFloatType&&(q=new Uint16Array(q.buffer,q.byteOffset,q.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!H)throw m(),new Error("THREE.KTX2Loader: .transcodeImage failed.");X.push(q)}let te=f(X);V.push({data:te,width:N,height:$}),F.push(te.buffer)}U.push({mipmaps:V,width:E,height:y,format:g,type:R})}return m(),{faces:U,buffers:F,width:E,height:y,hasAlpha:w,dfdFlags:B,format:g,type:R}}let c=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[s.ASTC_4x4,s.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.BC7_M5,s.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.BC1,s.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.ETC1,s.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.PVRTC1_4_RGB,s.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[s.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.RGBA32,s.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[s.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:c.filter(p=>p.basisFormat.includes(o.ETC1S)).sort((p,A)=>p.priorityUASTC-A.priorityUASTC),[o.UASTC]:c.filter(p=>p.basisFormat.includes(o.UASTC)).sort((p,A)=>p.priorityUASTC-A.priorityUASTC),[o.UASTC_HDR]:c.filter(p=>p.basisFormat.includes(o.UASTC_HDR)).sort((p,A)=>p.priorityHDR-A.priorityHDR)};function d(p,A,m,_){let E=u[p];for(let y=0;y<E.length;y++){let x=E[y];if(x.if&&!a[x.if]||!x.basisFormat.includes(p)||_&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(h(A)&&h(m)))continue;let I=x.transcoderFormat[_?1:0],T=x.engineFormat[_?1:0],w=x.engineType[0];return{transcoderFormat:I,engineFormat:T,engineType:w}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function h(p){return p<=2?!0:(p&p-1)===0&&p!==0}function f(p){if(p.length===1)return p[0];let A=0;for(let E=0;E<p.length;E++){let y=p[E];A+=y.byteLength}let m=new Uint8Array(A),_=0;for(let E=0;E<p.length;E++){let y=p[E];m.set(y,_),_+=y.byteLength}return m}};var n3=new Set([_t,Pi,oi]),Td={109:_t,97:_t,37:_t,43:_t,103:Pi,83:Pi,16:Pi,22:Pi,100:oi,76:oi,15:oi,9:oi,1000066e3:Ka,166:qa,165:qa},Md={109:Ot,97:Yt,37:xt,43:xt,103:Ot,83:Yt,16:xt,22:xt,100:Ot,76:Yt,15:xt,9:xt,1000066e3:Yt,166:xt,165:xt};async function i3(a){let{vkFormat:e}=a;if(Td[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let t;a.supercompressionScheme===2&&(Sd||(Sd=new Promise(async s=>{let o=new Kr;await o.init(),s(o)})),t=await Sd);let n=[];for(let s=0;s<a.levels.length;s++){let o=Math.max(1,a.pixelWidth>>s),r=Math.max(1,a.pixelHeight>>s),l=a.pixelDepth?Math.max(1,a.pixelDepth>>s):0,c=a.levels[s],u;if(a.supercompressionScheme===0)u=c.levelData;else if(a.supercompressionScheme===2)u=t.decode(c.levelData,c.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;Md[e]===Ot?d=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):Md[e]===Yt?d=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):d=u,n.push({data:d,width:o,height:r,depth:l})}let i;if(n3.has(Td[e]))i=a.pixelDepth===0?new Nt(n[0].data,a.pixelWidth,a.pixelHeight):new qs(n[0].data,a.pixelWidth,a.pixelHeight,a.pixelDepth);else{if(a.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");i=new da(n,a.pixelWidth,a.pixelHeight)}return i.mipmaps=n,i.type=Md[e],i.format=Td[e],i.colorSpace=e_(a),i.needsUpdate=!0,Promise.resolve(i)}function e_(a){let e=a.dataFormatDescriptor[0];return e.colorPrimaries===1?e.transferFunction===2?Ke:Dt:e.colorPrimaries===10?e.transferFunction===2?zp:Fp:e.colorPrimaries===0?Je:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),Je)}var t_={type:"change"},Rd={type:"start"},i_={type:"end"},qr=new Mi,n_=new Bn,a3=Math.cos(70*$t.DEG2RAD),Ft=new M,on=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wd=1e-6,Yr=class extends Ur{constructor(e,t=null){super(e,t),this.state=st.NONE,this.enabled=!0,this.target=new M,this.cursor=new M,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ha.ROTATE,MIDDLE:ha.DOLLY,RIGHT:ha.PAN},this.touches={ONE:fa.ROTATE,TWO:fa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new M,this._lastQuaternion=new Pe,this._lastTargetPosition=new M,this._quat=new Pe().setFromUnitVectors(e.up,new M(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new so,this._sphericalDelta=new so,this._scale=1,this._panOffset=new M,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new M,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=o3.bind(this),this._onPointerDown=s3.bind(this),this._onPointerUp=r3.bind(this),this._onContextMenu=p3.bind(this),this._onMouseWheel=u3.bind(this),this._onKeyDown=d3.bind(this),this._onTouchStart=h3.bind(this),this._onTouchMove=f3.bind(this),this._onMouseDown=l3.bind(this),this._onMouseMove=c3.bind(this),this._interceptControlDown=_3.bind(this),this._interceptControlUp=m3.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(t_),this.update(),this.state=st.NONE}update(e=null){let t=this.object.position;Ft.copy(t).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=on:n>Math.PI&&(n-=on),i<-Math.PI?i+=on:i>Math.PI&&(i-=on),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let r=Ft.length();o=this._clampDistance(r*this._scale);let l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let r=new M(this._mouse.x,this._mouse.y,0);r.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new M(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(qr.origin.copy(this.object.position),qr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qr.direction))<a3?this.object.lookAt(this.target):(n_.setFromNormalAndCoplanarPoint(this.object.up,this.target),qr.intersectPlane(n_,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wd||this._lastTargetPosition.distanceToSquared(this.target)>wd?(this.dispatchEvent(t_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?on/60*this.autoRotateSpeed*e:on/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ft.setFromMatrixColumn(t,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,t){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(t,1):(Ft.setFromMatrixColumn(t,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ft.copy(i).sub(this.target);let s=Ft.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,o=n.width,r=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(s/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(on*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-on*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(on*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-on*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(on*this._rotateDelta.x/t.clientHeight),this._rotateUp(on*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function s3(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function o3(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function r3(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(i_),this.state=st.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function l3(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ha.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=st.DOLLY;break;case ha.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=st.ROTATE}break;case ha.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Rd)}function c3(a){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function u3(a){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(a.preventDefault(),this.dispatchEvent(Rd),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(i_))}function d3(a){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(a)}function h3(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case fa.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=st.TOUCH_ROTATE;break;case fa.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case fa.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=st.TOUCH_DOLLY_PAN;break;case fa.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Rd)}function f3(a){switch(this._trackPointer(a),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=st.NONE}}function p3(a){this.enabled!==!1&&a.preventDefault()}function _3(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function m3(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var a_=[1,0,1,0],s_={SCSch011KahDcAAvatar:[.5,.5,.5,.5],SCSch011KahSkCAvatar:[.5,.5,.5,.5],SCSch012KozDcAAvatar:[.5,.5,.5,.5],SCSch012KozTsBAvatar:[1,0,0,1],SCSch013TsuLlAAvatar:[.5,.5,.5,.5],SCSch013TsuOsAAvatar:[.5,.5,.5,.5],SCSch013TsuTsAAvatar:[1,0,0,1],SCSch013TsuTsBAvatar:[1,0,0,1],SCSch014SayLjAAvatar:[.5,.5,.5,.5],SCSch014SayLlAAvatar:[.5,.5,.5,.5],SCSch014SayTsBAvatar:[1,0,0,1],SCSch014SayYuAAvatar:[.5,.5,.5,.5],SCSch015RurLhAAvatar:[.5,.5,.5,.5],SCSch015RurTsBAvatar:[.5,.5,.5,.5],SCSch015RurYuAAvatar:[.5,.5,.5,.5],SCSch016MegLhAAvatar:[.5,.5,.5,.5],SCSch018GinLkBAvatar:[.5,.5,.5,.5]};var Lt=(a,e)=>[a[3]*e[0]+a[0]*e[3]+a[1]*e[2]-a[2]*e[1],a[3]*e[1]-a[0]*e[2]+a[1]*e[3]+a[2]*e[0],a[3]*e[2]+a[0]*e[1]-a[1]*e[0]+a[2]*e[3],a[3]*e[3]-a[0]*e[0]-a[1]*e[1]-a[2]*e[2]],Fi=a=>[-a[0],-a[1],-a[2],a[3]],ma=a=>{let e=Math.hypot(a[0],a[1],a[2],a[3])||1;return[a[0]/e,a[1]/e,a[2]/e,a[3]/e]},Qt=(a,e)=>{let t=Lt(Lt(a,[e[0],e[1],e[2],0]),Fi(a));return[t[0],t[1],t[2]]};function Zr(a,e,t){let n=a[0]*e[0]+a[1]*e[1]+a[2]*e[2]+a[3]*e[3],i=n<0?-1:1;if(n*=i,n>.9995)return ma([a[0]+(i*e[0]-a[0])*t,a[1]+(i*e[1]-a[1])*t,a[2]+(i*e[2]-a[2])*t,a[3]+(i*e[3]-a[3])*t]);let s=Math.acos(n),o=Math.sin((1-t)*s)/Math.sin(s),r=i*Math.sin(t*s)/Math.sin(s);return[a[0]*o+e[0]*r,a[1]*o+e[1]*r,a[2]*o+e[2]*r,a[3]*o+e[3]*r]}var Sn=a=>[-a[0],a[1],a[2]],go=a=>[a[0],-a[1],-a[2],a[3]];function A3(a,e,t){let n=a[0],i=a[1],s=a[2],o=e[0],r=e[1],l=e[2],c=t[0],u=t[1],d=t[2],h=n+r+d;if(h>0){let p=Math.sqrt(h+1)*2;return ma([(l-u)/p,(c-s)/p,(i-o)/p,.25*p])}if(n>=r&&n>=d){let p=Math.sqrt(1+n-r-d)*2;return ma([.25*p,(o+i)/p,(c+s)/p,(l-u)/p])}if(r>=d){let p=Math.sqrt(1+r-n-d)*2;return ma([(o+i)/p,.25*p,(u+l)/p,(c-s)/p])}let f=Math.sqrt(1+d-n-r)*2;return ma([(c+s)/f,(u+l)/f,.25*f,(i-o)/f])}var Jr=(a,e)=>[a[0]-e[0],a[1]-e[1],a[2]-e[2]],Ao=(a,e)=>[a[0]+e[0],a[1]+e[1],a[2]+e[2]],Id=(a,e)=>[a[0]*e,a[1]*e,a[2]*e],xo=(a,e)=>[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]],o_=a=>Id(a,1/(Math.hypot(a[0],a[1],a[2])||1)),x3={Hips:{Hips:2/3,Spine:1/3},Spine:{Spine:.5,Chest:.5},Chest:{Chest:.5,UpperChest:.5},UpperChest:{UpperChest:.25,Neck:.25,LeftShoulder:.25,RightShoulder:.25},Neck:{Neck:.5,Head:.5},Head:{Head:1},...Object.fromEntries(["Left","Right"].flatMap(a=>[[`${a}UpperLeg`,{[`${a}UpperLeg`]:.5,[`${a}LowerLeg`]:.5}],[`${a}LowerLeg`,{[`${a}LowerLeg`]:.5,[`${a}Foot`]:.5}],[`${a}Foot`,{[`${a}Foot`]:1}],[`${a}Toes`,{[`${a}Toes`]:1}],[`${a}Shoulder`,{[`${a}Shoulder`]:.5,[`${a}UpperArm`]:.5}],[`${a}UpperArm`,{[`${a}UpperArm`]:.5,[`${a}LowerArm`]:.5}],[`${a}LowerArm`,{[a==="Left"?`${a}UpperArm`:`${a}LowerArm`]:.5,[`${a}Hand`]:.5}],[`${a}Hand`,{[`${a}Hand`]:1}]]))},g3=new Set([27,35]),v3=["Left","Right"].flatMap(a=>[[`${a}UpperArm`,`${a}LowerArm`,0],[`${a}LowerArm`,`${a}Hand`,1],[`${a}UpperLeg`,`${a}LowerLeg`,2],[`${a}LowerLeg`,`${a}Foot`,3]]),jr=class{av;driven=[];twist=[];zeroed;hipsAncestors;massBones=[];constructor(e,t=!0){this.av=e;let n=new Map;e.muscles.forEach((s,o)=>{if(!s)return;let[r,l]=s,c=g3.has(o)?1:l;e.nodes[r].axes<0||(n.has(r)||n.set(r,[]),n.get(r).push([o,c]))}),this.driven=[...n.entries()].map(([s,o])=>({node:s,chans:o}));let i=e.twist??(e.avatar?s_[e.avatar]:void 0)??a_;for(let[s,o,r]of t?v3:[]){let l=e.bones[s],c=e.bones[o];if(l===void 0||c===void 0||i[r]>=1||e.nodes[l].axes<0)continue;let u=n.get(l)?.find(([,d])=>d===0)?.[0];u!==void 0&&this.twist.push({b:l,c,pass:1-i[r],axis:Qt(e.axes[e.nodes[l].axes].post,[1,0,0]),muscle:u})}this.zeroed=new Set([e.hips]);for(let s=e.nodes[e.hips].parent;s>=0;s=e.nodes[s].parent)this.zeroed.add(s);this.hipsAncestors=new Set([...this.zeroed].filter(s=>s!==e.hips));for(let[s,o]of Object.entries(e.bones)){let r=e.mass[s]??0;if(r<=0)continue;let l=Object.entries(x3[s]??{[s]:1}).filter(([u])=>e.bones[u]!==void 0),c=l.reduce((u,[,d])=>u+d,0);this.massBones.push({m:r,ends:l.length?l.map(([u,d])=>[e.bones[u],d/c]):[[o,1]]})}}roll(e,t){let n=this.av.axes[e];return(t>=0?t*n.max[0]:-t*n.min[0])*n.sgn[0]}unproject(e,t){let n=this.av.axes[e],i=[0,1,2].map(c=>{let u=t[c]>=0?t[c]*n.max[c]:-t[c]*n.min[c];return Math.tan(.5*u*n.sgn[c])}),[s,o,r]=i,l=ma([s,o+s*r,r-s*o,1]);return ma(Lt(Lt(n.pre,l),Fi(n.post)))}solve(e,t,n){let i=this.av,s=i.nodes.length,o=i.nodes.map(I=>I.r);for(let{node:I,chans:T}of this.driven){let w=[0,0,0];for(let[B,S]of T)w[S]=e[B];o[I]=this.unproject(i.nodes[I].axes,w)}for(let{b:I,c:T,pass:w,axis:B,muscle:S}of this.twist){let g=.5*w*this.roll(i.nodes[I].axes,e[S]),R=Math.sin(g),U=[B[0]*R,B[1]*R,B[2]*R,Math.cos(g)];o[I]=Lt(o[I],Fi(U)),o[T]=Lt(U,o[T])}let r=new Array(s),l=new Array(s);for(let I=0;I<s;I++){let T=i.nodes[I],w=this.zeroed.has(I),B=w?[0,0,0]:T.t,S=w?[0,0,0,1]:o[I];T.parent<0?(r[I]=B,l[I]=S):(r[I]=Ao(r[T.parent],Qt(l[T.parent],B)),l[I]=Lt(l[T.parent],S))}let c=0,u=0,d=0,h=0;for(let{m:I,ends:T}of this.massBones){for(let[w,B]of T){let S=r[w],g=I*B;c+=S[0]*g,u+=S[1]*g,d+=S[2]*g}h+=I}let f=[c/h,u/h,d/h],p=i.bones,A=Jr(Id(Ao(r[p.LeftUpperArm],r[p.RightUpperArm]),.5),Id(Ao(r[p.LeftUpperLeg],r[p.RightUpperLeg]),.5)),m=Ao(Jr(r[p.RightUpperLeg],r[p.LeftUpperLeg]),Jr(r[p.RightUpperArm],r[p.LeftUpperArm])),_=o_(A),E=o_(xo(m,_));m=xo(_,E);let y=A3(m,_,E),x=Lt(n,Fi(y));return o[i.hips]=x,{localR:o,hipsT:Jr(t,Qt(x,f))}}globalPositions(e){let t=this.av,n=new Array(t.nodes.length),i=new Array(t.nodes.length);for(let s=0;s<t.nodes.length;s++){let o=t.nodes[s],r=o.t,l=e.localR[s];s===t.hips?r=e.hipsT:this.zeroed.has(s)&&(r=[0,0,0],l=[0,0,0,1]),o.parent<0?(n[s]=r,i[s]=l):(n[s]=Ao(n[o.parent],Qt(i[o.parent],r)),i[s]=Lt(i[o.parent],l))}return n}};var r_=[["swing","LArm","LArmBendHalf",.5,3,0,0,0],["twist","LArm","LArmRoll",-1,0,0,0,0],["twist","LArm","LArmRollHalf",-.5,0,0,0,0],["swing","LForeArm","LForeArmBendHalf",.5,3,0,0,0],["swing","LHand","LHandBendHalf",.5,3,0,0,0],["twist","LHand","LHandRoll",.75,0,0,0,0],["twist","LHand","LHandRollHalf",.25,0,0,0,0],["swing","LUpLeg","LUpLegBendHalf",.5,2,0,0,0],["twist","LUpLeg","LUpLegRoll",-1,0,0,0,0],["twist","LUpLeg","LUpLegRollHalf",-.5,0,0,0,0],["swing","LLeg","LLegBendHalf",.5,2,0,0,0],["swing","LLeg","LLegSlide",.02,2,0,0,0],["swing","RArm","RArmBendHalf",.5,3,0,0,0],["twist","RArm","RArmRoll",-1,0,0,0,0],["twist","RArm","RArmRollHalf",-.5,0,0,0,0],["swing","RForeArm","RForeArmBendHalf",.5,3,0,0,0],["swing","RHand","RHandBendHalf",.5,3,0,0,0],["twist","RHand","RHandRoll",.75,0,0,0,0],["twist","RHand","RHandRollHalf",.25,0,0,0,0],["swing","RUpLeg","RUpLegBendHalf",.5,2,0,0,0],["twist","RUpLeg","RUpLegRoll",-1,0,0,0,0],["twist","RUpLeg","RUpLegRollHalf",-.5,2,0,0,0],["swing","RLeg","RLegBendHalf",.5,2,0,0,0],["swing","RLeg","RLegSlide",.02,2,0,0,0],["twist","LHand","LHandRollHalf2",.9,2,0,0,0],["move","LForeArm","LHandElbowSub1",-.05,3,1,-90,90],["move","LForeArm","LHandElbowSub2",.05,3,1,-90,90],["twist","RHand","RHandRollHalf2",.9,3,2,-90,90],["move","RForeArm","RHandElbowSub1",-.05,3,1,-90,90],["move","RForeArm","RHandElbowSub2",.05,3,1,-90,90],["move","LUpLeg","LUpLegSub",.1,3,1,-90,0],["move","LUpLeg","LUpLegSuboffset",-.1,2,1,-90,90],["move","LUpLeg","LUpLegSideSub",-.05,3,2,-90,90],["move","LUpLeg","LUpLegSideSuboffset",-.05,1,2,-90,90],["move","LLeg","LKneeSub",.1,3,1,-90,90],["move","LLeg","LKneeSuboffset",.1,2,1,-90,90],["move","RUpLeg","RUpLegSub",.1,3,1,-90,0],["move","RUpLeg","RUpLegSuboffset",-.1,2,1,-90,90],["move","RUpLeg","RUpLegSideSub",.05,3,2,-90,90],["move","RUpLeg","RUpLegSideSuboffset",-.05,1,2,-90,90],["move","RLeg","RKneeSub",.1,3,1,-90,90],["move","RLeg","RKneeSuboffset",.1,2,1,-90,90]];var vo=(a,e)=>[a[3]*e[0]+a[0]*e[3]+a[1]*e[2]-a[2]*e[1],a[3]*e[1]-a[0]*e[2]+a[1]*e[3]+a[2]*e[0],a[3]*e[2]+a[0]*e[1]-a[1]*e[0]+a[2]*e[3],a[3]*e[3]-a[0]*e[0]-a[1]*e[1]-a[2]*e[2]],nl=a=>[-a[0],-a[1],-a[2],a[3]],tl=(a,e)=>{let t=vo(vo(a,[e[0],e[1],e[2],0]),nl(a));return[t[0],t[1],t[2]]},el=[0,0,0,1],Dd=[1,0,0],y3={1:[0,0,1],2:[0,1,0],3:[1,0,0]};function l_(a,e,t){let n=a[0]*e[0]+a[1]*e[1]+a[2]*e[2]+a[3]*e[3],i=1;n<0&&([n,i]=[-n,-1]);let s=Math.acos(Math.min(1,n));if(s<1e-6)return a.map((l,c)=>l+(i*e[c]-l)*t);let o=Math.sin((1-t)*s)/Math.sin(s),r=i*Math.sin(t*s)/Math.sin(s);return a.map((l,c)=>l*o+e[c]*r)}function c_(a,e){let t=a[0]*e[0]+a[1]*e[1]+a[2]*e[2],n=[e[0]*t,e[1]*t,e[2]*t,a[3]],i=Math.hypot(...n);return n=i>1e-12?n.map(s=>s/i):el,[vo(a,nl(n)),n]}function Bd(a){let[e,t,n,i]=a,s=180/Math.PI,o=Math.asin(Math.max(-1,Math.min(1,2*(i*e-t*n))))*s,r=Math.atan2(2*(i*t+e*n),1-2*(e*e+t*t))*s,l=Math.atan2(2*(i*n+e*t),1-2*(e*e+n*n))*s;return[o,r,l].map(c=>(c%360+360)%360)}function E3(a){return a.initInv=nl(a.initMain),a.twistAxis=tl(a.initMain,Dd),a.initEuler=Bd(a.initMain),a}function b3(a,e){let[t,,,n,i,s,o,r]=a.def;if(t==="move"){let d=s===1?2:s===2?1:0,h=Bd(e)[d]-(a.initEuler??Bd(a.initMain))[d];h-=Math.floor(h/360)*360,h>180&&(h-=360),h=Math.min(Math.max(h,o),r),r<0&&(h-=r),o>0&&(h-=o);let f=y3[i]??[0,0,0],p=n/180*h;return{position:[a.initPos[0]+f[0]*p,a.initPos[1]+f[1]*p,a.initPos[2]+f[2]*p]}}let l=a.initInv??nl(a.initMain),c=vo(e,l);if(t==="twist"){let[,d]=c_(c,a.twistAxis??tl(a.initMain,Dd)),h=Math.hypot(d[0],d[1],d[2]);if(h<1e-9)return{rotation:el};let f=2*Math.atan2(h,d[3]),p=tl(l,[d[0]/h,d[1]/h,d[2]/h]),A=Math.sin(f/2);return{rotation:l_(el,[p[0]*A,p[1]*A,p[2]*A,Math.cos(f/2)],n)}}let[u]=c_(l_(el,c,n),a.mainRight);return{rotation:vo(u,a.initSub)}}var $r=a=>[a.x,-a.y,-a.z,a.w],S3=a=>[-a.x,a.y,a.z],u_="subBoneRest";function il(a){let e=a.userData[u_];if(!e){e=[];let n=null;if(a.traverse(i=>{n===null&&i.name.endsWith("_LArmRoll")&&(n=i.name.slice(0,-8))}),n!==null){a.updateMatrixWorld(!0);let i=a.getWorldQuaternion(new Pe).invert(),s=new Pe;for(let o of r_){let r=a.getObjectByName(n+o[1]),l=a.getObjectByName(n+o[2]);!r||!l||(r.getWorldQuaternion(s).premultiply(i),e.push({input:r.name,output:l.name,rest:{def:o,initMain:$r(r.quaternion),initSub:$r(l.quaternion),initPos:S3(l.position),mainRight:tl($r(s),Dd)}}))}}a.userData[u_]=e}let t=e.flatMap(({input:n,output:i,rest:s})=>{let o=a.getObjectByName(n),r=a.getObjectByName(i);return o&&r?[{rest:E3({...s}),input:o,output:r}]:[]});return t.length?()=>{for(let{rest:n,input:i,output:s}of t){let o=b3(n,$r(i.quaternion));o.rotation&&s.quaternion.set(o.rotation[0],-o.rotation[1],-o.rotation[2],o.rotation[3]),o.position&&s.position.set(-o.position[0],o.position[1],o.position[2])}}:null}var Hn=95;function T3(a){let e=new DataView(a),t=String.fromCharCode(e.getUint8(0),e.getUint8(1),e.getUint8(2),e.getUint8(3));if(t!=="LLM1")throw new Error(`not a motion chunk (${t})`);let n=e.getUint16(6,!0),i=16,s=new Map;for(let o=0;o<n;o++){let r=e.getUint16(i,!0),l=e.getUint32(i+4,!0);i+=8;let c=new Float32Array(a,i,l);i+=l*4;let u=new Float32Array(a,i,l*3);i+=l*12;let d=new Float32Array(a,i,l*4);i+=l*16;let h=new Int16Array(a,i,l*Hn);i+=l*Hn*2,i=i+3&-4,s.set(r,C3({times:c,pos:u,rot:d,muscles:h}))}return s}var M3=1e-4;function C3(a){let e=a.times.length,t=M3,n=o=>Math.abs(a.rot[o*4])<t&&Math.abs(a.rot[o*4+1])<t&&Math.abs(a.rot[o*4+2])<t&&Math.abs(Math.abs(a.rot[o*4+3])-1)<t,i=[];for(let o=0;o<e;o++)n(o)||i.push(o);if(i.length===e)return a;let s=(o,r,l)=>{let c=l(i.length*r);return i.forEach((u,d)=>c.set(o.subarray(u*r,u*r+r),d*r)),c};return{times:s(a.times,1,o=>new Float32Array(o)),pos:s(a.pos,3,o=>new Float32Array(o)),rot:s(a.rot,4,o=>new Float32Array(o)),muscles:s(a.muscles,Hn,o=>new Int16Array(o))}}var Ld=.5,w3=8;function d_(a,e){let{times:t,pos:n}=a,i=t.length;if(i===0||e<t[0]-.2||e>t[i-1]+.2)return null;let s=0,o=i-1;for(;o-s>1;){let f=s+o>>1;t[f]<=e?s=f:o=f}let r=t[s],l=t[o];if(o===s||l<=r)return[s,o,0,!1];let c=n[o*3]-n[s*3],u=n[o*3+1]-n[s*3+1],d=n[o*3+2]-n[s*3+2],h=w3*(l-r);return l-r>Ld||c*c+u*u+d*d>h*h?[s,o,e<l?0:1,!1]:[s,o,Math.min(1,Math.max(0,(e-r)/(l-r))),!0]}function R3(a,e,t){let n=d_(a,e);if(!n)return!1;let[i,s,o]=n;for(let r=0;r<3;r++)t[r]=a.pos[i*3+r]+(a.pos[s*3+r]-a.pos[i*3+r])*o;return!0}function I3(a,e,t){let n=d_(a,e);if(!n)return null;let[i,s,o,r]=n,l=(A,m)=>a.pos[A*3+m],c=[0,1,2].map(A=>l(i,A)+(l(s,A)-l(i,A))*o),u=A=>[a.rot[A*4],a.rot[A*4+1],a.rot[A*4+2],a.rot[A*4+3]],d=Zr(u(i),u(s),o),h=t??new Float32Array(Hn),f=i*Hn,p=s*Hn;for(let A=0;A<Hn;A++)h[A]=(a.muscles[f+A]+(a.muscles[p+A]-a.muscles[f+A])*o)/1e3;return{pos:c,rot:d,muscles:h,blend:r}}var al=class{constructor(e,t){this.index=t;this.have=new Set(t.chunks.map(n=>Math.round(n.start/t.chunkSeconds))),this.chunks=new pi("motion",n=>{let i=t.chunks.find(s=>Math.round(s.start/t.chunkSeconds)===n);return i?`${e}/${i.file}`:null},T3,!1)}chunks;have;get version(){return this.chunks.version}chunkAt(e){return Math.max(0,Math.floor(e/this.index.chunkSeconds))}prefetch(e){this.chunks.prefetch(this.chunkAt(e))}sample(e,t,n){let i=this.chunkAt(t);for(let s of[i,i-1,i+1]){let o=this.chunks.get(s)?.get(e);if(o){let r=I3(o,t,n);if(r)return r}}return null}samplePosition(e,t,n){let i=this.chunkAt(t);for(let s of[i,i-1,i+1]){let o=this.chunks.get(s)?.get(e);if(o&&R3(o,t,n))return!0}return!1}isReady(e){let t=this.chunkAt(e);return this.chunks.has(t)||!this.have.has(t)}stats(){return this.chunks.stats()}};var B3={lip_a:0,lip_i:1,lip_u:2,lip_e:3,lip_o:4,lip_close:5},h_=[0,0,0,0,0,1],Od={tsuzuri:{3:"expression_laugh"}},D3={key:"expression_normal",blink:!0};function L3(a){let e=new DataView(a),t=e.getUint16(6,!0),n=8,i=new Map;for(let s=0;s<t;s++){let o=e.getUint16(n,!0),r=e.getUint32(n+4,!0);n+=8;let l=new Float32Array(a,n,r);n+=r*4;let c=new Uint8Array(a,n,r*6);n+=r*6,n=n+3&-4,i.set(o,{times:l,values:c})}return i}var sl=class{constructor(e,t){this.chunkSeconds=t;this.chunks=new pi("lip",n=>`${e}/lip/chunk_${String(n).padStart(4,"0")}.bin`,L3)}chunks;get version(){return this.chunks.version}prefetch(e){this.chunks.prefetch(Math.floor(e/this.chunkSeconds))}stats(){return this.chunks.stats()}sample(e,t){let n=this.chunks.get(Math.floor(t/this.chunkSeconds))?.get(e);if(!n||n.times.length===0)return h_;let i=0,s=n.times.length-1;for(t<=n.times[0]&&(s=0);s-i>1;){let c=i+s>>1;n.times[c]<=t?i=c:s=c}let o=n.times[s]-n.times[i],r=o>0&&o<.2?Math.min(1,Math.max(0,(t-n.times[i])/o)):0,l=[0,0,0,0,0,0];for(let c=0;c<6;c++)l[c]=(n.values[i*6+c]*(1-r)+n.values[s*6+c]*r)/255;return l}};function f_(a,e){if(!a||a.t.length===0||e<a.t[0])return{next:0,last:0,w:1};let t=0,n=a.t.length-1;for(;n-t>1;){let o=t+n>>1;a.t[o]<=e?t=o:n=o}a.t[n]<=e&&(t=n);let i=a.w[t],s=t+1;if(s<a.t.length&&a.next[s]===a.next[t]&&a.last[s]===a.last[t]&&a.t[s]-a.t[t]<1){let o=(e-a.t[t])/(a.t[s]-a.t[t]);i=a.w[t]+(a.w[s]-a.w[t])*Math.min(1,Math.max(0,o))}return{next:a.next[t],last:a.last[t],w:Math.min(1,Math.max(0,i))}}function p_(a,e){let t=s=>{let o=(Math.imul(s^a*2654435761,2246822507)^s>>>13)>>>0;return o=Math.imul(o^o>>>16,3266489909)>>>0,(o^o>>>16)/4294967296},i=Math.floor(e/4);for(let s of[i,i-1]){let o=s*4+t(s)*3.7,r=e-o;if(r>=0&&r<.2)return r<.1?r/.1:1-(r-.1)/.1}return 0}var ol=class{constructor(e,t){this.face=e;t.traverse(s=>{let o=s;if(!(!o.isMesh||!o.morphTargetDictionary||!o.morphTargetInfluences))for(let[r,l]of Object.entries(o.morphTargetDictionary))this.targets.has(r)||this.targets.set(r,[]),this.targets.get(r).push([o,l])});for(let s of Object.values(e.mouth))for(let o of s.clips)for(let r of Object.keys(o))this.mouthShapes.add(r);let n=new Set(this.mouthShapes);for(let s of Object.values(e.face))for(let o of[s.open,s.blink??{}])for(let r of Object.keys(o))n.add(r);for(let s of n)for(let o of this.targets.get(s)??[])this.touched.push(o);let i=s=>e.expressions.find(o=>o.enable&&o.key===s)?.ableBlink??!0;this.slots=[];for(let s of e.expressions){let o=s.enable?s.key:Od[e.character]?.[s.index]??"expression_normal";e.face[o]||(o="expression_normal"),this.slots[s.index]={key:o,blink:s.enable&&o===s.key?s.ableBlink:i(o)}}}targets=new Map;mouthShapes=new Set;touched=[];slots;get hasMorphs(){return this.targets.size>0}slot(e){return this.slots[e]??D3}rest(){this.apply({next:-1,last:-1,w:1},h_,0)}apply(e,t,n){let i=new Map,s=(c,u)=>i.set(c,(i.get(c)??0)+u);s(this.slot(e.next).key,e.w),e.w<1&&s(this.slot(e.last).key,1-e.w);let o=this.slot(e.w>=.5?e.next:e.last).blink?n:0,r=new Map,l=new Map;for(let[c,u]of i){if(u<=0)continue;let d=this.face.face[c];if(d){let f=new Set([...Object.keys(d.open),...Object.keys(d.blink??{})]);for(let p of f){let A=d.open[p]??0,m=d.blink?A+((d.blink[p]??0)-A)*o:A;r.set(p,(r.get(p)??0)+u*m)}}let h=this.face.mouth[c];h&&h.params.forEach((f,p)=>{let A=t[B3[f]??5];if(!(A<=0))for(let[m,_]of Object.entries(h.clips[p]))l.set(m,(l.get(m)??0)+u*A*_)})}for(let[c,u]of this.touched)c.morphTargetInfluences[u]=0;for(let[c,u]of r)if(!this.mouthShapes.has(c))for(let[d,h]of this.targets.get(c)??[])d.morphTargetInfluences[h]=Math.min(1.5,Math.max(0,u/100));for(let[c,u]of l)for(let[d,h]of this.targets.get(c)??[])d.morphTargetInfluences[h]=Math.min(1.5,Math.max(0,u/100))}};var Qn=16,pn=26;function O3(a){let e=new DataView(a),t=e.getUint16(6,!0),n=8,i=new Map;for(let s=0;s<t;s++){let o=e.getUint16(n,!0),r=e.getUint32(n+4,!0);n+=8;let l=new Float32Array(a,n,r);n+=r*4;let c=new Int16Array(a,n,r*Qn*3);n+=r*Qn*3*2;let u=new Int16Array(a,n,r*pn*4);n+=r*pn*4*2,n=n+3&-4,i.set(o,P3({times:l,pos:c,rot:u}))}return i}var rl=class{constructor(e,t){this.chunkSeconds=t;this.chunks=new pi("sub-bone",n=>`${e}/sub/chunk_${String(n).padStart(4,"0")}.bin`,O3)}chunks;out={pos:new Float32Array(Qn*3),rot:new Float32Array(pn*4)};get version(){return this.chunks.version}prefetch(e){this.chunks.prefetch(Math.floor(e/this.chunkSeconds))}stats(){return this.chunks.stats()}sample(e,t,n=!0){let i=Math.floor(t/this.chunkSeconds),s=this.chunks.get(i)?.get(e);if(!s||s.times.length===0)return null;let o=0,r=s.times.length-1;for(t<=s.times[0]&&(r=0);r-o>1;){let h=o+r>>1;s.times[h]<=t?o=h:r=h}let l=s.times[r]-s.times[o],c=n&&l>0&&l<=Ld?Math.min(1,Math.max(0,(t-s.times[o])/l)):t<s.times[r]?0:1,{pos:u,rot:d}=this.out;for(let h=0;h<Qn*3;h++){let f=s.pos[o*Qn*3+h];u[h]=(f+(s.pos[r*Qn*3+h]-f)*c)/1e4}for(let h=0;h<pn;h++){let f=(o*pn+h)*4,p=(r*pn+h)*4,m=s.rot[f]*s.rot[p]+s.rot[f+1]*s.rot[p+1]+s.rot[f+2]*s.rot[p+2]+s.rot[f+3]*s.rot[p+3]<0?-1:1,_=0;for(let E=0;E<4;E++){let y=s.rot[f+E]*(1-c)+m*s.rot[p+E]*c;d[h*4+E]=y,_+=y*y}_=Math.sqrt(_)||1;for(let E=0;E<4;E++)d[h*4+E]/=_}return this.out}};function P3(a){let e=a.times.length,t=r=>{let l=0;for(let c=0;c<pn;c++){let u=(r*pn+c)*4;Math.abs(a.rot[u])<=2&&Math.abs(a.rot[u+1])<=2&&Math.abs(a.rot[u+2])<=2&&Math.abs(a.rot[u+3])>=32760&&l++}return l>=pn*.75},n=[];for(let r=0;r<e;r++)t(r)||n.push(r);if(n.length===e)return a;let i=new Float32Array(n.length),s=new Int16Array(n.length*Qn*3),o=new Int16Array(n.length*pn*4);return n.forEach((r,l)=>{i[l]=a.times[r],s.set(a.pos.subarray(r*Qn*3,(r+1)*Qn*3),l*Qn*3),o.set(a.rot.subarray(r*pn*4,(r+1)*pn*4),l*pn*4)}),{times:i,pos:s,rot:o}}var z3=new kn(-1,1,1,-1,0,1),Pd=class extends St{constructor(){super(),this.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Et([0,2,0,0,2,0],2))}},F3=new Pd,ll=class{constructor(e){this._mesh=new lt(F3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,z3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yo={iteration:4,threshold:1,intensity:1.5,tempTexRes:.75},U3=`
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
}`,N3=`
${Fd}
uniform float uThreshold;
void main() {
  vec3 c = taps(1.0);
  float b = max(c.r, max(c.g, c.b));
  float w = max(b - uThreshold, 0.0) / max(b, 1e-5);
  gl_FragColor = vec4(c, 1.0) * w;
}`,k3=`
${Fd}
void main() {
  gl_FragColor = vec4(taps(1.0), 1.0);
}`,H3=`
${Fd}
uniform sampler2D tSource;
uniform float uIntensity;
void main() {
  vec4 src = texture2D(tSource, vUv);
  gl_FragColor = vec4(taps(0.5) * uIntensity + src.rgb, src.a);
}`;function zd(a,e){return new Qe({vertexShader:U3,fragmentShader:a,uniforms:{tMain:{value:null},uTexel:{value:new fe},...e},depthTest:!1,depthWrite:!1})}var Aa=class{source;mips=[];prefilter=zd(N3,{uThreshold:{value:yo.threshold}});downsample=zd(k3,{});combine=zd(H3,{tSource:{value:null},uIntensity:{value:yo.intensity}});quad=new ll(this.combine);width=0;height=0;constructor(e){this.source=new qt(1,1,{type:Yt,colorSpace:Ke,samples:e,depthBuffer:!0,stencilBuffer:!0,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),this.source.isXRRenderTarget=!0}static supported(e){return e.capabilities.isWebGL2&&(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"))}static samples(e){let t=e.getContext(),n=t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES);return Math.max(0,...[...n??[]].filter(i=>i<=2))}setSize(e,t){if(e===this.width&&t===this.height)return;this.width=e,this.height=t,this.source.setSize(e,t);for(let s of this.mips)s.dispose();this.mips=[];let n=Math.trunc(yo.tempTexRes*e),i=Math.trunc(yo.tempTexRes*t);for(let s=0;s<yo.iteration&&!(n<4||i<4);s++)n=Math.trunc(n/2),i=Math.trunc(i/2),this.mips.push(new qt(n,i,{type:xt,depthBuffer:!1,minFilter:pt,magFilter:pt}))}render(e,t,n,i,s){let o=e.getPixelRatio();this.setSize(Math.max(1,Math.floor(i*o)),Math.max(1,Math.floor(s*o)));let r=e.getRenderTarget();e.setRenderTarget(this.source),e.render(t,n);let l=e.autoClear;e.autoClear=!1;let c=this.source.texture,u=this.width,d=this.height;this.mips.forEach((f,p)=>{let A=p===0?this.prefilter:this.downsample;A.uniforms.tMain.value=c,A.uniforms.uTexel.value.set(1/u,1/d),this.quad.material=A,e.setRenderTarget(f),this.quad.render(e),c=f.texture,u=f.width,d=f.height});let h=this.combine;h.uniforms.tSource.value=this.source.texture,h.uniforms.tMain.value=this.mips.length?c:this.source.texture,h.uniforms.uTexel.value.set(1/u,1/d),this.quad.material=h,e.setRenderTarget(r),this.quad.render(e),e.autoClear=l}dispose(){this.source.dispose();for(let e of this.mips)e.dispose();for(let e of[this.prefilter,this.downsample,this.combine])e.dispose();this.quad.dispose()}};function cl(a,e,t){if(!t||!e(t))return a;let n=[];(a[0]?.start??0)>0&&n.push({start:0,timeline:t,fallback:!0});for(let s of a)e(s.timeline)?n.push(s):n[n.length-1]?.fallback||n.push({start:s.start,timeline:t,fallback:!0});return n}var fl=`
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
}`,Q3=`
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
}`,Nd=["R","G","B","A"];function x_(a,e,t,n){let i=new Nt(new Uint8Array([a,e,t,n]),1,1,_t);return i.needsUpdate=!0,i}var Vn=x_(255,255,255,255),g_=x_(0,0,0,0),ul=a=>a<=.0031308?a*12.92321:1.055*Math.pow(Math.abs(a),1/2.4)-.055,rn=(a,e)=>a?new M(a[0],a[1],a[2]):new M(e,e,e),V3=/(^|\/)(RS_LightBake_|RS_LightMap_Unlit|RS_FlowerSeal)/;function Hd(a){return!!a.userData.unity?.floats&&V3.test(a.userData.unityShader??"")}var v_=(a,e)=>!!a&&(a.cullingMask>>>e&1)===1;function y_(a,e,t){let n=r=>new yt().setFromCenterAndSize(new M().fromArray(r.position??[0,0,0]),new M().fromArray(r.boxSize??[0,0,0])),i,s=0;for(let r of a){let l=n(r).intersect(e);if(l.isEmpty())continue;let c=l.getSize(new M),u=c.x*c.y*c.z,d=r.importance??1,h=i?.importance??1;(!i||d>h||d===h&&u>s)&&([i,s]=[r,u])}if(i)return i;if(t)return t;let o=e.getCenter(new M);return a.reduce((r,l)=>!r||n(l).distanceToPoint(o)<n(r).distanceToPoint(o)?l:r,void 0)}function E_(a){let e=a.userData.unityShader??"";return/RS_LightBake_Ref|RS_FlowerSeal/.test(e)?Hd(a):Qd(a)||Vd(a)}function pl(a,e){a.uniforms.uEnv&&(a.uniforms.uEnv.value=e?.cube??null,a.uniforms.uEnvIntensity.value=e?.intensity??0,a.uniforms.uEnvFlip={value:e?.flip??-1},e?.users.add(a))}var dl=class{probe;targets;camera;front=0;background;constructor(e,t,n,i,s,o,r){this.targets=[0,1].map(()=>{let l=new js(t.resolution,{type:r&&t.hdr?Yt:xt,generateMipmaps:!0,minFilter:Kt,colorSpace:Ke});return l.isXRRenderTarget=!0,l}),this.camera=new Js(t.near,t.far,this.targets[0]),this.camera.position.fromArray(t.origin),this.camera.updateMatrixWorld(!0),this.background=new me().setRGB(t.background[0],t.background[1],t.background[2],Ke),this.probe={name:e,intensity:n,cube:this.targets[0].texture,flip:1,position:i,boxSize:s,importance:o,users:new Set}}capture(e,t,n){let i=this.targets[this.front^1],s=[];for(let r of t.children)r!==n&&r.visible&&(r.visible=!1,s.push(r));let o=t.background;t.background=this.background,this.camera.renderTarget=i,this.camera.update(e,t),t.background=o;for(let r of s)r.visible=!0;this.front^=1,this.probe.cube=i.texture;for(let r of this.probe.users)r.uniforms.uEnv.value=i.texture}dispose(){for(let e of this.targets)e.dispose()}},G3="Shader Graphs/RS_Glass";function Qd(a){return(a.userData.unityShader??"")===G3&&!!a.userData.unity?.floats}var W3=`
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
}`;function b_(a){let e=a.userData.unity,t=new Qe({name:a.name,vertexShader:fl,fragmentShader:W3,uniforms:{uEnv:{value:null},uEnvIntensity:{value:0},uReflection:{value:e.floats._ReflectionStrength??1},uAlpha:{value:Math.min(1,Math.max(0,e.colors?._GlassColor?.[3]??1))}},transparent:!0,depthWrite:!1,side:a.side});return t.userData={...a.userData,glass:!0},t}function S_(a,e){let t=new Qe({name:a.name,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,transparent:!0,depthWrite:!1,side:a.side,uniforms:{uEnv:{value:null},uEnvIntensity:{value:0},uReflection:{value:a.uniforms.uReflection.value},uAlpha:{value:a.uniforms.uAlpha.value}}});return t.userData=a.userData,pl(t,e),t}var X3="Shader Graphs/RS_Ocean";function Vd(a){return(a.userData.unityShader??"")===X3&&!!a.userData.unity?.floats}var K3=`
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
}`,q3=`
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
}`;async function T_(a,e,t,n){let i=a.userData.unity,s=i.textures??{},o=async d=>{let h=s[d];if(h===void 0)return Vn;let f=(await e(h)).clone();return f.colorSpace=Je,f.wrapS=f.wrapT=hn,f.needsUpdate=!0,f},r=i.floats,l=i.colors??{},c=(d,h)=>new fe(d?.[0]??h,d?.[1]??h),u=new Qe({name:a.name,vertexShader:K3,fragmentShader:q3,uniforms:{uEnvTex:{value:await o("_EnvironmentTexture")},uNormal:{value:await o("_Nornal")},uSubNormal:{value:await o("_Sub_Normal")},uTime:t,uNearColor:{value:rn(l._NearColor,0)},uFarColor:{value:rn(l._FarColor,1)},uRippleColor:{value:rn(l._RippleColor,1)},uBrightColor:{value:rn(l._BrightColor,0)},uSpecColor:{value:rn(l._SpecularColor,.2)},uScale:{value:c(l._scale,9)},uNormalScale:{value:c(l._NormalScale,1)},uNormalSpeed:{value:r._Normal_Speed??1},uSubNormalSpeed:{value:r._Sub_Normal_Speed??1},uSmoothness:{value:r._smootheness??.73},uRipplePower:{value:r._RipplePower??8},uRippleRepeat:{value:r._RippleColorRepeat??2048},uRippleScale:{value:l._RippleScale?.[0]??2},uRippleTiling:{value:l._RippleTiling?.[0]??-2030},uEnv:{value:null},uEnvIntensity:{value:0},uLightDir:{value:new M(...n?.direction??[0,1,0]).normalize()},uLightColor:{value:n?new M(n.color[0],n.color[1],n.color[2]).multiplyScalar(n.intensity):new M}},side:a.side});return u.userData={...a.userData,ocean:!0},u}function M_(a,e,t){let n={...a.uniforms};n.uEnv={value:null},n.uEnvIntensity={value:0};let i=new Qe({name:a.name,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,uniforms:n,defines:t?{HAS_TANGENT:""}:{},side:a.side});return i.userData=a.userData,pl(i,e),i}var Y3="Effect/RS_Glow",J3="Shader Graphs/RS_VertexWind_Alpha";function C_(a){return(a.userData.unityShader??"")===Y3&&w_(a,["_MainTexture","_EmitionMap"])}function Gd(a){return(a.userData.unityShader??"")===J3&&w_(a,["_MainTexture"])}function w_(a,e){let t=a.userData.unity;return t?.floats?e.every(n=>!t.textureNames?.[n]||t.textures?.[n]!==void 0):!1}var j3=`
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
}`,Z3=`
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
}`;async function R_(a,e,t){let n=a.userData.unity,i=n.textures??{},s=async(u,d)=>{let h=i[u];if(h===void 0)return d;let f=(await e(h)).clone();return f.colorSpace=Je,f.needsUpdate=!0,f},o=n.floats,r=n.colors??{},l=Gd(a),c=new Qe({name:a.name,vertexShader:j3,fragmentShader:Z3,uniforms:{uMain:{value:await s("_MainTexture",Vn)},uEmit:{value:l?g_:await s("_EmitionMap",Vn)},uBaseColor:{value:rn(r._BaseColor,1)},uEmitColor:{value:rn(r._EmitColor,0)},uEmitPower:{value:l?0:o._EmissionPower??0},uWind:{value:l?1:0},uTime:t,uWindMovement:{value:new fe(r._Wind_Movement?.[0]??0,r._Wind_Movement?.[1]??0)},uWindDensity:{value:o._Wind_Density??1},uWindStrength:{value:o._Wind_Strength??0}},transparent:!0,depthWrite:!1,side:a.side});return c.userData={...a.userData,unlitGraph:!0},c}var $3="Shader Graphs/RS_SkyDomeRepeat_MultiTex";function I_(a){return(a.userData.unityShader??"")===$3&&!!a.userData.unity?.floats}var eE=`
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
}`;async function B_(a,e){let t=a.userData.unity,n=t.textures??{},i=async l=>{let c=n[l];if(c===void 0)return Vn;let u=(await e(c)).clone();return u.colorSpace=Je,u.needsUpdate=!0,u},s=t.colors??{},o=l=>new ce(...l??[1,1,0,0]),r=new Qe({name:a.name,vertexShader:fl,fragmentShader:eE,uniforms:{uBase:{value:await i("_Base_color")},uSub:{value:await i("_SubTex")},uBaseColor:{value:rn(s._BaseColor,1)},uSubColor:{value:rn(s._SubBaseColor,1)},uRepeat1:{value:o(s._RepeatTex1)},uRepeat2:{value:o(s._RepeatTex2)}},side:a.side});return r.userData={...a.userData,skyDome:!0},r}async function D_(a,e,t,n){let i=a.userData.unity,s=i.textures??{},o=a.userData.unityShader??"",r=async(I,T)=>{let w=s[I];if(w===void 0)return T;let B=(await e(w)).clone();return B.colorSpace=Je,B.needsUpdate=!0,B},l=["_Base_color","_BaseMap","_MainTex","_Base"].find(I=>s[I]!==void 0),c=i.floats,u=i.colors,d=o.includes("RS_LightMap_Unlit"),h=o.includes("RS_LightMap_UnlitCutOut"),f=c._RepeatY??1,p=o.includes("RS_LightBake_Ref")&&u._Repeat?u._Repeat:d?[c._RepeatX??1,f,0,1-f]:[1,1,0,0],A=rn(u._DefaultLightMap_Color,1);d&&A.set(ul(A.x),ul(A.y),ul(A.z));let m=o.includes("RS_FlowerSeal"),_=m||o.includes("RS_LightBake_Ref"),E=!d&&!o.includes("Both_Simple"),y=n&&_?new M(n.color[0],n.color[1],n.color[2]).multiplyScalar(n.intensity):new M,x=new Qe({name:a.name,vertexShader:fl,fragmentShader:Q3,defines:_&&t?{PBR:""}:{},uniforms:{uEnv:{value:t?.cube??null},uEnvIntensity:{value:t?.intensity??0},uEnvFlip:{value:t?.flip??-1},uMetalMap:{value:await r(m?"_Mask":"_MetallicMap",Vn)},uMetalUv2:{value:m?0:1},uMetallic:{value:c._Metallic??0},uSmoothness:{value:(m?c._Smoothness:c._Glossiness)??.5},uBase:{value:l?await r(l,Vn):Vn},uDlm:{value:await r("_Default_LightMap",Vn)},uALm:{value:E?await r("_A_Lightmap",Vn):g_},uLightDir:{value:new M(...n?.direction??[0,1,0]).normalize()},uLightColor:{value:y},uBaseColor:{value:new ce(...u._BaseColor??[1,1,1,1])},uBaseIntensity:{value:c._BaseColor_intensity??1},uSuppress:{value:o.includes("Both_Flower")?c._BaseColorSuppress??1:1},uVertexColor:{value:rn(u._VertexColor,1)},uVcMode:{value:h?2:d?1:0},uDlmColor:{value:A},uRepeat:{value:new ce(...p)},uAColor:{value:Nd.map(I=>rn(u[`_A_Lightmap_${I}`],0))},uAIntensity:{value:Nd.map(I=>c[`_A_Lightmap_${I}_Intensity`]??1)},uAlphaTest:{value:a.alphaTest},uBlend:{value:a.transparent?1:0}},transparent:a.transparent,side:a.side,depthWrite:a.depthWrite});return x.userData={...a.userData,lightbake:!0},x}function L_(a){return(a.userData.unityShader??"")===Wd}var Wd="Ip0013/BG/unlit_lightmap_uv2_cull",tE=`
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
}`;async function _l(a,e,t,n=[1,1,0,0]){let i=async l=>{let c=e.textures[l];if(c===void 0)return Vn;let u=(await t(c)).clone();return u.colorSpace=Je,u.needsUpdate=!0,u},s=e.floats,o=e.colors,r=new Qe({name:a,vertexShader:fl,fragmentShader:tE,uniforms:{uBase:{value:await i("_BaseMap")},uLightMap:{value:await i("_LightMap")},uBaseST:{value:new ce(...n)},uTintBase:{value:rn(o._TintBaseColor,1)},uTintLightMap:{value:rn(o._TintLightMapColor,1)},uLightMapBlend:{value:s._LightMapBlend??0},uEmissive:{value:s._EmissiveIntensity??1},uAlphaClip:{value:s._AlphaClipThreshold??0}},side:(s._Cull??0)===0?ft:s._Cull===1?mt:Ct});return r.userData={roomBg:!0},r}function O_(a){let e={};for(let[n,i]of Object.entries(a.uniforms)){let s=i.value;e[n]={value:Array.isArray(s)?s.map(o=>typeof o=="number"?o:o.clone()):s===null||s.isTexture||typeof s!="object"?s:s.clone()}}let t=new Qe({name:a.name,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,uniforms:e,defines:{...a.defines},transparent:a.transparent,side:a.side,depthWrite:a.depthWrite});return t.userData=a.userData,t}function nE(a,e){if(a.isShaderMaterial&&a.userData.lightbake){let n=a.uniforms,i=/^_A_Lightmap_([RGBA])(_Intensity)?$/.exec(e);if(e==="_BaseColor"){let s=n.uBaseColor.value.clone();return{reset:()=>n.uBaseColor.value.copy(s),color:o=>n.uBaseColor.value.set(o[0],o[1],o[2],o[3]),float:()=>{},texture:()=>{}}}if(e==="_BaseColor_intensity"){let s=n.uBaseIntensity.value;return{reset:()=>n.uBaseIntensity.value=s,color:()=>{},float:o=>n.uBaseIntensity.value=o,texture:()=>{}}}if(e==="_VertexColor"||e==="_DefaultLightMap_Color"){let s=e==="_VertexColor"?n.uVertexColor:n.uDlmColor,o=s.value.clone(),r=e==="_DefaultLightMap_Color"&&n.uVcMode.value!==0?ul:l=>l;return{reset:()=>s.value.copy(o),color:l=>s.value.set(r(l[0]),r(l[1]),r(l[2])),float:()=>{},texture:()=>{}}}if(i){let s=Nd.indexOf(i[1]);if(i[2]){let l=n.uAIntensity.value,c=l[s];return{reset:()=>l[s]=c,color:()=>{},float:u=>l[s]=u,texture:()=>{}}}let o=n.uAColor.value,r=o[s].clone();return{reset:()=>o[s].copy(r),color:l=>o[s].set(l[0],l[1],l[2]),float:()=>{},texture:()=>{}}}if(e==="_A_Lightmap"){let s=n.uALm.value;return{reset:()=>n.uALm.value=s,color:()=>{},float:()=>{},texture:o=>n.uALm.value=o??s}}return null}let t=a;if(t.isMeshBasicMaterial&&e==="_BaseColor"){let n=t.color.clone(),i=t.opacity;return{reset:()=>{t.color.copy(n),t.opacity=i},color:s=>{t.color.setRGB(s[0],s[1],s[2],Ke),t.transparent&&(t.opacity=s[3])},float:()=>{},texture:()=>{}}}return null}var P_=a=>1-a*a*(3-2*a),hl=class{constructor(e,t,n,i,s,o){this.data=e;this.materialsAt=n;this.applyAvatar=s;this.segments=cl(t,l=>l in e.timelines,e.fallback);let r=new yn;for(let[l,c]of Object.entries(e.textures)){let u=r.load(`${i}/${c}`,()=>o?.());u.flipY=!1,u.colorSpace=Je,this.textures.set(l,u)}}bound=new Map;avatarTracks=new Map;textures=new Map;current=null;segments;probesSet=new Set;probeTarget=null;drivenMaterials(){let e=new Set;for(let{tracks:t}of Object.values(this.data.timelines))for(let n of t)if(!(n.kind!=="renderer"||!n.targets))for(let i of n.targets){let s=this.materialsAt(i)[n.materialIndex];s&&e.add(s)}return e}bind(e){let t=this.bound.get(e);if(t)return t;t=[];for(let n of this.data.timelines[e]?.tracks??[]){if(n.kind!=="renderer"||!n.targets)continue;let i=n.targets.map(o=>this.materialsAt(o)[n.materialIndex]).filter(o=>!!o);if(!i.length)continue;let s=o=>o.map(r=>i.map(l=>nE(l,r)).filter(l=>!!l));t.push({track:n,maxEnd:__(n),colors:s(n.colors),floats:s(n.floats),textures:s(n.textures)})}return this.bound.set(e,t),t}source(e){let t=null;for(let n of this.segments)n.start<=e&&(t=n);return t?{timeline:t.timeline,local:e-t.start,venueOnly:!!t.fallback}:null}update(e){let t=this.source(e),n=t?.timeline??null;if(n!==this.current){if(this.current)for(let o of this.bind(this.current))this.reset(o);for(let o of this.probesSet)this.probeTarget?.set(o,null);this.probesSet.clear(),this.current=n}if(!n||!t)return;let i=t.local,s=this.bind(n);for(let o of s)this.reset(o);for(let o of s)this.apply(o,i);if(this.applyProbes(n,i),this.applyAvatar&&!t.venueOnly)for(let o of this.avatars(n))this.applyAvatarTrack(o.track,o.maxEnd,i)}avatars(e){let t=this.avatarTracks.get(e);return t||(t=(this.data.timelines[e]?.tracks??[]).filter(n=>n.kind==="avatar").map(n=>({track:n,maxEnd:__(n)})),this.avatarTracks.set(e,t)),t}reset(e){for(let t of[e.colors,e.floats,e.textures])for(let n of t)for(let i of n)i.reset()}apply(e,t){let n=m_(e.track.clips,e.maxEnd,t);if(!n)return;let{a:i,c:s,w:o}=n;e.colors.forEach((r,l)=>{let c=Ud(i[2][l],s?.[2][l],o);if(c)for(let u of r)u.color(c)}),e.floats.forEach((r,l)=>{let c=A_(i[3][l],s?.[3][l],o);if(c!==null)for(let u of r)u.float(c)}),e.textures.forEach((r,l)=>{let c=i[4][l],u=c?this.textures.get(c)??null:null;for(let d of r)d.texture(u)})}applyProbes(e,t){let n=this.probeTarget;if(!n)return;let i=new Map;for(let s of this.data.timelines[e]?.probes??[]){let o=s.path.slice(s.path.lastIndexOf("/")+1),r=n.own(o);if(r===void 0)continue;let l=iE(s,t,r);(l!==null||!i.has(o))&&i.set(o,l)}for(let[s,o]of i)n.set(s,o),o===null?this.probesSet.delete(s):this.probesSet.add(s)}applyAvatarTrack(e,t,n){let i=m_(e.clips,t,n);if(!i)return;let{a:s,c:o,w:r}=i;this.applyAvatar(e,{colors:e.colors.map((l,c)=>Ud(s[2][c],o?.[2][c],r)),floats:e.floats.map((l,c)=>A_(s[3][c],o?.[3][c],r)),vectors:(e.vectors??[]).map((l,c)=>Ud(s[5]?.[c],o?.[5]?.[c],r))})}};function __(a){let e=[];for(let t of a.clips)e.push(Math.max(t[1],e[e.length-1]??-1/0));return e}function m_(a,e,t){let n=l=>{let c=0,u=a.length;for(;c<u;){let d=c+u>>1;l(d)?u=d:c=d+1}return c},i=n(l=>a[l][0]>t),s=null,o=null;for(let l=n(c=>e[c]>=t);l<i;l++)if(!(a[l][1]<t))if(!s)s=a[l];else{o=a[l];break}if(!s)return null;let r=1;if(o){let l=s[1]-o[0];r=l>0?P_(Math.min(1,Math.max(0,(t-o[0])/l))):0,r>.99?o=null:r<.01&&(s=o,o=null,r=1)}return{a:s,c:o,w:r}}function Ud(a,e,t){return a?e?a.map((n,i)=>n*t+e[i]*(1-t)):a:null}function A_(a,e,t){return a===void 0?null:e!==void 0?a*t+e*(1-t):a}function iE(a,e,t){let n=0,i=0;for(let[o,r,l,c,u,d,h]of a.clips){if(e<d||e>=h)continue;let f,p;if(e<o?[f,p]=[c>0?0:1,0]:e>=r?[f,p]=[u>0?0:1,r-o]:(f=1,c>0&&(f*=sE(Math.min(1,(e-o)/c))),u>0&&(f*=P_(Math.min(1,Math.max(0,(e-(r-u))/u)))),p=e-o),f<=0)continue;let A=typeof l=="number"?l:oE(l,p*aE);n+=f,i+=f*A}if(n<=1e-5)return null;let s=Math.min(1,n);return i/n*s+t*(1-s)}var aE=30,sE=a=>a*a*(3-2*a);function oE(a,e){if(e<=0)return a[0];let t=Math.floor(e);return t>=a.length-1?a[a.length-1]:a[t]+(a[t+1]-a[t])*(e-t)}var z_=`#include <common>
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
`;var Q_=`#include <common>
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
`;var V_=`uniform mat4 uObjectToWorld;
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
`;var G_={_1stShadowTex:{address:"repeat",filter:"linear",mip_filter:"nearest"},_2ndShadowTex:{address:"repeat",filter:"linear",mip_filter:"nearest"},_ControlMap1:{address:"repeat",filter:"linear",mip_filter:"nearest"},_ControlMap2:{address:"repeat",filter:"linear",mip_filter:"nearest"},_DetailMask:{address:"repeat",filter:"linear",mip_filter:"nearest"},_MainTex:{address:"repeat",filter:"linear",mip_filter:"nearest"}},W_=`#include <common>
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
`;var X_={_ControlMap2:{address:"repeat",filter:"linear",mip_filter:"nearest"}},K_=`uniform mat4 uObjectToWorld;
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
`;var q_={_1stShadowTex:{address:"repeat",filter:"linear",mip_filter:"nearest"},_2ndShadowTex:{address:"repeat",filter:"linear",mip_filter:"nearest"},_ControlMap1:{address:"repeat",filter:"linear",mip_filter:"nearest"},_ControlMap2:{address:"repeat",filter:"linear",mip_filter:"nearest"},_DetailMask:{address:"repeat",filter:"linear",mip_filter:"nearest"},_MainTex:{address:"repeat",filter:"linear",mip_filter:"nearest"}},Y_=`#include <common>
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
`;var J_=`uniform mat4 uObjectToWorld;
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
`;var Xd={_1stShadowColor:["vec4",null],_1stShadowFather:["float",null],_1stShadowStep:["float",null],_1stShadowTex:["sampler2D",null],_2ndShadowColor:["vec4",null],_2ndShadowFather:["float",null],_2ndShadowStep:["float",null],_2ndShadowTex:["sampler2D",null],_AddIntensity:["float",null],_AdditionalLightsAttenuation:["vec4",1],_AdditionalLightsColor:["vec4",1],_AdditionalLightsCount:["vec4",null],_AdditionalLightsPosition:["vec4",1],_AdditionalLightsSpotDir:["vec4",1],_AdditionalShadowFadeParams:["vec4",null],_AdditionalShadowParams:["vec4",1],_AffectedAnisotropicByShadowStep:["float",null],_AffectedMatcapByShadowStep:["float",null],_AffectedRimByShadowStep:["float",null],_AffectedSpecularByShadowStep:["float",null],_AlphaClipThreshold:["float",null],_AlphaToMaskAvailable:["float",null],_AmbientColor:["vec4",null],_AmbientMode:["float",null],_AnisotropicColor:["vec4",null],_AnisotropicIntensity:["vec2",null],_AnisotropicSmoothness:["float",null],_ControlMap1:["sampler2D",null],_ControlMap2:["sampler2D",null],_DetailMask:["sampler2D",null],_DetailMask_ST:["vec4",null],_ExpNoiseRange:["vec4",null],_GlossMap:["sampler2D",null],_GlossMap_ST:["vec4",null],_HighlightMainColor:["vec4",null],_HighlightMainTex:["sampler2D",null],_HighlightSubColor:["vec4",null],_HighlightSubTex:["sampler2D",null],_InverseNormal:["vec3",null],_IsShadeEmissionLightColorContribution:["float",null],_JitterIntensity:["float",null],_KeyLightColor:["vec4",null],_MainColor:["vec4",null],_MainLightColor:["vec4",null],_MainLightIntensity:["float",null],_MainLightOffset:["vec3",null],_MainLightPosition:["vec4",null],_MainLightShadowParams:["vec4",null],_MainTex:["sampler2D",null],_MainTex_ST:["vec4",null],_MatcapBlendLevel:["float",null],_MatcapColor:["vec4",null],_MatcapTex:["sampler2D",null],_NormalScale:["float",null],_NormalTex:["sampler2D",null],_OutlineBlendFinalColor:["float",null],_OutlineClipThreshold:["float",null],_OutlineColor:["vec4",null],_OutlineDistance:["float",null],_OutlineMaskScale:["float",null],_OutlineWidth:["float",null],_OverrideMainLightColor:["float",null],_ReceiveShadowMappingAmount:["float",null],_RimColor:["vec4",null],_RimPower:["float",null],_RimSmoothness:["float",null],_SeparateHighlightRandom:["float",null],_ShadowBorderColor:["vec4",null],_ShadowBorderRange:["float",null],_SpecularColor:["vec4",null],_SpecularPower:["float",null],_SpecularSmoothness:["float",null],_SpecularXScaleYOffset:["vec2",null],_SphericalNormalCorrect:["float",null],_SphericalNormalCorrectOrigin:["vec3",null],_TimeParameters:["vec4",null],_Transparency:["float",null],_UVColor:["vec4",null],_UVOffsetNoiseRange:["vec4",null],_UVRotationNoiseRange:["vec4",null],_UVScaleNoiseRange:["vec4",null],_UVTexMask:["sampler2D",null],_UVTexMask_ST:["vec4",null],_UVintensity:["float",null],unity_LightData:["vec4",null],unity_LightIndices:["vec4",2],unity_OrthoParams:["vec4",null],unity_SHAb:["vec4",null],unity_SHAg:["vec4",null],unity_SHAr:["vec4",null],unity_WorldTransformParams:["vec4",null]},ml={_OverrideMainLightColor:0,_KeyLightColor:[1,1,1,0],_MainLightIntensity:1,_MainLightOffset:[0,0,.01,0],_AmbientMode:0,_AmbientColor:[1,1,1,0],_AddIntensity:1,_MainTex:"white",_MainColor:[1,1,1,0],_ControlMap1:"white",_ControlMap2:"white",_NormalTex:"bump",_NormalScale:1,_Transparency:1,_AlphaClipThreshold:.5,_UVTexMask:"white",_UVintensity:0,_UVColor:[0,0,0,0],_OutlineColor:[.5,.5,.5,0],_OutlineWidth:0,_OutlineDistance:1,_OutlineClipThreshold:0,_OutlineBlendFinalColor:1,_OutlineMaskScale:1,_SphericalNormalCorrect:0,_SphericalNormalCorrectOrigin:[0,0,0,0],_1stShadowTex:"black",_1stShadowColor:[1,1,1,0],_2ndShadowTex:"black",_2ndShadowColor:[1,1,1,0],_1stShadowStep:0,_1stShadowFather:0,_2ndShadowStep:-1,_2ndShadowFather:0,_ReceiveShadowMappingAmount:0,_ShadowBorderColor:[1,1,1,0],_ShadowBorderRange:0,_DetailMask:"black",_InverseNormal:[-1,1,1,0],_RimColor:[0,0,0,0],_RimPower:10,_RimSmoothness:1,_AffectedRimByShadowStep:1,_MatcapTex:"black",_MatcapColor:[0,0,0,1],_MatcapBlendLevel:1,_AffectedMatcapByShadowStep:1,_GlossMap:"white",_SpecularColor:[0,0,0,0],_SpecularPower:0,_SpecularXScaleYOffset:[1,0,0,0],_SpecularSmoothness:1,_AffectedSpecularByShadowStep:1,_AnisotropicColor:[0,0,0,0],_AnisotropicIntensity:[1,1,0,0],_AnisotropicSmoothness:1,_JitterIntensity:1,_AffectedAnisotropicByShadowStep:1},j_={_AmbientMode:0,_AmbientColor:[1,1,1,0],_AddIntensity:1,_MainTex:"white",_MainColor:[1,1,1,1],_AlphaClipThreshold:1,_OverrideMainLightColor:0,_KeyLightColor:[1,1,1,0],_MainLightIntensity:1},Z_={_OverrideMainLightColor:0,_KeyLightColor:[1,1,1,0],_MainLightIntensity:1,_MainLightOffset:[0,0,.01,0],_IsShadeEmissionLightColorContribution:1,_AmbientMode:0,_AmbientColor:[1,1,1,0],_AddIntensity:1,_MainTex:"white",_MainColor:[1,1,1,1],_ControlMap1:"white",_ControlMap2:"white",_NormalTex:"bump",_NormalScale:1,_Transparency:1,_AlphaClipThreshold:.5,_OutlineColor:[.5,.5,.5,0],_OutlineWidth:0,_OutlineDistance:1,_OutlineClipThreshold:0,_OutlineBlendFinalColor:1,_OutlineMaskScale:1,_SphericalNormalCorrect:0,_SphericalNormalCorrectOrigin:[0,0,0,0],_1stShadowTex:"black",_1stShadowColor:[1,1,1,0],_2ndShadowTex:"black",_2ndShadowColor:[1,1,1,0],_1stShadowStep:0,_1stShadowFather:0,_2ndShadowStep:-1,_2ndShadowFather:0,_ReceiveShadowMappingAmount:0,_ShadowBorderColor:[1,1,1,0],_ShadowBorderRange:0,_DetailMask:"black",_InverseNormal:[-1,1,1,0],_RimColor:[0,0,0,0],_RimPower:10,_RimSmoothness:1,_AffectedRimByShadowStep:1,_MatcapTex:"black",_MatcapColor:[0,0,0,1],_MatcapBlendLevel:1,_AffectedMatcapByShadowStep:1,_GlossMap:"white",_SpecularColor:[0,0,0,0],_SpecularPower:0,_SpecularXScaleYOffset:[1,0,0,0],_SpecularSmoothness:1,_AffectedSpecularByShadowStep:1,_AnisotropicColor:[0,0,0,0],_AnisotropicIntensity:[1,1,0,0],_AnisotropicSmoothness:1,_JitterIntensity:1,_AffectedAnisotropicByShadowStep:1},$_={_AmbientMode:0,_AmbientColor:[1,1,1,0],_AddIntensity:1,_OverrideMainLightColor:1,_KeyLightColor:[1,1,1,0],_MainLightIntensity:1,_MainLightOffset:[0,0,.01,0],_MainTex:"white",_MainColor:[1,1,1,1],_AlphaClipThreshold:.5,_HighlightMainTex:"white",_HighlightMainColor:[1,1,1,1],_HighlightSubTex:"black",_HighlightSubColor:[1,1,1,1],_SeparateHighlightRandom:0,_UVOffsetNoiseRange:[0,0,0,0],_UVScaleNoiseRange:[1,1,1,1],_UVRotationNoiseRange:[0,0,0,0],_ExpNoiseRange:[1,1,1,1],_MatcapTex:"black",_MatcapColor:[0,0,0,1],_MatcapBlendLevel:1};var Al="MELPOT/Toon/UberToonShader",xl="Character/ToonShader_CharacterEye",Zd="MELPOT/Toon/UberToonShader(HLSLMacros)",$d="MELPOT/Toon/UberToonShader_Eye",cm=2e3,rE=.5,lE=1,qd=[ft,mt,Ct],Yd=[Va,Ps,zs,Fs,On,Us,Ns,oa,Va],cE=[ja,dp,hp,fp,pp,_p,mp,Ap,ja],Kd=[In,ap,sp,op,rp,up,lp,cp],Ui=[zn,En,uo,oo,ho,Ti,ro,lo,co,fo,sa],ln={_MainLightPosition:{value:new ce(0,1,0,0)},_MainLightColor:{value:new ce(1,1,1,1)},unity_SHAr:{value:new ce},unity_SHAg:{value:new ce},unity_SHAb:{value:new ce},_AlphaToMaskAvailable:{value:lE},_AdditionalLightsCount:{value:new ce(0,0,0,0)},_AdditionalLightsPosition:{value:[new ce]},_AdditionalLightsColor:{value:[new ce]},_AdditionalLightsAttenuation:{value:[new ce]},_AdditionalLightsSpotDir:{value:[new ce]},_AdditionalShadowParams:{value:[new ce]},_AdditionalShadowFadeParams:{value:new ce},_MainLightShadowParams:{value:new ce(0,0,0,0)},unity_LightData:{value:new ce(0,0,1,0)},unity_LightIndices:{value:[new ce,new ce]},unity_OrthoParams:{value:new ce(0,0,0,0)},unity_WorldTransformParams:{value:new ce(0,0,0,1)},_TimeParameters:{value:new ce(0,0,1,0)}};var um="z";function dm(a){um=a}function gl(a){return um==="z"?new M(a[0],a[1],-a[2]):new M(-a[0],a[1],a[2])}function hm(a){let[e,t,n]=a.lightEulerUnity.map($t.degToRad),i=new Pe().setFromEuler(new an(e,t,n,"YXZ")),s=new M(0,0,1).applyQuaternion(i),o=gl([-s.x,-s.y,-s.z]).normalize();ln._MainLightPosition.value.set(o.x,o.y,o.z,0),ln._MainLightColor.value.set(...a.color,1),ln.unity_SHAr.value.set(0,0,0,a.ambientSH[0]),ln.unity_SHAg.value.set(0,0,0,a.ambientSH[1]),ln.unity_SHAb.value.set(0,0,0,a.ambientSH[2])}var em=new Map;function uE(a){let e=em.get(a);if(!e){let t={white:[255,255,255,255],black:[0,0,0,0],gray:[128,128,128,128],bump:[128,128,255,128]};e=new Nt(new Uint8Array(t[a]??t.white),1,1),e.needsUpdate=!0,em.set(a,e)}return e}function Jd(a,e,t,n=ml){let i={uObjectToWorld:{value:new pe},uWorldToObject:{value:new pe}};for(let s of a){if(s in ln){i[s]=ln[s];continue}let[o]=Xd[s],r=n[s];if(o==="sampler2D")i[s]={value:t.get(s)??uE(typeof r=="string"?r:"white")};else if(s.endsWith("_ST")){let l=e.textures[s.slice(0,-3)];i[s]={value:l?new ce(l.scale[0],l.scale[1],l.offset[0],l.offset[1]):new ce(1,1,0,0)}}else if(o==="float")i[s]={value:e.floats[s]??(typeof r=="number"?r:0)};else{let l=e.colors[s]??(Array.isArray(r)?r:[0,0,0,0]);s==="_MainLightOffset"?i[s]={value:gl([l[0],l[1],l[2]])}:s==="_SphericalNormalCorrectOrigin"?i[s]={value:new M(-l[0],l[1],l[2])}:o==="vec3"?i[s]={value:new M(l[0],l[1],l[2])}:o==="vec2"?i[s]={value:new fe(l[0],l[1])}:i[s]={value:new ce(l[0],l[1],l[2],l[3])}}}return i}function tm(a){return Object.keys(Xd).filter(e=>new RegExp(`\\b${e}\\b`).test(a))}function ds(a,e,...t){return{vert:a,frag:e,uniforms:[...new Set([...tm(a),...tm(e)])],samplers:Object.assign({},...t)}}var nm={repeat:hn,clamp_to_edge:xn,mirrored_repeat:la},im=new WeakMap;function am(a,e){let t=new Map(a);for(let[n,i]of Object.entries(e)){let s=a.get(n);if(!s)continue;let o=JSON.stringify(i),r=im.get(s);r||im.set(s,r=new Map);let l=r.get(o);if(l){t.set(n,l);continue}let c=s.clone();c.wrapS=nm[i.address]??s.wrapS,c.wrapT=nm[i.address]??s.wrapT;let u=i.filter!=="nearest";c.magFilter=u?pt:At,c.minFilter=i.mip_filter==="nearest"?u?aa:po:i.mip_filter==="linear"?u?Kt:yi:u?pt:At,c.needsUpdate=!0,r.set(o,c),t.set(n,c)}return t}var sm={[Al]:{forward:ds(z_,F_),outline:ds(U_,N_),defaults:ml},[Zd]:{forward:ds(Q_,V_,G_),outline:ds(W_,K_,X_,q_),defaults:Z_}},om={[xl]:{forward:ds(k_,H_),defaults:j_},[$d]:{forward:ds(Y_,J_),defaults:$_}};function Eo(a,e,t=ml){let n=(i,s)=>e[i]??t[i]??s;a.stencilWrite=!0,a.stencilRef=n("_StencilReference",255),a.stencilFuncMask=n("_StencilReadMask",255),a.stencilWriteMask=n("_StencilWriteMask",255),a.stencilFunc=cE[n("_StencilComparison",8)]??ja,a.stencilZPass=Kd[n("_StencilPassFront",0)]??In,a.stencilFail=Kd[n("_StencilFailFront",0)]??In,a.stencilZFail=Kd[n("_StencilZFailFront",0)]??In}var jd=a=>a?{UNITY_TEXTURE_ROWS:""}:{};async function fm(a,e,t,n=!1){let i=new Map;await Promise.all(Object.entries(e.textures).map(async([m,_])=>{let E=await t(_.index);E.colorSpace!==Je&&(E.colorSpace=Je,E.needsUpdate=!0),i.set(m,E)}));let s=sm[e.shader??""]??sm[Al],o=s.defaults,r=e.floats,l=m=>r[m]??o[m]??0,c=new Qe({name:`${a} (ForwardLit)`,defines:jd(n),vertexShader:s.forward.vert,fragmentShader:s.forward.frag,uniforms:Jd(s.forward.uniforms,e,am(i,s.forward.samplers),o),side:qd[l("_CullMode")]??Ct,depthWrite:l("_ZWriteMode")!==0,depthFunc:Yd[l("_ZTestMode")]??On,blending:gn,polygonOffset:l("_ZFactor")!==0||l("_ZUnits")!==0,polygonOffsetFactor:l("_ZFactor"),polygonOffsetUnits:l("_ZUnits")});Eo(c,r,o);let u=Ui[l("_BlendRGBSrc")]??En,d=Ui[l("_BlendRGBDst")]??zn,h=Ui[l("_BlendAlphaSrc")]??En,f=Ui[l("_BlendAlphaDst")]??zn,p=u===En&&d===zn,A=new Qe({name:`${a} (Outline)`,defines:jd(n),vertexShader:s.outline.vert,fragmentShader:s.outline.frag,uniforms:Jd(s.outline.uniforms,e,am(i,s.outline.samplers),o),side:qd[l("_OutlineCullMode")]??mt,depthWrite:l("_ZWriteMode")!==0,depthFunc:Yd[l("_ZTestMode")]??On,blending:p?gn:Oi,blendSrc:u,blendDst:d,blendSrcAlpha:h,blendDstAlpha:f});return Eo(A,r,o),c.userData.unity=e,A.userData.unity=e,{forward:c,outline:A,queue:e.renderQueue>=0?e.renderQueue:cm}}async function pm(a,e,t,n=!1){let i=new Map;await Promise.all(Object.entries(e.textures).map(async([A,m])=>{let _=await t(m.index);_.colorSpace!==Je&&(_.colorSpace=Je,_.needsUpdate=!0),i.set(A,_)}));let s=om[e.shader??""]??om[xl],o=s.defaults,r=e.floats,l=A=>r[A]??o[A]??0,c=Ui[l("_BlendRGBSrc")]??En,u=Ui[l("_BlendRGBDst")]??zn,d=Ui[l("_BlendAlphaSrc")]??En,h=Ui[l("_BlendAlphaDst")]??zn,f=c===En&&u===zn,p=new Qe({name:`${a} (CharacterEye)`,defines:jd(n),vertexShader:s.forward.vert,fragmentShader:s.forward.frag,uniforms:Jd(s.forward.uniforms,e,i,o),side:qd[l("_CullMode")]??Ct,depthWrite:l("_ZWriteMode")!==0,depthFunc:Yd[l("_ZTestMode")]??On,blending:f?gn:Oi,blendSrc:c,blendDst:u,blendSrcAlpha:d,blendDstAlpha:h,polygonOffset:l("_ZFactor")!==0||l("_ZUnits")!==0,polygonOffsetFactor:l("_ZFactor"),polygonOffsetUnits:l("_ZUnits")});return Eo(p,r,o),p.userData.unity=e,{material:p,queue:e.renderQueue>=0?e.renderQueue:cm}}var rm=new M,lm=new Pe,dE=new M,hE=new M(1,1,1),_m=new WeakMap,mm=a=>_m.get(a)??null;function Ni(a,e){let t=e??a;_m.set(a,t);let n=(i,s,o,r,l)=>{let c=l.uniforms;c?.uObjectToWorld&&(t.matrixWorld.decompose(rm,lm,dE),c.uObjectToWorld.value.compose(rm,lm,hE),c.uWorldToObject.value.copy(c.uObjectToWorld.value).invert())};a.onBeforeRender=n}function Am(a,e,t){a.material=e.forward,a.renderOrder=e.queue;let n=a.clone(!1);return n.name=`${a.name}__outline`,n.material=e.outline,n.morphTargetInfluences=a.morphTargetInfluences,n.renderOrder=rE+e.queue,n.userData={...a.userData,toonOutlineOf:a.name},a.parent?.add(n),Ni(a,t),Ni(n,t),n}var fE=`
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
`;var pE=`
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
`;function _E(a){a&&a.colorSpace!==Je&&(a.colorSpace=Je,a.needsUpdate=!0)}function xm(a,e){_E(a);let t=e?.color??[1,1,1];return new Qe({defines:e?.unityRows?{UNITY_TEXTURE_ROWS:""}:{},vertexShader:fE,fragmentShader:pE,uniforms:{uMainTex:{value:a},uMainColor:{value:new me().setRGB(t[0],t[1],t[2],Dt)},uLightColor:{value:new me(1,1,1)},uAmbientColor:{value:new me(1,1,1)},uAmbientMode:{value:0},uClip:{value:e?.clip??.5}},alphaToCoverage:!0})}var mE={lightEulerUnity:[45,180,0],color:[1,1,1],ambientSH:[.167068-.011857,.209428-.017416,.287856-.02327]};function eh(){dm("x"),hm(mE)}var AE=new Set([Al,Zd]),xE=new Set([xl,$d]),gm="Character/ToonShader_CharacterHighlight",gE=2e3;function yl(a){let e=!1;return a.traverse(t=>{let n=t.isMesh?t.material:null;n&&!Array.isArray(n)&&n.userData?.unity?.shader&&(e=!0)}),e}function vE(a){return{shader:a.shader??null,keywords:a.keywords??[],renderQueue:a.renderQueue??-1,floats:a.floats??{},colors:a.colors??{},textures:a.textures??{}}}async function El(a,e,t=!1){let n=[];a.traverse(o=>{(o.userData.active===!1||o.userData.rendererEnabled===!1)&&(o.visible=!1),o.isMesh&&(o.frustumCulled=!1,n.push(o))});let i=new Map;for(let o of n)if(o.userData.rootBone!==void 0||!o.parent)i.set(o,{node:o,index:0});else{let r=o.parent.children.filter(l=>l.isMesh);i.set(o,{node:o.parent,index:r.indexOf(o)})}let s={meshes:[],slots:[]};return await Promise.all(n.map(async o=>{let r=o.material;if(!r?.userData?.unity)return;let l=vE(r.userData.unity),{node:c,index:u}=i.get(o),d=c.userData.rootBone,h=d?a.getObjectByName(d)??null:null,f=l.renderQueue>=0?l.renderQueue:gE,p={node:c.name,category:typeof c.userData.meshCategory=="number"?c.userData.meshCategory:null,index:u,materials:[]},A=null;if(l.shader&&AE.has(l.shader)){let m=await fm(r.name,l,e,t);A=Am(o,m,h),A.morphTargetDictionary=void 0,A.frustumCulled=!1,p.materials.push(m.forward,m.outline)}else if(l.shader&&xE.has(l.shader)){let m=await pm(r.name,l,e,t);o.material=m.material,Ni(o,h),p.materials.push(m.material)}else if(l.shader===gm&&r.map){let m=xm(r.map,{clip:l.floats._AlphaClipThreshold??.5,unityRows:t});Eo(m,l.floats),o.material=m}else{o.visible=!1;return}o.renderOrder=f,s.slots.push(p),s.meshes.push({mesh:o,outline:A,order:f,src:r,objectSpace:o.onBeforeRender,plainHidden:l.shader===gm||/^EyeShadow/.test(c.name)})})),s}function yE(a,e){if(a.meshes)return e.filter(n=>a.meshes.some(i=>i.name===n.node&&i.materialIndexes.includes(n.index)));let t=a.parts??[];return e.filter(n=>n.category!==null&&t.includes(n.category))}function vm(a,e){let t=[];for(let n of yE(a,e))for(let i of n.materials){let s=i.uniforms;a.colors.forEach((o,r)=>s[o]&&t.push({u:s[o],kind:0,i:r})),a.floats.forEach((o,r)=>typeof s[o]?.value=="number"&&t.push({u:s[o],kind:1,i:r})),(a.vectors??[]).forEach((o,r)=>s[o]&&t.push({u:s[o],kind:o==="_MainLightOffset"?3:2,i:r}))}return t}var vl=class{saved=new Map;copies=new WeakMap;save(e){if(this.saved.has(e))return;let t=e.value;if(typeof t=="number"){this.saved.set(e,t);return}let n=this.copies.get(e);n&&n.constructor===t.constructor?n.copy(t):this.copies.set(e,n=t.clone()),this.saved.set(e,n)}reset(){for(let[e,t]of this.saved)typeof t=="number"?e.value=t:e.value.copy(t);this.saved.clear()}get dirty(){return this.saved.size>0}apply(e,t){for(let{u:n,kind:i,i:s}of t){if(i===1){let r=e.floats[s];if(r==null)continue;this.save(n),n.value=r;continue}let o=i===0?e.colors[s]:e.vectors[s];o&&(this.save(n),i===3?n.value.copy(gl([o[0],o[1],o[2]])):EE(n,o[0],o[1],o[2],o[3]))}}};function EE(a,e,t,n,i){let s=a.value;s.isVector4?s.set(e,t,n,i):s.isVector3?s.set(e,t,n):s.isVector2&&s.set(e,t)}function ym(a){let e=new Map,t=new Map,n=a.clone();return Em(a,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),r=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=r.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Em(a,e,t){t(a,e);for(let n=0;n<a.children.length;n++)Em(a.children[n],e.children[n],t)}function bE(a){let e=null;return a.traverse(t=>{t.userData.faceBonesCopier&&(e=t.userData.faceBonesCopier)}),e}function bl(a,e=bE(a)){if(!e)return null;let t=([d,h])=>{let f=a.getObjectByName(d),p=a.getObjectByName(h);return f&&p?{face:f,body:p}:null},n=e.spine03?t(e.spine03):null,i=["neck","head","leftEye","rightEye"].map(d=>e[d]?t(e[d]):null).filter(d=>d!==null);if(!n&&!i.length)return null;let s=!1;for(let d=n?.face.parent??null;d&&!s;d=d.parent)s=d===n.body;let o=new pe,r=new pe,l=new M,c=new Pe,u=new M;return()=>{n?.face.parent&&(n.face.parent.updateWorldMatrix(!0,!1),s||n.body.updateWorldMatrix(!0,!1),n.body.matrixWorld.decompose(l,c,u),o.compose(l,c,n.face.scale),r.copy(n.face.parent.matrixWorld).invert(),o.premultiply(r).decompose(n.face.position,n.face.quaternion,u));for(let{face:d,body:h}of i)d.quaternion.copy(h.quaternion)}}function ui(a,e,t,n,i){let o=2/Math.max(1e-4,n),r=o*i,l=1/(1+r+.48*r*r+.235*r*r*r),c=a.map((d,h)=>{let f=d-t[h],p=(e[h]+o*f)*i;return e[h]=(e[h]-o*p)*l,t[h]+(f+p)*l}),u=0;for(let d=0;d<a.length;d++)u+=(t[d]-a[d])*(c[d]-t[d]);if(u>0)for(let d=0;d<a.length;d++)c[d]=t[d],e[d]=0;for(let d=0;d<a.length;d++)a[d]=c[d]}function th(a,e){let t=(e-a)%360;return t>180&&(t-=360),t<-180&&(t+=360),t}var bo=Math.PI/180,Tl=180/Math.PI,SE=117549435e-46,TE=.99,bm=1/60,ME=2,Sm=a=>a*a*(3-2*a);function CE(a,e){if(e<a.start||e>a.end)return 0;let t=1;return a.mixIn>1e-6&&(t*=Sm(Math.min(1,Math.max(0,(e-a.start)/a.mixIn)))),a.mixOut>1e-6&&(t*=1-Sm(Math.min(1,Math.max(0,(e-(a.end-a.mixOut))/a.mixOut)))),t}var wm=(a,e)=>a[0]*e[0]+a[1]*e[1]+a[2]*e[2],Sl=a=>Math.sqrt(wm(a,a)),nh=(a,e,t)=>[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t,a[2]+(e[2]-a[2])*t];function wE(a,e,t){let n=Sl(a),i=Sl(e);if(n<1e-5||i<1e-5)return nh(a,e,t);let s=wm(a,e)/(n*i);if(s>1-1e-5)return nh(a,e,t);let o=[a[0]/n,a[1]/n,a[2]/n],r,l;s<-1+1e-5?(r=Math.abs(o[2])>Math.SQRT1_2?[0,-o[2],o[1]]:[-o[1],o[0],0],l=Math.PI*t):(r=xo(a,e),l=Math.acos(s)*t);let c=Sl(r);r=[r[0]/c,r[1]/c,r[2]/c];let u=xo(r,o),d=Math.cos(l),h=Math.sin(l),f=n+(i-n)*t;return[(o[0]*d+u[0]*h)*f,(o[1]*d+u[1]*h)*f,(o[2]*d+u[2]*h)*f]}function Tm(a,e){let t=Math.hypot(e[0],e[1],e[2])||1,n=a*bo/2,i=Math.sin(n)/t;return[e[0]*i,e[1]*i,e[2]*i,Math.cos(n)]}function Mm(a){let[e,t,n,i]=a,s=Math.min(1,Math.max(-1,2*(i*e-t*n)));return[Math.asin(s)*Tl,Math.atan2(2*(i*t+e*n),1-2*(e*e+t*t))*Tl]}function Cm(a,e){let t=Math.sin(a*bo),n=Math.cos(a*bo),i=Math.sin(e*bo),s=Math.cos(e*bo);return[-t*i,-n,-t*s]}var Ml=class{traces=new Map;held=new Map;lastT=NaN;tracks;constructor(e){this.tracks=e}aim(e,t,n,i,s){let o=e-this.lastT,r=!(o>=0&&o<ME);r&&(this.traces.clear(),this.held.clear());let l=r?0:o;this.lastT=e;for(let c of this.tracks){let u=n.get(c.fixture);if(!u)continue;let d=null,h=null,f=0;for(let y of c.clips){let x=CE(y,e);if(!(x<SE))if(!d)d=y,f=x;else{h=y;break}}if(!d||f===0){let y=this.held.get(c.fixture);y&&y.writes===u.aimWrites?s.set(c.fixture,y.aim):this.held.delete(c.fixture);continue}let p=i.node(c.node);if(!p)continue;let A=this.traces.get(c);A||this.traces.set(c,A=[null,null]);for(let y=0;y<2;y++)A[y]&&A[y].clip!==d&&A[y].clip!==h&&(A[y]=null);let m=this.trace(A,d,e,t,l,i),_=h?this.trace(A,h,e,t,l,i):null,E=this.direction(c,u,_?nh(_,m,Math.min(1,Math.max(0,f))):m,p,f,!!_);s.set(c.fixture,E),this.held.set(c.fixture,{aim:E,writes:u.aimWrites})}return s}trace(e,t,n,i,s,o){let r=e.find(l=>l?.clip===t)??null;if(!r||r.pending){let l=t.start+(t.mixIn>1e-6?bm:0),c=!t.follow&&n-l>bm*1.5?this.point(t,i+l,o,!0):null;c??=this.point(t,i+n,o);let u=c.missing>0;if(r)return r.pos=c.pos,r.pending=u,r.pos;r={clip:t,pos:c.pos,vel:[0,0,0],reset:!1,pending:u};let d=e.indexOf(null);return d>=0&&(e[d]=r),r.pos}if(r.reset){let l=this.point(t,i+n,o);r.pos=l.pos,r.vel=[0,0,0],r.reset=!l.complete}else if(t.follow){let l=this.point(t,i+n,o);r.reset=!l.complete,ui(r.pos,r.vel,l.pos,t.smooth,s)}return r.pos}point(e,t,n,i=!1){let s=e.points,o=[0,0,0],r=!0,l=0;if(s.length===1){let c=n.bone(s[0][0],s[0][1],t);if(!c&&i)return null;c?o=[c[0],c[1],c[2]]:l++}else if(s.length>1){let c=0,u=[0,0,0];for(let[d,h,f]of s){let p=n.bone(d,h,t);if(!p){if(i)return null;r=!1,l++;continue}c+=f;for(let A=0;A<3;A++)u[A]+=p[A]*f}if(c===0)return{pos:o,complete:r,missing:l};o=[u[0]/c,u[1]/c,u[2]/c]}return e.zeroHeight&&(o[1]=0),{pos:o,complete:r,missing:l}}direction(e,t,n,i,s,o){let r=[n[0]-i.pos[0],n[1]-i.pos[1],n[2]-i.pos[2]],l=Sl(r);r=l>1e-5?[r[0]/l,r[1]/l,r[2]/l]:[0,0,0];let c=Qt(Fi(i.rot),r);s<TE&&!o&&(c=wE(this.currentDirection(e,t),c,s));let u=Math.atan2(c[0],c[2])*-Tl,d=Math.atan2(Math.hypot(c[0],c[2]),-c[1])*Tl;return[u,d]}currentDirection(e,t){if(e.cache||!t.j.pan||!t.j.tilt)return Cm(-t.s.tilt,-t.s.pan);let n=Mm(Tm(t.s.pan,t.j.pan[1]))[1],i=Mm(Tm(t.s.tilt,t.j.tilt[1]))[0];return Cm(i,n)}};var So=77,hs=a=>Math.floor(a/100)*11+a%100-12,Cl=11920929e-14,To=a=>a>1?1:a>=0?a:0,Rm=a=>a%1,ih=a=>{let e=Math.round(a);return Math.abs(a%1)===.5&&e%2!==0?e-1:e},Im=a=>a*a*(3-2*a);function RE(a,e){let t=a.length;if(!t)return 0;if(e<=a[0][0])return a[0][1];if(e>=a[t-1][0])return a[t-1][1];let n=0;for(;n<t-2&&e>a[n+1][0];)n++;let[i,s,,o]=a[n],[r,l,c]=a[n+1],u=r-i;if(u<=0)return l;let d=(e-i)/u,h=d*d,f=h*d;return(2*f-3*h+1)*s+(f-2*h+d)*o*u+(f-h)*c*u+(-2*f+3*h)*l}var wl=class{v=new Float32Array(So);init=new Uint8Array(So);fx;initGetter;constructor(e,t){this.fx=e,this.initGetter=t}get(e){let t=hs(e);return this.init[t]||(this.v[t]=this.initGetter(e),this.init[t]=1),this.v[t]}set(e,t){let n=hs(e),i=this.fx.rMin[n],s=this.fx.rLen[n],o=Math.abs(s)<Cl?0:To((t-i)/s);this.v[n]=i+s*o,this.init[n]=1}reset(e){let t=hs(e);this.v[t]=this.initGetter(e),this.init[t]=1}flush(e){this.fx.apply(e,this.v[hs(e)],this)}},ah=class{j;prog;eff;fadeStart=new Map;changedThis=new Set;changedPrev=new Set;s;rMin=new Float32Array(So);rLen=new Float32Array(So);def=new Float32Array(So);frame=0;dt=0;aimWrites=0;constructor(e){this.j=e;for(let t=1;t<=6;t++)for(let n=1;n<=11;n++){let i=t*100+n,s=hs(i),o=this.range(i);this.rMin[s]=o[1],this.rLen[s]=o[2],this.def[s]=this.defaultValue(i)}this.prog=new wl(this,t=>this.def[hs(t)]),this.eff=new wl(this,t=>this.prog.get(t)),this.resetSetter()}range(e){return e>=301&&e<=303?[0,0,1]:this.j.ranges[e]??[0,0,0]}defaultValue(e){if(e>=301&&e<=303)return this.j.color[e-301];let t=this.j.ranges[e];return t?t[1]+t[0]*t[2]:0}rangedValue(e){let t=this.j.ranges[e];return t?t[1]+t[0]*t[2]:0}index(e,t,n){if(!e)return 0;let i=this.j.ranges[t]??[0,0,0],s=Math.abs(i[2])<Cl?0:To((n-i[1])/i[2]);return Math.max(0,Math.min(e-1,Math.floor(s*e)))}resetSetter(){let e=t=>this.defaultValue(t);this.s={pan:e(201),tilt:e(202),roll:e(203),r:e(301),g:e(302),b:e(303),dim:e(101),beamScale:[e(403),e(404),e(405),e(401),e(402)],goboScale:[e(403),e(404),e(405),e(401),e(602),e(603),e(604),e(605)],beamBaseMapFactor:this.j.beamBaseMapFactor,goboBaseMapFactor:e(606),strobeSwitch:e(502),strobeSpeed:e(503),fresnel:e(505),zoomAtten:e(506),rangeAtten:e(507),rootBoost:[e(509),e(510),e(511)],goboAlpha:e(607),goboSrcBlend:ih(e(609)),beamTexG1:this.index(this.j.tex.gobo1BeamTextures.length,"gobo1BeamBaseTexture",e(608)),beamTexG2:this.index(this.j.tex.beamTextures.length,"501",e(601)),goboTex1:this.index(this.j.tex.gobo1Textures.length,"608",e(608)),goboTex2:this.index(this.j.tex.goboTextures.length,"601",e(601)),rollAngle:0,rotateFrame:-1,beamTex:null,goboTex:null,last:[-1,-1,-1,-1]},this.lateUpdate()}prepare(){this.prog.init.fill(0),this.eff.init.fill(0);for(let e=1;e<=6;e++)for(let t=1;t<=11;t++)this.prog.reset(e*100+t);this.fadeStart.clear(),this.changedThis.clear(),this.changedPrev.clear()}apply(e,t,n){let i=this.s;switch(e){case 101:i.dim=t;break;case 201:i.pan=t,this.aimWrites++;break;case 202:i.tilt=t,this.aimWrites++;break;case 203:i.roll=t;break;case 301:i.r=t;break;case 302:i.g=t;break;case 303:i.b=t;break;case 401:{this.setBeamRange(n),this.setGoboZoom(n);let s=this.range(401),o=this.range(606),r=Math.abs(s[2])<Cl?0:To((t-s[1])/s[2]);i.goboBaseMapFactor=o[1]+o[2]*(1-r);break}case 402:case 403:case 404:case 405:this.setBeamRange(n);break;case 501:i.beamTexG2=this.index(this.j.tex.beamTextures.length,"501",t);break;case 502:i.strobeSwitch=t;break;case 503:i.strobeSpeed=t;break;case 504:i.rotateFrame!==this.frame&&(i.rollAngle+=this.dt*t*.3),i.rotateFrame=this.frame;break;case 505:i.fresnel=t;break;case 506:i.zoomAtten=t;break;case 507:i.rangeAtten=t;break;case 509:i.rootBoost[0]=t;break;case 510:i.rootBoost[1]=t;break;case 511:i.rootBoost[2]=t;break;case 601:i.goboTex2=this.index(this.j.tex.goboTextures.length,"601",t),i.beamTexG2=this.index(this.j.tex.beamTextures.length,"501",t);break;case 602:case 603:case 604:case 605:this.setGoboZoom(n);break;case 607:i.goboAlpha=t;break;case 608:i.goboTex1=this.index(this.j.tex.gobo1Textures.length,"608",t),i.beamTexG1=this.index(this.j.tex.gobo1BeamTextures.length,"gobo1BeamBaseTexture",t);break;case 609:i.goboSrcBlend=ih(t);break;default:break}}setBeamRange(e){this.s.beamScale=[e.get(403),e.get(404),e.get(405),e.get(401),e.get(402)]}setGoboZoom(e){this.s.goboScale=[e.get(403),e.get(404),e.get(405),e.get(401),e.get(602),e.get(603),e.get(604),e.get(605)]}lateUpdate(){let e=this.s,t=this.j.tex,n=(i,s,o)=>i.length?i[s]??null:o;e.beamTexG1!==e.last[0]&&(e.beamTex=n(t.gobo1BeamTextures,e.beamTexG1,e.beamTex)),e.beamTexG2!==e.last[1]&&(e.beamTex=n(t.beamTextures,e.beamTexG2,e.beamTex)),e.goboTex1!==e.last[2]&&(e.goboTex=n(t.gobo1Textures,e.goboTex1,e.goboTex)),e.goboTex2!==e.last[3]&&(e.goboTex=n(t.goboTextures,e.goboTex2,e.goboTex)),e.last=[e.beamTexG1,e.beamTexG2,e.goboTex1,e.goboTex2]}addProgrammerValue(e,t,n,i){let s,o=!1;i&&this.changedPrev.has(e)?(s=this.fadeStart.get(e)??0,o=!0):s=this.prog.get(e);let r=n>=0?Math.min(n,1):0,l=s+r*(t-s);this.prog.set(e,l),o&&this.setFadeStart(e,l)}addEffectValue(e,t,n){let i=this.eff.get(e)+(t-this.prog.get(e))*n;this.eff.set(e,i),this.setFadeStart(e,i)}setFadeStart(e,t){this.fadeStart.set(e,t),this.changedThis.add(e)}swapEffectChanges(){let e=this.changedPrev;this.changedPrev=this.changedThis,this.changedThis=e,this.changedThis.clear()}},Rl=class{def;pos;col;foc;ind;delays;cur;fadeIn=!0;constructor(e,t,n){this.def=n,this.pos=t[9]>0?e/t[9]:0,this.col=t[10]>0?e/t[10]:0,this.foc=t[11]>0?e/t[11]:0,this.ind=t[12].filter(i=>i[2]!==0).map(i=>[i[0],i[1],e/i[2]]),this.delays=t[13],this.cur=e,this.simple=!this.delays.length&&!this.ind.length&&!(this.pos>0)&&!(this.col>0)&&!(this.foc>0)}convert(e,t){return t===0||e===0?e:e-t/(this.cur/e)}ci=!1;simple;get(e,t){if(this.ci=!1,this.simple)return t===601||t===607||t===608?1:Math.min(this.def,1);let n=0;for(let s of this.delays)if(s[0]===e&&s[1]===t){if(this.cur<s[2])return 0;n=s[2];break}if(t===601||t===607||t===608)return 1;for(let s of this.ind)if(s[0]===e&&s[1]===t)return this.ci=!0,Math.min(this.convert(s[2],n),1);let i=this.pos;if(this.pos>0){if(t>=200&&t<300)return this.ci=!0,Math.min(this.convert(i,n),1);i=this.col}else if(i=this.col,!(i>0)&&!(this.foc>0))return Math.min(this.convert(this.def,n),1);return t>=300&&t<400&&i>0?(this.ci=!0,Math.min(this.convert(i,n),1)):t>=400&&t<500&&this.foc>0?(this.ci=!0,Math.min(this.convert(this.foc,n),1)):Math.min(this.convert(this.def,n),1)}static settleTime(e){let t=Math.max(e[9],e[10],e[11],0);for(let n of e[12])t=Math.max(t,n[2]);for(let n of e[13])t=Math.max(t,n[2]);return t}},sh=class{j;vFx=[];vP=[];vV=[];eFx=[];eD=[];lightOn=new Set;constructor(e,t){this.j=e;for(let[n,i]of Object.entries(e.values)){let s=t.get(+n);if(s)for(let[o,r]of i)this.vFx.push(s),this.vP.push(o),this.vV.push(r),o===101&&r>0&&this.lightOn.add(+n)}for(let[n,i]of Object.entries(e.effects)){let s=t.get(+n);if(s)for(let o of i)this.eFx.push(s),this.eD.push(o)}}},oh=class a{clips;cues;fixtures;constructor(e,t){this.clips=e.clips,this.cues=e.cues.map(i=>new sh(i,t));let n=new Set;for(let i of this.cues){for(let s of i.vFx)n.add(s);for(let s of i.eFx)n.add(s)}this.fixtures=[...n]}static weight(e,t){if(t<e[0]||t>e[1])return 0;let n=1;return e[4]>1e-6&&(n*=Im(Math.min(1,Math.max(0,(t-e[0])/e[4])))),e[5]>1e-6&&(n*=1-Im(Math.min(1,Math.max(0,(t-(e[1]-e[5]))/e[5])))),n}plays(e){let t=[];for(let n of this.clips){if(n[0]>e)break;let i=a.weight(n,e);if(!(i>.001))continue;let s=Math.max(0,Math.min(this.cues.length-1,n[6]-1)),o=n[8]+(e-n[0])*n[3]+n[2];t.push({cue:this.cues[s],time:o,speedScale:n[7],w:new Rl(o,n,i),prevLightOn:s>=1?this.cues[s-1].lightOn:null})}return t.length>=2&&(t[0].w.fadeIn=!1),t}steadyUntil(e){let t=1/0;for(let n of this.clips){if(n[0]>e){t=Math.min(t,n[0]);break}if(e>n[1])continue;if(a.weight(n,e)<1)return null;let i=n[8]+(e-n[0])*n[3]+n[2],s=Rl.settleTime(n);if(i<s)return null;t=Math.min(t,n[1],n[5]>1e-6?n[1]-n[5]:n[1])}return t}};function IE(a,e,t,n){let[,i,s,o,r,l,c,u,d,h,f]=e,p=t/60*o*n;p>=f&&f>0&&(p=f);let A=Rm(p);if(r===1)A=1-A;else if(r===2||r===3){let T=ih(p-A)%2===0;r===2?A=T?A:1-A:A=T?1-A:A}let m=A+u,_=Rm(m),E=1;d>=Cl&&(m<0&&(_+=1),E=To(_/d));let y=a[i]?.subforms[s],x=y?To(RE(y,E)):0;return h?l+(1-x)*(c-l):l+x*(c-l)}var ki=1/60,BE=1/15,DE=2,LE=4,Il=class{tracks;fixtures;forms;time=-1/0;frame=0;beamIntensity=0;goboIntensity=0;snapshots=[];constructor(e,t,n){this.tracks=e.tracks.map(i=>new oh(i,t)),this.fixtures=[...t.values()],this.forms=n}start(e){for(let t of this.fixtures)t.resetSetter(),t.prepare();this.time=e-ki,this.frame=0,this.snapshots=[],this.snapshot()}snapshot(){this.snapshots.push({time:this.time,frame:this.frame,beam:this.beamIntensity,gobo:this.goboIntensity,fx:this.fixtures.map(e=>({prog:e.prog.v.slice(),progInit:e.prog.init.slice(),eff:e.eff.v.slice(),effInit:e.eff.init.slice(),fadeStart:new Map(e.fadeStart),changedThis:new Set(e.changedThis),changedPrev:new Set(e.changedPrev),s:Bl(e.s)}))})}rewind(e){let t=this.snapshots[0];for(let n of this.snapshots)n.time<=e&&(t=n);this.snapshots=this.snapshots.filter(n=>n.time<=t.time),this.fixtures.forEach((n,i)=>{let s=t.fx[i];n.prog.v.set(s.prog),n.prog.init.set(s.progInit),n.eff.v.set(s.eff),n.eff.init.set(s.effInit),n.fadeStart=new Map(s.fadeStart),n.changedThis=new Set(s.changedThis),n.changedPrev=new Set(s.changedPrev),n.s=Bl(s.s)}),this.time=t.time,this.frame=t.frame,this.beamIntensity=t.beam,this.goboIntensity=t.gobo}processFrame(e,t){this.frame++;for(let n of this.fixtures)n.frame=this.frame,n.dt=t;for(let n of this.tracks){let i=n.plays(e);for(let s of n.fixtures)s.swapEffectChanges();this.playCues(i)}for(let n of this.fixtures)n.lateUpdate()}playCues(e){for(let i of e){let{vFx:s,vP:o,vV:r}=i.cue,l=i.w;for(let c=0;c<o.length;c++){let u=s[c],d=o[c],h=l.get(u.j.id,d),f=l.ci;h<1&&!f&&l.fadeIn&&d!==101&&!i.prevLightOn?.has(u.j.id)&&(h=1),u.addProgrammerValue(d,r[c],h,f)}}for(let i of e){let{vFx:s,vP:o}=i.cue;for(let r=0;r<o.length;r++)s[r].prog.flush(o[r])}for(let i of e){let{eFx:s,eD:o}=i.cue;for(let r=0;r<o.length;r++)s[r].eff.reset(o[r][0])}for(let i of e){let{eFx:s,eD:o}=i.cue;for(let r=0;r<o.length;r++){let l=s[r],c=o[r];l.addEffectValue(c[0],IE(this.forms,c,i.time,i.speedScale),i.w.get(l.j.id,c[0]))}}for(let i of e){let{eFx:s,eD:o}=i.cue;for(let r=0;r<o.length;r++)s[r].eff.flush(o[r][0])}let t=0,n=0;for(let i of e)t+=i.cue.j.beam*i.w.def,n+=i.cue.j.gobo*i.w.def;this.beamIntensity=t,this.goboIntensity=n}advance(e,t=1/0){for(;this.time+ki<=e+1e-9;){if(performance.now()>t)return!1;let n=this.snapshots[this.snapshots.length-1];this.time>=n.time+LE&&this.snapshot();let i=e-this.time,s=1/0;for(let r of this.tracks){let l=r.steadyUntil(this.time);if(l===null){s=-1;break}s=Math.min(s,l)}let o;s>this.time+ki*2?o=this.time+ki*Math.max(1,Math.floor((Math.min(e,s-ki*.5)-this.time)/ki)):o=this.time+(i>DE?BE:ki),this.processFrame(o,o-this.time),this.time=o}return!0}stop(){for(let e of this.tracks)for(let t of e.cues){for(let n=0;n<t.eD.length;n++)t.eFx[n].eff.reset(t.eD[n][0]);for(let n=0;n<t.eD.length;n++)t.eFx[n].eff.flush(t.eD[n][0])}for(let e of this.fixtures)e.lateUpdate();this.beamIntensity=0,this.goboIntensity=0}},Bl=a=>({...a,beamScale:[...a.beamScale],goboScale:[...a.goboScale],rootBoost:[...a.rootBoost],last:[...a.last]}),Dl=class{data;fixtures=new Map;beamIntensity=0;goboIntensity=0;version=0;ready=!1;budgetMs=12;segments;load;timelines=new Map;player=null;playerSeg=-1;endStates=new Map;endJob=null;local=0;lookAt=null;aims=new Map;constructor(e,t,n){this.data=e,this.segments=cl(t,i=>i in e.timelines,e.fallback),this.load=n;for(let i of e.fixtures)i.kind!=="other"&&this.fixtures.set(i.id,new ah(i))}segmentAt(e){let t=-1;for(let n=0;n<this.segments.length;n++)this.segments[n].start<=e&&(t=n);return t}timeline(e){let t=this.segments[e]?.timeline;if(!t)return null;let n=this.data.timelines[t];if(!n)return null;let i=this.timelines.get(t);if(i!=="loading"){if(i!==void 0)return i;this.timelines.set(t,"loading"),this.load(n).then(s=>this.timelines.set(t,s)).catch(()=>this.timelines.set(t,null))}}restore(e){for(let[t,n]of e){let i=this.fixtures.get(t);i&&(i.s=Bl(n))}}snapshot(){let e=new Map;for(let[t,n]of this.fixtures)e.set(t,Bl(n.s));return e}segmentEnd(e,t){return this.segments[e+1]?this.segments[e+1].start-this.segments[e].start:this.lastClipEnd(t)}defaults(){for(let e of this.fixtures.values())e.resetSetter();return this.snapshot()}carriedState(e,t){let n=e-1;for(;n>=0;n--){let o=this.timeline(n);if(o===void 0)return;if(o)break}if(n<0)return this.defaults();let i=this.endStates.get(n);if(i)return i;let s=this.timeline(n);if(!this.endJob||this.endJob.seg!==n){let o=new Il(s,this.fixtures,this.data.forms);o.start(0),this.endJob={seg:n,player:o},this.player=null,this.playerSeg=-1}if(this.endJob.player.advance(this.segmentEnd(n,s),t))return this.finishSegment(n,this.endJob.player)}finishSegment(e,t){t.stop();let n=this.snapshot();return this.endStates.set(e,n),this.endJob?.seg===e&&(this.endJob=null),n}lastClipEnd(e){let t=0;for(let n of e.tracks)for(let i of n.clips)t=Math.max(t,i[1]);return t}update(e){let t=this.segmentAt(e);if(this.ready=!1,t<0)return;let n=performance.now()+this.budgetMs;if(this.player&&this.playerSeg>=0&&this.playerSeg!==t&&!this.endStates.has(this.playerSeg)){let o=this.playerSeg,r=this.timeline(o);r&&this.segmentEnd(o,r)-this.player.time<1&&(this.player.advance(this.segmentEnd(o,r)),this.finishSegment(o,this.player))}let i=e-this.segments[t].start;this.local=i;let s=this.timeline(t);if(s!==void 0){if(!s){if(this.playerSeg!==t){let o=this.carriedState(t,n);if(!o)return;this.restore(o),this.player=null,this.playerSeg=t,this.beamIntensity=0,this.goboIntensity=0,this.version++}this.ready=!0;return}this.playerSeg!==t||!this.player?(this.endJob=null,this.player=new Il(s,this.fixtures,this.data.forms),this.player.start(0),this.playerSeg=t):i<this.player.time-1e-6&&this.player.rewind(i),this.player.time+ki<=i+1e-9?(this.ready=this.player.advance(i,n),this.version++):this.ready=!0,this.beamIntensity=this.player.beamIntensity,this.goboIntensity=this.player.goboIntensity}}aim(e){this.aims.clear();let t=this.ready&&this.player?this.timeline(this.playerSeg):null;return t?.lookAts?.length?(this.lookAt?.tracks!==t.lookAts&&(this.lookAt=new Ml(t.lookAts)),this.lookAt.aim(this.local,this.segments[this.playerSeg].start,this.fixtures,e,this.aims)):this.aims}};var di={0:zn,1:En,2:uo,3:oo,4:ho,5:Ti,6:ro,7:lo,8:co,9:fo,10:sa},Bm=[ft,mt,Ct],fs=3,Hi={front:4,double:5,back:6,alpha:7},Ll=a=>Math.round(Math.min(1,Math.max(0,a))*255)/255,Lm=`
const mat4 S = mat4(-1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0);
`,OE=`
${Lm}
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
}`,PE=`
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
}`,zE=`
varying vec3 vViewPos;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,FE=`
${Lm}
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
}`,UE=`
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = vec3(-w.x, w.y, w.z); // Unity world space
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,NE=`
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
}`,Mo=new Pe,Dm=new M;function rh(a,e,t){Mo.setFromAxisAngle(t,$t.degToRad(e)),a.quaternion.set(Mo.x,-Mo.y,-Mo.z,Mo.w)}var Ol=class{constructor(e,t,n,i){this.engine=e;this.textureBase=n;this.onLoad=i;let s=this.byPid;t.traverse(c=>{typeof c.userData.pid=="number"&&s.set(c.userData.pid,c)});for(let c of e.fixtures.values()){let u=c.j,d={fx:c},h=p=>p===void 0?void 0:s.get(p),f=p=>{let A=h(p);return A&&A.isMesh?A:void 0};for(let p of["pan","tilt"]){let A=u[p],m=h(A?.[0]);A&&m&&(d[p]={node:m,axis:new M(A[1][0],A[1][1],A[1][2]).normalize()})}if(d.beamNode=h(u.beam),d.goboNode=h(u.gobo),d.goboNode&&(d.goboRest=d.goboNode.position.clone()),u.kind==="beam"){let p=f(u.beamRenderer);p&&u.beamMaterial&&(d.beam={mesh:p,mat:this.beamMaterial(u,u.beamMaterial)});let A=f(u.goboRenderer);A&&u.goboMaterial&&(d.gobo={mesh:A,mat:this.decalMaterial(u.goboMaterial)},this.hasDecals=!0)}else if(u.kind==="color"){let p=f(u.beamRenderer);p&&u.beamMaterial&&(d.color={mesh:p,mat:this.densyokuMaterial(u.beamMaterial)})}for(let p of[d.beam,d.gobo,d.color])p&&(p.mesh.material=p.mat,p.mesh.visible=!1,p.mesh.layers.set(fs),p.mesh.frustumCulled=!1);(d.pan||d.tilt||d.beam||d.gobo||d.color)&&this.bound.push(d)}let o=new Set(e.data.ignoreDecal?.pids??[]),r=new Set(e.data.ignoreDecal?.paths??[]),l=new Set;t.traverse(c=>{if(o.has(c.userData.pid)||r.has(c.userData.renderer)){l.add(c);for(let u of c.children)u.userData.pid===void 0&&l.add(u)}}),t.traverse(c=>{let u=c;if(!u.isMesh||l.has(c)||c.layers.isEnabled(fs))return;let d=Array.isArray(u.material)?u.material:[u.material];if(!d.some(h=>h.transparent||!h.visible))if(u.renderOrder=-2,this.receivers.add(c),d.some(h=>this.alphaTested(h)))c.layers.enable(Hi.alpha),this.alphaReceivers.push(u);else{let h=d[0].side;c.layers.enable(h===ft?Hi.double:h===mt?Hi.back:Hi.front)}});for(let c of this.bound){if(!c.gobo)continue;let u=c.gobo.mat;u.transparent=!1,c.gobo.mesh.renderOrder=-1,u.depthTest=!0,u.depthFunc=oa}}bound=[];textures=new Map;loader=new yn;shared={uTime:{value:0},global_BeamIntensity:{value:0},global_GoboIntensity:{value:0},uDepth:{value:null},uViewport:{value:new ce(0,0,1,1)},uNearFar:{value:new fe(.05,200)},uInvView:{value:new pe}};depthTarget=null;depthMaterials=new Map;sideDepth=[Ct,ft,mt].map(e=>new bt({colorWrite:!1,side:e}));alphaReceivers=[];depthKey=null;white=(()=>{let e=new Nt(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e})();hasDecals=!1;receivers=new Set;stats={beams:0,pools:0,colors:0};depthPasses=0;byPid=new Map;nodePoses=new Map;replaceReceivers(e,t){let n=new Set(t),i=this.alphaReceivers.length;this.alphaReceivers=this.alphaReceivers.filter(s=>!n.has(s)),this.alphaReceivers.length<i&&this.alphaReceivers.push(e),this.depthKey=null}get layer(){return fs}texture(e){if(!e)return null;let t=this.textures.get(e);if(!t){let n=this.engine.data.textures[e];if(!n)return null;t=this.loader.load(`${this.textureBase}/${n}`,()=>this.onLoad?.()),t.flipY=!1,t.colorSpace=Je,t.wrapS=t.wrapT=hn,this.textures.set(e,t)}return t}st(e,t){let n=e.textures[t];return n?new ce(n[1],n[2],n[3],n[4]):new ce(1,1,0,0)}beamMaterial(e,t){let n=t.floats,i=t.colors;return new Qe({name:"dmx-beam",vertexShader:OE,fragmentShader:PE,uniforms:{_BaseMap:{value:this.texture(t.textures._BaseMap?.[0])},_BaseMap_ST:{value:this.st(t,"_BaseMap")},_AddMap:{value:this.texture(t.textures._AddMap?.[0])??new Nt(new Uint8Array([0,0,0,0]),1,1)},_AddMap_ST:{value:this.st(t,"_AddMap")},_AddMapScroll:{value:new ce(...i._AddMapScroll??[0,0,0,0])},_BaseColor:{value:new ce(1,1,1,0)},_BaseMapFactor:{value:e.beamBaseMapFactor},_BaseScroll:{value:0},_SourceDiameter:{value:n._SourceDiameter??.2},_Zoom:{value:n._Zoom??10},_FresnelPower:{value:n._FresnelPower??1},_ExponentialAttenuation:{value:e.expAtten},_RangeAttenPower:{value:n._RangeAttenPower??1},_ZoomAttenPower:{value:n._ZoomAttenPower??2},_RootBoostRange:{value:n._RootBoostRange??.1},_RootBoostAttenPower:{value:n._RootBoostAttenPower??2},_RootBoostPower:{value:n._RootBoostPower??2},uTime:this.shared.uTime,global_BeamIntensity:this.shared.global_BeamIntensity},transparent:!0,depthWrite:!1,depthTest:!0,side:Bm[n._CullMode??0]??ft,blending:Oi,blendSrc:di[n._BlendSrc??4],blendDst:di[n._BlendDst??1],blendSrcAlpha:di[n._BlendSrc??4],blendDstAlpha:di[n._BlendDst??1]})}decalMaterial(e){let t=e.floats,n=e.colors;return new Qe({name:"dmx-decal",vertexShader:zE,fragmentShader:FE,uniforms:{uWorldToObject:{value:new pe},_MainTex:{value:this.texture(e.textures._MainTex?.[0])},_MainTex_ST:{value:this.st(e,"_MainTex")},_BaseMapFactor:{value:t._BaseMapFactor??1},_BaseScroll:{value:0},_SourceDiameter:{value:t._SourceDiameter??.2},_GoboMin:{value:t._GoboMin??0},_GoboMax:{value:t._GoboMax??17},_LightRange:{value:t._LightRange??17},_NearAtten:{value:t._NearAtten??.4},_Color:{value:new ce(1,1,1,0)},_AlphaRemap:{value:new fe(...(n._AlphaRemap??[1,0]).slice(0,2))},_MulAlphaToRGB:{value:t._MulAlphaToRGB??1},_AlphaCoefficient:{value:t._AlphaCoefficient??1},_SrcBlend:{value:t._SrcBlend??1},_DstBlend:{value:t._DstBlend??1},global_GoboIntensity:this.shared.global_GoboIntensity,uDepth:this.shared.uDepth,uViewport:this.shared.uViewport,uNearFar:this.shared.uNearFar,uInvView:this.shared.uInvView},transparent:!0,depthWrite:!1,depthTest:!1,side:Bm[t._Cull??1]??mt,blending:Oi,blendSrc:di[t._SrcBlend??1],blendDst:di[t._DstBlend??1],blendSrcAlpha:di[t._SrcBlend??1],blendDstAlpha:di[t._DstBlend??1]})}densyokuMaterial(e){let t=e.floats,n=(e.shader??"").includes("Sphere"),i=Object.entries(e.textures).find(([s])=>s.startsWith("_Texture2DAsset"))?.[1][0];return new Qe({name:"dmx-densyoku",vertexShader:UE,fragmentShader:NE,defines:n?{SPHERE:""}:{},uniforms:{_Texture2D:{value:this.texture(e.textures._Texture2D?.[0])},uNoise:{value:this.texture(i)},_Intensity:{value:t._Intensity??1},_BaseColor:{value:new ce(1,1,1,0)},uTime:this.shared.uTime},transparent:!0,depthWrite:!1,side:n?ft:Ct,blending:Oi,blendSrc:Ti,blendDst:En})}pools=!0;freeUnusedDepth(){this.pools||!this.depthTarget||(this.depthTarget.dispose(),this.depthTarget=null,this.depthKey=null)}hide(){this.freeUnusedDepth();for(let e of this.bound)for(let t of[e.beam,e.gobo,e.color])t&&(t.mesh.visible=!1);this.stats={beams:0,pools:0,colors:0}}nodePose(e){let t=this.nodePoses.get(e);if(t===void 0){let n=this.byPid.get(e);if(t=null,n){let i=n.getWorldPosition(new M),s=n.getWorldQuaternion(new Pe);t={pos:[-i.x,i.y,i.z],rot:[s.x,-s.y,-s.z,s.w]}}this.nodePoses.set(e,t)}return t}update(e,t){if(this.freeUnusedDepth(),this.shared.uTime.value=e,this.shared.global_BeamIntensity.value=this.engine.beamIntensity,this.shared.global_GoboIntensity.value=this.engine.goboIntensity,!this.engine.ready){this.hide();return}let n={beams:0,pools:0,colors:0};for(let i of this.bound){let s=i.fx.s,o=i.fx.j,r=t?.get(o.id),l=r?r[0]:s.pan,c=r?r[1]:s.tilt;i.pan&&rh(i.pan.node,l,i.pan.axis),i.tilt&&(i.tilt.node===i.pan?.node?(Dm.copy(i.tilt.axis).applyQuaternion(new Pe(i.tilt.node.quaternion.x,-i.tilt.node.quaternion.y,-i.tilt.node.quaternion.z,i.tilt.node.quaternion.w)),rh(i.tilt.node,c,Dm.normalize())):rh(i.tilt.node,c,i.tilt.axis));let u=s.dim;if(u>o.minimumDim&&s.strobeSwitch!==0){let x=1+Math.min(Math.max(s.strobeSwitch,0),1)*(Math.cos(e*s.strobeSpeed*Math.PI*12)*.5+.5-1);u*=x>.9?x:0}let d=o.minimumDim<u,h=[Ll(s.r),Ll(s.g),Ll(s.b),Ll(u)],[f,p,A,m,_]=s.beamScale,y=2*Math.tan($t.degToRad(m*.5))*_+f;if(i.beamNode&&i.beamNode.scale.set(y*p,_,y*A),i.beam){let x=i.beam.mat.uniforms;i.beam.mesh.visible=d||!!o.alwaysShowBeam,i.beam.mesh.visible&&n.beams++,x._BaseColor.value.set(h[0],h[1],h[2],h[3]),x._SourceDiameter.value=f/y,x._Zoom.value=m,x._BaseMapFactor.value=s.beamBaseMapFactor,x._BaseScroll.value=s.rollAngle,x._FresnelPower.value=s.fresnel,x._ZoomAttenPower.value=s.zoomAtten,x._RangeAttenPower.value=s.rangeAtten,x._RootBoostPower.value=s.rootBoost[0],x._RootBoostRange.value=s.rootBoost[1],x._RootBoostAttenPower.value=s.rootBoost[2],x._BaseMap.value=this.texture(s.beamTex)??this.white}if(i.goboNode||i.gobo){let[x,I,T,w,B,S,g]=s.goboScale,R=Math.tan($t.degToRad(w*.5)),U=g-S,F=2*R*S+x,L=2*R*U+F,V=(1+B)*L;if(i.goboNode&&(i.goboNode.scale.set(Math.max(1e-4,V*I),Math.max(1e-4,U),Math.max(1e-4,V*T)),i.goboNode.position.set(i.goboRest.x,-S,i.goboRest.z)),i.gobo){let k=i.gobo.mat.uniforms;i.gobo.mesh.visible=this.pools&&d&&s.goboAlpha>0&&s.goboSrcBlend!==0,i.gobo.mesh.visible&&n.pools++,k._Color.value.set(h[0],h[1],h[2],h[3]),k._SourceDiameter.value=F/L,k._GoboMin.value=S,k._GoboMax.value=g,k._BaseMapFactor.value=s.goboBaseMapFactor,k._BaseScroll.value=-s.rollAngle,k._AlphaCoefficient.value=s.goboAlpha,k._SrcBlend.value=s.goboSrcBlend;let X=di[s.goboSrcBlend];X!==void 0&&i.gobo.mat.blendSrc!==X&&(i.gobo.mat.blendSrc=X,i.gobo.mat.blendSrcAlpha=X),k._MainTex.value=this.texture(s.goboTex)??this.white}}i.color&&(i.color.mesh.visible=d,d&&n.colors++,i.color.mat.uniforms._BaseColor.value.set(h[0],h[1],h[2],h[3]))}this.stats=n}beforeRender(e,t,n,i){if(!this.hasDecals||!this.bound.some(p=>p.gobo?.mesh.visible))return;let s=e.getPixelRatio(),o=Math.max(1,Math.floor(i.z*s)),r=Math.max(1,Math.floor(i.w*s)),l=this.depthTarget;(!l||l.width!==o||l.height!==r)&&(l?.dispose(),l=new qt(o,r,{depthTexture:new ts(o,r),depthBuffer:!0}),l.depthTexture.type=Nn,this.depthTarget=l);let c=n,u=this.depthKey??(this.depthKey=new Float64Array(34)),d=c.matrixWorld.elements,h=c.projectionMatrix.elements,f=u[32]===o&&u[33]===r;for(let p=0;p<16&&f;p++)f=u[p]===d[p]&&u[16+p]===h[p];f||(u.set(d,0),u.set(h,16),u[32]=o,u[33]=r,this.drawDepth(e,t,c,l)),this.shared.uDepth.value=l.depthTexture,this.shared.uViewport.value.set(Math.floor(i.x*s),Math.floor(i.y*s),o,r),this.shared.uNearFar.value.set(c.near,c.far),this.shared.uInvView.value.copy(c.matrixWorld);for(let p of this.bound)p.gobo?.mesh.visible&&p.gobo.mat.uniforms.uWorldToObject.value.copy(p.gobo.mesh.matrixWorld).invert()}drawDepth(e,t,n,i){this.depthPasses++;let s=e.getRenderTarget(),o=n.layers.mask,r=t.background,l=t.overrideMaterial,c=e.autoClear;if(t.background=null,e.setRenderTarget(i),e.clear(!0,!0,!1),e.autoClear=!1,[Hi.front,Hi.double,Hi.back].forEach((d,h)=>{n.layers.set(d),t.overrideMaterial=this.sideDepth[h],e.render(t,n)}),this.alphaReceivers.length){t.overrideMaterial=null;let d=this.alphaReceivers.map(h=>h.material);for(let h of this.alphaReceivers)h.material=Array.isArray(h.material)?h.material.map(f=>this.depthMaterial(f)):this.depthMaterial(h.material);n.layers.set(Hi.alpha),e.render(t,n),this.alphaReceivers.forEach((h,f)=>h.material=d[f])}e.autoClear=c,e.setRenderTarget(s),t.overrideMaterial=l,t.background=r,n.layers.mask=o}alphaTested(e){let t=e;return t.isShaderMaterial&&t.userData.lightbake?(t.uniforms.uAlphaTest?.value??0)>0:(e.alphaTest??0)>0}depthMaterial(e){let t=this.depthMaterials.get(e);if(t)return t;let n=null,i=0,s=e;if(s.isShaderMaterial&&s.userData.lightbake){if(i=s.uniforms.uAlphaTest?.value??0,i>0){n=s.uniforms.uBase?.value??null;let o=s.uniforms.uRepeat?.value;n&&o&&(o.x!==1||o.y!==1||o.z!==0||o.w!==0)&&(n=n.clone(),n.repeat.set(o.x,o.y),n.offset.set(o.z,o.w),n.needsUpdate=!0)}}else{let o=e;i=o.alphaTest??0,i>0&&(n=o.map??null)}return t=new bt({colorWrite:!1,side:e.side,map:i>0?n:null,alphaTest:n?i:0}),this.depthMaterials.set(e,t),t}dispose(){this.depthTarget?.dispose();for(let e of this.depthMaterials.values())e.dispose();for(let e of this.sideDepth)e.dispose();for(let e of this.textures.values())e.dispose()}};var Om=new pe,Pm=new pe,lh=class extends Sr{constructor(t,n){let i=[...new Set(t.map(l=>l.geometry))],s=0,o=0;for(let l of i)s+=l.attributes.position.count,o+=l.index?.count??0;super(t.length,s,o,n);this.sources=t;this.seen=new Float64Array(t.length*16).fill(NaN),this.shown=t.map(()=>!0);let r=new Map(i.map(l=>[l,this.addGeometry(l)]));for(let l of t)this.addInstance(r.get(l.geometry));this.frustumCulled=!1}seen;shown;sync(){Pm.copy(this.matrixWorld).invert();let t=this.seen;this.sources.forEach((n,i)=>{let s=zm(n,this.parent);s!==this.shown[i]&&this.setVisibleAt(i,this.shown[i]=s);let o=Om.multiplyMatrices(Pm,n.matrixWorld).elements,r=!0;for(let l=0;l<16&&r;l++)r=t[i*16+l]===o[l];r||(t.set(o,i*16),this.setMatrixAt(i,Om))})}onBeforeRender(t,n,i,s,o,r){this.sync(),super.onBeforeRender(t,n,i,s,o,r)}};function kE(a){let e=Object.entries(a.attributes).map(([t,n])=>{let i=n.array??n.data.array;return`${t}:${n.itemSize}:${n.normalized}:${i.constructor.name}`}).sort();return`${a.index?"i":"n"}|${e.join(",")}`}function zm(a,e){for(let t=a;t&&t!==e;t=t.parent)if(!t.visible)return!1;return!0}function Fm(a,e,t){a.updateMatrixWorld(!0);let n=new Map,i=l=>n.get(l)??(n.set(l,n.size),n.size-1),s=new Map;for(let l of e){let c=l.material;if(Array.isArray(c)||!c.visible||c.transparent||c.userData.glass||t.driven.has(c)||l.isSkinnedMesh||l.isInstancedMesh||Object.keys(l.geometry.morphAttributes).length||l.geometry.groups.length>1||l.layers.isEnabled(t.skipLayer)||!zm(l,a))continue;let u=t.sourceOf(c);if(!u)continue;let d=l.matrixWorld.determinant()<0,h=[i(u),l.renderOrder,l.layers.mask,d,kE(l.geometry)].join("|"),f=s.get(h);f||s.set(h,f=[]),f.push(l)}let o=new Set([...s.values()].filter(l=>l.length>1).flat()),r=new Set(e.filter(l=>!o.has(l)).map(l=>l.geometry));for(let l of s.values()){if(l.length<2)continue;let c=l[0],u=new lh(l,c.material);u.name=`batch:${c.material.name}`,u.renderOrder=c.renderOrder,u.layers.mask=c.layers.mask,c.matrixWorld.determinant()<0&&(u.scale.x=-1),a.add(u),u.updateMatrixWorld(),u.sync();for(let d of l)d.layers.disableAll(),r.has(d.geometry)||d.geometry.dispose();t.onBatch?.(u,l)}}async function Pl(a,e){let t=a.userData?.unity,n=a.map??null,i=t?.textures?._BaseMap??t?.textures?._MainTex;!n&&i&&(n=await e.getDependency("texture",i.index).catch(()=>null),n&&(n.colorSpace=Ke));let[s,o]=i?.scale??[1,1],[r,l]=i?.offset??[0,0];n&&(s!==1||o!==1||r!==0||l!==0)&&(n=n.clone(),n.repeat.set(s,o),n.offset.set(r,1-o-l),n.needsUpdate=!0);let c=t?.floats??{},u=t?.shader??"",d=t?.colors?._BaseColor??t?.colors?._Color,h=new bt({map:n,side:ft});return d&&h.color.setRGB(d[0],d[1],d[2],Ke),(c._Surface===1||/Transparent(?! Cutout)|Particles/.test(u))&&(h.transparent=!0,h.depthWrite=!1,h.opacity=d?.[3]??1,u.includes("Additive")&&(h.blending=Si)),(c._AlphaClip===1||u.includes("Cutout"))&&(h.alphaTest=c._Cutoff??.5),h}var HE=["Hips","LeftUpperLeg","RightUpperLeg","LeftLowerLeg","RightLowerLeg","LeftFoot","RightFoot","Spine","Chest","Neck","Head","LeftShoulder","RightShoulder","LeftUpperArm","RightUpperArm","LeftLowerArm","RightLowerArm","LeftHand","RightHand","LeftToes","RightToes","LeftEye","RightEye","Jaw","LeftThumbProximal","LeftThumbIntermediate","LeftThumbDistal","LeftIndexProximal","LeftIndexIntermediate","LeftIndexDistal","LeftMiddleProximal","LeftMiddleIntermediate","LeftMiddleDistal","LeftRingProximal","LeftRingIntermediate","LeftRingDistal","LeftLittleProximal","LeftLittleIntermediate","LeftLittleDistal","RightThumbProximal","RightThumbIntermediate","RightThumbDistal","RightIndexProximal","RightIndexIntermediate","RightIndexDistal","RightMiddleProximal","RightMiddleIntermediate","RightMiddleDistal","RightRingProximal","RightRingIntermediate","RightRingDistal","RightLittleProximal","RightLittleIntermediate","RightLittleDistal","UpperChest"];function zl(a){return HE[a]??null}function Um(a,e){let t=[];for(let n of a??[]){if(e<n.from||n.until!==null&&e>=n.until)continue;let i=!1;for(let[s,o]of n.visible){if(s>e)break;i=o!==0}i&&t.push(n)}return t}var Nm=a=>`3d_item_${String(a).padStart(9,"0")}`,QE=/^(MELPOT\/Toon\/|Character\/)/;async function km(a){let e=a.scene,t=s=>a.parser.getDependency("texture",s),n=[];e.traverse(s=>{let o=s,r=o.isMesh?o.material:null,l=r&&!Array.isArray(r)?r.userData?.unity?.shader:void 0;l&&!QE.test(l)&&n.push(o)});let i=await Promise.all(n.map(s=>Pl(s.material,a.parser)));return yl(e)&&await El(e,t),n.forEach((s,o)=>{s.material=i[o],s.visible=s.userData.active!==!1&&s.userData.rendererEnabled!==!1}),e}var ch=/^unity_builtin_extra:10752$/,Hm=a=>`3d_prop_${String(a).padStart(3,"0")}`;function Fl(a,e){let t=null;for(let[n,i]of a){if(n>e)break;t=i}return t}function VE(a,e){return{visible:e>=a.from&&(a.until===null||e<a.until)&&(Fl(a.visible,e)??1)!==0,position:Fl(a.position,e),rotation:Fl(a.rotation,e)}}var Ul=class a{constructor(e,t,n){this.assetBase=t;this.invalidate=n;let i=[];e.updateMatrixWorld(!0),e.traverse(s=>{let o=s;if(o.isMesh&&/screen/i.test(o.name)){o.geometry.computeBoundingBox();let r=o.geometry.boundingBox.getCenter(new M);i.push({mesh:o,x:o.localToWorld(r).x})}}),i.sort((s,o)=>o.x-s.x);for(let s of i)this.screens.push({mesh:s.mesh,own:s.mesh.material,name:""})}screens=[];shown="";static cache=new Map;get count(){return this.screens.length}show(e){if(e===this.shown)return;this.shown=e;let t=e?e.split(","):[];this.screens.forEach((n,i)=>{let s=t[i]??"";if(s===n.name)return;if(n.name=s,!s){n.mesh.material=n.own;return}let o=s.replace(/\.[^.]+$/,""),r=n.own.side,l=`${o}|${r}`,c=a.cache.get(l);c||(c=new yn().loadAsync(`${this.assetBase}/tv/${o}.webp`).then(u=>(u.colorSpace=Ke,u.flipY=!1,new bt({map:u,side:r}))).catch(()=>null),a.cache.set(l,c)),c.then(u=>{n.name===s&&(n.mesh.material=u??n.own,this.invalidate())})})}};function Qm(a,e){return Fl(a.images??[],e)??""}function Vm(a,e,t,n){let i=VE(t,n);return i.position?a.position.fromArray(Sn(i.position)):a.position.copy(e.position),i.rotation?a.quaternion.fromArray(go(i.rotation)):a.quaternion.copy(e.quaternion),i.visible}async function Gm(a){let e=n=>a.parser.getDependency("texture",n),t=[];return a.scene.traverse(n=>{n.isMesh&&t.push(n)}),await Promise.all(t.map(async n=>{let i=n.material,s=i.userData?.unity;if(s?.shader===Wd){let o=s.textures??{},r=o._BaseMap;n.material=await _l(i.name,{floats:s.floats??{},colors:s.colors??{},textures:Object.fromEntries(Object.entries(o).map(([l,c])=>[l,c.index]))},e,r?[r.scale[0],r.scale[1],r.offset[0],r.offset[1]]:[1,1,0,0])}else{let o=n.material=await Pl(i,a.parser);ch.test(s?.shader??"")&&o.color.setRGB(1,1,1)}n.userData.rendererEnabled===!1&&(n.visible=!1)})),a.scene.traverse(n=>{n.userData.active===!1&&(n.visible=!1)}),a.scene}var Nl=3,GE=.001,Co={color:[.21568628,.21568628,.35294119],scale:.015,cutoff:.25,clamp:1.6,darkness:.5},WE=`
varying vec2 vXZ;
void main() {
  vXZ = position.xz; // the flat quad's own space: metres from the hips, unaffected by the mirror
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,XE=`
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
}`,kl=class{mesh;uniforms;constructor(){this.uniforms={uPoints:{value:[new fe,new fe,new fe]},uColor:{value:new M(...Co.color)},uScale:{value:Co.scale*Nl*Nl},uCutoff:{value:Co.cutoff},uClamp:{value:Co.clamp},uDarkness:{value:Co.darkness}};let e=new wi(Nl,Nl).rotateX(-Math.PI/2),t=new Qe({vertexShader:WE,fragmentShader:XE,uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!0,side:ft});this.mesh=new lt(e,t),this.mesh.name="footShadow",this.mesh.renderOrder=90,this.mesh.frustumCulled=!1,this.mesh.visible=!1}place(e,t,n,i,s,o){this.mesh.position.set(e.x,o+GE,e.z);let[r,l,c]=this.uniforms.uPoints.value;r.set(0,0),l.set((t.x+n.x)/2-e.x,(t.z+n.z)/2-e.z),c.set((i.x+s.x)/2-e.x,(i.z+s.z)/2-e.z)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function Wm(a,e){let t=!0;for(let[n,i]of a??[]){if(n>e)break;t=i!==0}return t}function xa([a,e,t]){let[n,i,s]=[a,e,t].map(f=>f*Math.PI/360),[o,r,l,c,u,d]=[Math.sin(n),Math.cos(n),Math.sin(i),Math.cos(i),Math.sin(s),Math.cos(s)],h=[c*o,l*r,-l*o,c*r];return[h[0]*d+h[1]*u,h[1]*d-h[0]*u,h[3]*u+h[2]*d,h[3]*d-h[2]*u]}function wo(a,e){let t=0,n=a.length-1,i=-1;for(;t<=n;){let s=t+n>>1;a[s][0]<=e?(i=s,t=s+1):n=s-1}return i}function Xm(a,e){let t=wo(a.switch,e);return t<0?null:[a.switch[t][1],a.switch[t][2]]}function Km(a,e,t){let n=wo(a.switch,t);if(n<0)return null;let[,i,s]=a.switch[n];if(i===1){let o=e.find(r=>r.index===s);return o?{position:o.position,rotation:xa(o.euler),fov:o.fov}:null}if(i===4){let o=wo(a.cameraman,t);if(o<0)return null;let r=a.cameraman[o];return{position:[r[1],r[2],r[3]],rotation:[r[4],r[5],r[6],r[7]],fov:r[8]}}if(i===3){let o=wo(a.virtual,t);if(o<0)return null;let r=a.virtual[o],l=a.virtual[o+1]??r,c=l!==r&&l[0]-r[0]<.2?(t-r[0])/(l[0]-r[0]):0,u=wo(a.virtualFov,t);return{position:[r[1]+(l[1]-r[1])*c,r[2]+(l[2]-r[2])*c,r[3]+(l[3]-r[3])*c],rotation:Zr([r[4],r[5],r[6],r[7]],[l[4],l[5],l[6],l[7]],c),fov:u>=0?a.virtualFov[u][1]:40}}return null}var Vi=180/Math.PI,_s=.02,Rt={distance:5,followSpeed:.25,rotationRange:[60,180],boundSize:1,boundSizeRange:[.1,3],zoomAmountMultiplier:2,moveRadiusLimit:2,rotateAngleLimit:90,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:5e-4,nonTrace:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781}},Hl={min:[-5,-10],max:[5,10]},KE=[0,1,0,0],Ql=new an(0,0,0,"YXZ"),qE=new Pe,ps=(a,e,t)=>xa([a,e,t]);function YE(a){return Ql.setFromQuaternion(qE.set(a[0],a[1],a[2],a[3]),"YXZ"),[Ql.x*Vi,Ql.y*Vi,Ql.z*Vi]}var dh=(a,e)=>[a[0]-e[0],a[1]-e[1],a[2]-e[2]],ga=(a,e)=>[a[0]+e[0],a[1]+e[1],a[2]+e[2]],Vl=a=>Math.hypot(a[0],a[1],a[2]),uh=(a,e,t)=>Math.min(t,Math.max(e,a));function qm(a,e){let t=a[3]<0?-1:1,n=[a[0]*t*e,a[1]*t*e,a[2]*t*e,1-e+a[3]*t*e],i=Math.hypot(n[0],n[1],n[2],n[3])||1;return[n[0]/i,n[1]/i,n[2]/i,n[3]/i]}var JE=a=>2*Math.acos(Math.min(1,Math.abs(a[3])))*Vi;function Ym(a){if(!a)return!1;let e=a.hips;return e[0]>Hl.min[0]&&e[0]<Hl.max[0]&&e[2]>Hl.min[1]&&e[2]<Hl.max[1]}var Gl=class{boundSize=Rt.boundSize;gapRot=[0,0,0,1];gapVec=[0,0,0];f=[0,0];fVel=[0,0];fp=[0,0,0];fpVel=[0,0,0];camPos=[0,0,0];localRot=[0,0,0,1];tracing=!1;acc=0;lastT=NaN;reset(){this.tracing=!1,this.boundSize=Rt.boundSize,this.gapRot=[0,0,0,1],this.gapVec=[0,0,0],this.localRot=[0,0,0,1],this.lastT=NaN}worldRot(){return Lt(KE,this.localRot)}angles(e){let t=Qt(this.gapRot,Qt(Fi(this.worldRot()),dh(e,this.camPos))),n=uh(Math.atan2(t[1],t[2])*Vi,-Rt.rotationRange[0]/2,Rt.rotationRange[0]/2),i=uh(Math.atan2(t[0],t[2])*Vi,-Rt.rotationRange[1]/2,Rt.rotationRange[1]/2);return[this.f[0]+th(this.f[0],n),this.f[1]+th(this.f[1],i)]}snap(e,t){t&&(this.gapRot=[0,0,0,1],this.gapVec=[0,0,0]),this.localRot=[0,0,0,1],this.f=[0,0],this.camPos=ga(ga(e,this.gapVec),[0,0,Rt.distance]),this.fp=[...e],this.fpVel=[0,0,0];let n=this.angles(e);this.localRot=Lt(this.gapRot,ps(-n[0],n[1],0)),this.f=[...n],this.fVel=[0,0]}follow(e,t){let n=this.angles(e);for(let i of[0,1]){let s=[this.f[i]],o=[this.fVel[i]];ui(s,o,[n[i]],Rt.followSpeed,t),this.f[i]=s[0],this.fVel[i]=o[0]}this.localRot=Lt(this.gapRot,ps(-this.f[0],this.f[1],0)),ui(this.fp,this.fpVel,e,Rt.followSpeed,t),this.camPos=ga(ga(this.fp,this.gapVec),[0,0,Rt.distance])}get settling(){return this.tracing&&Math.hypot(this.fVel[0],this.fVel[1])+Vl(this.fpVel)>.001}step(e,t,n=0){let i=Rt.nonTrace;if(!Ym(e))return this.tracing=!1,this.lastT=t,{position:i.position,rotation:ps(...i.euler),fov:i.fov};let s=t===this.lastT?Math.min(n,.1):t-this.lastT;if(this.lastT=t,!this.tracing||!(s>=0&&s<.5))this.acc=0,this.snap(e.head,!this.tracing),this.tracing=!0;else for(this.acc+=s;this.acc>=_s;this.acc-=_s)this.follow(e.head,_s);let o=Math.atan2(this.boundSize,Vl(dh(e.head,this.camPos)))*Vi*Rt.zoomAmountMultiplier;return{position:[...this.camPos],rotation:this.worldRot(),fov:o}}pan(e,t){let n=qm(ps(-t,e,0),Rt.panSensitivity),[i,s]=YE(Lt(n,this.gapRot)),o=ps(i,s,0),r=JE(o);r>Rt.rotateAngleLimit&&(o=qm(o,Rt.rotateAngleLimit/r)),this.gapRot=o}track(e,t){let n=Rt.trackSensitivity,i=[this.gapVec[0]-e*n,0,this.gapVec[2]-t*n],s=Vl(i);this.gapVec=s>Rt.moveRadiusLimit?[i[0]/s*Rt.moveRadiusLimit,0,i[2]/s*Rt.moveRadiusLimit]:i}zoom(e){this.boundSize=uh(this.boundSize-Rt.zoomSensitivity*e,...Rt.boundSizeRange)}},Qi={offset:[0,0,2.3],followSpeed:.25,bound:.3,fovSmooth:1,hiddenFov:60},Wl=class{pos=[0,0,0];vel=[0,0,0];fov=Qi.hiddenFov;fovVel=[0];acc=0;lastT=NaN;started=!1;step(e,t){let n=ps(0,180,0),i=t-this.lastT;if(this.lastT=t,!Ym(e))return this.started?(this.fov=Qi.hiddenFov,{position:ga(this.pos,Qi.offset),rotation:n,fov:this.fov}):null;let s=()=>Math.atan2(Qi.bound,Vl(dh(e.head,ga(this.pos,Qi.offset))))*Vi*2;if(!this.started||!(i>=0&&i<.5))this.started=!0,this.pos=[...e.head],this.vel=[0,0,0],this.fov=s(),this.fovVel=[0],this.acc=0;else{for(this.acc+=i;this.acc>=_s;this.acc-=_s)ui(this.pos,this.vel,e.head,Qi.followSpeed,_s);let o=[this.fov];ui(o,this.fovVel,[s()],Qi.fovSmooth,i),this.fov=o[0]}return{position:ga(this.pos,Qi.offset),rotation:n,fov:this.fov}}},Xl=class{constructor(e,t,n){this.el=e;this.cam=t;this.changed=n;e.addEventListener("pointerdown",this.down),e.addEventListener("pointermove",this.move),e.addEventListener("pointerup",this.up),e.addEventListener("pointercancel",this.up),e.addEventListener("wheel",this.wheel,{passive:!1}),e.addEventListener("contextmenu",this.menu)}pointers=new Map;pinch=0;enabled=!1;dispose(){this.el.removeEventListener("pointerdown",this.down),this.el.removeEventListener("pointermove",this.move),this.el.removeEventListener("pointerup",this.up),this.el.removeEventListener("pointercancel",this.up),this.el.removeEventListener("wheel",this.wheel),this.el.removeEventListener("contextmenu",this.menu)}spread(){let[e,t]=[...this.pointers.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}down=e=>{this.enabled&&(this.el.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button}),this.pinch=this.spread())};move=e=>{let t=this.pointers.get(e.pointerId),n=this.cam();if(!this.enabled||!t||!n)return;let i=e.clientX-t.x,s=-(e.clientY-t.y);if(this.pointers.size>=2){n.track(i/this.pointers.size,s/this.pointers.size),t.x=e.clientX,t.y=e.clientY;let o=this.spread();n.zoom(o-this.pinch),this.pinch=o}else t.button===2?n.track(i,s):n.pan(i,s),t.x=e.clientX,t.y=e.clientY;this.changed()};up=e=>{this.pointers.delete(e.pointerId),this.pinch=this.spread()};wheel=e=>{let t=this.cam();if(!this.enabled||!t)return;e.preventDefault();let n=e.deltaMode===1?33:e.deltaMode===2?800:1;t.zoom(-e.deltaY*n),this.changed()};menu=e=>{this.enabled&&e.preventDefault()}};var Jm={"01":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"02":{arena:{position:[0,.856,8.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,17],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"03":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"04":{arena:{position:[0,.856,8.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,17],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"06":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"07":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"09":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"10":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"11":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"12":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"13":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"14":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"15":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"16":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"18":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"19":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"21":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"22":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"23":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.54,11.23],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:1,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"24":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"25":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"26":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"27":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"28":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"29":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"30":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,42.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"31":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"32":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"33":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"34":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"35":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"36":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"37":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"38":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,13.5],euler:[-1.5,180,0],fov:65,fovRange:[50,70],moveRadiusLimit:1,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"39":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"40":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}},"41":{arena:{position:[0,.856,6.223],euler:[2,180,0],fov:41.781,fovRange:[31.781,60.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100},stand:{position:[0,1.695,15.823],euler:[2,180,0],fov:41.781,fovRange:[28.781,46.781],moveRadiusLimit:2,rotateAngleLimit:45,panSensitivity:.01,trackSensitivity:.001,zoomSensitivity:100}}};function jm(a){let e=a?.match(/(\d+)$/)?.[1];return e&&Jm[e.padStart(2,"0")]||null}var hh=(a,e,t)=>Math.min(t,Math.max(e,a)),Ro=class{constructor(e){this.setting=e;let t=e.euler[1]*Math.PI/180;this.forward=[Math.sin(t),0,Math.cos(t)],this.right=[Math.cos(t),0,-Math.sin(t)],this.position=[...e.position],this.fov=e.fov}position;angle=[0,0];fov;forward;right;reset(){this.position=[...this.setting.position],this.angle=[0,0],this.fov=this.setting.fov}pan(e,t){let{panSensitivity:n,rotateAngleLimit:i}=this.setting;this.angle=[hh(this.angle[0]-t*n,-i,i),hh(this.angle[1]+e*n,-i,i)]}track(e,t){let{trackSensitivity:n,moveRadiusLimit:i,position:s}=this.setting,o=[0,1,2].map(c=>this.position[c]+(this.right[c]*e+this.forward[c]*t)*n-s[c]),r=Math.hypot(o[0],o[1],o[2]),l=r>i?i/r:1;this.position=[s[0]+o[0]*l,s[1]+o[1]*l,s[2]+o[2]*l]}zoom(e){this.fov=hh(this.fov-e/this.setting.zoomSensitivity,...this.setting.fovRange)}pose(){let[e,t,n]=this.setting.euler;return{position:this.position,rotation:xa([e+this.angle[0],t+this.angle[1],n]),fov:this.fov}}};function ZE(a){let e=Object.keys(a.rest),t=new Map(e.map((o,r)=>[o,r])),n=e.map(o=>o?t.get(o.includes("/")?o.slice(0,o.lastIndexOf("/")):"")??0:-1),i=e.map(o=>{let r=a.rest[o];return{p:[r[0],r[1],r[2]],q:[r[3],r[4],r[5],r[6]]}}),s=a.rest[""];return{cam:a,paths:e,parents:n,rest:i,index:t,camNode:Math.max(0,e.findIndex(o=>o.endsWith("/Cam"))),rootQ:Lt([a.parent[3],a.parent[4],a.parent[5],a.parent[6]],[s[3],s[4],s[5],s[6]])}}function fh(a,e,t,n){let i=a.length/e;if(i<=1){for(let c=0;c<e;c++)n[c]=a[c];return n}let s=Math.min(Math.max(t,0),i-1),o=Math.floor(s),r=Math.min(o+1,i-1),l=s-o;for(let c=0;c<e;c++)n[c]=a[o*e+c]+(a[r*e+c]-a[o*e+c])*l;return n}function $E(a,e){let t=null;for(let n of a)if(n.start<=e)t=n;else break;return t??a[0]??null}var ph=(a,e)=>[a[0]+e[0],a[1]+e[1],a[2]+e[2]],Zm=(a,e)=>[a[0]-e[0],a[1]-e[1],a[2]-e[2]],$m=(a,e,t)=>[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t,a[2]+(e[2]-a[2])*t];function e0(a,e){let t=$E(a.cam.clips,e),n=t?((Math.min(e,t.end)-t.start)*t.scale+t.clipIn-t.t0)*t.rate:0,i=[0,0,0],s=[0],o=a.paths.length,r=new Array(o),l=new Array(o),c=a.cam.fov;for(let u=0;u<o;u++){let d=a.rest[u].p,h=a.rest[u].q;if(t&&u>0){let p=a.paths[u],A=t.channels[`${p}/p`];A&&(d=fh(A,3,n,i).slice(0,3));let m=t.channels[`${p}/e`];m&&(h=xa(fh(m,3,n,i)));let _=t.channels[`${p}/fov`];_&&(c=fh(_,1,n,s)[0])}let f=a.parents[u];f<0?(r[u]=[0,0,0],l[u]=[0,0,0,1]):(r[u]=ph(r[f],Qt(l[f],d)),l[u]=Lt(l[f],h))}return{p:r,q:l,fov:c}}var eb=new pe,Io=new Pe,ms=new M,t0=new M,As=new M,tb=new M(0,1,0);function nb(a){return As.set(a[0],a[1],a[2]),As.lengthSq()<1e-10?[0,0,0,1]:(As.normalize(),ms.crossVectors(tb,As),ms.lengthSq()<1e-12&&ms.set(1,0,0),ms.normalize(),t0.crossVectors(As,ms),Io.setFromRotationMatrix(eb.makeBasis(ms,t0,As)),[Io.x,Io.y,Io.z,Io.w])}var ib=a=>a*a*(3-2*a),Kl=class{constructor(e,t){this.liveBase=e;this.onLoad=t}pending=new Map;ready=new Map;trackers=[];lastKey="";lastT=NaN;load(e){this.ready.has(e)||this.pending.has(e)||this.pending.set(e,fetch(`${this.liveBase}/camera/${e}.json`).then(async t=>{if(t.status===404){this.ready.set(e,null);return}if(!t.ok)throw new Error(`HTTP ${t.status}`);let n=await t.json(),i=new Map(Object.entries(n.cameras).map(([s,o])=>[s,ZE(o)]));this.ready.set(e,{json:n,rigs:i}),this.onLoad()}).catch(()=>new Promise(t=>setTimeout(t,3e3))).finally(()=>this.pending.delete(e)))}keep(e,t){for(let n of[...this.ready.keys()])n!==e&&n!==t&&this.ready.get(n)&&this.ready.delete(n);t&&this.load(t)}pose(e,t,n){let i=this.ready.get(e);if(!i)return this.load(e),null;let{json:s}=i,o=t-this.lastT;(e!==this.lastKey||!(o>=0&&o<.25))&&(this.trackers=[]),this.lastKey=e,this.lastT=t;let r=null,l=null,c=null;for(let f of s.active){if(f.start>t)break;c=f,t<f.end&&(r?l||(l=f):r=f)}if(r??=c,!r)return null;let u=l?1-ib(Math.min(1,Math.max(0,(t-l.start)/Math.max(1e-6,r.end-l.start)))):1,d=this.track(r,n,o),h=l?this.track(l,n,o):null;return this.trackers=this.trackers.filter(f=>f.clip===r||f.clip===l),l&&h&&l.camera===r.camera&&r.mode===0&&l.mode===0?this.build(i,r,t,$m(h,d,u),null):l&&h&&l.camera===r.camera&&r.mode===1&&l.mode===1&&r.aim===l.aim&&r.aimRoot===l.aimRoot?this.build(i,r,t,d,$m(h,d,u)):l&&h&&u<.5?this.build(i,l,t,h,l.mode===1?h:null):this.build(i,r,t,d,r.mode===1?d:null)}track(e,t,n){let{target:i,complete:s}=this.target(e,t),o=this.trackers.find(r=>r.clip===e);return o?s?e.update&&ui(o.pos,o.vel,i,e.smooth,n):(o.pos=[...i],o.vel=[0,0,0]):(o={clip:e,pos:[...i],vel:[0,0,0]},this.trackers.push(o)),o.pos}target(e,t){let n=e.complex?e.points:[],i=[0,0,0],s=!0;if(n.length===1){let o=t(n[0][0],n[0][1]);o?i=[...o]:s=!1}else if(n.length>1){let o=0,r=[0,0,0];for(let[l,c,u]of n){let d=t(l,c);if(!d){s=!1;continue}o+=u;for(let h=0;h<3;h++)r[h]+=d[h]*u}o>0&&(i=[r[0]/o,r[1]/o,r[2]/o])}return e.ignoreHeight&&(i[1]=0),{target:i,complete:s}}node(e,t){for(let[n,i]of e.rigs){if(t!==n&&!t.startsWith(`${n}/`))continue;let s=i.index.get(t.slice(n.length+1));if(s!==void 0)return{rig:i,i:s}}return null}build(e,t,n,i,s){let o=e.rigs.get(t.camera);if(!o)return null;let r=e0(o,n),l=Qt(o.rootQ,r.p[o.camNode]);if(!s)return{position:ph(i,l),rotation:Lt(o.rootQ,r.q[o.camNode]),fov:r.fov};let c=s,u=this.node(e,t.aimRoot),d=this.node(e,t.aim);if(u&&d&&u.rig===d.rig){let h=u.rig===o?r:e0(u.rig,n);c=ph(s,Qt(u.rig.rootQ,Zm(h.p[d.i],h.p[u.i])))}return{position:l,rotation:nb(Zm(c,l)),fov:r.fov}}};var ab=`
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
}`,sb=`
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
}`;function n0(a,e,t){let n=0;for(;n<a.length-2&&a[n+1][0]<=e;)n++;let i=a[n],s=a[Math.min(n+1,a.length-1)],o=s[0]>i[0]?Math.min(1,Math.max(0,(e-i[0])/(s[0]-i[0]))):0;for(let r=1;r<i.length;r++)t[r-1]=i[r]+(s[r]-i[r])*o;return t}var Yl=class{points;max;p;geom=new St;pos;size;frame;color;start;age;life;tmp=[0,0,0];samples=null;debt=0;constructor(e,t,n){this.max=e,this.p=t,this.pos=new Float32Array(e*3),this.size=new Float32Array(e),this.frame=new Float32Array(e),this.color=new Float32Array(e*3),this.start=new Float32Array(e*3),this.age=new Float32Array(e).fill(1/0),this.life=new Float32Array(e).fill(1),this.geom.setAttribute("position",new ct(this.pos,3)),this.geom.setAttribute("aSize",new ct(this.size,1)),this.geom.setAttribute("aFrame",new ct(this.frame,1)),this.geom.setAttribute("aColor",new ct(this.color,3)),this.points=new ss(this.geom,n),this.points.matrixAutoUpdate=!1,this.points.frustumCulled=!1}setSamples(e,t){this.samples=e,this.points.matrix.copy(t),this.points.matrixWorldNeedsUpdate=!0}step(e){let{lifetime:t,size:n,colors:i,rate:s,colorOverLifetime:o,sheet:r}=this.p,l=r?r.tiles[0]*r.tiles[1]:1;this.samples&&(this.debt+=s*e);for(let c=0;c<this.max;c++){if(this.age[c]+=e,this.age[c]>=this.life[c]&&this.samples&&this.debt>=1){this.debt-=1;let h=Math.floor(Math.random()*(this.samples.length/3))*3;this.pos.set([this.samples[h],this.samples[h+1],this.samples[h+2]],c*3),this.age[c]=0,this.life[c]=t[0]+Math.random()*(t[1]-t[0]),this.size[c]=n[0]+Math.random()*(n[1]-n[0]);let f=Math.random();for(let p=0;p<3;p++)this.start[c*3+p]=i[0][p]+(i[1][p]-i[0][p])*f}let u=this.age[c]/this.life[c],d=u>=1?this.tmp.fill(0):o?n0(o,u,this.tmp):this.tmp.fill(Math.sin(Math.PI*u));for(let h=0;h<3;h++)this.color[c*3+h]=this.start[c*3+h]*d[h];r&&u<1&&(this.frame[c]=Math.floor(n0(r.frameOverTime,u,this.tmp)[0]*r.cycles*l)%l)}this.debt=Math.min(this.debt,this.max);for(let c of["position","aSize","aFrame","aColor"])this.geom.getAttribute(c).needsUpdate=!0}dispose(){this.geom.dispose()}},Bo=a=>new pe().fromArray(a),Jl=class{group=new Zt;material;clocks=[];trains=[];lastWall=NaN;constructor(e,t,n,i){this.group.name="timedAssets";let s=e.clocks[0]?.particles.sheet;this.material=new Qe({vertexShader:ab,fragmentShader:sb,transparent:!0,depthWrite:!1,blending:Si,uniforms:{uScale:{value:n.getSize(new fe).y},uTex:{value:i},uTiles:{value:new fe(...s?.tiles??[1,1])},uTextured:{value:!!i}}});for(let o of e.clocks){let r=o.roots.map(()=>new Yl(o.particles.max,o.particles,this.material));for(let c of r)this.group.add(c.points);let l=null;o.colon&&(l=new Yl(o.colon.max,o.particles,this.material),l.setSamples(o.colon.points,Bo(o.colon.matrix)),this.group.add(l.points)),this.clocks.push({json:o,slots:r,roots:o.roots.map(Bo),colon:l,shown:""})}for(let o of e.triggers){let r=t?.scene.getObjectByName(Ze.sanitizeNodeName(o.node));if(!r)continue;let l=new Zt;l.matrixAutoUpdate=!1,l.matrix.copy(Bo(o.parent));let c=r.clone();c.matrixAutoUpdate=!1,c.visible=!1,l.add(c),this.group.add(l),this.trains.push({json:o,obj:c,rest:Bo(o.rest)})}}resize(e,t){this.material.uniforms.uScale.value=e/(2*Math.tan(t*Math.PI/360))}update(e,t){for(let n of this.clocks){let i=Math.floor(e/60),s=Math.floor(i/60)%24,o=n.json.use24Hour?s:s%12,r=i%60,l=`${o}:${r}`;l!==n.shown&&(n.shown=l,[o>=10?Math.floor(o/10):null,o%10,Math.floor(r/10),r%10].forEach((u,d)=>{let h=u===null?null:n.json.digits[String(u)];n.slots[d].setSamples(h?h.points:null,h?n.roots[d].clone().multiply(Bo(h.matrix)):n.roots[d])}));for(let c of n.slots)c.step(t);n.colon?.step(t)}for(let n of this.trains){let{times:i,duration:s,curve:o}=n.json,r=i.find(p=>e>=p&&e<p+s);if(n.obj.visible=r!==void 0,r===void 0)continue;let l=e-r,c=o.times,u=0;for(;u<c.length-2&&c[u+1]<=l;)u++;let d=Math.min(1,Math.max(0,(l-c[u])/Math.max(1e-6,c[u+1]-c[u]))),h=o.position[u],f=o.position[u+1]??h;n.obj.matrix.copy(n.rest).setPosition(h[0]+(f[0]-h[0])*d,h[1]+(f[1]-h[1])*d,h[2]+(f[2]-h[2])*d),n.obj.matrixWorldNeedsUpdate=!0}this.lastWall=e}get animating(){return this.clocks.length>0&&Number.isFinite(this.lastWall)}dispose(){for(let e of this.clocks){for(let t of e.slots)t.dispose();e.colon?.dispose()}this.material.uniforms.uTex.value?.dispose(),this.material.dispose()}};function i0(a,e){return(((a.epochMsAtVideo0+e*1e3)/1e3+a.utcOffsetMinutes*60)%86400+86400)%86400}var jl={1021:"#68be8d",1022:"#ba2636",1023:"#e5a1c3",1031:"#f8b500",1032:"#5383c3",1033:"#e7609e",1041:"#a2d7dd",1042:"#fad764",1043:"#9d8de2",1051:"#1ebecd",1052:"#f08a5d",9012:"#ff9300",9013:"#cfed7d"},ob={1021:"Kozue",1022:"Tsuzuri",1023:"Megumi",1031:"Kaho",1032:"Sayaka",1033:"Rurino",1041:"Ginko",1042:"Kosuzu",1043:"Hime",1051:"Izumi",1052:"Ceras"},tT={...ob,9012:"Maika",9013:"Aoi"};var rb=`
attribute vec3 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,lb=`
precision highp float;
uniform sampler2D map;
varying vec2 vUv;
void main() {
  gl_FragColor = texture2D(map, vUv);
}`,Zl=class{constructor(e){this.renderer=e;this.quad.frustumCulled=!1,this.scene.add(this.quad)}scene=new ns;camera=new kn(-1,1,1,-1,0,1);material=new Br({vertexShader:rb,fragmentShader:lb,uniforms:{map:{value:null}},depthTest:!1,depthWrite:!1});quad=new lt(new wi(2,2),this.material);cap(e,t){let n=e.image,i=n?.width??0,s=n?.height??0;if(!t||!i||!s||Math.max(i,s)<=t||e.isCompressedTexture||e.mipmaps?.length)return e;let o=t/Math.max(i,s),r=Math.max(1,Math.round(i*o)),l=Math.max(1,Math.round(s*o)),c=e.colorSpace;e.colorSpace=Je;let u=new qt(r,l,{depthBuffer:!1,generateMipmaps:!1}),d=new Uint8ClampedArray(r*l*4),h=this.renderer.getRenderTarget();return this.material.uniforms.map.value=e,this.renderer.setRenderTarget(u),this.renderer.render(this.scene,this.camera),this.renderer.readRenderTargetPixels(u,0,0,r,l,d),this.renderer.setRenderTarget(h),this.material.uniforms.map.value=null,u.dispose(),e.dispose(),typeof ImageBitmap<"u"&&e.image instanceof ImageBitmap&&e.image.close(),e.image=new ImageData(d,r,l),e.flipY=!1,e.colorSpace=c,e.needsUpdate=!0,e}dispose(){this.quad.geometry.dispose(),this.material.dispose()}};function $l(a){let e=[];for(let n of Object.values(a))n instanceof wt&&e.push(n);let t=a.uniforms;if(t)for(let n of Object.values(t))n?.value instanceof wt&&e.push(n.value);return e}function a0(a){let e=0;for(let t of a){let n=t.mipmaps;if(n?.length&&n[0]?.data){for(let o of n)e+=o.data.byteLength;continue}let i=t.image,s=t.generateMipmaps&&t.minFilter!==At&&t.minFilter!==pt;e+=(i?.width??0)*(i?.height??0)*4*(s?4/3:1)}return e}var hT=String(Te.VITE_ASSET_BASE_URL??"").replace(/\/+$/,""),fT=String(Te.BASE_URL||"/").replace(/\/?$/,"/"),pT=String(Te.VITE_REMOTE_ASSET_PREFIXES??"").split(",").map(a=>a.trim()).filter(Boolean);var s0="hasu-reader.devKey";function l0(a=!1){if(!(typeof window>"u"))try{let e=new URL(window.location.href),t=new URLSearchParams(e.hash.replace(/^#/,"")),n=t.get("devKey")??e.searchParams.get("devKey");if(n===null)return;if(n===""||n==="clear"||n==="off"?localStorage.removeItem(s0):localStorage.setItem(s0,n.trim()),e.searchParams.delete("devKey"),t.has("devKey")){t.delete("devKey");let i=t.toString();e.hash=i?`#${i}`:""}window.history.replaceState(null,"",e.toString()),a&&window.location.reload()}catch{}}l0(!1);typeof window<"u"&&window.addEventListener("hashchange",()=>l0(!0));var o0="hasu-reader.refreshAssets",r0="refreshAssets",_T=(()=>{if(typeof window>"u")return!1;let a=!1;try{a=sessionStorage.getItem(o0)==="1",sessionStorage.removeItem(o0)}catch{}try{let e=new URL(window.location.href);e.searchParams.has(r0)&&(a=!0,e.searchParams.delete(r0),window.history.replaceState(null,"",e.toString()))}catch{}return a})();var d0=(a,e)=>e&&e!==a?`${a}+${e}`:a,Gi=a=>a.split("+")[0],_h=a=>a.split("+")[1]??a,c0="3d_costume_";function xs(a){return Number(a.slice(c0.length+4,c0.length+8))}var cb=[1021,1022,1023,1031,1032,1033,1041,1042,1043,1051,1052,9012,9013];var yT=new RegExp(`^(\\d)(\\d\\d)([a-${String.fromCharCode(96+cb.length)}])(\\d{1,2})$`);function u0(a){return a.replace(/^expression_/,"").replace(/laught/g,"laugh").split("-").filter(e=>e&&!/^\d+$/.test(e)).sort()}var ub=(a,e)=>a.length===e.length&&a.every((t,n)=>t===e[n]);function db(a){let e=[];for(let n=(1<<a.length)-1;n>0;n--)e.push(a.filter((i,s)=>n&1<<s));let t=n=>n.includes("close")?0:1;return e.sort((n,i)=>i.length-n.length||t(n)-t(i))}var hb={laugh:["happy","smile"],happy:["laugh","smile"],sad:["painful"],painful:["sad"],surprised:["surprise"],surprise:["surprised"]};function fb(a){let e=[a];return a.forEach((t,n)=>{for(let i of hb[t]??[])e.push(a.map((s,o)=>o===n?i:s).sort())}),e}function h0(a,e){let t=new Int16Array(Math.max(0,...a.expressions.map(l=>l.index+1))),n=e.expressions.filter(l=>l.enable&&e.face[l.key]).map(l=>({e:l,ws:u0(l.key)})),i=l=>l.normalize("NFKC").replace(/(\d+|[AB])$/,""),s=l=>n.find(c=>ub(c.ws,l)),o=l=>n.filter(c=>l.every(u=>c.ws.includes(u))&&(l.includes("close")||!c.ws.includes("close"))).sort((c,u)=>c.ws.length-u.ws.length)[0],r=l=>l&&s(["close","normal"])||s(["normal"])||n[0];for(let l of a.expressions){let c=l.enable?l.key:Od[a.character]?.[l.index]??"expression_normal",u=a.expressions.find(p=>p.enable&&p.key===c)??{...l,key:c,label:""},d=u0(u.key),f=n.find(p=>p.e.key===u.key)??(u.label?n.find(p=>i(p.e.label)===i(u.label)):void 0)??fb(d).map(p=>s(p)??o(p)).find(Boolean)??db(d).map(s).find(Boolean)??r(d.includes("close"));t[l.index]=f?f.e.index:0}return t}function pb(a){let e=a.parser.json,t=a.parser.associations,n=r=>{let l=t.get(r);return l?.nodes!==void 0?e.nodes[l.nodes].name??"":null},i=r=>r.isMesh?[r.material]:r.children.filter(l=>l.isMesh&&n(l)===null).map(l=>l.material),s=new Map,o=(r,l)=>{for(let c of r.children){let u=n(c);if(u===null)continue;let d=l?`${l}/${u}`:u,h=i(c);c.userData.renderer?s.set(c.userData.renderer,h):h.length&&s.set(d,h),o(c,d)}};for(let r of a.scene.children)o(r,"");return s}var _b=3e4,mh=15,mb=()=>typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,Ab=5e3,xb=512,tc=a=>Array.isArray(a)?a:a?[a]:[];function gb(a,e){let t=new Set,n=i=>{for(let s of tc(i))for(let o of $l(s))t.add(o)};a.traverse(i=>n(i.isMesh?i.material:null));for(let i of e)n(i.costume),n(i.plain);return a0(t)}var vb=20,yb=.25,Eb=new fe,bb=.4,Sb=60,Tb=.15,f0=new Ci,Mb=new pe,ec=new yt,Do=new M,Cb=new Mt,wb=new pe;function v0(a){let e=Ze.sanitizeNodeName,t=a.nodes[a.hips].name.slice(0,3),n={},i=[["spine03","UpperChest","Spine_03"],["neck","Neck","Neck"],["head","Head","Head"],["leftEye","LeftEye","LEye"],["rightEye","RightEye","REye"]];for(let[s,o,r]of i){let l=a.bones[o]??(o==="UpperChest"?a.bones.Chest:void 0);l!==void 0&&(n[s]=[e(`${t}_${r}`),e(a.nodes[l].name)])}return n}function Rb(a,e){let t=v0(e),n=t.spine03;if(!n||!a.getObjectByName(n[0])||!a.getObjectByName(n[1]))return null;let i=bl(a,t);return i?{copy:i,pairs:t}:null}var p0=["_MainLightPosition","_MainLightColor","unity_SHAr","unity_SHAg","unity_SHAb"];function _0(a){return a.flatMap(e=>[{mesh:e.mesh,src:e.exported,array:e.array},...e.outline?[{mesh:e.outline,src:[],array:!1}]:[]])}var m0=/^(Face|Eye|Brow|EyeHi|EyeShadow|EyeLens)/i,Lo=32,Ib=[0,1,2,3,4].map(()=>new M),Ah=new M,A0=new Pe,Bb=new M,Db=new M(1,1,1),Lb=new pe,Ob=new pe,x0=new pe().makeScale(-1,1,1),g0=/^(EyeLens|EyeShadow)$/,Pb=[100,0,0],nc=class{constructor(e,t,n,i,s){this.container=e;this.store=t;this.index=n;this.assetBase=i;this.liveBase=s;let o=jm(n.stage);this.fixedCams=o?{arena:new Ro(o.arena),stand:new Ro(o.stand)}:null,this.lips=new sl(s,n.chunkSeconds),this.subs=new rl(s,n.chunkSeconds),fetch(`${s}/expressions.json`).then(c=>c.ok?c.json():{}).then(c=>{this.expressions=c,this.invalidate()}).catch(()=>{}),fetch(`${s}/items.json`).then(c=>c.ok?c.json():null).then(c=>{c&&(this.items=c.members),this.invalidate()}).catch(()=>{}),n.timelineCameras?.length&&(this.timelineCams=new Kl(s,()=>this.invalidate())),n.camera&&fetch(`${s}/camera.json`).then(c=>c.ok?c.json():null).then(c=>{this.cameraTrack=c,this.invalidate()}).catch(()=>{}),fetch(`${i}/item/items.json`).then(c=>c.ok?c.json():null).then(c=>{c&&(this.itemTable=c.items),this.invalidate()}).catch(()=>{}),this.renderer=new yr({antialias:!0,stencil:!0}),eh(),this.renderer.setPixelRatio(this.pixelRatio()),this.renderer.outputColorSpace=Ke,this.loader.setKTX2Loader(this.ktx2.detectSupport(this.renderer)),this.useAstc=this.renderer.extensions.has("WEBGL_compressed_texture_astc"),this.bloomSupported=Aa.supported(this.renderer),this.mirrorCamera.matrixAutoUpdate=!1,this.mirrorCamera.matrixWorldAutoUpdate=!1,e.appendChild(this.renderer.domElement),this.renderer.domElement.style.display="block",this.controls=new Yr(this.camera,this.renderer.domElement),this.idolInput=new Xl(this.renderer.domElement,()=>this.lent?null:this.fanCamActive?this.idolCam:this.fixedView?this.fixedCams?.[this.fixedView]??null:null,()=>this.invalidate()),this.controls.enableDamping=!0,this.controls.target.set(0,1,0),this.controls.addEventListener("change",()=>this.invalidate()),this.controls.addEventListener("start",()=>this.cameraTouched=!0),this.scene.background=new me("#10131b"),this.scene.add(new Lr("#ffffff","#2a2f3d",1.4));let r=new ls("#ffffff",1.6);r.position.set(3,8,6),this.scene.add(r),this.floor=new lt(new Ir(14,64),new bt({color:"#1b2030"})),this.floor.rotation.x=-Math.PI/2,this.scene.add(this.floor),this.grid=new Fr(28,28,"#3a4258","#262c3c"),this.grid.material.transparent=!0,this.grid.material.opacity=.6,this.scene.add(this.grid);let l=new Uint8Array([90,90,90,255,255,255,255,255]);this.gradient=new Nt(l,2,1,_t),this.gradient.magFilter=At,this.gradient.minFilter=At,this.gradient.needsUpdate=!0;for(let c of n.members){let u=new me(jl[c.characterId]??"#ffffff"),d=new ua(new St,new Ri({color:u,depthTest:!1,transparent:!0}));d.renderOrder=1e3,this.scene.add(d);let h=c.footShadow?new kl:null;h&&this.scene.add(h.mesh);let f=c.costumes.map(p=>({...p,root:p.root??Pb,rootRotation:p.rootRotation??[0,0,0,1]}));this.members.set(c.characterId,{cid:c.characterId,name:c.name,costumes:f,worn:f,source:c.characterId,visibility:c.visibility??[],onStage:!0,rigs:new Map,ready:new Map,failed:new Set,active:null,skeleton:d,hips:new M,facing:new M(0,0,1),visible:!0,present:!1,drawn:!1,pose:null,bounds:new Mt(new M,0),height:0,heldItems:new Set,shadow:h,shadowChanges:c.footShadow})}this.resize(),this.setCamera("front")}renderer;scene=new ns;camera=new Bt(Lo,1,.05,200);controls;members=new Map;follow=null;fanCamActive=!1;idolCam=new Gl;fixedCams;fixedView=null;idolInput;targetCams=new Map;plain=!1;audience=new M(0,0,1);mirror=!1;time=0;loader=new Gr;ktx2=new ci;lips;subs;subBones=!0;expressions={};movingLights="full";faces="all";cullMembers=!1;culled={members:0,outlines:0};resolution=1;muscles=new Float32Array(Hn);aheadPos=[0,0,0];aheadRoot=[0,0,0];gradient;floor;grid;venue=null;venueRequested=!1;venueMeshes=[];venueSources=new WeakMap;venueBatched={batched:0,batches:0};venueClock={value:0};realtimeProbes=[];probesDirty=!1;probesRenderedAt=0;probesCapturedAt=NaN;venueHidden={};venuePaths=new Map;venueProbes=[];lighting=null;avatarWriter=new vl;dmx=null;dmxRender=null;dmxViewport=new ce;venueSettled=!1;showStage=!1;disposed=!1;lastFrame=performance.now();dirty=!0;drawnT=NaN;drawnKey="";mirrorCamera=new Bt;bloom=!0;venueBloom=!0;bloomSupported;bloomPass=null;items={};itemTable={};timed=null;onAir=!1;cameraTrack=null;timelineCams=null;boneCache=new Map;lookAtEnv={bone:(e,t,n)=>this.boneWorldAt(e,t,n),node:e=>this.dmxRender?.nodePose(e)??null};aimMuscles=new Float32Array(Hn);roomBox=null;lastPreset="front";cameraTouched=!1;roomProps=[];itemHolders=new Map;avatars=new Map;faceJsons=new Map;humanScales=new Map;faceReady=new Map;slotPos=[0,0,0];lowMemory=mb();lastRigSweep=0;freedRigs=0;textureCap=this.lowMemory?xb:0;useAstc;capper=null;dispose(){for(let e of this.realtimeProbes)e.dispose();this.realtimeProbes=[],this.idolInput.dispose(),this.disposed=!0,this.controls.dispose(),this.bloomPass?.dispose(),this.capper?.dispose(),this.ktx2.dispose();for(let e of this.members.values())e.shadow?.dispose();this.timed?.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}pixelRatio(){return Math.min(window.devicePixelRatio,2)*this.resolution}setResolution(e){e!==this.resolution&&(this.resolution=e,this.renderer.setPixelRatio(this.pixelRatio()),this.resize())}resize(){if(this.lent)return;let e=this.container.clientWidth||1,t=this.container.clientHeight||1;this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.layout(),!this.disposed&&this.time&&this.render(),this.invalidate()}layout(){let{x:e,y:t}=this.renderer.getSize(new fe);return this.camera.aspect=Math.max(1,e)/Math.max(1,t),this.camera.updateProjectionMatrix(),{w:e,h:t}}render(){let{w:e,h:t}=this.layout(),n=this.bloom&&this.venueBloom&&this.bloomSupported&&!!this.venue?.visible;!n&&this.bloomPass&&(this.bloomPass.dispose(),this.bloomPass=null);let i=s=>{if(!n)return this.renderer.render(this.scene,s);this.bloomPass??=new Aa(Aa.samples(this.renderer)),this.bloomPass.render(this.renderer,this.scene,s,e,t)};this.culled={members:0,outlines:0},this.camera.updateMatrixWorld(),this.renderer.setViewport(0,0,e,t),this.prepareView(this.camera),this.dmxViewport.set(0,0,e,t),this.scene.matrixWorldAutoUpdate=!1;try{if(!this.mirror){this.updateWorld(),this.venue?.visible&&this.dmxRender?.beforeRender(this.renderer,this.scene,this.camera,this.dmxViewport),i(this.camera);return}let s=this.mirrorCamera;s.fov=this.camera.fov,s.near=this.camera.near,s.far=this.camera.far,s.aspect=this.camera.aspect,s.updateProjectionMatrix(),s.matrixWorld.copy(x0).multiply(this.camera.matrixWorld).multiply(x0),s.matrixWorldInverse.copy(s.matrixWorld).invert();let o=ln._MainLightPosition.value;o.x=-o.x,this.scene.scale.x=-1;try{this.updateWorld(),this.venue?.visible&&this.dmxRender?.beforeRender(this.renderer,this.scene,s,this.dmxViewport),i(s)}finally{this.scene.scale.x=1,o.x=-o.x,this.updateWorld()}}finally{this.scene.matrixWorldAutoUpdate=!0}}updateWorld(){this.scene.matrixWorldAutoUpdate=!0,this.scene.updateMatrixWorld(),this.scene.matrixWorldAutoUpdate=!1}prepareView(e){let t=this.cullMembers;t&&f0.setFromProjectionMatrix(Mb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let n=this.culled;for(let i of this.members.values()){let s=i.active?.model;if(!s||!i.drawn)continue;let o=!t||!i.active.warm||i.bounds.radius<=0||f0.intersectsSphere(i.bounds);o||n.members++,s.visible=o,s.visible&&(i.active.warm=!0);let r=t&&s.visible&&i.bounds.radius>0&&this.pxTall(i.height,i.bounds.center,e)<Sb;r&&n.outlines++;for(let l of i.active.looks)l.outline&&(l.outline.visible=(l.outlineOn??!0)&&!r)}}fanCam(e){e!==null&&this.fixedView&&(this.fixedView=null),this.follow=e,this.fanCamActive=e!==null,this.idolCam.reset(),this.idolInput.enabled=this.fanCamActive||this.fixedView!==null,this.controls.enabled=!this.fanCamActive&&!this.onAir&&!this.fixedView,this.fanCamActive||(this.camera.fov=Lo,this.camera.up.set(0,1,0),this.camera.updateProjectionMatrix(),this.setCamera(this.lastPreset)),this.invalidate()}focusTarget(e){let t=this.members.get(e),n=this.boneWorld(e,10);return t?.present&&n?{head:n,hips:[-t.hips.x,t.hips.y,t.hips.z]}:null}get fixedViews(){return this.fixedCams?["arena","stand"]:[]}setFixedView(e){e&&!this.fixedCams||(e&&(this.onAir&&this.setOnAir(!1),this.fanCamActive&&(this.fanCamActive=!1,this.follow=null),this.fixedCams[e].reset()),this.fixedView=e,this.idolInput.enabled=e!==null||this.fanCamActive,this.controls.enabled=!e&&!this.fanCamActive&&!this.onAir,e||(this.camera.fov=Lo,this.camera.up.set(0,1,0),this.camera.updateProjectionMatrix(),this.setCamera(this.lastPreset)),this.invalidate())}setCamera(e){this.fixedView&&(this.fixedView=null,this.idolInput.enabled=this.fanCamActive,this.controls.enabled=!this.fanCamActive&&!this.onAir,this.camera.fov=Lo,this.camera.up.set(0,1,0),this.camera.updateProjectionMatrix()),this.onAir&&this.setOnAir(!1),this.lastPreset=e,this.cameraTouched=!1;let t=new M(0,1,0),n=this.audience.clone().setY(0).normalize(),i=new M().crossVectors(new M(0,1,0),n),s={front:n.clone().multiplyScalar(12).add(new M(0,1.4,0)),back:n.clone().multiplyScalar(-12).add(new M(0,1.8,0)),left:i.clone().multiplyScalar(-11).add(new M(0,1.4,0)),right:i.clone().multiplyScalar(11).add(new M(0,1.4,0)),top:n.clone().multiplyScalar(.01).add(new M(0,16,0))}[e];if(this.follow!==null){let l=this.members.get(this.follow);l&&(t.set(l.hips.x,1,l.hips.z),s.multiplyScalar(.45).add(new M(l.hips.x,.3,l.hips.z)))}let o=this.showStage&&this.venue?this.roomBox:null,r=this.index.cameras?.[0];if(o&&r&&e==="front"&&this.follow===null){let[l,c]=r.euler.map($t.degToRad),u=Sn([Math.sin(c)*Math.cos(l),-Math.sin(l),Math.cos(c)*Math.cos(l)]);s.fromArray(Sn(r.position)),t.copy(s).addScaledVector(new M(...u),Math.max(1,Math.abs(s.z)))}else if(o){let l=s.clone().sub(t),c=1;for(let u of["x","y","z"]){let d=l[u]>0?o.max[u]-.3-t[u]:o.min[u]+.3-t[u];Math.abs(l[u])>1e-6&&l[u]*d>=0&&(c=Math.min(c,d/l[u]))}s.copy(t).addScaledVector(l,Math.max(.01,c))}this.camera.position.copy(s),this.controls.target.copy(t),this.controls.update()}visibleAt(e,t){let n=!0;for(let i of e.visibility){if(i.t>t)break;n=i.visible}return n}onStageMembers(){return new Set([...this.members.values()].filter(e=>e.onStage).map(e=>e.cid))}stageRoot(e,t,n,i,s){let o=this.humanScales.get(Gi(t.costume))??1,r=this.entryAt(e.costumes,n)?.costume,l=o;if(r&&r!==Gi(t.costume)){let h=this.humanScales.get(r);if(h===void 0)return null;l=h}let c=i[0],u=i[2];if(e.source!==e.cid){if(!this.store.samplePosition(e.cid,n,this.slotPos))return null;c=this.slotPos[0],u=this.slotPos[2]}let d=Qt(t.rootRotation,[c*l,i[1]*o,u*l]);for(let h=0;h<3;h++)s[h]=t.root[h]+d[h];return s}stageRotation(e,t){return Lt(e.rootRotation,t)}positionAt(e,t,n){let i=this.members.get(e),s=i&&this.members.get(i.source),o=i&&s&&this.visibleAt(i,t)&&this.visibleAt(s,t)?this.costumeEntryAt(i,t):null;if(!o||!this.humanScales.has(Gi(o.costume))||!this.store.samplePosition(i.source,t,this.aheadPos))return!1;let r=this.stageRoot(i,o,t,this.aheadPos,this.aheadRoot);return r?(n.set(-r[0],r[1],r[2]),!0):!1}entryAt(e,t){let n=null;for(let i of e)t>=i.from-.5&&(n=i);return n??e[0]??null}costumeEntryAt(e,t){let n=this.entryAt(e.worn,t);return n&&e.worn!==e.costumes&&e.failed.has(n.costume)?this.entryAt(e.costumes,t):n}setCast(e){for(let t of this.members.values()){let n=e.get(t.cid);if(t.worn=n?.costume||n?.head?t.costumes.map(s=>({...s,costume:d0(n.costume??s.costume,n.head)})):t.costumes,t.source=n?.source!==void 0&&this.members.has(n.source)?n.source:t.cid,n?.costume)for(let s of new Set(t.costumes.map(o=>o.costume)))this.avatar(s).catch(()=>{});let i=new Set([...t.costumes,...t.worn].map(s=>s.costume));for(let[s,o]of t.ready)!i.has(s)&&!o.loading&&this.unloadRig(t,s,o)}this.invalidate()}avatar(e){let t=this.avatars.get(e);return t||(t=fetch(`${new URL("/api/hasu/avatar/",this.assetBase)}${Number(e.slice(11))+3e9}.json`).then(n=>{if(!n.ok)throw new Error(`avatar ${n.status}`);return n.json()}),t.then(n=>{this.humanScales.set(e,n.scale),this.invalidate()},()=>setTimeout(()=>this.avatars.delete(e),3e3)),this.avatars.set(e,t)),t}faceJson(e){let t=this.faceJsons.get(e);if(!t){let n=!1;t=fetch(`${new URL("/api/hasu/face/",this.assetBase)}${Number(e.slice(11))+3e9}.json`).then(i=>{if(i.ok)return i.json();if(i.status!==404)throw new Error(`HTTP ${i.status}`);return null}).catch(()=>(n=!0,setTimeout(()=>this.faceJsons.delete(e),3e3),null)),t.then(i=>{n||this.faceReady.set(e,i),this.invalidate()}),this.faceJsons.set(e,t)}return t}faceExpression(e,t,n){let i=f_(this.expressions[String(t.cid)],n),s=this.entryAt(t.costumes,n)?.costume;if(!s||!e.face||xs(s)===xs(e.faceCostume))return i;if(e.remap?.from!==s||!e.remap.table){let r=this.faceReady.get(s);r===void 0&&this.faceJson(s),e.remap={from:s,table:r?h0(r,e.face.face):null}}let o=e.remap.table;return o?{next:o[i.next]??0,last:o[i.last]??0,w:i.w}:i}recordedCostume(e){let t=this.members.get(e);return t?(this.entryAt(t.costumes,this.time)??t.costumes[0])?.costume??null:null}costumeAt(e,t){return this.costumeEntryAt(e,t)?.costume??null}async loadModel(e){let t=`${this.assetBase}/costume/${e}`,n=[...this.useAstc?[`${t}/${e}_astc.glb`]:[],`${new URL("/api/hasu/model/",this.assetBase)}${Number(e.slice(11))+3e9}.glb`];for(let i of n)try{let s=await this.loader.loadAsync(i);if(this.disposed)return null;let o=this.textureCap,r=o?this.capper??=new Zl(this.renderer):null,l=d=>s.parser.getDependency("texture",d).then(h=>r&&!this.disposed?r.cap(h,o):h),c=s.scene.userData.textureRows==="unity",u=yl(s.scene)?await El(s.scene,l,c):null;return{model:s.scene,game:u,astc:c}}catch(s){if(i===n[n.length-1])throw s;(!i.endsWith("_astc.glb")||!String(s).includes("404"))&&console.warn(`[live] ${e}: ${i} failed, using the plain GLB`,s)}return null}loadRig(e,t){if(!e.rigs.has(t)){let n=Gi(t),i=(async()=>{let s=await this.avatar(n),o=new jr(s,this.index.twistDistribution!==!1);this.humanScales.set(n,s.scale);let r={costume:t,faceCostume:n,facePairs:null,solver:o,model:null,loading:!0,nodes:s.nodes.map(()=>null),copyFaceBones:null,face:null,sub:{move:[],rotate:[]},subRest:{move:[],rotate:[]},subBones:null,looks:[],lookKey:"",slots:[],trackBindings:new Map,lastUsed:performance.now(),textureBytes:0,astc:!1};e.ready.set(t,r),this.invalidate();let l=await this.buildModel(t,s,e.name,jl[e.cid]??"#ffffff");if(this.disposed)return r.loading=!1,r;if(l){let{model:c}=l;r.astc=l.astc,r.looks=l.looks,r.slots=l.slots,r.faceCostume=l.faceCostume,r.copyFaceBones=l.copyFaceBones,r.facePairs=l.facePairs,c.visible=!1,this.scene.add(c);let u=h=>c.getObjectByName(Ze.sanitizeNodeName(h))??null,d={move:(s.subBones?.move??[]).map(u),rotate:(s.subBones?.rotate??[]).map(u)};r.nodes=s.nodes.map(h=>u(h.name)),r.face=l.face?new ol(l.face,c):null,r.sub=d,r.subRest={move:d.move.map(h=>h?.position.clone()??null),rotate:d.rotate.map(h=>h?.quaternion.clone()??null)},r.subBones=this.index.twistDistribution!==!1?il(c):null,r.lookKey="",r.model=c,this.onRig?.(e.cid,r),r.textureBytes=gb(c,r.looks)}return r.loading=!1,this.invalidate(),r})().catch(s=>(console.warn(`[live] ${e.name} ${t}:`,s),e.failed.add(t),null));e.rigs.set(t,i)}return e.rigs.get(t)}async buildModel(e,t,n,i){let s=Gi(e),o=_h(e)!==s?_h(e):null,r=o?Promise.all([this.loadModel(o),this.avatar(o),this.faceJson(o)]).catch(y=>(console.warn(`[live] ${n} head ${o}:`,y),null)):null,l=o?null:this.faceJson(s),[c,u]=await Promise.all([this.loadModel(s),r]),[d,h,f]=u?.[0]?u:[null,null,null];if(!c||this.disposed)return null;let{model:p,game:A}=c,m=jl[xs(d?o:s)]??i,_={model:p,astc:c.astc,looks:A?this.gameLooks(A,m,c.astc):this.toonify(p,m),slots:A?.slots??[],copyFaceBones:null,facePairs:null,faceCostume:s,face:null},E=Rb(p,t);if(_.copyFaceBones=E?.copy??null,_.facePairs=E?.pairs??null,d&&h){let y=d.game?this.gameLooks(d.game,m,d.astc):this.toonify(d.model,m),x=this.graftHead(_,e,t,d.model,y,d.game?.slots??[],h);x&&(_.faceCostume=o,_.copyFaceBones=x.copyFaceBones,_.facePairs=x.copyFaceBones?x.pairs:null)}return _.face=_.faceCostume===o?f:await(l??this.faceJson(s)),_}async previewModel(e){for(let i of this.members.values()){let s=i.ready.get(e);if(s?.model&&!s.loading)return this.cloneRig(s)}let t=await this.avatar(Gi(e)),n=await this.buildModel(e,t,"preview","#ffffff");return n?(this.applyLook(n.looks,!1),{model:n.model,face:n.face,copyFaceBones:n.copyFaceBones,faceCostume:n.faceCostume,subBones:il(n.model),cutouts:_0(n.looks),free:()=>this.freeParts([n.model],n.looks)}):null}cloneRig(e){let t=e.model,n=new Set(this.itemHolders.values()),i=t.children.filter(f=>n.has(f));for(let f of i)t.remove(f);let s=ym(t),o=new Map,r=(f,p)=>{o.set(f,p),f.children.forEach((A,m)=>r(A,p.children[m]))};r(t,s);for(let f of i)t.add(f);s.position.set(0,0,0),s.quaternion.identity(),s.scale.set(1,1,1),s.visible=!0,e.sub.move.forEach((f,p)=>f&&e.subRest.move[p]&&o.get(f).position.copy(e.subRest.move[p])),e.sub.rotate.forEach((f,p)=>f&&e.subRest.rotate[p]&&o.get(f).quaternion.copy(e.subRest.rotate[p]));let l=[],c=f=>{let p=f.clone(),A=f.uniforms,m=p.uniforms;if(A)for(let _ in A)ln[_]&&A[_]===ln[_]?m[_]=ln[_]:A[_].value?.isTexture&&(m[_].value=A[_].value);return l.push(p),p},u=(f,p)=>{let A=mm(f);A&&Ni(p,o.get(A)??null)},d=e.looks.map(f=>{let p=o.get(f.mesh),A=f.outline?o.get(f.outline):null,m=f.costume.map(c);return A&&(A.material=c(f.outline.material),A.morphTargetInfluences=p.morphTargetInfluences,u(f.outline,A)),f.objectSpace&&u(f.mesh,p),{...f,mesh:p,outline:A,costume:m,plain:m,objectSpace:f.objectSpace?p.onBeforeRender:null}});this.applyLook(d,!1);let h=new Set;return s.traverse(f=>{let p=f.skeleton;p&&h.add(p)}),this.clones.add(s),{model:s,face:e.face?.face??null,copyFaceBones:e.facePairs?bl(s,e.facePairs):null,faceCostume:e.faceCostume,subBones:il(s),cutouts:_0(d),free:()=>{if(this.clones.delete(s),![...this.members.values()].some(p=>[...p.ready.values()].includes(e)))return this.freeParts([s],d);for(let p of l)p.dispose();for(let p of h)p.dispose()}}}clones=new Set;lent=!1;lendRenderer(e){this.lent=!0;let t=this.controls.enabled;this.controls.enabled=!1,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));let n=p0.map(o=>ln[o].value.clone());eh();let i=this.renderer.domElement,s={parent:i.parentElement??this.container,next:i.nextSibling};return e.appendChild(i),{renderer:this.renderer,release:()=>{this.lent&&(this.lent=!1,!this.disposed&&(this.controls.enabled=t,p0.forEach((o,r)=>ln[o].value.copy(n[r])),this.renderer.setPixelRatio(this.pixelRatio()),s.parent.insertBefore(i,s.next),this.renderer.setScissorTest(!1),this.renderer.autoClear=!0,this.resize()))}}}graftHead(e,t,n,i,s,o,r){let l=e.model,c=Ze.sanitizeNodeName,u=n.nodes[n.hips].name.replace(/Hips$/,""),d=r.nodes[r.hips].name.replace(/Hips$/,""),h=q=>q.startsWith(d)?u+q.slice(d.length):q,f=new Set([...r.nodes.map(q=>q.name),...r.subBones?.move??[],...r.subBones?.rotate??[]].map(c)),p=q=>f.has(q.name)?l.getObjectByName(c(h(q.name)))??null:null,A=q=>q.name.startsWith("3d_face"),m=q=>new Set(q.filter(H=>H.category===1).map(H=>H.node)),_=(q,H)=>{for(let J=q;J;J=J.parent)if(H.includes(J))return!0;return!1};i.updateWorldMatrix(!0,!0);let E=m(o),y=null;i.traverse(q=>{!y&&A(q)&&(y=q)});let x=s.filter(q=>{let H=q.mesh;return H.isSkinnedMesh&&(E.has(H.name)||/^Hair/.test(H.name))}),I=y?s.filter(q=>_(q.mesh,[y])):[],T=new Set;for(let q of x){let H=q.mesh,J=H.geometry.getAttribute("skinIndex"),_e=H.geometry.getAttribute("skinWeight");if(!J||!_e)continue;let se=[J.getX,J.getY,J.getZ,J.getW],we=[_e.getX,_e.getY,_e.getZ,_e.getW];for(let Be=0;Be<J.count;Be++)for(let Oe=0;Oe<4;Oe++)if(we[Oe].call(_e,Be)>0)for(let $e=H.skeleton.bones[se[Oe].call(J,Be)];$e&&$e!==i&&!T.has($e)&&!p($e);$e=$e.parent)T.add($e)}let w=[...T].filter(q=>!T.has(q.parent));y&&w.push(y);let B=w.map(q=>{let H=q.parent;for(;H&&H!==i&&!p(H);)H=H.parent;return H&&H!==i?H:null});if(!y||B.includes(null))return console.warn(`[live] ${t}: the head's ${y?"hair bones don't hang from the body":"costume has no face rig"}; keeping the outfit's own`),this.freeParts([i],s,[l]),null;let S=new Map(x.map(q=>{let H=q.mesh.userData.rootBone??q.mesh.parent?.userData.rootBone;return[q,H?i.getObjectByName(c(H))??null:null]})),g=m(e.slots),R=[];l.traverse(q=>{(A(q)||q.isMesh&&(g.has(q.name)||/^Hair/.test(q.name)))&&R.push(q)});let U=e.looks.filter(q=>_(q.mesh,R));for(let q of U)q.outline&&R.push(q.outline);e.looks=e.looks.filter(q=>!U.includes(q)),e.slots=e.slots.filter(q=>!g.has(q.node)&&!U.some(H=>H.mesh.name===q.node));for(let q of R)q.removeFromParent();w.forEach((q,H)=>{let J=B[H],_e=J.matrixWorld.clone().invert().multiply(q.matrixWorld);p(J).add(q),_e.decompose(q.position,q.quaternion,q.scale)});let F=l.getObjectByName("Cos")?.parent??l,L=l.getObjectByName(c(n.nodes[n.hips].name))??l,V=new Map,k=q=>{let H=V.get(q.skeleton);H||(H=new is(q.skeleton.bones.map(J=>T.has(J)?J:p(J)??L),q.skeleton.boneInverses),V.set(q.skeleton,H)),q.bind(H,q.bindMatrix)},X=q=>!!q&&tc(q.material).some(H=>H.uniforms?.uObjectToWorld);for(let q of x){F.add(q.mesh),q.outline&&F.add(q.outline);for(let J of[q.mesh,q.outline])J?.isSkinnedMesh&&k(J);let H=S.get(q);if(H&&X(q.mesh)){let J=T.has(H)?H:p(H);Ni(q.mesh,J),q.objectSpace=q.mesh.onBeforeRender,X(q.outline)&&Ni(q.outline,J)}}let N=[...x,...I];e.looks.push(...N);let $=new Set(N.map(q=>q.mesh.name));e.slots.push(...o.filter(q=>$.has(q.node))),this.freeParts(R,U,[l]),this.freeParts([i],s.filter(q=>!N.includes(q)),[l]);let te={};for(let[q,H]of Object.entries(v0(r)))te[q]=[H[0],c(h(H[1]))];let re=te.spine03;return{copyFaceBones:re&&l.getObjectByName(re[0])&&l.getObjectByName(re[1])?bl(l,te):null,pairs:te}}toonify(e,t){let n=new me(t).lerp(new me("#ffffff"),.35),i=[];return e.traverse(s=>{let o=s;if(!o.isMesh)return;if(o.frustumCulled=!1,g0.test(o.name)||g0.test(o.parent?.name??"")){o.visible=!1;return}let r=Array.isArray(o.material),l=r?o.material:[o.material],c={mesh:o,array:r,costume:[],plain:[],exported:[],outline:null,order:0,objectSpace:null};for(let u of l){let d=u,h={map:d.map??null,transparent:d.transparent,opacity:d.opacity,alphaTest:d.alphaTest,side:d.side,depthWrite:d.depthWrite},p=m0.test(o.name)||m0.test(d.name)?new bt(h):new no({...h,gradientMap:this.gradient});p.name=d.name;let A=this.plainMaterial(d,n);/EyeHi|Highlight|Lens/i.test(d.name)&&(p.blending=Si,p.depthWrite=!1,A.visible=!1),c.costume.push(p),c.plain.push(A),c.exported.push(p)}o.material=r?c.costume:c.costume[0],i.push(c)}),i}plainMaterial(e,t){let n=new no({map:e.map??null,transparent:e.transparent,opacity:e.opacity,alphaTest:e.alphaTest,side:e.side,depthWrite:e.depthWrite,color:t,gradientMap:this.gradient});return n.name=`${e.name} (plain)`,n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
	diffuseColor.a *= texture2D( map, vMapUv ).a;
#endif`)},n.customProgramCacheKey=()=>"live-plain-alpha",n}gameLooks(e,t,n=!1){let i=new me(t).lerp(new me("#ffffff"),.35);return e.meshes.map(o=>{let r=o.src;n&&r.map&&(r.map.repeat.set(1,-1),r.map.offset.set(0,1));let l=this.plainMaterial(r,i);return l.visible=!o.plainHidden,{mesh:o.mesh,array:!1,costume:[o.mesh.material],plain:[l],exported:[r],outline:o.outline,order:o.order,objectSpace:o.objectSpace}})}setStage(e){this.showStage=e;let t=this.index.stage;e&&t&&!this.venueRequested&&(this.venueRequested=!0,this.loader.loadAsync(`${this.assetBase}/stage/${t}.glb`).then(async n=>{if(await this.prepareVenue(n),this.disposed)return;this.venue=n.scene,this.scene.add(n.scene);let i=new yt().setFromObject(n.scene),s=i.getSize(new M);s.x<20&&s.z<20&&(this.roomBox=i,!this.onAir&&this.follow===null&&!this.cameraTouched&&this.setCamera(this.lastPreset)),Promise.allSettled([this.loadStageLighting(),this.loadDmx(n.scene)]).then(o=>{for(let r of o)r.status==="rejected"&&console.warn(`[live] stage ${t}:`,r.reason);this.batchVenue(n.scene)}),this.loadProps(n.scene),this.loadTimed(t)}).catch(n=>console.warn(`[live] stage ${t}:`,n)).finally(()=>{this.venueSettled=!0,this.applyStage()})),this.applyStage()}get stageLoading(){return this.showStage&&this.venueRequested&&!this.venueSettled}applyStage(){this.invalidate();let e=this.showStage&&!!this.venue;this.venue&&(this.venue.visible=e),this.floor.visible=!e,this.grid.visible=!e}async prepareVenue(e,t=!1){t||(this.venueBloom=e.scene.userData.bloom!==!1);let n=new bt({visible:!1}),i=x=>e.parser.getDependency("texture",x),s=e.parser,o=async x=>{let I=await Promise.all(x.map(w=>s.loadImageSource(w,s.textureLoader))),T=new es(I.map(w=>w.image));return T.colorSpace=Je,T.needsUpdate=!0,T},r=[],l=Aa.supported(this.renderer),c=(await Promise.all((e.scene.userData.reflectionProbes??[]).map(async x=>{if(x.realtime){let I=new dl(x.name,x.realtime,x.intensity,x.position,x.boxSize,x.importance,l);return r.push(I),I.probe}return x.faces?{name:x.name,intensity:x.intensity,cube:await o(x.faces),flip:-1,position:x.position,boxSize:x.boxSize,importance:x.importance,users:new Set}:null}))).filter(x=>!!x),u=e.scene.userData.skyboxReflection,d=u?{name:"skybox",intensity:u.intensity,cube:await o(u.faces),flip:-1,users:new Set}:u===!1?{name:"skybox (none)",intensity:0,cube:null,flip:-1,users:new Set}:void 0;if(t)for(let x of r)x.dispose();else{this.venueProbes=c;for(let x of this.realtimeProbes)x.dispose();this.realtimeProbes=r,this.probesDirty=!0}let h=[];e.scene.traverse(x=>{x.isMesh&&h.push(x)}),e.scene.updateMatrixWorld(!0);let f=x=>(x.geometry.boundingBox||x.geometry.computeBoundingBox(),x.geometry.boundingBox.clone().applyMatrix4(x.matrixWorld)),p=e.scene.userData.mainLight,A=t?this.venueHidden:this.venueHidden={},m=async(x,I,T)=>{x.dispose();let w=x.userData.unityShader??"";if(x.userData.additive)return n;if(Hd(x))return D_(x,i,T,I?p:void 0);if(L_(x))return _l(x.name,x.userData.unity,i);if(Qd(x)&&(c.length||d))return b_(x);if(I_(x))return B_(x,i);if(Vd(x))return T_(x,i,this.venueClock,I?p:void 0);if(C_(x)||Gd(x))return R_(x,i,this.venueClock);let B=ch.test(w),S=w==="Unlit/Color";if(w==="Universal Render Pipeline/Unlit"||B||S){let g=S?x.userData.unity?.colors?._Color??[1,1,1,1]:B?[1,1,1]:x.color.toArray(),R=new bt({name:x.name,map:S?null:x.map,color:new me().setRGB(g[0],g[1],g[2],Ke),transparent:x.transparent,opacity:x.opacity,alphaTest:x.alphaTest,side:x.side,depthWrite:x.depthWrite});return x.alphaTest>0&&(R.opacity=1),R}return A[w||"(no shader)"]=(A[w||"(no shader)"]??0)+1,n},_=x=>x.userData.layer??(x.userData.pid===void 0&&x.userData.renderer===void 0?x.parent?.userData.layer:0)??0,E=new Map,y=new Map;await Promise.all(h.map(async x=>{let I=Array.isArray(x.material)?x.material:[x.material],T=v_(p,_(x)),w=y_(c,f(x),d),B=await Promise.all(I.map(async S=>{let g=E_(S)?w:void 0,R=`${S.uuid}|${T}|${g?y.get(g)??y.set(g,y.size).get(g):""}`;E.has(R)||E.set(R,m(S,T,g));let U=await E.get(R);if(U===n)return U;if(U.userData.glass)return S_(U,g);if(U.userData.ocean)return M_(U,g,!!x.geometry.attributes.tangent);let F=U.userData.lightbake||U.userData.roomBg||U.userData.skyDome||U.userData.unlitGraph?O_(U):U.clone();return U.userData.unlitGraph&&(F.uniforms.uTime=this.venueClock),U.userData.lightbake&&g&&pl(F,g),this.venueSources.set(F,U),F}));x.material=Array.isArray(x.material)?B:B[0]})),t||(this.venueMeshes=h),e.scene.traverse(x=>{x.userData.rendererEnabled===!1&&(x.visible=!1)}),t||(this.venuePaths=pb(e))}async loadTimed(e){if(!this.index.dateTime)return;let t=await(e==="3d_stage_02"?fetch(`${this.assetBase}/stage/${e}_timed.json`):Promise.resolve(new Response(null,{status:404}))).then(o=>o.ok?o.json():null).catch(()=>null);if(!t||this.disposed)return;let n=t.triggers.length?await this.loader.loadAsync(`${this.assetBase}/stage/${e}_timed.glb`).catch(()=>null):null;n&&await this.prepareVenue(n,!0);let i=t.clocks[0]?.particles.texture,s=i?await new yn().loadAsync(`${this.assetBase}/stage/${i}`).catch(()=>null):null;if(s&&(s.colorSpace=Je),this.disposed)return s?.dispose();this.timed=new Jl(t,n,this.renderer,s),this.scene.add(this.timed.group),this.invalidate()}async loadProps(e){if(!this.index.props)return;let t=await Promise.resolve(new Response(null,{status:404})).then(i=>i.ok?i.json():null).catch(()=>null);if(!t||this.disposed)return;let n=new Map;for(let i of t.props)if(!n.has(i.prop)){let s=Hm(i.prop);n.set(i.prop,this.loader.loadAsync(`${this.assetBase}/prop/${s}/${s}.glb`).then(Gm).catch(o=>(console.warn(`[live] prop ${s}:`,o),null)))}for(let i of t.props){let s=await n.get(i.prop);if(!s||this.disposed)continue;let o=s.clone(),r=o.children[0]??o;e.add(o);let l=i.images?.length?new Ul(o,this.assetBase,()=>this.invalidate()):null;this.roomProps.push({entry:i,root:r,rest:{position:r.position.clone(),quaternion:r.quaternion.clone()},screens:l})}this.invalidate()}captureProbes(e){if(!this.realtimeProbes.length||!this.venue)return;let t=!!this.lighting&&e!==this.probesCapturedAt;if(!this.probesDirty&&!t)return;let n=performance.now();if(!this.probesDirty&&n-this.probesRenderedAt<100){this.dirty=!0;return}let i=this.scene.matrixWorldAutoUpdate;this.scene.matrixWorldAutoUpdate=!1;for(let s of this.realtimeProbes)s.capture(this.renderer,this.scene,this.venue);this.scene.matrixWorldAutoUpdate=i,this.probesDirty=!1,this.probesRenderedAt=n,this.probesCapturedAt=e}async loadStageLighting(){let e=await(this.index.dmx?fetch(`${this.liveBase}/renderers.json`):Promise.resolve(new Response(null,{status:404}))).then(n=>n.ok?n.json():null).catch(()=>null);if(!e||this.disposed)return;let t=this.venuePaths;this.lighting=new hl(e,this.index.timelines,n=>t.get(n)??[],this.liveBase,(n,i)=>this.applyAvatarTrack(n,i),()=>this.invalidate()),this.probesDirty=!0,this.lighting.probeTarget={own:n=>this.venueProbes.find(i=>i.name===n)?.intensity,set:(n,i)=>{for(let s of this.venueProbes)if(s.name===n)for(let o of s.users)o.uniforms.uEnvIntensity.value=i??s.intensity}},this.invalidate()}applyAvatarTrack(e,t){for(let n of e.characters??[]){let i=this.members.get(n)?.active;if(!i?.slots.length)continue;let s=i.trackBindings.get(e);s||i.trackBindings.set(e,s=vm(e,i.slots)),this.avatarWriter.apply(t,s)}}async loadDmx(e){let t=await(this.index.dmx?fetch(`${this.liveBase}/dmx.json`):Promise.resolve(new Response(null,{status:404}))).then(i=>i.ok?i.json():null).catch(()=>null);if(!t||this.disposed)return;let n=i=>fetch(`${this.liveBase}/${i}`).then(s=>s.ok?s.json():null).finally(()=>this.invalidate());this.dmx=new Dl(t,this.index.timelines,n),this.dmxRender=new Ol(this.dmx,e,this.liveBase,()=>this.invalidate()),this.invalidate();for(let i of[this.camera,this.mirrorCamera])i.layers.enable(fs)}batchVenue(e){if(!this.disposed){try{Fm(e,this.venueMeshes,{sourceOf:t=>this.venueSources.get(t),driven:this.lighting?.drivenMaterials()??new Set,skipLayer:fs,onBatch:(t,n)=>{this.dmxRender?.replaceReceivers(t,n),this.venueBatched={batched:this.venueBatched.batched+n.length,batches:this.venueBatched.batches+1}}})}catch(t){console.warn("[live] venue batching:",t)}this.invalidate()}}get lights(){return this.dmx?{engine:this.dmx,renderer:this.dmxRender}:null}setLook(e,t){let n=t?"plain":"costume";e.lookKey!==n&&(e.lookKey=n,this.applyLook(e.looks,t))}applyLook(e,t){for(let n of e){let i=t?n.plain:n.costume;n.mesh.material=n.array?i:i[0],n.objectSpace&&(n.mesh.onBeforeRender=t?()=>{}:n.objectSpace),n.outline&&(n.outline.visible=n.outlineOn=!t),n.mesh.renderOrder=n.order,n.outline&&(n.outline.renderOrder=n.order+.5)}}nextOnStage(e,t){if(this.visibleAt(e,t))return t;for(let n of e.visibility)if(n.visible&&n.t>=t)return n.t;return 1/0}preload(e=0){if(this.lowMemory){for(let i of this.members.values()){let s=this.costumeAt(i,e);s&&this.visibleAt(i,e)&&this.loadRig(i,s)}return}let t=[],n=[];for(let i of this.members.values()){let s=this.costumeAt(i,e),o=this.visibleAt(i,e),r=this.nextOnStage(i,e);for(let l of i.worn)if(o&&l.costume===s)t.push(this.loadRig(i,l.costume));else{let c=l.costume===s?r:Math.max(r,l.from);n.push({m:i,costume:l.costume,sortKey:c})}}n.sort((i,s)=>i.sortKey-s.sortKey),Promise.all(t).then(async()=>{let i=0,s=async()=>{for(;!this.disposed&&i<n.length;){let o=n[i++];o.m.worn.some(r=>r.costume===o.costume)&&await this.loadRig(o.m,o.costume)}};await Promise.all([s(),s()])})}memberBounds(e,t,n,i){ec.makeEmpty(),t.solver.globalPositions(n).forEach((s,o)=>{t.solver.hipsAncestors.has(o)||ec.expandByPoint(Do.set(-s[0],s[1],s[2]))}),ec.getBoundingSphere(e.bounds),e.bounds.radius+=bb,ec.getSize(Do),e.height=Math.max(Do.x,Do.y,Do.z)+Tb,i.updateWorldMatrix(!0,!1);for(let s of e.heldItems){let o=s.userData.sphere;s.visible&&o&&e.bounds.union(Cb.copy(o).applyMatrix4(wb.multiplyMatrices(i.matrixWorld,s.matrix)))}}pxTall(e,t,n){let i=Math.max(.1,n.position.distanceTo(t));return e/(2*i*Math.tan($t.degToRad(n.fov/2)))*this.renderer.getSize(Eb).y}setVisible(e,t){let n=this.members.get(e);n&&(n.visible=t),this.invalidate()}rigsLoading(){let e=0;for(let t of this.members.values())for(let n of t.ready.values())n.loading&&e++;return e}diagnostics(){let e=0,t=0,n=0;for(let o of this.members.values())for(let r of o.ready.values())r.model&&(e++,r.astc&&t++,n+=r.textureBytes);let i=this.renderer.info.memory,s=this.renderer.domElement;return{motion:this.store.stats(),lip:this.lips.stats(),sub:this.subs.stats(),rigs:e,textureMB:n/1e6,astcRigs:t,textureCap:this.textureCap,rigsFreed:this.freedRigs,lowMemory:this.lowMemory,geometries:i.geometries,textures:i.textures,drawCalls:this.renderer.info.render.calls,canvas:`${s.width}\xD7${s.height}`,venue:this.showStage,venueBatched:this.venueBatched,venueHidden:this.venueHidden,culled:this.cullMembers?this.culled:null}}loadedModels(){let e=0,t=0,n=0;for(let i of this.members.values())for(let s of new Set(i.worn.map(o=>o.costume))){t++;let o=i.ready.get(s);o&&!o.loading?o.model?e++:n++:i.failed.has(s)&&n++}return{loaded:e,total:t,missing:n}}pendingStageModels(e){let t=[];for(let n of this.members.values()){if(!n.visible||!this.visibleAt(n,e))continue;let i=this.costumeAt(n,e);if(!i||n.failed.has(i))continue;let s=n.ready.get(i);(!s||s.loading)&&t.push(n.name)}return t}applyPose(e,t){let{solver:n,nodes:i}=e;for(let r of n.hipsAncestors){let l=i[r];l&&(l.position.set(0,0,0),l.quaternion.identity())}let s=n.av.hips;t.localR.forEach((r,l)=>{let c=i[l];if(!c||n.hipsAncestors.has(l))return;let u=go(r);c.quaternion.set(u[0],u[1],u[2],u[3])});let o=i[s];if(o){let r=Sn(t.hipsT);o.position.set(r[0],r[1],r[2])}e.copyFaceBones?.()}placeItems(e,t,n,i){let s=t.model,o=new Set,r=this.members.get(e.source)??e;for(let l of i&&s?Um(this.items[String(r.cid)],n):[]){let c=r.costumes[0]?.costume;for(let p of r.costumes)p.from<=l.from&&(c=p.costume);if(c!==this.entryAt(r.costumes,n)?.costume)continue;let u=this.itemTable[String(l.item)],d=u?zl(u.bone):null,h=d!==null?t.nodes[t.solver.av.bones[d]??-1]:null;if(!h||!s)continue;let f=this.itemHolder(e.cid,l.item);f.parent!==s&&s.add(f),h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(Ah,A0,Bb),t.sifas?.place(d,Ah),f.matrix.copy(Ob.copy(s.matrixWorld).invert()).multiply(Lb.compose(Ah,A0,Db)),f.matrixWorldNeedsUpdate=!0,f.visible=!0,o.add(f)}for(let l of e.heldItems)o.has(l)||(l.visible=!1);e.heldItems=o}neededCostumes(e,t){let n=this.nextOnStage(e,t)<t+mh?this.costumeEntryAt(e,t)?.costume??null:null,i=e.worn.find(o=>o.from>t&&o.from<t+mh),s=i&&this.nextOnStage(e,i.from)<i.from+mh?i.costume:null;return{current:n,next:s}}sweepRigs(e){let t=performance.now();if(!(t-this.lastRigSweep<Ab)){this.lastRigSweep=t;for(let n of this.members.values()){let{current:i,next:s}=this.neededCostumes(n,e);for(let[o,r]of n.ready)o===i||o===s||!r.loading&&r.model&&t-r.lastUsed>_b&&this.unloadRig(n,o,r)}}}unloadRig(e,t,n){let i=n.model;if(!i)return;let s=new Set(this.itemHolders.values());for(let o of[...i.children])s.has(o)&&(i.remove(o),o.visible=!1,e.heldItems.delete(o));this.scene.remove(i),this.freeParts([i],n.looks),e.active===n&&(e.active=null),e.ready.delete(t),e.rigs.delete(t),this.freedRigs++}freeParts(e,t,n=[]){let i=new Set,s=new Set,o=new Set,r=new Set,l=h=>{for(let f of tc(h))if(!s.has(f)){s.add(f);for(let p of $l(f))o.add(p)}};for(let h of e)h.traverse(f=>{let p=f;if(!p.isMesh)return;i.add(p.geometry),l(p.material);let A=f.skeleton;A&&r.add(A)});for(let h of t)l(h.costume),l(h.plain),l(h.exported);o.delete(this.gradient);let c=h=>{for(let f of tc(h))for(let p of $l(f))o.delete(p)},u=h=>{let f=h;if(!f.isMesh)return;c(f.material),i.delete(f.geometry);let p=h.skeleton;p&&r.delete(p)};this.scene.traverse(u);for(let h of[...n,...this.clones])h.traverse(u);let d=new Set(t);for(let h of this.members.values())for(let f of h.ready.values())for(let p of f.looks)d.has(p)||(c(p.costume),c(p.plain),c(p.exported));for(let h of i)h.dispose();for(let h of s)h.dispose();for(let h of o)h.dispose();for(let h of r)h.dispose()}placeShadow(e,t,n){let i=(o,r)=>{let l=t.nodes[t.solver.av.bones[o]??-1];return l?(l.updateWorldMatrix(!0,!1),r.setFromMatrixPosition(l.matrixWorld),!0):!1},s=Ib;i("Hips",s[0])&&i("LeftFoot",s[1])&&i("RightFoot",s[3])&&(i("LeftToes",s[2])||s[2].copy(s[1]),i("RightToes",s[4])||s[4].copy(s[3]),e.shadow.place(s[0],s[1],s[2],s[3],s[4],n.root[1]),e.shadow.mesh.visible=!0)}preloadItems(e){for(let t of this.items[String(e.source)]??[])this.itemHolder(e.cid,t.item)}itemHolder(e,t){let n=`${e}:${t}`,i=this.itemHolders.get(n);if(!i){let s=new Zt;s.name=`item:${n}`,s.matrixAutoUpdate=!1,s.visible=!1,i=s,this.itemHolders.set(n,s);let o=Nm(t);this.loader.loadAsync(`${this.assetBase}/item/${o}/${o}.glb`).then(km).then(r=>{this.disposed||(r.updateMatrixWorld(!0),s.userData.sphere=new yt().setFromObject(r).getBoundingSphere(new Mt),s.add(r),this.invalidate())}).catch(r=>console.warn(`[live] item ${o}:`,r))}return i}drawSkeleton(e,t,n,i){if(e.skeleton.visible=i,!i)return;let s=t.solver.globalPositions(n),o=t.solver.av,r=[];o.nodes.forEach((u,d)=>{if(u.parent<0||t.solver.hipsAncestors.has(u.parent))return;let h=Sn(s[u.parent]),f=Sn(s[d]);r.push(...h,...f)});let l=e.skeleton.geometry,c=l.getAttribute("position");!c||c.count*3!==r.length?l.setAttribute("position",new Et(r,3)):(c.array.set(r),c.needsUpdate=!0),l.computeBoundingSphere()}facesFor(e){return this.faces==="all"?!0:this.faces==="off"?!1:(n=>this.pxTall(yb,e.hips,n)>=vb)(this.camera)}invalidate(){this.dirty=!0}needsUpdate(e){return this.store.prefetch(e),this.lips.prefetch(e),this.subBones&&this.subs.prefetch(e),this.lent?!1:this.dirty||e!==this.drawnT||this.settingsKey()!==this.drawnKey}settingsKey(){return[this.plain,this.mirror,this.follow,this.fanCamActive,this.subBones,this.movingLights,this.faces,this.bloom,this.cullMembers,this.store.version,this.lips.version,this.subs.version].join()}update(e){if(this.disposed||this.lent)return;this.lowMemory&&this.sweepRigs(e),this.dirty=!1,this.drawnT=e,this.drawnKey=this.settingsKey(),this.time=e,this.store.prefetch(e),this.lips.prefetch(e),this.subBones&&this.subs.prefetch(e);for(let s of this.members.values()){s.drawn=!1;let o=this.costumeEntryAt(s,e);if(!o)continue;let r=o.costume;s.onStage=this.visibleAt(s,e);let l=this.neededCostumes(s,e);if(l.current&&(this.loadRig(s,r),this.preloadItems(s)),l.next){this.loadRig(s,l.next);let E=s.ready.get(l.next);E&&(E.lastUsed=performance.now())}let c=s.ready.get(r)??null;c&&l.current&&(c.lastUsed=performance.now());for(let E of s.ready.values())E!==c&&E.model&&(E.model.visible=!1);s.shadow&&(s.shadow.mesh.visible=!1);let u=s.source===s.cid?s:this.members.get(s.source),d=s.onStage&&(u===s||this.visibleAt(u,e))?this.store.sample(u.cid,e,this.muscles):null,h=d&&c?this.stageRoot(s,o,e,d.pos,[0,0,0]):null;if(s.present=!!d&&(!c||!!h),!c||!d||!h){c?.model&&(c.model.visible=!1),s.skeleton.visible=!1,s.pose=null;continue}let f=this.stageRotation(o,d.rot),p=c.solver.solve(d.muscles,h,f);s.pose=p,s.bounds.radius=0;let A=Sn(h);s.hips.set(A[0],A[1],A[2]);let m=go(f),_=new M(0,0,1).applyQuaternion(new Pe(m[0],m[1],m[2],m[3])).setY(0);if(_.lengthSq()>1e-6&&s.facing.copy(_.normalize()),c.model){let E=s.visible;if(c.model.visible=E,s.drawn=E,E){this.setLook(c,this.plain),this.applyPose(c,p),c.sifas?.(e,this.lips.sample(u.cid,e));let y=this.subBones?this.subs.sample(u.cid,e,d.blend):null,x=xs(Gi(r))===xs(this.entryAt(u.costumes,e)?.costume??r);y?(c.sub.move.forEach((I,T)=>{I&&(x?I.position.set(-y.pos[T*3],y.pos[T*3+1],y.pos[T*3+2]):c.subRest.move[T]&&I.position.copy(c.subRest.move[T]))}),c.sub.rotate.forEach((I,T)=>{I&&I.quaternion.set(y.rot[T*4],-y.rot[T*4+1],-y.rot[T*4+2],y.rot[T*4+3])})):c.subBones?c.subBones():(c.sub.move.forEach((I,T)=>I&&c.subRest.move[T]&&I.position.copy(c.subRest.move[T])),c.sub.rotate.forEach((I,T)=>I&&c.subRest.rotate[T]&&I.quaternion.copy(c.subRest.rotate[T]))),c.face&&this.facesFor(s)?(c.face.apply(this.faceExpression(c,u,e),this.lips.sample(u.cid,e),p_(s.cid,e)),c.faceResting=!1):c.face&&!c.faceResting&&(c.face.rest(),c.faceResting=!0)}this.placeItems(s,c,e,E),this.cullMembers&&E&&this.memberBounds(s,c,p,c.model),s.shadow&&E&&Wm(s.shadowChanges,e)&&this.placeShadow(s,c,o)}this.drawSkeleton(s,c,p,s.visible&&!c.model),s.active=c}if(this.boneCache.clear(),this.avatarWriter.reset(),this.venue?.visible){this.venueClock.value=e;for(let s of this.roomProps)s.root.visible=Vm(s.root,s.rest,s.entry,e),s.screens?.show(Qm(s.entry,e));this.lighting?.update(e),this.captureProbes(e),this.dmxRender&&(this.dmxRender.pools=this.movingLights==="full"),this.movingLights==="off"?this.dmxRender?.hide():(this.dmx?.update(e),this.dmxRender?.update(e,this.dmx?.aim(this.lookAtEnv)),this.dmx&&!this.dmx.ready&&(this.dirty=!0))}let t=performance.now(),n=(t-this.lastFrame)/1e3,i=n>.25?1/60:Math.min(.1,n);if(this.lastFrame=t,this.timed&&this.index.dateTime&&(this.timed.group.visible=!!this.venue?.visible,this.timed.group.visible&&(this.timed.resize(this.renderer.domElement.height,this.camera.fov),this.timed.update(i0(this.index.dateTime,e),i),this.timed.animating&&(this.dirty=!0))),this.follow!==null&&!this.fanCamActive&&!this.fixedView){let s=this.members.get(this.follow);if(s?.present){let r=new M(s.hips.x,this.controls.target.y,s.hips.z).sub(this.controls.target).multiplyScalar(.15);this.controls.target.add(r),this.camera.position.add(r),r.lengthSq()>1e-8&&(this.dirty=!0)}}if(this.fanCamActive&&this.follow!==null){let s=this.focusTarget(this.follow);this.applyCameraPose(this.idolCam.step(s,e,i)),s&&this.controls.target.set(-s.head[0],s.head[1],s.head[2]),this.idolCam.settling&&(this.dirty=!0)}else this.fixedView&&this.fixedCams?this.applyCameraPose(this.fixedCams[this.fixedView].pose()):this.onAir&&(this.cameraTrack||this.timelineCams)?this.applyBroadcastCamera(e):this.onAir&&this.autoCamera?this.autoCamera(e):this.controls.update();this.render()}setOnAir(e){e!==this.onAir&&(e&&this.fixedView&&(this.fixedView=null,this.idolInput.enabled=this.fanCamActive),this.onAir=e,this.controls.enabled=!e,e||(this.camera.fov=Lo,this.camera.up.set(0,1,0),this.camera.updateProjectionMatrix(),this.setCamera(this.lastPreset)),this.invalidate())}timelinePose(e){let t=this.timelineCams;if(!t)return null;let n=this.index.timelineCameras??[],i=this.index.timelines,s=-1;for(let c=0;c<i.length;c++)i[c].start<=e&&(s=c);let o=i[s],r=i[s+1],l=o&&n.includes(o.timeline)?o.timeline:null;return t.keep(l,r&&n.includes(r.timeline)&&r.start-e<30?r.timeline:null),l?t.pose(l,e-o.start,(c,u)=>this.boneWorld(c,u)):null}boneWorld(e,t){let n=this.members.get(e),i=n?.active;if(!n?.present||!n.pose||!i)return null;this.boneCache.has(e)||this.boneCache.set(e,i.solver.globalPositions(n.pose));let s=zl(t),o=s===null?void 0:i.solver.av.bones[s];return o===void 0?null:this.boneCache.get(e)?.[o]??null}boneWorldAt(e,t,n){if(Math.abs(n-this.time)<1e-6)return this.boneWorld(e,t);let i=this.members.get(e),s=i?.active,o=i&&this.members.get(i.source),r=i&&o&&s&&this.visibleAt(i,n)&&this.visibleAt(o,n)?this.costumeEntryAt(i,n):null;if(!r)return null;let l=this.store.sample(o.cid,n,this.aimMuscles),c=l&&this.stageRoot(i,r,n,l.pos,[0,0,0]);if(!l||!c)return null;let u=zl(t),d=u===null?void 0:s.solver.av.bones[u];return d===void 0?null:s.solver.globalPositions(s.solver.solve(l.muscles,c,this.stageRotation(r,l.rot)))[d]??null}applyBroadcastCamera(e){if(this.index.camera&&!this.cameraTrack)return;let[t,n]=this.cameraTrack?Xm(this.cameraTrack,e)??[0,0]:[10,0],i;if(t===10)i=this.timelinePose(e);else if(t===2){let s=this.targetCams.get(n);s||this.targetCams.set(n,s=new Wl),i=s.step(this.focusTarget(Math.floor(n/100)),e)}else i=Km(this.cameraTrack,this.index.cameras??[],e);i&&this.applyCameraPose(i)}applyCameraPose(e){let t=Sn(e.position),n=Sn(Qt(e.rotation,[0,0,1])),i=Sn(Qt(e.rotation,[0,1,0]));this.camera.position.set(t[0],t[1],t[2]),this.camera.up.set(i[0],i[1],i[2]),this.camera.lookAt(t[0]+n[0],t[1]+n[1],t[2]+n[2]),this.controls.target.set(t[0]+n[0]*3,t[1]+n[1]*3,t[2]+n[2]*3),this.camera.fov!==e.fov&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix())}};var xh={Hips:"Hips",Spine:"Spine",Chest:"Spine1",UpperChest:"Spine2",Neck:"Neck",Head:"Head"};for(let a of["Left","Right"]){for(let[e,t]of Object.entries({UpperLeg:"UpLeg",LowerLeg:"Leg",Foot:"Foot",Toes:"ToeBase",Shoulder:"Shoulder",UpperArm:"Arm",LowerArm:"ForeArm",Hand:"Hand"}))xh[a+e]=a+t;for(let e of["Thumb","Index","Middle","Ring","Little"])for(let[t,n]of["Proximal","Intermediate","Distal"].entries())xh[a+e+n]=a+"Hand"+(e==="Little"?"Pinky":e)+(t+1)}function y0(a){let e=0;for(;a.parent;a=a.parent)e++;return e}function zb(a){let e=i=>i?.userData.originalName||i?.name.replace(/__\d+$/,""),t,n=[];if(a.traverse(i=>{e(i)==="Head_Face"&&(e(i.parent)==="Head_All"?t=i:/_facedynamic$/i.test(e(i.parent))&&n.push(i))}),!!t)for(let i of n)i.children.some(s=>e(s)==="Face_Root")&&(t.parent.add(i),i.position.copy(t.position),i.quaternion.copy(t.quaternion),i.scale.copy(t.scale),i.updateMatrix())}function E0(a,e,t){let n=a.model,i=new Map,s=new Map,o=new Map;zb(e);let r=new Map;for(let L of a.slots){let V=L.materials[0]?.uniforms;V?._KeyLightColor&&!r.has(L.category)&&r.set(L.category,V)}let l=new ce(1,1,1,1);function c(L){if(!L.color||!r.size)return;let V=/hair/i.test(L.name)?1:/face|eye|mouth/i.test(L.name)?0:/skin/i.test(L.name)?3:2,k=r.get(V)||r.get(2)||r.values().next().value,X=L.color.clone();L.onBeforeRender=()=>{let N=k._OverrideMainLightColor?.value?k._KeyLightColor.value:k._MainLightColor?.value||l,$=k._AmbientColor?.value||N,te=k._MainLightIntensity?.value??1,re=(Me,q)=>Math.min(1.18,Math.max(0,Me*te*.81+q*.19));L.color.setRGB(re(N.x,$.x),re(N.y,$.y),re(N.z,$.z)).multiply(X)}}for(let[L,V]of Object.entries(a.solver.av.bones))a.nodes[V]&&i.set(L,a.nodes[V]);n.traverse(L=>{L.isMesh&&L.layers.disableAll()}),e.traverse(L=>{if(L.userData.originalName&&s.set(L.userData.originalName,L),L.isMesh){L.frustumCulled=!1;for(let V of[L.material].flat())c(V);if(L.morphTargetInfluences){let V=L;for(;V&&V.userData.elichika_node==null;)V=V.parent;V&&o.set(V.userData.elichika_node,L.morphTargetInfluences)}}});let u=["mouth-a","mouth-i","mouth-u","mouth-e","mouth-o","mouth-closed","eyes-closed"].map(L=>(t?.find(V=>V.id===L)?.targets||[]).map(V=>[o.get(V.node),V.index]));n.add(e),n.updateWorldMatrix(!0,!0);let d=new Pe,h=new Pe,f=new Pe;n.getWorldQuaternion(d),h.copy(d).invert();let p=[];for(let[L,V]of Object.entries(xh)){let k=i.get(L),X=s.get(V);if(!k||!X)continue;let N=k.getWorldQuaternion(new Pe).premultiply(h).invert(),$=X.getWorldQuaternion(new Pe).premultiply(h);p.push({human:L,from:k,to:X,sourceInverse:N,targetRest:$})}p.sort((L,V)=>y0(L.to)-y0(V.to));let A=new Map(p.map(L=>[L.human,L]));function m(L,V,k){return V[k].getWorldPosition(new M).sub(L[k].getWorldPosition(new M)).applyQuaternion(h)}let _=1;for(let L of["Left","Right"]){for(let X of[["Shoulder","UpperArm","LowerArm","Hand"],["UpperLeg","LowerLeg","Foot"]])for(let N=1;N<X.length;N++){let $=A.get(L+X[N-1]),te=A.get(L+X[N]);if(!$||!te)continue;let re=new Pe().setFromUnitVectors(m($,te,"to").normalize(),m($,te,"from").normalize());if($.targetRest.premultiply(re),X[N]==="Hand")for(let Me of p)(Me===te||Me.human.startsWith(L)&&/Proximal|Intermediate|Distal/.test(Me.human))&&Me.targetRest.premultiply(re)}let V=A.get(L+"UpperLeg"),k=A.get(L+"Foot");V&&k&&(_=m(V,k,"to").length()/m(V,k,"from").length())}let E=p.find(L=>L.human==="Hips");if(!E||p.length<19)throw new Error("The selected Hasunosora costume is missing compatible humanoid joints.");let y=new pe,x=new pe,I=n.worldToLocal(E.from.getWorldPosition(new M)),T=n.worldToLocal(E.to.getWorldPosition(new M)),w=new M,B=new Pe,S=new Pe,g=$t.clamp(_,.75,1.25),R=(L,V)=>{n.updateWorldMatrix(!0,!0),y.copy(n.matrixWorld).invert(),E.from.getWorldPosition(w).applyMatrix4(y).sub(I),w.y*=g,w.add(T).applyMatrix4(n.matrixWorld),E.to.parent.updateWorldMatrix(!0,!1),x.copy(E.to.parent.matrixWorld).invert(),E.to.position.copy(w.applyMatrix4(x));for(let{from:X,to:N,sourceInverse:$,targetRest:te}of p)X.getWorldQuaternion(f),B.copy(f).multiply($).multiply(te),N.parent.getWorldQuaternion(S).invert(),N.quaternion.copy(S.multiply(B)).normalize();let k=Math.max(0,1-Math.abs(L%3.87-2.1)/.09);u.forEach((X,N)=>{for(let[$,te]of X)$&&($[te]=N===6?k:V[N])})},U=new M,F=new M;return R.place=(L,V)=>{let k=A.get(L);if(!k)return;let X=A.get(L.replace(/Hand$/,"MiddleProximal"));k.to.getWorldPosition(U),X&&X!==k?(U.lerp(X.to.getWorldPosition(F),.65),V.lerp(X.from.getWorldPosition(F),.65),U.sub(V),k.from.getWorldPosition(V).add(U)):V.copy(U)},R}function b0(a,e){let t=[...a.members.values()].filter(h=>h.present&&h.drawn).map(h=>h.hips);if(!t.length)return;let n=new M;for(let h of t)n.add(h);n.divideScalar(t.length);let i=a.camera,s=a.audience.clone().setY(0).normalize(),o=new M().crossVectors(new M(0,1,0),s),r=Math.floor(e/7),l=r%3===1,c=l?t[Math.floor(r/3)%t.length].clone():n;c.y+=l?.34:.02;let u=Math.max(...t.map(h=>Math.abs(h.clone().sub(n).dot(o)))),d=l?2.05:Math.max(3.7,2+(u+.8)/(Math.max(.7,i.aspect)*.32));i.position.copy(c).addScaledVector(s,d).addScaledVector(o,Math.sin(e*.26)*d*.12),i.position.y+=l?.14:d*.11,i.fov=36,i.lookAt(c),i.updateProjectionMatrix()}function lM(a,e,t){let n,i,s,o=0,r=!1,l=!1,c,u,d=0,h=e+"/"+t.date;function f(){n&&n.needsUpdate(s+o)&&n.update(s+o)}function p(){cancelAnimationFrame(c),r&&!l&&n&&(f(),c=requestAnimationFrame(p))}function A(){d++,cancelAnimationFrame(c),u?.disconnect(),n?.dispose(),n=null}return{dispose:A,resize(){n?.resize()},setVisible(m){r=m,m&&n?.resize(),p()},setPlaying(m){l=m,p()},seek(m){o=m,f()},playbackFrame(m){o=m,f()},setCamera(m){n?.setOnAir(m!=="orbit"),p()},resetOrbit(){n?.setCamera("front"),p()},freeView:{state:()=>({distance:n.controls.getDistance()}),setDistance(m){let _=n.controls.target;n.camera.position.sub(_).setLength(Math.min(80,Math.max(.2,m))).add(_),n.controls.update()}},async load(m,{onProgress:_}){A();let E=d;o=0;let y=await fetch(h+"/"+(t.key==="882"?"index":t.key)+".json");if(!y.ok)throw Error("Fes index "+y.status);let x=await y.json();if(E!==d)return;x.members=t.singers.map(g=>x.members.find(R=>R.characterId===g-1e5)),x.members.forEach((g,R)=>{let U=t.changes?.[g.characterId];if(!U)return;let F=g.costumes[0],L=t.default[R].costume;g.costumes=[{...F,costume:"3d_costume_"+(L-3e9)}],m.performers[R].costume===L&&g.costumes.push({...F,from:U[0]})}),x.camera=!!(x.camera&&t.cam),x.dmx=t.dmx,s=x.timelines[0].start,i=new al(h,x),i.prefetch(s),n=new nc(a,i,x,e,h),n.useAstc=!1,!n.textureCap&&x.members.length>=5&&(n.textureCap=1024),t.changes&&(n.textureCap=512),u=new ResizeObserver(()=>n?.resize()),u.observe(a);let I=new Map,T=new Map;n.autoCamera=g=>b0(n,g-s);for(let g of[n.lips,n.subs]){let R=g.chunks,U=R.urlFor;typeof U=="function"&&(R.urlFor=F=>x.chunks.some(L=>Math.round(L.start/x.chunkSeconds)===F)?U(F):null)}if(await Promise.all(m.performers.map(async(g,R)=>{let U=x.members[R].characterId;if(!g.glb){if(g.costume===t.default[R].costume)return;T.set(U,{costume:"3d_costume_"+(g.costume-3e9)});return}let F=await n.loader.loadAsync(g.glb);I.set(U,{model:F.scene,controls:g.controls})})),E!==d)return;let w;n.onRig=(g,R)=>{if(R.model.getObjectByName("3d_costume_3018102201")){let F=R.model.getObjectByName("Model");F&&Math.abs(F.position.y-.849063)<.001&&(F.position.set(0,0,0),F.updateMatrix())}let U=I.get(g);if(U)try{R.sifas=E0(R,U.model,U.controls)}catch(F){throw w=F,F}},n.setCast(T);let B=x.timelines[0].timeline;n.timelineCams?.keep(null,B),n.setOnAir(!0),n.setStage(!0),n.preload(s);let S=performance.now()+12e4;for(;E===d;){f();let g=n.loadedModels();if(_({done:g.loaded,total:g.total+1}),w)throw w;if(g.missing)throw Error("Fes costume unavailable");if(i.isReady(s)&&!n.stageLoading&&!n.pendingStageModels(s).length&&(n.lowMemory?n.rigsLoading()===0:g.loaded===g.total)&&n.venue&&(!t.dmx||n.dmx&&n.lighting)&&(!x.camera||n.cameraTrack)&&(!t.cam||n.timelineCams.ready.get(B)))break;if(performance.now()>S)throw Error("Fes stage load timeout");await new Promise(R=>setTimeout(R,120))}p()},diagnostics(){return n?.diagnostics()}}}export{lM as create};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
