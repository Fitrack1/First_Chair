var g0=Object.defineProperty;var x0=(i,e)=>{for(var t in e)g0(i,t,{get:e[t],enumerable:!0})};var kf=0,eu=1,Of=2;var tu=1,Dc=2,Si=3,ci=0,Sn=1,Kt=2,li=0,zs=1,nu=2,iu=3,su=4,Nc=5,us=100,Bf=101,zf=102,Hf=103,Uc=104,Vf=200,ha=201,Gf=202,Wf=203,mc=204,gc=205,Xf=206,qf=207,Yf=208,Kf=209,$f=210,Zf=211,jf=212,Jf=213,Qf=214,Fc=0,kc=1,Oc=2,Hs=3,Bc=4,zc=5,Hc=6,Vc=7,Gc=0,ep=1,tp=2,Yi=0,np=1,ip=2,sp=3,Wc=4,rp=5,op=6,ap=7,Gh="attached",cp="detached",ru=300,Js=301,Qs=302,Xc=303,qc=304,ua=306,_n=1e3,zn=1001,Br=1002,cn=1003,Yc=1004;var er=1005;var Qt=1006,Qr=1007;var hi=1008;var Gn=1009,ou=1010,au=1011,eo=1012,Kc=1013,ms=1014,wn=1015,gs=1016,$c=1017,Zc=1018,to=1020,cu=35902,lu=35899,hu=1021,uu=1022,Tn=1023,zr=1026,no=1027,io=1028,jc=1029,so=1030,Jc=1031;var Qc=1033,da=33776,fa=33777,pa=33778,ma=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,cl=37809,ll=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,_l=37820,yl=37821,Ml=36492,bl=36494,Sl=36495,wl=36283,Tl=36284,El=36285,Al=36286;var Vs=2300,Gs=2301,pc=2302,Wh=2400,Xh=2401,qh=2402,lp=2500;var du=0,ga=1,ro=2,hp=3200,Rl=3201;var Cl=0,up=1,Ki="",Ot="srgb",qt="srgb-linear",Bo="linear",wt="srgb";var Bs=7680;var Yh=519,dp=512,fp=513,pp=514,fu=515,mp=516,gp=517,xp=518,vp=519,xc=35044;var pu="300 es",oi=2e3,zo=2001;var Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,ko=Math.PI/180,Ws=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function v0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _0(i,e,t){return i!==e?(t-i)/(e-i):0}function Oo(i,e,t){return(1-t)*i+t*e}function y0(i,e,t,n){return Oo(i,e,1-Math.exp(-t*n))}function M0(i,e=1){return e-Math.abs(mu(i,e*2)-e)}function b0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function S0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function w0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function T0(i,e){return i+Math.random()*(e-i)}function E0(i){return i*(.5-Math.random())}function A0(i){i!==void 0&&(ef=i);let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R0(i){return i*ko}function C0(i){return i*Ws}function I0(i){return(i&i-1)===0&&i!==0}function P0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function L0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xs={DEG2RAD:ko,RAD2DEG:Ws,generateUUID:ai,clamp:ct,euclideanModulo:mu,mapLinear:v0,inverseLerp:_0,lerp:Oo,damp:y0,pingpong:M0,smoothstep:b0,smootherstep:S0,randInt:w0,randFloat:T0,randFloatSpread:E0,seededRandom:A0,degToRad:R0,radToDeg:C0,isPowerOfTwo:I0,ceilPowerOfTwo:P0,floorPowerOfTwo:L0,setQuaternionFromProperEuler:D0,normalize:St,denormalize:ri},Xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==m){let x=1-a,g=c*d+l*f+h*m+u*v,w=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let E=Math.sqrt(S),R=Math.atan2(E,g*w);x=Math.sin(x*R)/E,a=Math.sin(a*R)/E}let M=a*w;if(c=c*x+d*M,l=l*x+f*M,h=h*x+m*M,u=u*x+v*M,x===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gh.copy(this).projectOnVector(e),this.sub(gh)}reflect(e){return this.sub(gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gh=new F,tf=new Tt,rt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],x=s[3],g=s[6],w=s[1],S=s[4],M=s[7],E=s[2],R=s[5],L=s[8];return r[0]=o*v+a*w+c*E,r[3]=o*x+a*S+c*R,r[6]=o*g+a*M+c*L,r[1]=l*v+h*w+u*E,r[4]=l*x+h*S+u*R,r[7]=l*g+h*M+u*L,r[2]=d*v+f*w+m*E,r[5]=d*x+f*S+m*R,r[8]=d*g+f*M+m*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xh.makeScale(e,t)),this}rotate(e){return this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xh=new rt;function gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _p(){let i=Hr("canvas");return i.style.display="block",i}var nf={};function Vr(i){i in nf||(nf[i]=!0,console.warn(i))}function yp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let i={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qt]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var mt=N0();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Hr("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,Gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vh(s[o].image)):r.push(vh(s[o]))}else r=vh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F0=0,_h=new F,Yt=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=Qt,o=hi,a=Tn,c=Gn,l=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ai(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=ru;Yt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],v=c[2],x=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(f+1)/2,E=(g+1)/2,R=(h+d)/4,L=(u+v)/4,D=(m+x)/4;return S>M&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=L/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=D/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=L/r,s=D/r),this.set(n,s,r,t),this}let w=Math.sqrt((x-m)*(x-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(x-m)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Yt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ho=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),Xa.subVectors(this.max,Co),Tr.subVectors(e.a,Co),Er.subVectors(e.b,Co),Ar.subVectors(e.c,Co),ss.subVectors(Er,Tr),rs.subVectors(Ar,Er),Us.subVectors(Tr,Ar);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Us.z,Us.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Us.z,0,-Us.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Us.y,Us.x,0];return!yh(t,Tr,Er,Ar,Xa)||(t=[1,0,0,0,1,0,0,0,1],!yh(t,Tr,Er,Ar,Xa))?!1:(qa.crossVectors(ss,rs),t=[qa.x,qa.y,qa.z],yh(t,Tr,Er,Ar,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new F,new F,new F,new F,new F,new F,new F,new F],ni=new F,Wa=new Hn,Tr=new F,Er=new F,Ar=new F,ss=new F,rs=new F,Us=new F,Co=new F,Xa=new F,qa=new F,Fs=new F;function yh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=e.dot(Fs),l=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var k0=new Hn,Io=new F,Mh=new F,Pn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):k0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Mh)),this.expandByPoint(Io.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=new F,bh=new F,Ya=new F,os=new F,Sh=new F,Ka=new F,wh=new F,Xs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bh.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),os.copy(this.origin).sub(bh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ya),a=os.dot(this.direction),c=-os.dot(Ya),l=os.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bh).addScaledVector(Ya,d),f}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){Sh.subVectors(t,e),Ka.subVectors(n,e),wh.crossVectors(Sh,Ka);let o=this.direction.dot(wh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,e);let c=a*this.direction.dot(Ka.crossVectors(os,Ka));if(c<0)return null;let l=a*this.direction.dot(Sh.cross(os));if(l<0||c+l>o)return null;let h=-a*os.dot(wh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,m,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,v,x)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,v,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d+v*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,B0)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),as.crossVectors(n,On),as.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),as.crossVectors(n,On)),as.normalize(),$a.crossVectors(On,as),s[0]=as.x,s[4]=$a.x,s[8]=On.x,s[1]=as.y,s[5]=$a.y,s[9]=On.y,s[2]=as.z,s[6]=$a.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],x=n[10],g=n[14],w=n[3],S=n[7],M=n[11],E=n[15],R=s[0],L=s[4],D=s[8],_=s[12],y=s[1],A=s[5],P=s[9],N=s[13],z=s[2],X=s[6],K=s[10],ee=s[14],G=s[3],ae=s[7],se=s[11],Ie=s[15];return r[0]=o*R+a*y+c*z+l*G,r[4]=o*L+a*A+c*X+l*ae,r[8]=o*D+a*P+c*K+l*se,r[12]=o*_+a*N+c*ee+l*Ie,r[1]=h*R+u*y+d*z+f*G,r[5]=h*L+u*A+d*X+f*ae,r[9]=h*D+u*P+d*K+f*se,r[13]=h*_+u*N+d*ee+f*Ie,r[2]=m*R+v*y+x*z+g*G,r[6]=m*L+v*A+x*X+g*ae,r[10]=m*D+v*P+x*K+g*se,r[14]=m*_+v*N+x*ee+g*Ie,r[3]=w*R+S*y+M*z+E*G,r[7]=w*L+S*A+M*X+E*ae,r[11]=w*D+S*P+M*K+E*se,r[15]=w*_+S*N+M*ee+E*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],x=e[11],g=e[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+x*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+g*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],x=e[14],g=e[15],w=u*x*l-v*d*l+v*c*f-a*x*f-u*c*g+a*d*g,S=m*d*l-h*x*l-m*c*f+o*x*f+h*c*g-o*d*g,M=h*v*l-m*u*l+m*a*f-o*v*f-h*a*g+o*u*g,E=m*u*c-h*v*c-m*a*d+o*v*d+h*a*x-o*u*x,R=t*w+n*S+s*M+r*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return e[0]=w*L,e[1]=(v*d*r-u*x*r-v*s*f+n*x*f+u*s*g-n*d*g)*L,e[2]=(a*x*r-v*c*r+v*s*l-n*x*l-a*s*g+n*c*g)*L,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*L,e[4]=S*L,e[5]=(h*x*r-m*d*r+m*s*f-t*x*f-h*s*g+t*d*g)*L,e[6]=(m*c*r-o*x*r-m*s*l+t*x*l+o*s*g-t*c*g)*L,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*L,e[8]=M*L,e[9]=(m*u*r-h*v*r-m*n*f+t*v*f+h*n*g-t*u*g)*L,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*g+t*a*g)*L,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*L,e[12]=E*L,e[13]=(h*v*s-m*u*s+m*n*d-t*v*d-h*n*x+t*u*x)*L,e[14]=(m*a*s-o*v*s-m*n*c+t*v*c+o*n*x-t*a*x)*L,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,v=o*h,x=o*u,g=a*u,w=c*l,S=c*h,M=c*u,E=n.x,R=n.y,L=n.z;return s[0]=(1-(v+g))*E,s[1]=(f+M)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(d+g))*R,s[6]=(x+w)*R,s[7]=0,s[8]=(m+S)*L,s[9]=(x-w)*L,s[10]=(1-(d+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let l=1/r,h=1/o,u=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=oi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===oi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===zo)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===oi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===zo)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rr=new F,ii=new Be,O0=new F(0,0,0),B0=new F(1,1,1),as=new F,$a=new F,On=new F,of=new Be,af=new Tt,en=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return af.setFromEuler(this),this.setFromQuaternion(af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z0=0,cf=new F,Cr=new Tt,Li=new Be,Za=new F,Po=new F,H0=new F,V0=new Tt,lf=new F(1,0,0),hf=new F(0,1,0),uf=new F(0,0,1),df={type:"added"},G0={type:"removed"},Ir={type:"childadded",child:null},Th={type:"childremoved",child:null},Bt=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new en,n=new Tt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new rt}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(lf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return cf.copy(e).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Po,Za,this.up):Li.lookAt(Za,Po,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Li),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(df),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G0),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(df),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new F(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new F,Di=new F,Eh=new F,Ni=new F,Pr=new F,Lr=new F,ff=new F,Ah=new F,Rh=new F,Ch=new F,Ih=new ht,Ph=new ht,Lh=new ht,hs=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Di.subVectors(n,t),Eh.subVectors(e,t);let o=si.dot(si),a=si.dot(Di),c=si.dot(Eh),l=Di.dot(Di),h=Di.dot(Eh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ih.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Ih.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,n),Lh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ih,r.x),o.addScaledVector(Ph,r.y),o.addScaledVector(Lh,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Di.subVectors(e,t),si.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),si.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Lr.subVectors(r,n),Ah.subVectors(e,n);let c=Pr.dot(Ah),l=Lr.dot(Ah);if(c<=0&&l<=0)return t.copy(n);Rh.subVectors(e,s);let h=Pr.dot(Rh),u=Lr.dot(Rh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Pr,o);Ch.subVectors(e,r);let f=Pr.dot(Ch),m=Lr.dot(Ch);if(m>=0&&f<=m)return t.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Lr,a);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return ff.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(ff,a);let g=1/(x+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ja={h:0,s:0,l:0};function Dh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=mu(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dh(o,r,e+1/3),this.g=Dh(o,r,e),this.b=Dh(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Mp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return mt.workingToColorSpace(dn.copy(this),e),Math.round(ct(dn.r*255,0,255))*65536+Math.round(ct(dn.g*255,0,255))*256+Math.round(ct(dn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Ot){mt.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(ja);let n=Oo(cs.h,ja.h,t),s=Oo(cs.s,ja.s,t),r=Oo(cs.l,ja.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Ce;Ce.NAMES=Mp;var W0=0,Mn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=zs,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mc&&(n.blendSrc=this.blendSrc),this.blendDst!==gc&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vn=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fi=X0();function X0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function q0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ct(i,-65504,65504),Fi.floatView[0]=i;let e=Fi.uint32View[0],t=e>>23&511;return Fi.baseTable[t]+((e&8388607)>>Fi.shiftTable[t])}function Y0(i){let e=i>>10;return Fi.uint32View[0]=Fi.mantissaTable[Fi.offsetTable[e]+(i&1023)]+Fi.exponentTable[e],Fi.floatView[0]}var Go=class{static toHalfFloat(e){return q0(e)}static fromHalfFloat(e){return Y0(e)}},Zt=new F,Ja=new Xe,K0=0,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xc&&(e.usage=this.usage),e}};var Wo=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xo=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$0=0,Zn=new Be,Nh=new Bt,Dr=new F,Bn=new Hn,Lo=new Hn,rn=new F,It=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?Xo:Wo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Bn.min,Lo.min),Bn.expandByPoint(rn),rn.addVectors(Bn.max,Lo.max),Bn.expandByPoint(rn)):(Bn.expandByPoint(Lo.min),Bn.expandByPoint(Lo.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(Dr.fromBufferAttribute(e,l),rn.add(Dr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new F,c[D]=new F;let l=new F,h=new F,u=new F,d=new Xe,f=new Xe,m=new Xe,v=new F,x=new F;function g(D,_,y){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(A),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),a[D].add(v),a[_].add(v),a[y].add(v),c[D].add(x),c[_].add(x),c[y].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,_=w.length;D<_;++D){let y=w[D],A=y.start,P=y.count;for(let N=A,z=A+P;N<z;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new F,M=new F,E=new F,R=new F;function L(D){E.fromBufferAttribute(s,D),R.copy(E);let _=a[D];S.copy(_),S.sub(E.multiplyScalar(E.dot(_))).normalize(),M.crossVectors(R,_);let A=M.dot(c[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,A)}for(let D=0,_=w.length;D<_;++D){let y=w[D],A=y.start,P=y.count;for(let N=A,z=A+P;N<z;N+=3)L(e.getX(N+0)),L(e.getX(N+1)),L(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let v=0,x=c.length;v<x;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new Be,ks=new Xs,Qa=new Pn,mf=new F,ec=new F,tc=new F,nc=new F,Uh=new F,ic=new F,gf=new F,sc=new F,ut=class extends Bt{constructor(e=new It,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ic.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Uh.fromBufferAttribute(u,e),o?ic.addScaledVector(Uh,h):ic.addScaledVector(Uh.sub(t),h))}t.add(ic)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(Qa.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Qa,mf)===null||ks.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(r).invert(),ks.copy(e.ray).applyMatrix4(pf),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let x=d[m],g=o[x.materialIndex],w=Math.max(x.start,f.start),S=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let M=w,E=S;M<E;M+=3){let R=a.getX(M),L=a.getX(M+1),D=a.getX(M+2);s=rc(this,g,e,n,l,h,u,R,L,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let x=m,g=v;x<g;x+=3){let w=a.getX(x),S=a.getX(x+1),M=a.getX(x+2);s=rc(this,o,e,n,l,h,u,w,S,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let x=d[m],g=o[x.materialIndex],w=Math.max(x.start,f.start),S=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let M=w,E=S;M<E;M+=3){let R=M,L=M+1,D=M+2;s=rc(this,g,e,n,l,h,u,R,L,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let x=m,g=v;x<g;x+=3){let w=x,S=x+1,M=x+2;s=rc(this,o,e,n,l,h,u,w,S,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Z0(i,e,t,n,s,r,o,a){let c;if(e.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ci,a),c===null)return null;sc.copy(a),sc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sc);return l<t.near||l>t.far?null:{distance:l,point:sc.clone(),object:i}}function rc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ec),i.getVertexPosition(c,tc),i.getVertexPosition(l,nc);let h=Z0(i,e,t,n,ec,tc,nc,gf);if(h){let u=new F;hs.getBarycoord(gf,ec,tc,nc,u),s&&(h.uv=hs.getInterpolatedAttribute(s,a,c,l,u,new Xe)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,c,l,u,new Xe)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};hs.getNormal(ec,tc,nc,d.normal),h.face=d,h.barycoord=u}return h}var Wr=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function m(v,x,g,w,S,M,E,R,L,D,_){let y=M/L,A=E/D,P=M/2,N=E/2,z=R/2,X=L+1,K=D+1,ee=0,G=0,ae=new F;for(let se=0;se<K;se++){let Ie=se*A-N;for(let nt=0;nt<X;nt++){let ft=nt*y-P;ae[v]=ft*w,ae[x]=Ie*S,ae[g]=z,l.push(ae.x,ae.y,ae.z),ae[v]=0,ae[x]=0,ae[g]=R>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(nt/L),u.push(1-se/D),ee+=1}}for(let se=0;se<D;se++)for(let Ie=0;Ie<L;Ie++){let nt=d+Ie+X*se,ft=d+Ie+X*(se+1),st=d+(Ie+1)+X*(se+1),et=d+(Ie+1)+X*se;c.push(nt,ft,et),c.push(ft,st,et),G+=6}a.addGroup(f,G,_),f+=G,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let s in n)e[s]=n[s]}return e}function j0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Il={clone:tr,merge:fn},J0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=j0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qs=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new F,xf=new Xe,vf=new Xe,jt=class extends qs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,xf,vf),t.subVectors(vf,xf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,Ur=1,Mc=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(Nr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new jt(Nr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new jt(Nr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new jt(Nr,Ur,e,t);a.layers=this.layers,this.add(a);let c=new jt(Nr,Ur,e,t);c.layers=this.layers,this.add(c);let l=new jt(Nr,Ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qo=class extends Yt{constructor(e=[],t=Js,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bc=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wr(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:li});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===hi&&(t.minFilter=Qt),new Mc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Jt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),g=this._getHandJoint(l,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var xi=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new F,Yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var _f=new F,yf=new ht,Mf=new ht,tg=new F,bf=new Be,oc=new F,Fh=new Pn,Sf=new Be,kh=new Xs,Yo=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gh,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fh.copy(this.boundingSphere),Fh.applyMatrix4(s),e.ray.intersectsSphere(Fh)!==!1&&(Sf.copy(s).invert(),kh.copy(e.ray).applyMatrix4(Sf),!(this.boundingBox!==null&&kh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;yf.fromBufferAttribute(s.attributes.skinIndex,e),Mf.fromBufferAttribute(s.attributes.skinWeight,e),_f.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Mf.getComponent(r);if(o!==0){let a=yf.getComponent(r);bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(tg.copy(_f).applyMatrix4(bf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},vi=class extends Yt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=cn,h=cn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wf=new Be,ng=new Be,Ko=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ng;wf.multiplyMatrices(a,t[r]),wf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vi(t,e,e,Tn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Kr),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},bn=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new Be,Tf=new Be,ac=[],Ef=new Hn,ig=new Be,Do=new ut,No=new Pn,Bi=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ig)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Ef.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),No.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(n),e.ray.intersectsSphere(No)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Tf.multiplyMatrices(n,Fr),Do.matrixWorld=Tf,Do.raycast(e,ac);for(let o=0,a=ac.length;o<a;o++){let c=ac[o];c.instanceId=r,c.object=this,t.push(c)}ac.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,io,wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oh=new F,sg=new F,rg=new rt,mi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oh.subVectors(n,t).cross(sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Oh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rg.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new Pn,og=new Xe(.5,.5),cc=new F,$r=class{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],x=r[10],g=r[11],w=r[12],S=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,g-m,E-w).normalize(),s[1].setComponents(l+o,f+h,g+m,E+w).normalize(),s[2].setComponents(l+a,f+u,g+v,E+S).normalize(),s[3].setComponents(l-a,f-u,g-v,E-S).normalize(),n)s[4].setComponents(c,d,x,M).normalize(),s[5].setComponents(l-c,f-d,g-x,E-M).normalize();else if(s[4].setComponents(l-c,f-d,g-x,E-M).normalize(),t===oi)s[5].setComponents(l+c,f+d,g+x,E+M).normalize();else if(t===zo)s[5].setComponents(c,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=og.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cc.x=s.normal.x>0?e.max.x:e.min.x,cc.y=s.normal.y>0?e.max.y:e.min.y,cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ds=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sc=new F,wc=new F,Af=new Be,Uo=new Xs,lc=new Pn,Bh=new F,Rf=new F,Ys=class extends Bt{constructor(e=new It,t=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sc.fromBufferAttribute(t,s-1),wc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sc.distanceTo(wc);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;Af.copy(s).invert(),Uo.copy(e.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,x=m-1;v<x;v+=l){let g=h.getX(v),w=h.getX(v+1),S=hc(this,e,Uo,c,g,w,v);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(m-1),x=h.getX(f),g=hc(this,e,Uo,c,v,x,m-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,x=m-1;v<x;v+=l){let g=hc(this,e,Uo,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=hc(this,e,Uo,c,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Sc.fromBufferAttribute(a,s),wc.fromBufferAttribute(a,r),t.distanceSqToSegment(Sc,wc,Bh,Rf)>n)return;Bh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bh);if(!(l<e.near||l>e.far))return{distance:l,point:Rf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Cf=new F,If=new F,Ks=class extends Ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cf.fromBufferAttribute(t,s),If.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cf.distanceTo(If);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$o=class extends Ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pf=new Be,Kh=new Xs,uc=new Pn,dc=new F,$s=class extends Bt{constructor(e=new It,t=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;Pf.copy(s).invert(),Kh.copy(e.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,v=f;m<v;m++){let x=l.getX(m);dc.fromBufferAttribute(u,x),Lf(dc,x,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)dc.fromBufferAttribute(u,m),Lf(dc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lf(i,e,t,n,s,r,o){let a=Kh.distanceSqToPoint(i);if(a<t){let c=new F;Kh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends Yt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},jo=class extends Yt{constructor(e,t,n=ms,s,r,o,a=cn,c=cn,l,h=zr,u=1){if(h!==zr&&h!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jo=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qo=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],x=n/2,g=0;w(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function w(){let M=new F,E=new F,R=0,L=(t-e)/n;for(let D=0;D<=r;D++){let _=[],y=D/r,A=y*(t-e)+e;for(let P=0;P<=s;P++){let N=P/s,z=N*c+a,X=Math.sin(z),K=Math.cos(z);E.x=A*X,E.y=-y*n+x,E.z=A*K,u.push(E.x,E.y,E.z),M.set(X,L,K).normalize(),d.push(M.x,M.y,M.z),f.push(N,1-y),_.push(m++)}v.push(_)}for(let D=0;D<s;D++)for(let _=0;_<r;_++){let y=v[_][D],A=v[_+1][D],P=v[_+1][D+1],N=v[_][D+1];(e>0||_!==0)&&(h.push(y,A,N),R+=3),(t>0||_!==r-1)&&(h.push(A,P,N),R+=3)}l.addGroup(g,R,0),g+=R}function S(M){let E=m,R=new Xe,L=new F,D=0,_=M===!0?e:t,y=M===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,x*y,0),d.push(0,y,0),f.push(.5,.5),m++;let A=m;for(let P=0;P<=s;P++){let z=P/s*c+a,X=Math.cos(z),K=Math.sin(z);L.x=_*K,L.y=x*y,L.z=_*X,u.push(L.x,L.y,L.z),d.push(0,y,0),R.x=X*.5+.5,R.y=K*.5*y+.5,f.push(R.x,R.y),m++}for(let P=0;P<s;P++){let N=E+P,z=A+P;M===!0?h.push(z,z+1,N):h.push(z+1,z,N),D+=3}l.addGroup(g,D,M===!0?1:2),g+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zi=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],v=[],x=[];for(let g=0;g<h;g++){let w=g*d-o;for(let S=0;S<l;S++){let M=S*u-r;m.push(M,-w,0),v.push(0,0,1),x.push(S/a),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let w=0;w<a;w++){let S=w+l*g,M=w+l*(g+1),E=w+1+l*(g+1),R=w+1+l*g;f.push(S,M,R),f.push(M,E,R)}this.setIndex(f),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ea=class i extends It{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new F,m=new Xe;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){let g=r+x/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<s;v++){let x=v*(n+1);for(let g=0;g<n;g++){let w=g+x,S=w,M=w+n+1,E=w+n+2,R=w+1;a.push(S,M,R),a.push(M,E,R)}}this.setIndex(a),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ta=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new F,d=new F,f=[],m=[],v=[],x=[];for(let g=0;g<=n;g++){let w=[],S=g/n,M=0;g===0&&o===0?M=.5/t:g===n&&c===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let R=E/t;u.x=-e*Math.cos(s+R*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+R*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),x.push(R+M,1-S),w.push(l++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<t;w++){let S=h[g][w+1],M=h[g][w],E=h[g+1][w],R=h[g+1][w+1];(g!==0||o>0)&&f.push(S,M,R),(g!==n-1||c<Math.PI)&&f.push(M,E,R)}this.setIndex(f),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hi=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends Hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zs=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jr=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Df(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function bp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=e,a=2*t-n;break;case qh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xh:o=e,c=2*n-t;break;case qh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,x=v*m,g=-d*x+2*d*v-d*m,w=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*m+1,S=(-1-f)*x+(1.5+f)*v+.5*m,M=f*x-f*v;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+w*o[l+E]+S*o[c+E]+M*o[u+E];return r}},Ac=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Rc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fc(t,this.TimeBufferType),this.values=fc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fc(e.times,Array),values:fc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ag(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Gs;var Gi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Vs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="color";var _i=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="number";var Cc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Tt.slerpFlat(r,0,o,l-a,o,l,c);return r}},yi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Vs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Mi.prototype.ValueTypeName="vector";var ia=class{constructor(e="",t=-1,n=[],s=lp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(hg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=cg(c);c=Df(c,1,h),l=Df(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new _i(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,v){if(f.length!==0){let x=[],g=[];bp(f,x,g,m),x.length!==0&&v.push(new u(d,x,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(let v in f){let x=[],g=[];for(let w=0;w!==d[m].morphTargets.length;++w){let S=d[m];x.push(S.time),g.push(S.morphTarget===v?1:0)}s.push(new _i(".morphTargetInfluence["+v+"]",x,g))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Mi,f+".position",d,"pos",s),n(yi,f+".quaternion",d,"rot",s),n(Mi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function lg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return Mi;case"color":return na;case"quaternion":return yi;case"bool":case"boolean":return Gi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function hg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=lg(i.type);if(i.times===void 0){let t=[],n=[];bp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ic=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sp=new Ic,bi=class{constructor(e){this.manager=e!==void 0?e:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},$h=class extends Error{constructor(e,t){super(e),this.response=t}},Jr=class extends bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ui[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,v=0,x=new ReadableStream({start(g){w();function w(){u.read().then(({done:S,value:M})=>{if(S)g.close();else{v+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let R=0,L=h.length;R<L;R++){let D=h[R];D.onProgress&&D.onProgress(E)}g.enqueue(M),w()}},S=>{g.error(S)})}}});return new Response(x)}else throw new $h(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{gi.add(`file:${e}`,l);let h=Ui[e];delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var kr=new WeakMap,Pc=class extends bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=kr.get(o);u===void 0&&(u=[],kr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Hr("img");function c(){h(),t&&t(this);let u=kr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}kr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),gi.remove(`image:${e}`);let d=kr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var sa=class extends bi{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,o=new Pc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},js=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ra=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zh=new Be,Nf=new F,Uf=new F,oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nf),Uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uf),t.updateMatrixWorld(),zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zh=class extends oa{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},aa=class extends js{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ff=new Be,Fo=new F,Hh=new F,jh=class extends oa{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fo),Hh.copy(n.position),Hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hh),n.updateMatrixWorld(),s.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff,n.coordinateSystem,n.reversedDepth)}},ca=class extends js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xi=class extends qs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jh=class extends oa{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Jh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ps=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vh=new WeakMap,la=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Vh.has(o)===!0)s&&s(Vh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Vh.set(c,l),gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lc=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vu="\\[\\]\\.:\\/",ug=new RegExp("["+vu+"]","g"),_u="[^"+vu+"]",dg="[^"+vu.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",_u),pg=/(WCOD+)?/.source.replace("WCOD",dg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),xg=new RegExp("^"+fg+pg+mg+gg+"$"),vg=["material","materials","bones","map"],Qh=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(e){let t=xg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Qh;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);function yu(i,e,t,n){let s=_g(n);switch(t){case hu:return i*e;case io:return i*e/s.components*s.byteLength;case jc:return i*e/s.components*s.byteLength;case so:return i*e*2/s.components*s.byteLength;case Jc:return i*e*2/s.components*s.byteLength;case uu:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Qc:return i*e*4/s.components*s.byteLength;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ml:case bl:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case El:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _g(i){switch(i){case Gn:case ou:return{byteLength:1,components:1};case eo:case au:case gs:return{byteLength:2,components:1};case $c:case Zc:return{byteLength:2,components:4};case ms:case Kc:case wn:return{byteLength:4,components:1};case cu:case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,yx=`struct PhysicalMaterial {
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
}`,Mx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Px=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ov=`float getShadowMask() {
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bv=`uniform sampler2D t2D;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Iv=`#define DISTANCE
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Vv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,$v=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Jv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:bg,alphahash_pars_fragment:Sg,alphamap_fragment:wg,alphamap_pars_fragment:Tg,alphatest_fragment:Eg,alphatest_pars_fragment:Ag,aomap_fragment:Rg,aomap_pars_fragment:Cg,batching_pars_vertex:Ig,batching_vertex:Pg,begin_vertex:Lg,beginnormal_vertex:Dg,bsdfs:Ng,iridescence_fragment:Ug,bumpmap_pars_fragment:Fg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:zg,color_fragment:Hg,color_pars_fragment:Vg,color_pars_vertex:Gg,color_vertex:Wg,common:Xg,cube_uv_reflection_fragment:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:Kg,displacementmap_vertex:$g,emissivemap_fragment:Zg,emissivemap_pars_fragment:jg,colorspace_fragment:Jg,colorspace_pars_fragment:Qg,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:cx,gradientmap_pars_fragment:lx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:vx,lights_physical_fragment:_x,lights_physical_pars_fragment:yx,lights_fragment_begin:Mx,lights_fragment_maps:bx,lights_fragment_end:Sx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Ax,map_fragment:Rx,map_pars_fragment:Cx,map_particle_fragment:Ix,map_particle_pars_fragment:Px,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Nx,morphcolor_vertex:Ux,morphnormal_vertex:Fx,morphtarget_pars_vertex:kx,morphtarget_vertex:Ox,normal_fragment_begin:Bx,normal_fragment_maps:zx,normal_pars_fragment:Hx,normal_pars_vertex:Vx,normal_vertex:Gx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Kx,opaque_fragment:$x,packing:Zx,premultiplied_alpha_fragment:jx,project_vertex:Jx,dithering_fragment:Qx,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:ov,skinbase_vertex:av,skinning_pars_vertex:cv,skinning_vertex:lv,skinnormal_vertex:hv,specularmap_fragment:uv,specularmap_pars_fragment:dv,tonemapping_fragment:fv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:xv,uv_pars_vertex:vv,uv_vertex:_v,worldpos_vertex:yv,background_vert:Mv,background_frag:bv,backgroundCube_vert:Sv,backgroundCube_frag:wv,cube_vert:Tv,cube_frag:Ev,depth_vert:Av,depth_frag:Rv,distanceRGBA_vert:Cv,distanceRGBA_frag:Iv,equirect_vert:Pv,equirect_frag:Lv,linedashed_vert:Dv,linedashed_frag:Nv,meshbasic_vert:Uv,meshbasic_frag:Fv,meshlambert_vert:kv,meshlambert_frag:Ov,meshmatcap_vert:Bv,meshmatcap_frag:zv,meshnormal_vert:Hv,meshnormal_frag:Vv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:qv,meshtoon_vert:Yv,meshtoon_frag:Kv,points_vert:$v,points_frag:Zv,shadow_vert:jv,shadow_frag:Jv,sprite_vert:Qv,sprite_frag:e_},we={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},wi={basic:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ce(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:fn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:fn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ce(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:fn([we.points,we.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:fn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:fn([we.common,we.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:fn([we.sprite,we.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:fn([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:fn([we.lights,we.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};wi.physical={uniforms:fn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Pl={r:0,b:0,g:0},nr=new en,t_=new Be;function n_(i,e,t,n,s,r,o){let a=new Ce(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function v(S){let M=!1,E=m(S);E===null?g(a,c):E&&E.isColor&&(g(E,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,M){let E=m(M);E&&(E.isCubeTexture||E.mapping===ua)?(h===void 0&&(h=new ut(new Wr(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:tr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(M.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(nr)),h.material.toneMapped=mt.getTransfer(E.colorSpace)!==wt,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ut(new zi(2,2),new Ft({name:"BackgroundMaterial",uniforms:tr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=mt.getTransfer(E.colorSpace)!==wt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,M){S.getRGB(Pl,xu(i)),n.buffers.color.setClear(Pl.r,Pl.g,Pl.b,M,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,g(a,c)},render:v,addToRenderList:x,dispose:w}}function i_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,A,P,N,z){let X=!1,K=u(N,P,A);r!==K&&(r=K,l(r.object)),X=f(y,N,P,z),X&&m(y,N,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(y,A,P,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,A,P){let N=P.wireframe===!0,z=n[y.id];z===void 0&&(z={},n[y.id]=z);let X=z[A.id];X===void 0&&(X={},z[A.id]=X);let K=X[N];return K===void 0&&(K=d(c()),X[N]=K),K}function d(y){let A=[],P=[],N=[];for(let z=0;z<t;z++)A[z]=0,P[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,A,P,N){let z=r.attributes,X=A.attributes,K=0,ee=P.getAttributes();for(let G in ee)if(ee[G].location>=0){let se=z[G],Ie=X[G];if(Ie===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Ie=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Ie=y.instanceColor)),se===void 0||se.attribute!==Ie||Ie&&se.data!==Ie.data)return!0;K++}return r.attributesNum!==K||r.index!==N}function m(y,A,P,N){let z={},X=A.attributes,K=0,ee=P.getAttributes();for(let G in ee)if(ee[G].location>=0){let se=X[G];se===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(se=y.instanceColor));let Ie={};Ie.attribute=se,se&&se.data&&(Ie.data=se.data),z[G]=Ie,K++}r.attributes=z,r.attributesNum=K,r.index=N}function v(){let y=r.newAttributes;for(let A=0,P=y.length;A<P;A++)y[A]=0}function x(y){g(y,0)}function g(y,A){let P=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;P[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),z[y]!==A&&(i.vertexAttribDivisor(y,A),z[y]=A)}function w(){let y=r.newAttributes,A=r.enabledAttributes;for(let P=0,N=A.length;P<N;P++)A[P]!==y[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function S(y,A,P,N,z,X,K){K===!0?i.vertexAttribIPointer(y,A,P,z,X):i.vertexAttribPointer(y,A,P,N,z,X)}function M(y,A,P,N){v();let z=N.attributes,X=P.getAttributes(),K=A.defaultAttributeValues;for(let ee in X){let G=X[ee];if(G.location>=0){let ae=z[ee];if(ae===void 0&&(ee==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),ee==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),ae!==void 0){let se=ae.normalized,Ie=ae.itemSize,nt=e.get(ae);if(nt===void 0)continue;let ft=nt.buffer,st=nt.type,et=nt.bytesPerElement,q=st===i.INT||st===i.UNSIGNED_INT||ae.gpuType===Kc;if(ae.isInterleavedBufferAttribute){let J=ae.data,$=J.stride,be=ae.offset;if(J.isInstancedInterleavedBuffer){for(let pe=0;pe<G.locationSize;pe++)g(G.location+pe,J.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let pe=0;pe<G.locationSize;pe++)x(G.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let pe=0;pe<G.locationSize;pe++)S(G.location+pe,Ie/G.locationSize,st,se,$*et,(be+Ie/G.locationSize*pe)*et,q)}else{if(ae.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)g(G.location+J,ae.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let J=0;J<G.locationSize;J++)x(G.location+J);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let J=0;J<G.locationSize;J++)S(G.location+J,Ie/G.locationSize,st,se,Ie*et,Ie/G.locationSize*J*et,q)}}else if(K!==void 0){let se=K[ee];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(G.location,se);break;case 3:i.vertexAttrib3fv(G.location,se);break;case 4:i.vertexAttrib4fv(G.location,se);break;default:i.vertexAttrib1fv(G.location,se)}}}}w()}function E(){D();for(let y in n){let A=n[y];for(let P in A){let N=A[P];for(let z in N)h(N[z].object),delete N[z];delete A[P]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let P in A){let N=A[P];for(let z in N)h(N[z].object),delete N[z];delete A[P]}delete n[y.id]}function L(y){for(let A in n){let P=n[A];if(P[y.id]===void 0)continue;let N=P[y.id];for(let z in N)h(N[z].object),delete N[z];delete P[y.id]}}function D(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:x,disableUnusedAttributes:w}}function s_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function r_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Tn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let D=L===gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Gn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==wn&&!D)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:E,maxSamples:R}}function o_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mi,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let w=r?0:n,S=w*4,M=g.clippingState||null;c.value=M,M=h(m,d,S,f);for(let E=0;E!==S;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=c.value,m!==!0||x===null){let g=f+v*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,M=f;S!==v;++S,M+=4)o.copy(u[S]).applyMatrix4(w,a),o.normal.toArray(x,M),x[M+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function a_(i){let e=new WeakMap;function t(o,a){return a===Xc?o.mapping=Js:a===qc&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xc||a===qc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ao=4,wp=[.125,.215,.35,.446,.526,.582],rr=20,Mu=new Xi,Tp=new Ce,bu=null,Su=0,wu=0,Tu=!1,sr=(1+Math.sqrt(5))/2,oo=1/sr,Ep=[new F(-sr,oo,0),new F(sr,oo,0),new F(-oo,0,sr),new F(oo,0,sr),new F(0,sr,-oo),new F(0,sr,oo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],c_=new F,lo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=c_}=r;bu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bu,Su,wu),this._renderer.xr.enabled=Tu,e.scissorTest=!1,Ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:gs,format:Tn,colorSpace:qt,depthBuffer:!1},s=Ap(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ap(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(r)),this._blurMaterial=h_(r,e,t)}return s}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Mu)}_sceneToCubeUV(e,t,n,s,r){let c=new jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Tp),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Vn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),x=new ut(new Wr,v),g=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,g=!0):(v.color.copy(Tp),g=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):M===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let E=this._cubeSize;Ll(s,M*E,S>2?E:0,E,E),u.setRenderTarget(s),g&&u.render(x,c),u.render(e,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ll(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Mu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ep[(s-r-1)%Ep.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ut(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rr-1),v=r/m,x=isFinite(r)?1+Math.floor(h*v):rr;x>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${rr}`);let g=[],w=0;for(let L=0;L<rr;++L){let D=L/v,_=Math.exp(-D*D/2);g.push(_),L===0?w+=_:L<x&&(w+=2*_)}for(let L=0;L<g.length;L++)g[L]=g[L]/w;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-n;let M=this._sizeLods[s],E=3*M*(s>S-ao?s-S+ao:0),R=4*(this._cubeSize-M);Ll(t,E,R,3*M,2*M),c.setRenderTarget(t),c.render(u,Mu)}};function l_(i){let e=[],t=[],n=[],s=i,r=i-ao+1+wp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ao?c=wp[o-i+ao-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,x=2,g=1,w=new Float32Array(v*m*f),S=new Float32Array(x*m*f),M=new Float32Array(g*m*f);for(let R=0;R<f;R++){let L=R%3*2/3-1,D=R>2?0:-1,_=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];w.set(_,v*m*R),S.set(d,x*m*R);let y=[R,R,R,R,R,R];M.set(y,g*m*R)}let E=new It;E.setAttribute("position",new vt(w,v)),E.setAttribute("uv",new vt(S,x)),E.setAttribute("faceIndex",new vt(M,g)),e.push(E),s>ao&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ap(i,e,t){let n=new yn(i,e,t);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ll(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function h_(i,e,t){let n=new Float32Array(rr),s=new F(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Rp(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Cp(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Uu(){return`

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
	`}function u_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xc||c===qc,h=c===Js||c===Qs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new lo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new lo(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function d_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,v=0;if(f!==null){let w=f.array;v=f.version;for(let S=0,M=w.length;S<M;S+=3){let E=w[S+0],R=w[S+1],L=w[S+2];d.push(E,R,R,L,L,E)}}else if(m!==void 0){let w=m.array;v=m.version;for(let S=0,M=w.length/3-1;S<M;S+=3){let E=S+0,R=S+1,L=S+2;d.push(E,R,R,L,L,E)}}else return;let x=new(gu(d)?Xo:Wo)(d,1);x.version=v;let g=r.get(u);g&&e.remove(g),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function p_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let g=0;g<m;g++)x+=f[g];t.update(x,n,1)}function u(d,f,m,v){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<d.length;g++)l(d[g]/o,f[g],v[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let g=0;for(let w=0;w<m;w++)g+=f[w]*v[w];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let M=a.attributes.position.count*S,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*E*4*u),L=new Ho(R,M,E,u);L.type=wn,L.needsUpdate=!0;let D=S*4;for(let y=0;y<u;y++){let A=x[y],P=g[y],N=w[y],z=M*E*4*y;for(let X=0;X<A.count;X++){let K=X*D;f===!0&&(s.fromBufferAttribute(A,X),R[z+K+0]=s.x,R[z+K+1]=s.y,R[z+K+2]=s.z,R[z+K+3]=0),m===!0&&(s.fromBufferAttribute(P,X),R[z+K+4]=s.x,R[z+K+5]=s.y,R[z+K+6]=s.z,R[z+K+7]=0),v===!0&&(s.fromBufferAttribute(N,X),R[z+K+8]=s.x,R[z+K+9]=s.y,R[z+K+10]=s.z,R[z+K+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new Xe(M,E)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Kp=new Yt,Ip=new jo(1,1),$p=new Ho,Zp=new yc,jp=new qo,Pp=[],Lp=[],Dp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ul(i,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function v_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function b_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Up.set(n),i.uniformMatrix2fv(this.addr,!1,Up),nn(t,n)}}function S_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Np.set(n),i.uniformMatrix3fv(this.addr,!1,Np),nn(t,n)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Dp.set(n),i.uniformMatrix4fv(this.addr,!1,Dp),nn(t,n)}}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function C_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function D_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ip.compareFunction=fu,r=Ip):r=Kp,t.setTexture2D(e||r,s)}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zp,s)}function U_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jp,s)}function F_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$p,s)}function k_(i){switch(i){case 5126:return v_;case 35664:return __;case 35665:return y_;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}function O_(i,e){i.uniform1fv(this.addr,e)}function B_(i,e){let t=ho(e,this.size,2);i.uniform2fv(this.addr,t)}function z_(i,e){let t=ho(e,this.size,3);i.uniform3fv(this.addr,t)}function H_(i,e){let t=ho(e,this.size,4);i.uniform4fv(this.addr,t)}function V_(i,e){let t=ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G_(i,e){let t=ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W_(i,e){let t=ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X_(i,e){i.uniform1iv(this.addr,e)}function q_(i,e){i.uniform2iv(this.addr,e)}function Y_(i,e){i.uniform3iv(this.addr,e)}function K_(i,e){i.uniform4iv(this.addr,e)}function $_(i,e){i.uniform1uiv(this.addr,e)}function Z_(i,e){i.uniform2uiv(this.addr,e)}function j_(i,e){i.uniform3uiv(this.addr,e)}function J_(i,e){i.uniform4uiv(this.addr,e)}function Q_(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Kp,r[o])}function ey(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zp,r[o])}function ty(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||jp,r[o])}function ny(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$p,r[o])}function iy(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return z_;case 35666:return H_;case 35674:return V_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return K_;case 5125:return $_;case 36294:return Z_;case 36295:return j_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ny}}var Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k_(t.type)}},Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iy(t.type)}},Cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Fp(i,e){i.seq.push(e),i.map[e.id]=e}function sy(i,e,t){let n=i.name,s=n.length;for(Eu.lastIndex=0;;){let r=Eu.exec(n),o=Eu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fp(t,l===void 0?new Au(a,i,e):new Ru(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Cu(a),Fp(t,u)),t=u}}}var co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);sy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function kp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ry=37297,oy=0;function ay(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Op=new rt;function cy(i){mt._getMatrix(Op,mt.workingColorSpace,i);let e=`mat3( ${Op.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ay(i.getShaderSource(e),a)}else return r}function ly(i,e){let t=cy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hy(i,e){let t;switch(e){case np:t="Linear";break;case ip:t="Reinhard";break;case sp:t="Cineon";break;case Wc:t="ACESFilmic";break;case op:t="AgX";break;case ap:t="Neutral";break;case rp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new F;function uy(){mt.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function fy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function py(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xa(i){return i!==""}function zp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(i){return i.replace(my,xy)}var gy=new Map;function xy(i,e){let t=at[e];if(t===void 0){let n=gy.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Iu(t)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(i){return i.replace(vy,_y)}function _y(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function My(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Qs:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function by(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qs&&(e="ENVMAP_MODE_REFRACTION"),e}function Sy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gc:e="ENVMAP_BLENDING_MULTIPLY";break;case ep:e="ENVMAP_BLENDING_MIX";break;case tp:e="ENVMAP_BLENDING_ADD";break}return e}function wy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ty(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=yy(t),l=My(t),h=by(t),u=Sy(t),d=wy(t),f=dy(t),m=fy(r),v=s.createProgram(),x,g,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xa).join(`
`),g.length>0&&(g+=`
`)):(x=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),g=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?at.tonemapping_pars_fragment:"",t.toneMapping!==Yi?hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,ly("linearToOutputTexel",t.outputColorSpace),uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=Iu(o),o=zp(o,t),o=Hp(o,t),a=Iu(a),a=zp(a,t),a=Hp(a,t),o=Vp(o),a=Vp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=w+x+o,M=w+g+a,E=kp(s,s.VERTEX_SHADER,S),R=kp(s,s.FRAGMENT_SHADER,M);s.attachShader(v,E),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(R)||"",X=P.trim(),K=N.trim(),ee=z.trim(),G=!0,ae=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,R);else{let se=Bp(s,E,"vertex"),Ie=Bp(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+X+`
`+se+`
`+Ie)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(K===""||ee==="")&&(ae=!1);ae&&(A.diagnostics={runnable:G,programLog:X,vertexShader:{log:K,prefix:x},fragmentShader:{log:ee,prefix:g}})}s.deleteShader(E),s.deleteShader(R),D=new co(s,v),_=py(s,v)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let _;this.getAttributes=function(){return _===void 0&&L(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,ry)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=R,this}var Ey=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lu(e),t.set(e,n)),n}},Lu=class{constructor(e){this.id=Ey++,this.code=e,this.usedTimes=0}};function Ay(i,e,t,n,s,r,o){let a=new Vo,c=new Pu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,y,A,P,N){let z=P.fog,X=N.geometry,K=_.isMeshStandardMaterial?P.environment:null,ee=(_.isMeshStandardMaterial?t:e).get(_.envMap||K),G=ee&&ee.mapping===ua?ee.image.height:null,ae=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ie=se!==void 0?se.length:0,nt=0;X.morphAttributes.position!==void 0&&(nt=1),X.morphAttributes.normal!==void 0&&(nt=2),X.morphAttributes.color!==void 0&&(nt=3);let ft,st,et,q;if(ae){let yt=wi[ae];ft=yt.vertexShader,st=yt.fragmentShader}else ft=_.vertexShader,st=_.fragmentShader,c.update(_),et=c.getVertexShaderID(_),q=c.getFragmentShaderID(_);let J=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,pe=N.isBatchedMesh===!0,Pe=!!_.map,it=!!_.matcap,C=!!ee,ce=!!_.aoMap,Te=!!_.lightMap,re=!!_.bumpMap,le=!!_.normalMap,ze=!!_.displacementMap,xe=!!_.emissiveMap,ke=!!_.metalnessMap,Je=!!_.roughnessMap,lt=_.anisotropy>0,I=_.clearcoat>0,b=_.dispersion>0,B=_.iridescence>0,U=_.sheen>0,Y=_.transmission>0,H=lt&&!!_.anisotropyMap,Me=I&&!!_.clearcoatMap,Q=I&&!!_.clearcoatNormalMap,he=I&&!!_.clearcoatRoughnessMap,ve=B&&!!_.iridescenceMap,ne=B&&!!_.iridescenceThicknessMap,Se=U&&!!_.sheenColorMap,He=U&&!!_.sheenRoughnessMap,Ne=!!_.specularMap,ye=!!_.specularColorMap,Ke=!!_.specularIntensityMap,k=Y&&!!_.transmissionMap,me=Y&&!!_.thicknessMap,_e=!!_.gradientMap,Re=!!_.alphaMap,ue=_.alphaTest>0,te=!!_.alphaHash,Le=!!_.extensions,Ze=Yi;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let Rt={shaderID:ae,shaderType:_.type,shaderName:_.name,vertexShader:ft,fragmentShader:st,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:pe,batchingColor:pe&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:qt,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:it,envMap:C,envMapMode:C&&ee.mapping,envMapCubeUVHeight:G,aoMap:ce,lightMap:Te,bumpMap:re,normalMap:le,displacementMap:d&&ze,emissiveMap:xe,normalMapObjectSpace:le&&_.normalMapType===up,normalMapTangentSpace:le&&_.normalMapType===Cl,metalnessMap:ke,roughnessMap:Je,anisotropy:lt,anisotropyMap:H,clearcoat:I,clearcoatMap:Me,clearcoatNormalMap:Q,clearcoatRoughnessMap:he,dispersion:b,iridescence:B,iridescenceMap:ve,iridescenceThicknessMap:ne,sheen:U,sheenColorMap:Se,sheenRoughnessMap:He,specularMap:Ne,specularColorMap:ye,specularIntensityMap:Ke,transmission:Y,transmissionMap:k,thicknessMap:me,gradientMap:_e,opaque:_.transparent===!1&&_.blending===zs&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:ue,alphaHash:te,combine:_.combine,mapUv:Pe&&v(_.map.channel),aoMapUv:ce&&v(_.aoMap.channel),lightMapUv:Te&&v(_.lightMap.channel),bumpMapUv:re&&v(_.bumpMap.channel),normalMapUv:le&&v(_.normalMap.channel),displacementMapUv:ze&&v(_.displacementMap.channel),emissiveMapUv:xe&&v(_.emissiveMap.channel),metalnessMapUv:ke&&v(_.metalnessMap.channel),roughnessMapUv:Je&&v(_.roughnessMap.channel),anisotropyMapUv:H&&v(_.anisotropyMap.channel),clearcoatMapUv:Me&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Q&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(_.sheenRoughnessMap.channel),specularMapUv:Ne&&v(_.specularMap.channel),specularColorMapUv:ye&&v(_.specularColorMap.channel),specularIntensityMapUv:Ke&&v(_.specularIntensityMap.channel),transmissionMapUv:k&&v(_.transmissionMap.channel),thicknessMapUv:me&&v(_.thicknessMap.channel),alphaMapUv:Re&&v(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(le||lt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Pe||Re),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:nt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:xe&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Le&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&_.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function g(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)y.push(A),y.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(w(y,_),S(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function w(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function S(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let y=m[_.type],A;if(y){let P=wi[y];A=Il.clone(P.uniforms)}else A=_.uniforms;return A}function E(_,y){let A;for(let P=0,N=h.length;P<N;P++){let z=h[P];if(z.cacheKey===y){A=z,++A.usedTimes;break}}return A===void 0&&(A=new Ty(i,y,_,r),h.push(A)),A}function R(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function L(_){c.remove(_)}function D(){c.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:E,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:D}}function Ry(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,v,x){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:x},i[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=v,g.group=x),e++,g}function a(u,d,f,m,v,x){let g=o(u,d,f,m,v,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function c(u,d,f,m,v,x){let g=o(u,d,f,m,v,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function l(u,d){t.length>1&&t.sort(u||Cy),n.length>1&&n.sort(d||Wp),s.length>1&&s.sort(d||Wp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Iy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Xp,i.set(n,[o])):s>=r.length?(o=new Xp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Py(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ce};break;case"SpotLight":t={position:new F,direction:new F,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Ly(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dy=0;function Ny(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Uy(i){let e=new Py,t=Ly(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new Be,o=new Be;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,v=0,x=0,g=0,w=0,S=0,M=0,E=0,R=0,L=0;l.sort(Ny);for(let _=0,y=l.length;_<y;_++){let A=l[_],P=A.color,N=A.intensity,z=A.distance,X=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*N,u+=P.g*N,d+=P.b*N;else if(A.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(A.sh.coefficients[K],N);L++}else if(A.isDirectionalLight){let K=e.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let ee=A.shadow,G=t.get(A);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=A.shadow.matrix,w++}n.directional[f]=K,f++}else if(A.isSpotLight){let K=e.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy(P).multiplyScalar(N),K.distance=z,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,n.spot[v]=K;let ee=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,ee.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[v]=ee.matrix,A.castShadow){let G=t.get(A);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=X,M++}v++}else if(A.isRectAreaLight){let K=e.get(A);K.color.copy(P).multiplyScalar(N),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),n.rectArea[x]=K,x++}else if(A.isPointLight){let K=e.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){let ee=A.shadow,G=t.get(A);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,G.shadowCameraNear=ee.camera.near,G.shadowCameraFar=ee.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=A.shadow.matrix,S++}n.point[m]=K,m++}else if(A.isHemisphereLight){let K=e.get(A);K.skyColor.copy(A.color).multiplyScalar(N),K.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[g]=K,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==x||D.hemiLength!==g||D.numDirectionalShadows!==w||D.numPointShadows!==S||D.numSpotShadows!==M||D.numSpotMaps!==E||D.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=x,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+E-R,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=L,D.directionalLength=f,D.pointLength=m,D.spotLength=v,D.rectAreaLength=x,D.hemiLength=g,D.numDirectionalShadows=w,D.numPointShadows=S,D.numSpotShadows=M,D.numSpotMaps=E,D.numLightProbes=L,n.version=Dy++)}function c(l,h){let u=0,d=0,f=0,m=0,v=0,x=h.matrixWorldInverse;for(let g=0,w=l.length;g<w;g++){let S=l[g];if(S.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(S.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(S.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(x),v++}}}return{setup:a,setupView:c,state:n}}function qp(i){let e=new Uy(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new qp(i),e.set(s,[a])):r>=o.length?(a=new qp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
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
}`;function By(i,e,t){let n=new $r,s=new Xe,r=new Xe,o=new ht,a=new jr({depthPacking:Rl}),c=new Tc,l={},h=t.maxTextureSize,u={[ci]:Sn,[Sn]:ci,[Kt]:Kt},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:ky,fragmentShader:Oy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new It;m.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ut(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let g=this.type;this.render=function(R,L,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(li),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=g!==Si&&this.type===Si,z=g===Si&&this.type!==Si;for(let X=0,K=R.length;X<K;X++){let ee=R[X],G=ee.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ae=G.getFrameExtents();if(s.multiply(ae),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,G.mapSize.y=r.y)),G.map===null||N===!0||z===!0){let Ie=this.type!==Si?{minFilter:cn,magFilter:cn}:{};G.map!==null&&G.map.dispose(),G.map=new yn(s.x,s.y,Ie),G.map.texture.name=ee.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let se=G.getViewportCount();for(let Ie=0;Ie<se;Ie++){let nt=G.getViewport(Ie);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),P.viewport(o),G.updateMatrices(ee,Ie),n=G.getFrustum(),M(L,D,G.camera,ee,this.type)}G.isPointLightShadow!==!0&&this.type===Si&&w(G,D),G.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(_,y,A)};function w(R,L){let D=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new yn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,D,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,D,f,v,null)}function S(R,L,D,_){let y=null,A=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)y=A;else if(y=D.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let P=y.uuid,N=L.uuid,z=l[P];z===void 0&&(z={},l[P]=z);let X=z[N];X===void 0&&(X=y.clone(),z[N]=X,L.addEventListener("dispose",E)),y=X}if(y.visible=L.visible,y.wireframe=L.wireframe,_===Si?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:u[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=i.properties.get(y);P.light=D}return y}function M(R,L,D,_,y){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Si)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let N=e.update(R),z=R.material;if(Array.isArray(z)){let X=N.groups;for(let K=0,ee=X.length;K<ee;K++){let G=X[K],ae=z[G.materialIndex];if(ae&&ae.visible){let se=S(R,ae,_,y);R.onBeforeShadow(i,R,L,D,N,se,G),i.renderBufferDirect(D,null,N,se,R,G),R.onAfterShadow(i,R,L,D,N,se,G)}}}else if(z.visible){let X=S(R,z,_,y);R.onBeforeShadow(i,R,L,D,N,X,null),i.renderBufferDirect(D,null,N,X,R,null),R.onAfterShadow(i,R,L,D,N,X,null)}}let P=R.children;for(let N=0,z=P.length;N<z;N++)M(P[N],L,D,_,y)}function E(R){R.target.removeEventListener("dispose",E);for(let D in l){let _=l[D],y=R.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var zy={[Fc]:kc,[Oc]:Hc,[Bc]:Vc,[Hs]:zc,[kc]:Fc,[Hc]:Oc,[Vc]:Bc,[zc]:Hs};function Hy(i,e){function t(){let k=!1,me=new ht,_e=null,Re=new ht(0,0,0,0);return{setMask:function(ue){_e!==ue&&!k&&(i.colorMask(ue,ue,ue,ue),_e=ue)},setLocked:function(ue){k=ue},setClear:function(ue,te,Le,Ze,Rt){Rt===!0&&(ue*=Ze,te*=Ze,Le*=Ze),me.set(ue,te,Le,Ze),Re.equals(me)===!1&&(i.clearColor(ue,te,Le,Ze),Re.copy(me))},reset:function(){k=!1,_e=null,Re.set(-1,0,0,0)}}}function n(){let k=!1,me=!1,_e=null,Re=null,ue=null;return{setReversed:function(te){if(me!==te){let Le=e.get("EXT_clip_control");te?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),me=te;let Ze=ue;ue=null,this.setClear(Ze)}},getReversed:function(){return me},setTest:function(te){te?J(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(te){_e!==te&&!k&&(i.depthMask(te),_e=te)},setFunc:function(te){if(me&&(te=zy[te]),Re!==te){switch(te){case Fc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Oc:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=te}},setLocked:function(te){k=te},setClear:function(te){ue!==te&&(me&&(te=1-te),i.clearDepth(te),ue=te)},reset:function(){k=!1,_e=null,Re=null,ue=null,me=!1}}}function s(){let k=!1,me=null,_e=null,Re=null,ue=null,te=null,Le=null,Ze=null,Rt=null;return{setTest:function(yt){k||(yt?J(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(yt){me!==yt&&!k&&(i.stencilMask(yt),me=yt)},setFunc:function(yt,Cn,gn){(_e!==yt||Re!==Cn||ue!==gn)&&(i.stencilFunc(yt,Cn,gn),_e=yt,Re=Cn,ue=gn)},setOp:function(yt,Cn,gn){(te!==yt||Le!==Cn||Ze!==gn)&&(i.stencilOp(yt,Cn,gn),te=yt,Le=Cn,Ze=gn)},setLocked:function(yt){k=yt},setClear:function(yt){Rt!==yt&&(i.clearStencil(yt),Rt=yt)},reset:function(){k=!1,me=null,_e=null,Re=null,ue=null,te=null,Le=null,Ze=null,Rt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,v=!1,x=null,g=null,w=null,S=null,M=null,E=null,R=null,L=new Ce(0,0,0),D=0,_=!1,y=null,A=null,P=null,N=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ee=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),K=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),K=ee>=2);let ae=null,se={},Ie=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),ft=new ht().fromArray(Ie),st=new ht().fromArray(nt);function et(k,me,_e,Re){let ue=new Uint8Array(4),te=i.createTexture();i.bindTexture(k,te),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<_e;Le++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(me+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return te}let q={};q[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Hs),re(!1),le(eu),J(i.CULL_FACE),ce(li);function J(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function $(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function be(k,me){return u[k]!==me?(i.bindFramebuffer(k,me),u[k]=me,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function pe(k,me){let _e=f,Re=!1;if(k){_e=d.get(me),_e===void 0&&(_e=[],d.set(me,_e));let ue=k.textures;if(_e.length!==ue.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Le=ue.length;te<Le;te++)_e[te]=i.COLOR_ATTACHMENT0+te;_e.length=ue.length,Re=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Re=!0);Re&&i.drawBuffers(_e)}function Pe(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let it={[us]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[zf]:i.FUNC_REVERSE_SUBTRACT};it[Hf]=i.MIN,it[Uc]=i.MAX;let C={[Vf]:i.ZERO,[ha]:i.ONE,[Gf]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[Xf]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[gc]:i.ONE_MINUS_SRC_ALPHA,[Kf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[Zf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[Jf]:i.CONSTANT_ALPHA,[Qf]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(k,me,_e,Re,ue,te,Le,Ze,Rt,yt){if(k===li){v===!0&&($(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),k!==Nc){if(k!==x||yt!==_){if((g!==us||M!==us)&&(i.blendEquation(i.FUNC_ADD),g=us,M=us),yt)switch(k){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}w=null,S=null,E=null,R=null,L.set(0,0,0),D=0,x=k,_=yt}return}ue=ue||me,te=te||_e,Le=Le||Re,(me!==g||ue!==M)&&(i.blendEquationSeparate(it[me],it[ue]),g=me,M=ue),(_e!==w||Re!==S||te!==E||Le!==R)&&(i.blendFuncSeparate(C[_e],C[Re],C[te],C[Le]),w=_e,S=Re,E=te,R=Le),(Ze.equals(L)===!1||Rt!==D)&&(i.blendColor(Ze.r,Ze.g,Ze.b,Rt),L.copy(Ze),D=Rt),x=k,_=!1}function Te(k,me){k.side===Kt?$(i.CULL_FACE):J(i.CULL_FACE);let _e=k.side===Sn;me&&(_e=!_e),re(_e),k.blending===zs&&k.transparent===!1?ce(li):ce(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Re=k.stencilWrite;a.setTest(Re),Re&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),xe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(k){y!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),y=k)}function le(k){k!==kf?(J(i.CULL_FACE),k!==A&&(k===eu?i.cullFace(i.BACK):k===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),A=k}function ze(k){k!==P&&(K&&i.lineWidth(k),P=k)}function xe(k,me,_e){k?(J(i.POLYGON_OFFSET_FILL),(N!==me||z!==_e)&&(i.polygonOffset(me,_e),N=me,z=_e)):$(i.POLYGON_OFFSET_FILL)}function ke(k){k?J(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Je(k){k===void 0&&(k=i.TEXTURE0+X-1),ae!==k&&(i.activeTexture(k),ae=k)}function lt(k,me,_e){_e===void 0&&(ae===null?_e=i.TEXTURE0+X-1:_e=ae);let Re=se[_e];Re===void 0&&(Re={type:void 0,texture:void 0},se[_e]=Re),(Re.type!==k||Re.texture!==me)&&(ae!==_e&&(i.activeTexture(_e),ae=_e),i.bindTexture(k,me||q[k]),Re.type=k,Re.texture=me)}function I(){let k=se[ae];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function U(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(k){ft.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ft.copy(k))}function He(k){st.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),st.copy(k))}function Ne(k,me){let _e=l.get(me);_e===void 0&&(_e=new WeakMap,l.set(me,_e));let Re=_e.get(k);Re===void 0&&(Re=i.getUniformBlockIndex(me,k.name),_e.set(k,Re))}function ye(k,me){let Re=l.get(me).get(k);c.get(me)!==Re&&(i.uniformBlockBinding(me,Re,k.__bindingPointIndex),c.set(me,Re))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,se={},u={},d=new WeakMap,f=[],m=null,v=!1,x=null,g=null,w=null,S=null,M=null,E=null,R=null,L=new Ce(0,0,0),D=0,_=!1,y=null,A=null,P=null,N=null,z=null,ft.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:$,bindFramebuffer:be,drawBuffers:pe,useProgram:Pe,setBlending:ce,setMaterial:Te,setFlipSided:re,setCullFace:le,setLineWidth:ze,setPolygonOffset:xe,setScissorTest:ke,activeTexture:Je,bindTexture:lt,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:ve,texImage3D:ne,updateUBOMapping:Ne,uniformBlockBinding:ye,texStorage2D:Q,texStorage3D:he,texSubImage2D:U,texSubImage3D:Y,compressedTexSubImage2D:H,compressedTexSubImage3D:Me,scissor:Se,viewport:He,reset:Ke}}function Vy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return f?new OffscreenCanvas(I,b):Hr("canvas")}function v(I,b,B){let U=1,Y=lt(I);if((Y.width>B||Y.height>B)&&(U=B/Math.max(Y.width,Y.height)),U<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let H=Math.floor(U*Y.width),Me=Math.floor(U*Y.height);u===void 0&&(u=m(H,Me));let Q=b?m(H,Me):u;return Q.width=H,Q.height=Me,Q.getContext("2d").drawImage(I,0,0,H,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+H+"x"+Me+")."),Q}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),I;return I}function x(I){return I.generateMipmaps}function g(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,b,B,U,Y=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let H=b;if(b===i.RED&&(B===i.FLOAT&&(H=i.R32F),B===i.HALF_FLOAT&&(H=i.R16F),B===i.UNSIGNED_BYTE&&(H=i.R8)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.R8UI),B===i.UNSIGNED_SHORT&&(H=i.R16UI),B===i.UNSIGNED_INT&&(H=i.R32UI),B===i.BYTE&&(H=i.R8I),B===i.SHORT&&(H=i.R16I),B===i.INT&&(H=i.R32I)),b===i.RG&&(B===i.FLOAT&&(H=i.RG32F),B===i.HALF_FLOAT&&(H=i.RG16F),B===i.UNSIGNED_BYTE&&(H=i.RG8)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RG8UI),B===i.UNSIGNED_SHORT&&(H=i.RG16UI),B===i.UNSIGNED_INT&&(H=i.RG32UI),B===i.BYTE&&(H=i.RG8I),B===i.SHORT&&(H=i.RG16I),B===i.INT&&(H=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGB8UI),B===i.UNSIGNED_SHORT&&(H=i.RGB16UI),B===i.UNSIGNED_INT&&(H=i.RGB32UI),B===i.BYTE&&(H=i.RGB8I),B===i.SHORT&&(H=i.RGB16I),B===i.INT&&(H=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),B===i.UNSIGNED_INT&&(H=i.RGBA32UI),B===i.BYTE&&(H=i.RGBA8I),B===i.SHORT&&(H=i.RGBA16I),B===i.INT&&(H=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),b===i.RGBA){let Me=Y?Bo:mt.getTransfer(U);B===i.FLOAT&&(H=i.RGBA32F),B===i.HALF_FLOAT&&(H=i.RGBA16F),B===i.UNSIGNED_BYTE&&(H=Me===wt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function M(I,b){let B;return I?b===null||b===ms||b===to?B=i.DEPTH24_STENCIL8:b===wn?B=i.DEPTH32F_STENCIL8:b===eo&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ms||b===to?B=i.DEPTH_COMPONENT24:b===wn?B=i.DEPTH_COMPONENT32F:b===eo&&(B=i.DEPTH_COMPONENT16),B}function E(I,b){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==cn&&I.minFilter!==Qt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function R(I){let b=I.target;b.removeEventListener("dispose",R),D(b),b.isVideoTexture&&h.delete(b)}function L(I){let b=I.target;b.removeEventListener("dispose",L),y(b)}function D(I){let b=n.get(I);if(b.__webglInit===void 0)return;let B=I.source,U=d.get(B);if(U){let Y=U[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&_(I),Object.keys(U).length===0&&d.delete(B)}n.remove(I)}function _(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let B=I.source,U=d.get(B);delete U[b.__cacheKey],o.memory.textures--}function y(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(b.__webglFramebuffer[U]))for(let Y=0;Y<b.__webglFramebuffer[U].length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[U][Y]);else i.deleteFramebuffer(b.__webglFramebuffer[U]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[U])}else{if(Array.isArray(b.__webglFramebuffer))for(let U=0;U<b.__webglFramebuffer.length;U++)i.deleteFramebuffer(b.__webglFramebuffer[U]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let U=0;U<b.__webglColorRenderbuffer.length;U++)b.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[U]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=I.textures;for(let U=0,Y=B.length;U<Y;U++){let H=n.get(B[U]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(B[U])}n.remove(I)}let A=0;function P(){A=0}function N(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function z(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function X(I,b){let B=n.get(I);if(I.isVideoTexture&&ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&B.__version!==I.version){let U=I.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,I,b);return}}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function K(I,b){let B=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){q(B,I,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function ee(I,b){let B=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){q(B,I,b);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function G(I,b){let B=n.get(I);if(I.version>0&&B.__version!==I.version){J(B,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let ae={[_n]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},se={[cn]:i.NEAREST,[Yc]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},Ie={[dp]:i.NEVER,[vp]:i.ALWAYS,[fp]:i.LESS,[fu]:i.LEQUAL,[pp]:i.EQUAL,[xp]:i.GEQUAL,[mp]:i.GREATER,[gp]:i.NOTEQUAL};function nt(I,b){if(b.type===wn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Qt||b.magFilter===Qr||b.magFilter===er||b.magFilter===hi||b.minFilter===Qt||b.minFilter===Qr||b.minFilter===er||b.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ae[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ae[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ae[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,se[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==er&&b.minFilter!==hi||b.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ft(I,b){let B=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",R));let U=b.source,Y=d.get(U);Y===void 0&&(Y={},d.set(U,Y));let H=z(b);if(H!==I.__cacheKey){Y[H]===void 0&&(Y[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Y[H].usedTimes++;let Me=Y[I.__cacheKey];Me!==void 0&&(Y[I.__cacheKey].usedTimes--,Me.usedTimes===0&&_(b)),I.__cacheKey=H,I.__webglTexture=Y[H].texture}return B}function st(I,b,B){return Math.floor(Math.floor(I/B)/b)}function et(I,b,B,U){let H=I.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,U,b.data);else{H.sort((ne,Se)=>ne.start-Se.start);let Me=0;for(let ne=1;ne<H.length;ne++){let Se=H[Me],He=H[ne],Ne=Se.start+Se.count,ye=st(He.start,b.width,4),Ke=st(Se.start,b.width,4);He.start<=Ne+1&&ye===Ke&&st(He.start+He.count-1,b.width,4)===ye?Se.count=Math.max(Se.count,He.start+He.count-Se.start):(++Me,H[Me]=He)}H.length=Me+1;let Q=i.getParameter(i.UNPACK_ROW_LENGTH),he=i.getParameter(i.UNPACK_SKIP_PIXELS),ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ne=0,Se=H.length;ne<Se;ne++){let He=H[ne],Ne=Math.floor(He.start/4),ye=Math.ceil(He.count/4),Ke=Ne%b.width,k=Math.floor(Ne/b.width),me=ye,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Ke,k,me,_e,B,U,b.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,he),i.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function q(I,b,B){let U=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(U=i.TEXTURE_3D);let Y=ft(I,b),H=b.source;t.bindTexture(U,I.__webglTexture,i.TEXTURE0+B);let Me=n.get(H);if(H.version!==Me.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);let Q=mt.getPrimaries(mt.workingColorSpace),he=b.colorSpace===Ki?null:mt.getPrimaries(b.colorSpace),ve=b.colorSpace===Ki||Q===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let ne=v(b.image,!1,s.maxTextureSize);ne=Je(b,ne);let Se=r.convert(b.format,b.colorSpace),He=r.convert(b.type),Ne=S(b.internalFormat,Se,He,b.colorSpace,b.isVideoTexture);nt(U,b);let ye,Ke=b.mipmaps,k=b.isVideoTexture!==!0,me=Me.__version===void 0||Y===!0,_e=H.dataReady,Re=E(b,ne);if(b.isDepthTexture)Ne=M(b.format===no,b.type),me&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ne,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ne,ne.width,ne.height,0,Se,He,null));else if(b.isDataTexture)if(Ke.length>0){k&&me&&t.texStorage2D(i.TEXTURE_2D,Re,Ne,Ke[0].width,Ke[0].height);for(let ue=0,te=Ke.length;ue<te;ue++)ye=Ke[ue],k?_e&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye.width,ye.height,Se,He,ye.data):t.texImage2D(i.TEXTURE_2D,ue,Ne,ye.width,ye.height,0,Se,He,ye.data);b.generateMipmaps=!1}else k?(me&&t.texStorage2D(i.TEXTURE_2D,Re,Ne,ne.width,ne.height),_e&&et(b,ne,Se,He)):t.texImage2D(i.TEXTURE_2D,0,Ne,ne.width,ne.height,0,Se,He,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ne,Ke[0].width,Ke[0].height,ne.depth);for(let ue=0,te=Ke.length;ue<te;ue++)if(ye=Ke[ue],b.format!==Tn)if(Se!==null)if(k){if(_e)if(b.layerUpdates.size>0){let Le=yu(ye.width,ye.height,b.format,b.type);for(let Ze of b.layerUpdates){let Rt=ye.data.subarray(Ze*Le/ye.data.BYTES_PER_ELEMENT,(Ze+1)*Le/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ze,ye.width,ye.height,1,Se,Rt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,ne.depth,Se,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Ne,ye.width,ye.height,ne.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,ne.depth,Se,He,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Ne,ye.width,ye.height,ne.depth,0,Se,He,ye.data)}else{k&&me&&t.texStorage2D(i.TEXTURE_2D,Re,Ne,Ke[0].width,Ke[0].height);for(let ue=0,te=Ke.length;ue<te;ue++)ye=Ke[ue],b.format!==Tn?Se!==null?k?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ye.width,ye.height,Se,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Ne,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?_e&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye.width,ye.height,Se,He,ye.data):t.texImage2D(i.TEXTURE_2D,ue,Ne,ye.width,ye.height,0,Se,He,ye.data)}else if(b.isDataArrayTexture)if(k){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ne,ne.width,ne.height,ne.depth),_e)if(b.layerUpdates.size>0){let ue=yu(ne.width,ne.height,b.format,b.type);for(let te of b.layerUpdates){let Le=ne.data.subarray(te*ue/ne.data.BYTES_PER_ELEMENT,(te+1)*ue/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ne.width,ne.height,1,Se,He,Le)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Se,He,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,ne.width,ne.height,ne.depth,0,Se,He,ne.data);else if(b.isData3DTexture)k?(me&&t.texStorage3D(i.TEXTURE_3D,Re,Ne,ne.width,ne.height,ne.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Se,He,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,ne.width,ne.height,ne.depth,0,Se,He,ne.data);else if(b.isFramebufferTexture){if(me)if(k)t.texStorage2D(i.TEXTURE_2D,Re,Ne,ne.width,ne.height);else{let ue=ne.width,te=ne.height;for(let Le=0;Le<Re;Le++)t.texImage2D(i.TEXTURE_2D,Le,Ne,ue,te,0,Se,He,null),ue>>=1,te>>=1}}else if(Ke.length>0){if(k&&me){let ue=lt(Ke[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ne,ue.width,ue.height)}for(let ue=0,te=Ke.length;ue<te;ue++)ye=Ke[ue],k?_e&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Se,He,ye):t.texImage2D(i.TEXTURE_2D,ue,Ne,Se,He,ye);b.generateMipmaps=!1}else if(k){if(me){let ue=lt(ne);t.texStorage2D(i.TEXTURE_2D,Re,Ne,ue.width,ue.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,He,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ne,Se,He,ne);x(b)&&g(U),Me.__version=H.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function J(I,b,B){if(b.image.length!==6)return;let U=ft(I,b),Y=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+B);let H=n.get(Y);if(Y.version!==H.__version||U===!0){t.activeTexture(i.TEXTURE0+B);let Me=mt.getPrimaries(mt.workingColorSpace),Q=b.colorSpace===Ki?null:mt.getPrimaries(b.colorSpace),he=b.colorSpace===Ki||Me===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let ve=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let te=0;te<6;te++)!ve&&!ne?Se[te]=v(b.image[te],!0,s.maxCubemapSize):Se[te]=ne?b.image[te].image:b.image[te],Se[te]=Je(b,Se[te]);let He=Se[0],Ne=r.convert(b.format,b.colorSpace),ye=r.convert(b.type),Ke=S(b.internalFormat,Ne,ye,b.colorSpace),k=b.isVideoTexture!==!0,me=H.__version===void 0||U===!0,_e=Y.dataReady,Re=E(b,He);nt(i.TEXTURE_CUBE_MAP,b);let ue;if(ve){k&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ke,He.width,He.height);for(let te=0;te<6;te++){ue=Se[te].mipmaps;for(let Le=0;Le<ue.length;Le++){let Ze=ue[Le];b.format!==Tn?Ne!==null?k?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Ze.width,Ze.height,Ne,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,Ke,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Ze.width,Ze.height,Ne,ye,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,Ke,Ze.width,Ze.height,0,Ne,ye,Ze.data)}}}else{if(ue=b.mipmaps,k&&me){ue.length>0&&Re++;let te=lt(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ke,te.width,te.height)}for(let te=0;te<6;te++)if(ne){k?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Se[te].width,Se[te].height,Ne,ye,Se[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ke,Se[te].width,Se[te].height,0,Ne,ye,Se[te].data);for(let Le=0;Le<ue.length;Le++){let Rt=ue[Le].image[te].image;k?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,Rt.width,Rt.height,Ne,ye,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,Ke,Rt.width,Rt.height,0,Ne,ye,Rt.data)}}else{k?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ne,ye,Se[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ke,Ne,ye,Se[te]);for(let Le=0;Le<ue.length;Le++){let Ze=ue[Le];k?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,Ne,ye,Ze.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,Ke,Ne,ye,Ze.image[te])}}}x(b)&&g(i.TEXTURE_CUBE_MAP),H.__version=Y.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function $(I,b,B,U,Y,H){let Me=r.convert(B.format,B.colorSpace),Q=r.convert(B.type),he=S(B.internalFormat,Me,Q,B.colorSpace),ve=n.get(b),ne=n.get(B);if(ne.__renderTarget=b,!ve.__hasExternalTextures){let Se=Math.max(1,b.width>>H),He=Math.max(1,b.height>>H);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,H,he,Se,He,b.depth,0,Me,Q,null):t.texImage2D(Y,H,he,Se,He,0,Me,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,Y,ne.__webglTexture,0,ze(b)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,Y,ne.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(I,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let U=b.depthTexture,Y=U&&U.isDepthTexture?U.type:null,H=M(b.stencilBuffer,Y),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=ze(b);xe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,H,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,H,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,H,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,I)}else{let U=b.textures;for(let Y=0;Y<U.length;Y++){let H=U[Y],Me=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),he=S(H.internalFormat,Me,Q,H.colorSpace),ve=ze(b);B&&xe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,he,b.width,b.height):xe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,he,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,he,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(b.depthTexture);U.__renderTarget=b,(!U.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let Y=U.__webglTexture,H=ze(b);if(b.depthTexture.format===zr)xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(b.depthTexture.format===no)xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Pe(I){let b=n.get(I),B=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let U=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),U){let Y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,U.removeEventListener("dispose",Y)};U.addEventListener("dispose",Y),b.__depthDisposeCallback=Y}b.__boundDepthTexture=U}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let U=I.texture.mipmaps;U&&U.length>0?pe(b.__webglFramebuffer[0],I):pe(b.__webglFramebuffer,I)}else if(B){b.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[U]),b.__webglDepthbuffer[U]===void 0)b.__webglDepthbuffer[U]=i.createRenderbuffer(),be(b.__webglDepthbuffer[U],I,!1);else{let Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=b.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,H)}}else{let U=I.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),be(b.__webglDepthbuffer,I,!1);else{let Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,b,B){let U=n.get(I);b!==void 0&&$(U.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Pe(I)}function C(I){let b=I.texture,B=n.get(I),U=n.get(b);I.addEventListener("dispose",L);let Y=I.textures,H=I.isWebGLCubeRenderTarget===!0,Me=Y.length>1;if(Me||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=b.version,o.memory.textures++),H){B.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[Q]=[];for(let he=0;he<b.mipmaps.length;he++)B.__webglFramebuffer[Q][he]=i.createFramebuffer()}else B.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)B.__webglFramebuffer[Q]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Me)for(let Q=0,he=Y.length;Q<he;Q++){let ve=n.get(Y[Q]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&xe(I)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Q=0;Q<Y.length;Q++){let he=Y[Q];B.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Q]);let ve=r.convert(he.format,he.colorSpace),ne=r.convert(he.type),Se=S(he.internalFormat,ve,ne,he.colorSpace,I.isXRRenderTarget===!0),He=ze(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Se,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,B.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),be(B.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),nt(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)$(B.__webglFramebuffer[Q][he],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,he);else $(B.__webglFramebuffer[Q],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);x(b)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let Q=0,he=Y.length;Q<he;Q++){let ve=Y[Q],ne=n.get(ve),Se=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ne.__webglTexture),nt(Se,ve),$(B.__webglFramebuffer,I,ve,i.COLOR_ATTACHMENT0+Q,Se,0),x(ve)&&g(Se)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,U.__webglTexture),nt(Q,b),b.mipmaps&&b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)$(B.__webglFramebuffer[he],I,b,i.COLOR_ATTACHMENT0,Q,he);else $(B.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,Q,0);x(b)&&g(Q),t.unbindTexture()}I.depthBuffer&&Pe(I)}function ce(I){let b=I.textures;for(let B=0,U=b.length;B<U;B++){let Y=b[B];if(x(Y)){let H=w(I),Me=n.get(Y).__webglTexture;t.bindTexture(H,Me),g(H),t.unbindTexture()}}}let Te=[],re=[];function le(I){if(I.samples>0){if(xe(I)===!1){let b=I.textures,B=I.width,U=I.height,Y=i.COLOR_BUFFER_BIT,H=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(I),Q=b.length>1;if(Q)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let he=I.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let ne=n.get(b[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,B,U,0,0,B,U,Y,i.NEAREST),c===!0&&(Te.length=0,re.length=0,Te.push(i.COLOR_ATTACHMENT0+ve),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Te.push(H),re.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let ne=n.get(b[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ze(I){return Math.min(s.maxSamples,I.samples)}function xe(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ke(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Je(I,b){let B=I.colorSpace,U=I.format,Y=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||B!==qt&&B!==Ki&&(mt.getTransfer(B)===wt?(U!==Tn||Y!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function lt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=ee,this.setTextureCube=G,this.rebindTextures=it,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=$,this.useMultisampledRTT=xe}function Gy(i,e){function t(n,s=Ki){let r,o=mt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===au)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===gs)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Tn)return i.RGBA;if(n===zr)return i.DEPTH_COMPONENT;if(n===no)return i.DEPTH_STENCIL;if(n===io)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===so)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===Qc)return i.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===bl||n===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Tl||n===El||n===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",x=new Du,g={},w=t.getContextAttributes(),S=null,M=null,E=[],R=[],L=new Xe,D=null,_=new jt;_.viewport=new ht;let y=new jt;y.viewport=new ht;let A=[_,y],P=new Lc,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=E[q];return J===void 0&&(J=new Xr,E[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=E[q];return J===void 0&&(J=new Xr,E[q]=J),J.getGripSpace()},this.getHand=function(q){let J=E[q];return J===void 0&&(J=new Xr,E[q]=J),J.getHandSpace()};function X(q){let J=R.indexOf(q.inputSource);if(J===-1)return;let $=E[J];$!==void 0&&($.update(q.inputSource,q.frame,l||o),$.dispatchEvent({type:q.type,data:q.inputSource}))}function K(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ee);for(let q=0;q<E.length;q++){let J=R[q];J!==null&&(R[q]=null,E[q].disconnect(J))}N=null,z=null,x.reset();for(let q in g)delete g[q];e.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ee),w.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,be=null,pe=null;w.depth&&(pe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=w.stencil?no:zr,be=w.stencil?to:ms);let Pe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new yn(d.textureWidth,d.textureHeight,{format:Tn,type:Gn,depthTexture:new jo(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new yn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ee(q){for(let J=0;J<q.removed.length;J++){let $=q.removed[J],be=R.indexOf($);be>=0&&(R[be]=null,E[be].disconnect($))}for(let J=0;J<q.added.length;J++){let $=q.added[J],be=R.indexOf($);if(be===-1){for(let Pe=0;Pe<E.length;Pe++)if(Pe>=R.length){R.push($),be=Pe;break}else if(R[Pe]===null){R[Pe]=$,be=Pe;break}if(be===-1)break}let pe=E[be];pe&&pe.connect($)}}let G=new F,ae=new F;function se(q,J,$){G.setFromMatrixPosition(J.matrixWorld),ae.setFromMatrixPosition($.matrixWorld);let be=G.distanceTo(ae),pe=J.projectionMatrix.elements,Pe=$.projectionMatrix.elements,it=pe[14]/(pe[10]-1),C=pe[14]/(pe[10]+1),ce=(pe[9]+1)/pe[5],Te=(pe[9]-1)/pe[5],re=(pe[8]-1)/pe[0],le=(Pe[8]+1)/Pe[0],ze=it*re,xe=it*le,ke=be/(-re+le),Je=ke*-re;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Je),q.translateZ(ke),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),pe[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let lt=it+ke,I=C+ke,b=ze-Je,B=xe+(be-Je),U=ce*C/I*lt,Y=Te*C/I*lt;q.projectionMatrix.makePerspective(b,B,U,Y,lt,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Ie(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,$=q.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&($=x.depthFar)),P.near=y.near=_.near=J,P.far=y.far=_.far=$,(N!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,z=P.far),P.layers.mask=q.layers.mask|6,_.layers.mask=P.layers.mask&3,y.layers.mask=P.layers.mask&5;let be=q.parent,pe=P.cameras;Ie(P,be);for(let Pe=0;Pe<pe.length;Pe++)Ie(pe[Pe],be);pe.length===2?se(P,_,y):P.projectionMatrix.copy(_.projectionMatrix),nt(q,P,be)};function nt(q,J,$){$===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy($.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ws*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(q){return g[q]};let ft=null;function st(q,J){if(h=J.getViewerPose(l||o),m=J,h!==null){let $=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let be=!1;$.length!==P.cameras.length&&(P.cameras.length=0,be=!0);for(let C=0;C<$.length;C++){let ce=$[C],Te=null;if(f!==null)Te=f.getViewport(ce);else{let le=u.getViewSubImage(d,ce);Te=le.viewport,C===0&&(e.setRenderTargetTextures(M,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(M))}let re=A[C];re===void 0&&(re=new jt,re.layers.enable(C),re.viewport=new ht,A[C]=re),re.matrix.fromArray(ce.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ce.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Te.x,Te.y,Te.width,Te.height),C===0&&(P.matrix.copy(re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),be===!0&&P.cameras.push(re)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let C=u.getDepthInformation($[0]);C&&C.isValid&&C.texture&&x.init(C,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<$.length;C++){let ce=$[C].camera;if(ce){let Te=g[ce];Te||(Te=new Jo,g[ce]=Te);let re=u.getCameraImage(ce);Te.sourceTexture=re}}}}for(let $=0;$<E.length;$++){let be=R[$],pe=E[$];be!==null&&pe!==void 0&&pe.update(be,J,l||o)}ft&&ft(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let et=new Yp;et.setAnimationLoop(st),this.setAnimationLoop=function(q){ft=q},this.dispose=function(){}}},ir=new en,qy=new Be;function Yy(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,xu(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,w,S,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&f(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),v(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?c(x,g,w,S):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Sn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Sn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let w=e.get(g),S=w.envMap,M=w.envMapRotation;S&&(x.envMap.value=S,ir.copy(M),ir.x*=-1,ir.y*=-1,ir.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),x.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(ir)),x.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,w,S){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*w,x.scale.value=S*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,w){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function v(x,g){let w=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ky(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){let M=S.program;n.uniformBlockBinding(w,M)}function l(w,S){let M=s[w.id];M===void 0&&(m(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",x));let E=S.program;n.updateUBOMapping(w,E);let R=e.render.frame;r[w.id]!==R&&(d(w),r[w.id]=R)}function h(w){let S=u();w.__bindingPointIndex=S;let M=i.createBuffer(),E=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=s[w.id],M=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,L=M.length;R<L;R++){let D=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,y=D.length;_<y;_++){let A=D[_];if(f(A,R,_,E)===!0){let P=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],z=0;for(let X=0;X<N.length;X++){let K=N[X],ee=v(K);typeof K=="number"||typeof K=="boolean"?(A.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,P+z,A.__data)):K.isMatrix3?(A.__data[0]=K.elements[0],A.__data[1]=K.elements[1],A.__data[2]=K.elements[2],A.__data[3]=0,A.__data[4]=K.elements[3],A.__data[5]=K.elements[4],A.__data[6]=K.elements[5],A.__data[7]=0,A.__data[8]=K.elements[6],A.__data[9]=K.elements[7],A.__data[10]=K.elements[8],A.__data[11]=0):(K.toArray(A.__data,z),z+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,S,M,E){let R=w.value,L=S+"_"+M;if(E[L]===void 0)return typeof R=="number"||typeof R=="boolean"?E[L]=R:E[L]=R.clone(),!0;{let D=E[L];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return E[L]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function m(w){let S=w.uniforms,M=0,E=16;for(let L=0,D=S.length;L<D;L++){let _=Array.isArray(S[L])?S[L]:[S[L]];for(let y=0,A=_.length;y<A;y++){let P=_[y],N=Array.isArray(P.value)?P.value:[P.value];for(let z=0,X=N.length;z<X;z++){let K=N[z],ee=v(K),G=M%E,ae=G%ee.boundary,se=G+ae;M+=ae,se!==0&&E-se<ee.storage&&(M+=E-se),P.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=ee.storage}}}let R=M%E;return R>0&&(M+=E-R),w.__size=M,w.__cache={},this}function v(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function x(w){let S=w.target;S.removeEventListener("dispose",x);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var Nl=class{constructor(e={}){let{canvas:t=_p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),v=new Int32Array(4),x=null,g=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=Ot;let R=0,L=0,D=null,_=-1,y=null,A=new ht,P=new ht,N=null,z=new Ce(0),X=0,K=t.width,ee=t.height,G=1,ae=null,se=null,Ie=new ht(0,0,K,ee),nt=new ht(0,0,K,ee),ft=!1,st=new $r,et=!1,q=!1,J=new Be,$=new F,be=new ht,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function it(){return D===null?G:1}let C=n;function ce(T,V){return t.getContext(T,V)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ue,!1),C===null){let V="webgl2";if(C=ce(V,T),C===null)throw ce(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Te,re,le,ze,xe,ke,Je,lt,I,b,B,U,Y,H,Me,Q,he,ve,ne,Se,He,Ne,ye,Ke;function k(){Te=new d_(C),Te.init(),Ne=new Gy(C,Te),re=new r_(C,Te,e,Ne),le=new Hy(C,Te),re.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),ze=new m_(C),xe=new Ry,ke=new Vy(C,Te,le,xe,re,Ne,ze),Je=new a_(M),lt=new u_(M),I=new Mg(C),ye=new i_(C,I),b=new f_(C,I,ze,ye),B=new x_(C,b,I,ze),ne=new g_(C,re,ke),Q=new o_(xe),U=new Ay(M,Je,lt,Te,re,ye,Q),Y=new Yy(M,xe),H=new Iy,Me=new Fy(Te),ve=new n_(M,Je,lt,le,B,f,c),he=new By(M,B,re),Ke=new Ky(C,ze,re,le),Se=new s_(C,Te,ze),He=new p_(C,Te,ze),ze.programs=U.programs,M.capabilities=re,M.extensions=Te,M.properties=xe,M.renderLists=H,M.shadowMap=he,M.state=le,M.info=ze}k();let me=new Nu(M,C);this.xr=me,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=Te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(K,ee,!1))},this.getSize=function(T){return T.set(K,ee)},this.setSize=function(T,V,Z=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=T,ee=V,t.width=Math.floor(T*G),t.height=Math.floor(V*G),Z===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(K*G,ee*G).floor()},this.setDrawingBufferSize=function(T,V,Z){K=T,ee=V,G=Z,t.width=Math.floor(T*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,V,Z,j){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,V,Z,j),le.viewport(A.copy(Ie).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,V,Z,j){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,V,Z,j),le.scissor(P.copy(nt).multiplyScalar(G).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(T){le.setScissorTest(ft=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){se=T},this.getClearColor=function(T){return T.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,Z=!0){let j=0;if(T){let W=!1;if(D!==null){let ge=D.texture.format;W=ge===Qc||ge===Jc||ge===jc}if(W){let ge=D.texture.type,Ae=ge===Gn||ge===ms||ge===eo||ge===to||ge===$c||ge===Zc,Oe=ve.getClearColor(),De=ve.getClearAlpha(),$e=Oe.r,je=Oe.g,Ge=Oe.b;Ae?(m[0]=$e,m[1]=je,m[2]=Ge,m[3]=De,C.clearBufferuiv(C.COLOR,0,m)):(v[0]=$e,v[1]=je,v[2]=Ge,v[3]=De,C.clearBufferiv(C.COLOR,0,v))}else j|=C.COLOR_BUFFER_BIT}V&&(j|=C.DEPTH_BUFFER_BIT),Z&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ve.dispose(),H.dispose(),Me.dispose(),xe.dispose(),Je.dispose(),lt.dispose(),B.dispose(),ye.dispose(),Ke.dispose(),U.dispose(),me.dispose(),me.removeEventListener("sessionstart",gn),me.removeEventListener("sessionend",Va),Yn.stop()};function _e(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=ze.autoReset,V=he.enabled,Z=he.autoUpdate,j=he.needsUpdate,W=he.type;k(),ze.autoReset=T,he.enabled=V,he.autoUpdate=Z,he.needsUpdate=j,he.type=W}function ue(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){let V=T.target;V.removeEventListener("dispose",te),Le(V)}function Le(T){Ze(T),xe.remove(T)}function Ze(T){let V=xe.get(T).programs;V!==void 0&&(V.forEach(function(Z){U.releaseProgram(Z)}),T.isShaderMaterial&&U.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,Z,j,W,ge){V===null&&(V=pe);let Ae=W.isMesh&&W.matrixWorld.determinant()<0,Oe=h0(T,V,Z,j,W);le.setMaterial(j,Ae);let De=Z.index,$e=1;if(j.wireframe===!0){if(De=b.getWireframeAttribute(Z),De===void 0)return;$e=2}let je=Z.drawRange,Ge=Z.attributes.position,pt=je.start*$e,Ct=(je.start+je.count)*$e;ge!==null&&(pt=Math.max(pt,ge.start*$e),Ct=Math.min(Ct,(ge.start+ge.count)*$e)),De!==null?(pt=Math.max(pt,0),Ct=Math.min(Ct,De.count)):Ge!=null&&(pt=Math.max(pt,0),Ct=Math.min(Ct,Ge.count));let Xt=Ct-pt;if(Xt<0||Xt===1/0)return;ye.setup(W,j,Oe,Z,De);let kt,Dt=Se;if(De!==null&&(kt=I.get(De),Dt=He,Dt.setIndex(kt)),W.isMesh)j.wireframe===!0?(le.setLineWidth(j.wireframeLinewidth*it()),Dt.setMode(C.LINES)):Dt.setMode(C.TRIANGLES);else if(W.isLine){let qe=j.linewidth;qe===void 0&&(qe=1),le.setLineWidth(qe*it()),W.isLineSegments?Dt.setMode(C.LINES):W.isLineLoop?Dt.setMode(C.LINE_LOOP):Dt.setMode(C.LINE_STRIP)}else W.isPoints?Dt.setMode(C.POINTS):W.isSprite&&Dt.setMode(C.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))Dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,Vt=W._multiDrawCounts,Mt=W._multiDrawCount,Fn=De?I.get(De).bytesPerElement:1,Sr=xe.get(j).currentProgram.getUniforms();for(let kn=0;kn<Mt;kn++)Sr.setValue(C,"_gl_DrawID",kn),Dt.render(qe[kn]/Fn,Vt[kn])}else if(W.isInstancedMesh)Dt.renderInstances(pt,Xt,W.count);else if(Z.isInstancedBufferGeometry){let qe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Vt=Math.min(Z.instanceCount,qe);Dt.renderInstances(pt,Xt,Vt)}else Dt.render(pt,Xt)};function Rt(T,V,Z){T.transparent===!0&&T.side===Kt&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,Ga(T,V,Z),T.side=ci,T.needsUpdate=!0,Ga(T,V,Z),T.side=Kt):Ga(T,V,Z)}this.compile=function(T,V,Z=null){Z===null&&(Z=T),g=Me.get(Z),g.init(V),S.push(g),Z.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),T!==Z&&T.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let j=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){let Oe=ge[Ae];Rt(Oe,Z,W),j.add(Oe)}else Rt(ge,Z,W),j.add(ge)}),g=S.pop(),j},this.compileAsync=function(T,V,Z=null){let j=this.compile(T,V,Z);return new Promise(W=>{function ge(){if(j.forEach(function(Ae){xe.get(Ae).currentProgram.isReady()&&j.delete(Ae)}),j.size===0){W(T);return}setTimeout(ge,10)}Te.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let yt=null;function Cn(T){yt&&yt(T)}function gn(){Yn.stop()}function Va(){Yn.start()}let Yn=new Yp;Yn.setAnimationLoop(Cn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(T){yt=T,me.setAnimationLoop(T),T===null?Yn.stop():Yn.start()},me.addEventListener("sessionstart",gn),me.addEventListener("sessionend",Va),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(V),V=me.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,V,D),g=Me.get(T,S.length),g.init(V),S.push(g),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),st.setFromProjectionMatrix(J,oi,V.reversedDepth),q=this.localClippingEnabled,et=Q.init(this.clippingPlanes,q),x=H.get(T,w.length),x.init(),w.push(x),me.enabled===!0&&me.isPresenting===!0){let ge=M.xr.getDepthSensingMesh();ge!==null&&yr(ge,V,-1/0,M.sortObjects)}yr(T,V,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(ae,se),Pe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Pe&&ve.addToRenderList(x,T),this.info.render.frame++,et===!0&&Q.beginShadows();let Z=g.state.shadowsArray;he.render(Z,T,V),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=x.opaque,W=x.transmissive;if(g.setupLights(),V.isArrayCamera){let ge=V.cameras;if(W.length>0)for(let Ae=0,Oe=ge.length;Ae<Oe;Ae++){let De=ge[Ae];Mr(j,W,T,De)}Pe&&ve.render(T);for(let Ae=0,Oe=ge.length;Ae<Oe;Ae++){let De=ge[Ae];Lt(x,T,De,De.viewport)}}else W.length>0&&Mr(j,W,T,V),Pe&&ve.render(T),Lt(x,T,V);D!==null&&L===0&&(ke.updateMultisampleRenderTarget(D),ke.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(M,T,V),ye.resetDefaultState(),_=-1,y=null,S.pop(),S.length>0?(g=S[S.length-1],et===!0&&Q.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,w.pop(),w.length>0?x=w[w.length-1]:x=null};function yr(T,V,Z,j){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||st.intersectsSprite(T)){j&&be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(J);let Ae=B.update(T),Oe=T.material;Oe.visible&&x.push(T,Ae,Oe,Z,be.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||st.intersectsObject(T))){let Ae=B.update(T),Oe=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),be.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),be.copy(Ae.boundingSphere.center)),be.applyMatrix4(T.matrixWorld).applyMatrix4(J)),Array.isArray(Oe)){let De=Ae.groups;for(let $e=0,je=De.length;$e<je;$e++){let Ge=De[$e],pt=Oe[Ge.materialIndex];pt&&pt.visible&&x.push(T,Ae,pt,Z,be.z,Ge)}}else Oe.visible&&x.push(T,Ae,Oe,Z,be.z,null)}}let ge=T.children;for(let Ae=0,Oe=ge.length;Ae<Oe;Ae++)yr(ge[Ae],V,Z,j)}function Lt(T,V,Z,j){let W=T.opaque,ge=T.transmissive,Ae=T.transparent;g.setupLightsView(Z),et===!0&&Q.setGlobalState(M.clippingPlanes,Z),j&&le.viewport(A.copy(j)),W.length>0&&is(W,V,Z),ge.length>0&&is(ge,V,Z),Ae.length>0&&is(Ae,V,Z),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Mr(T,V,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new yn(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?gs:Gn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let ge=g.state.transmissionRenderTarget[j.id],Ae=j.viewport||A;ge.setSize(Ae.z*M.transmissionResolutionScale,Ae.w*M.transmissionResolutionScale);let Oe=M.getRenderTarget(),De=M.getActiveCubeFace(),$e=M.getActiveMipmapLevel();M.setRenderTarget(ge),M.getClearColor(z),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),Pe&&ve.render(Z);let je=M.toneMapping;M.toneMapping=Yi;let Ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),et===!0&&Q.setGlobalState(M.clippingPlanes,j),is(T,Z,j),ke.updateMultisampleRenderTarget(ge),ke.updateRenderTargetMipmap(ge),Te.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Ct=0,Xt=V.length;Ct<Xt;Ct++){let kt=V[Ct],Dt=kt.object,qe=kt.geometry,Vt=kt.material,Mt=kt.group;if(Vt.side===Kt&&Dt.layers.test(j.layers)){let Fn=Vt.side;Vt.side=Sn,Vt.needsUpdate=!0,br(Dt,Z,j,qe,Vt,Mt),Vt.side=Fn,Vt.needsUpdate=!0,pt=!0}}pt===!0&&(ke.updateMultisampleRenderTarget(ge),ke.updateRenderTargetMipmap(ge))}M.setRenderTarget(Oe,De,$e),M.setClearColor(z,X),Ge!==void 0&&(j.viewport=Ge),M.toneMapping=je}function is(T,V,Z){let j=V.isScene===!0?V.overrideMaterial:null;for(let W=0,ge=T.length;W<ge;W++){let Ae=T[W],Oe=Ae.object,De=Ae.geometry,$e=Ae.group,je=Ae.material;je.allowOverride===!0&&j!==null&&(je=j),Oe.layers.test(Z.layers)&&br(Oe,V,Z,De,je,$e)}}function br(T,V,Z,j,W,ge){T.onBeforeRender(M,V,Z,j,W,ge),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(M,V,Z,j,T,ge),W.transparent===!0&&W.side===Kt&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,M.renderBufferDirect(Z,V,j,W,T,ge),W.side=ci,W.needsUpdate=!0,M.renderBufferDirect(Z,V,j,W,T,ge),W.side=Kt):M.renderBufferDirect(Z,V,j,W,T,ge),T.onAfterRender(M,V,Z,j,W,ge)}function Ga(T,V,Z){V.isScene!==!0&&(V=pe);let j=xe.get(T),W=g.state.lights,ge=g.state.shadowsArray,Ae=W.state.version,Oe=U.getParameters(T,W.state,ge,V,Z),De=U.getProgramCacheKey(Oe),$e=j.programs;j.environment=T.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(T.isMeshStandardMaterial?lt:Je).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,$e===void 0&&(T.addEventListener("dispose",te),$e=new Map,j.programs=$e);let je=$e.get(De);if(je!==void 0){if(j.currentProgram===je&&j.lightsStateVersion===Ae)return Qd(T,Oe),je}else Oe.uniforms=U.getUniforms(T),T.onBeforeCompile(Oe,M),je=U.acquireProgram(Oe,De),$e.set(De,je),j.uniforms=Oe.uniforms;let Ge=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=Q.uniform),Qd(T,Oe),j.needsLights=d0(T),j.lightsStateVersion=Ae,j.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMap.value=W.state.directionalShadowMap,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotShadowMap.value=W.state.spotShadowMap,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMap.value=W.state.pointShadowMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=je,j.uniformsList=null,je}function Jd(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=co.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Qd(T,V){let Z=xe.get(T);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function h0(T,V,Z,j,W){V.isScene!==!0&&(V=pe),ke.resetTextureUnits();let ge=V.fog,Ae=j.isMeshStandardMaterial?V.environment:null,Oe=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:qt,De=(j.isMeshStandardMaterial?lt:Je).get(j.envMap||Ae),$e=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,je=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ge=!!Z.morphAttributes.position,pt=!!Z.morphAttributes.normal,Ct=!!Z.morphAttributes.color,Xt=Yi;j.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Xt=M.toneMapping);let kt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Dt=kt!==void 0?kt.length:0,qe=xe.get(j),Vt=g.state.lights;if(et===!0&&(q===!0||T!==y)){let xn=T===y&&j.id===_;Q.setState(j,T,xn)}let Mt=!1;j.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Vt.state.version||qe.outputColorSpace!==Oe||W.isBatchedMesh&&qe.batching===!1||!W.isBatchedMesh&&qe.batching===!0||W.isBatchedMesh&&qe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&qe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&qe.instancing===!1||!W.isInstancedMesh&&qe.instancing===!0||W.isSkinnedMesh&&qe.skinning===!1||!W.isSkinnedMesh&&qe.skinning===!0||W.isInstancedMesh&&qe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&qe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&qe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&qe.instancingMorph===!1&&W.morphTexture!==null||qe.envMap!==De||j.fog===!0&&qe.fog!==ge||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Q.numPlanes||qe.numIntersection!==Q.numIntersection)||qe.vertexAlphas!==$e||qe.vertexTangents!==je||qe.morphTargets!==Ge||qe.morphNormals!==pt||qe.morphColors!==Ct||qe.toneMapping!==Xt||qe.morphTargetsCount!==Dt)&&(Mt=!0):(Mt=!0,qe.__version=j.version);let Fn=qe.currentProgram;Mt===!0&&(Fn=Ga(j,V,W));let Sr=!1,kn=!1,Ro=!1,Gt=Fn.getUniforms(),Kn=qe.uniforms;if(le.useProgram(Fn.program)&&(Sr=!0,kn=!0,Ro=!0),j.id!==_&&(_=j.id,kn=!0),Sr||y!==T){le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Gt.setValue(C,"projectionMatrix",T.projectionMatrix),Gt.setValue(C,"viewMatrix",T.matrixWorldInverse);let In=Gt.map.cameraPosition;In!==void 0&&In.setValue(C,$.setFromMatrixPosition(T.matrixWorld)),re.logarithmicDepthBuffer&&Gt.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Gt.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,kn=!0,Ro=!0)}if(W.isSkinnedMesh){Gt.setOptional(C,W,"bindMatrix"),Gt.setOptional(C,W,"bindMatrixInverse");let xn=W.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Gt.setValue(C,"boneTexture",xn.boneTexture,ke))}W.isBatchedMesh&&(Gt.setOptional(C,W,"batchingTexture"),Gt.setValue(C,"batchingTexture",W._matricesTexture,ke),Gt.setOptional(C,W,"batchingIdTexture"),Gt.setValue(C,"batchingIdTexture",W._indirectTexture,ke),Gt.setOptional(C,W,"batchingColorTexture"),W._colorsTexture!==null&&Gt.setValue(C,"batchingColorTexture",W._colorsTexture,ke));let $n=Z.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&ne.update(W,Z,Fn),(kn||qe.receiveShadow!==W.receiveShadow)&&(qe.receiveShadow=W.receiveShadow,Gt.setValue(C,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Kn.envMap.value=De,Kn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(Kn.envMapIntensity.value=V.environmentIntensity),kn&&(Gt.setValue(C,"toneMappingExposure",M.toneMappingExposure),qe.needsLights&&u0(Kn,Ro),ge&&j.fog===!0&&Y.refreshFogUniforms(Kn,ge),Y.refreshMaterialUniforms(Kn,j,G,ee,g.state.transmissionRenderTarget[T.id]),co.upload(C,Jd(qe),Kn,ke)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(co.upload(C,Jd(qe),Kn,ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Gt.setValue(C,"center",W.center),Gt.setValue(C,"modelViewMatrix",W.modelViewMatrix),Gt.setValue(C,"normalMatrix",W.normalMatrix),Gt.setValue(C,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let xn=j.uniformsGroups;for(let In=0,mh=xn.length;In<mh;In++){let Ns=xn[In];Ke.update(Ns,Fn),Ke.bind(Ns,Fn)}}return Fn}function u0(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function d0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,V,Z){let j=xe.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),xe.get(T.texture).__webglTexture=V,xe.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let Z=xe.get(T);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let f0=C.createFramebuffer();this.setRenderTarget=function(T,V=0,Z=0){D=T,R=V,L=Z;let j=!0,W=null,ge=!1,Ae=!1;if(T){let De=xe.get(T);if(De.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(De.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(De.__hasExternalTextures)ke.rebindTextures(T,xe.get(T.texture).__webglTexture,xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(De.__boundDepthTexture!==Ge){if(Ge!==null&&xe.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}let $e=T.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ae=!0);let je=xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[V])?W=je[V][Z]:W=je[V],ge=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?W=xe.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?W=je[Z]:W=je,A.copy(T.viewport),P.copy(T.scissor),N=T.scissorTest}else A.copy(Ie).multiplyScalar(G).floor(),P.copy(nt).multiplyScalar(G).floor(),N=ft;if(Z!==0&&(W=f0),le.bindFramebuffer(C.FRAMEBUFFER,W)&&j&&le.drawBuffers(T,W),le.viewport(A),le.scissor(P),le.setScissorTest(N),ge){let De=xe.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,Z)}else if(Ae){let De=V;for(let $e=0;$e<T.textures.length;$e++){let je=xe.get(T.textures[$e]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+$e,je.__webglTexture,Z,De)}}else if(T!==null&&Z!==0){let De=xe.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,De.__webglTexture,Z)}_=-1},this.readRenderTargetPixels=function(T,V,Z,j,W,ge,Ae,Oe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){le.bindFramebuffer(C.FRAMEBUFFER,De);try{let $e=T.textures[Oe],je=$e.format,Ge=$e.type;if(!re.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-j&&Z>=0&&Z<=T.height-W&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Oe),C.readPixels(V,Z,j,W,Ne.convert(je),Ne.convert(Ge),ge))}finally{let $e=D!==null?xe.get(D).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(T,V,Z,j,W,ge,Ae,Oe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De)if(V>=0&&V<=T.width-j&&Z>=0&&Z<=T.height-W){le.bindFramebuffer(C.FRAMEBUFFER,De);let $e=T.textures[Oe],je=$e.format,Ge=$e.type;if(!re.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,pt),C.bufferData(C.PIXEL_PACK_BUFFER,ge.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Oe),C.readPixels(V,Z,j,W,Ne.convert(je),Ne.convert(Ge),0);let Ct=D!==null?xe.get(D).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,Ct);let Xt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await yp(C,Xt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,pt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ge),C.deleteBuffer(pt),C.deleteSync(Xt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,Z=0){let j=Math.pow(2,-Z),W=Math.floor(T.image.width*j),ge=Math.floor(T.image.height*j),Ae=V!==null?V.x:0,Oe=V!==null?V.y:0;ke.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,Z,0,0,Ae,Oe,W,ge),le.unbindTexture()};let p0=C.createFramebuffer(),m0=C.createFramebuffer();this.copyTextureToTexture=function(T,V,Z=null,j=null,W=0,ge=null){ge===null&&(W!==0?(Vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=W,W=0):ge=0);let Ae,Oe,De,$e,je,Ge,pt,Ct,Xt,kt=T.isCompressedTexture?T.mipmaps[ge]:T.image;if(Z!==null)Ae=Z.max.x-Z.min.x,Oe=Z.max.y-Z.min.y,De=Z.isBox3?Z.max.z-Z.min.z:1,$e=Z.min.x,je=Z.min.y,Ge=Z.isBox3?Z.min.z:0;else{let $n=Math.pow(2,-W);Ae=Math.floor(kt.width*$n),Oe=Math.floor(kt.height*$n),T.isDataArrayTexture?De=kt.depth:T.isData3DTexture?De=Math.floor(kt.depth*$n):De=1,$e=0,je=0,Ge=0}j!==null?(pt=j.x,Ct=j.y,Xt=j.z):(pt=0,Ct=0,Xt=0);let Dt=Ne.convert(V.format),qe=Ne.convert(V.type),Vt;V.isData3DTexture?(ke.setTexture3D(V,0),Vt=C.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ke.setTexture2DArray(V,0),Vt=C.TEXTURE_2D_ARRAY):(ke.setTexture2D(V,0),Vt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,V.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,V.unpackAlignment);let Mt=C.getParameter(C.UNPACK_ROW_LENGTH),Fn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Sr=C.getParameter(C.UNPACK_SKIP_PIXELS),kn=C.getParameter(C.UNPACK_SKIP_ROWS),Ro=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,kt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,kt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,$e),C.pixelStorei(C.UNPACK_SKIP_ROWS,je),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ge);let Gt=T.isDataArrayTexture||T.isData3DTexture,Kn=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let $n=xe.get(T),xn=xe.get(V),In=xe.get($n.__renderTarget),mh=xe.get(xn.__renderTarget);le.bindFramebuffer(C.READ_FRAMEBUFFER,In.__webglFramebuffer),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,mh.__webglFramebuffer);for(let Ns=0;Ns<De;Ns++)Gt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(T).__webglTexture,W,Ge+Ns),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(V).__webglTexture,ge,Xt+Ns)),C.blitFramebuffer($e,je,Ae,Oe,pt,Ct,Ae,Oe,C.DEPTH_BUFFER_BIT,C.NEAREST);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||xe.has(T)){let $n=xe.get(T),xn=xe.get(V);le.bindFramebuffer(C.READ_FRAMEBUFFER,p0),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,m0);for(let In=0;In<De;In++)Gt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$n.__webglTexture,W,Ge+In):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$n.__webglTexture,W),Kn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xn.__webglTexture,ge,Xt+In):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xn.__webglTexture,ge),W!==0?C.blitFramebuffer($e,je,Ae,Oe,pt,Ct,Ae,Oe,C.COLOR_BUFFER_BIT,C.NEAREST):Kn?C.copyTexSubImage3D(Vt,ge,pt,Ct,Xt+In,$e,je,Ae,Oe):C.copyTexSubImage2D(Vt,ge,pt,Ct,$e,je,Ae,Oe);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Kn?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(Vt,ge,pt,Ct,Xt,Ae,Oe,De,Dt,qe,kt.data):V.isCompressedArrayTexture?C.compressedTexSubImage3D(Vt,ge,pt,Ct,Xt,Ae,Oe,De,Dt,kt.data):C.texSubImage3D(Vt,ge,pt,Ct,Xt,Ae,Oe,De,Dt,qe,kt):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ge,pt,Ct,Ae,Oe,Dt,qe,kt.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ge,pt,Ct,kt.width,kt.height,Dt,kt.data):C.texSubImage2D(C.TEXTURE_2D,ge,pt,Ct,Ae,Oe,Dt,qe,kt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Mt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Fn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Sr),C.pixelStorei(C.UNPACK_SKIP_ROWS,kn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ro),ge===0&&V.generateMipmaps&&C.generateMipmap(Vt),le.unbindTexture()},this.initRenderTarget=function(T){xe.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){R=0,L=0,D=null,le.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function Qp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new It,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Jp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let m=Jp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Jp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new vt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let v=h.getComponent(d,m);a.setComponent(d+u,m,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Fu(i,e){if(e===du)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ro||e===ga){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ro)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Fl=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=qi.extractUrlBase(e);o=qi.resolveURL(l,this.path)}else o=qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Jr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===sm){try{o[dt.KHR_BINARY_GLTF]=new sd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ud(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:o[u]=new Hu;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[u]=new rd(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[u]=new od;break;case dt.KHR_MESH_QUANTIZATION:o[u]=new ad;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function $y(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zu=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ce(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],qt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new fs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ca(h),l.distance=u;break;case"spot":l=new aa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ti(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Hu=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Vn}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Xe(a,a)}return Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ot)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],qt),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ot)),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ed=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},td=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},nd=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},id=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let v=new Be,x=new F,g=new Tt,w=new F(1,1,1),S=new Bi(m.geometry,m.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,M),c.SCALE&&w.fromBufferAttribute(c.SCALE,M),S.setMatrixAt(M,v.compose(x,g,w));for(let M in c)if(M==="_COLOR_0"){let E=c[M];S.instanceColor=new bn(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,c[M]);Bt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},sm="glTF",va=12,em={JSON:1313821514,BIN:5130562},sd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-va,r=new DataView(e,va),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===em.JSON){let l=new Uint8Array(e,va+o,a);this.content=n.decode(l)}else if(c===em.BIN){let l=va+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=ld[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ld[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=uo[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let v=f.attributes[m],x=c[m];x!==void 0&&(v.normalized=x)}u(f)},a,l,qt,d)})})}},od=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ad=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},kl=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,v=m-l,x=-2*f+3*d,g=f-d,w=1-x,S=g-d+u;for(let M=0;M!==a;M++){let E=o[v+M+a],R=o[v+M+c]*h,L=o[m+M+a],D=o[m+M]*h;r[M]=w*E+S*R+x*L+g*D}return r}},Zy=new Tt,cd=class extends kl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Zy.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},uo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tm={9728:cn,9729:Qt,9984:Yc,9985:Qr,9986:er,9987:hi},nm={33071:zn,33648:Br,10497:_n},ku={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jy={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Vs},Ou={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Hi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),i.DefaultMaterial}function ar(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Qy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function e1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function t1(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bu(t.attributes):e=i.indices+":"+Bu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bu(i.targets[n]);return e}function Bu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function hd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function n1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var i1=new Be,ud=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $y,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new sa(this.options.manager):this.textureLoader=new la(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ar(r,a,s),Ti(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ku[s.type],a=uo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ku[s.type],l=uo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,x;if(f&&f!==u){let g=Math.floor(d/f),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(w);S||(v=new l(a,g*f,s.count*f/h),S=new qr(v,f/h),t.cache.add(w,S)),x=new Yr(S,c,d%f/h,m)}else a===null?v=new l(s.count*c):v=new l(a,d,s.count*c),x=new vt(v,c,m);if(s.sparse!==void 0){let g=ku.SCALAR,w=uo[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,E=new w(o[1],S,s.sparse.count*g),R=new l(o[2],M,s.sparse.count*c);a!==null&&(x=new vt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let L=0,D=E.length;L<D;L++){let _=E[L];if(x.setX(_,R[L*c]),c>=2&&x.setY(_,R[L*c+1]),c>=3&&x.setZ(_,R[L*c+2]),c>=4&&x.setW(_,R[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=tm[d.magFilter]||Qt,h.minFilter=tm[d.minFilter]||hi,h.wrapS=nm[d.wrapS]||_n,h.wrapT=nm[d.wrapT]||_n,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==cn&&h.minFilter!==Qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(v){let x=new Yt(v);x.needsUpdate=!0,d(x)}),t.load(qi.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ti(u,o),u.userData.mimeType=o.mimeType||n1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zr,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ds,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Hi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ot)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kt);let h=r.alphaMode||Ou.OPAQUE;if(h===Ou.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ou.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Vn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Xe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Vn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Vn){let u=r.emissiveFactor;a.emissive=new Ce().setRGB(u[0],u[1],u[2],qt)}return r.emissiveTexture!==void 0&&o!==Vn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ti(u,r),t.associations.set(u,{materials:e}),r.extensions&&ar(s,u,r),u})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return im(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=t1(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=im(new It,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Jy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let v=h[f],x=o[f],g,w=l[f];if(x.mode===jn.TRIANGLES||x.mode===jn.TRIANGLE_STRIP||x.mode===jn.TRIANGLE_FAN||x.mode===void 0)g=r.isSkinnedMesh===!0?new Yo(v,w):new ut(v,w),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),x.mode===jn.TRIANGLE_STRIP?g.geometry=Fu(g.geometry,ga):x.mode===jn.TRIANGLE_FAN&&(g.geometry=Fu(g.geometry,ro));else if(x.mode===jn.LINES)g=new Ks(v,w);else if(x.mode===jn.LINE_STRIP)g=new Ys(v,w);else if(x.mode===jn.LINE_LOOP)g=new $o(v,w);else if(x.mode===jn.POINTS)g=new $s(v,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(g.geometry.morphAttributes).length>0&&e1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ti(g,r),x.extensions&&ar(s,g,x),t.assignFinalMaterial(g),u.push(g)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ar(s,u[0],r),u[0];let d=new Jt;r.extensions&&ar(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(xs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Xi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Be;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ko(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],v=f.target,x=v.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,w=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",w)),l.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],v=u[3],x=u[4],g=[];for(let S=0,M=d.length;S<M;S++){let E=d[S],R=f[S],L=m[S],D=v[S],_=x[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let y=n._createAnimationTracks(E,R,L,D,_);if(y)for(let A=0;A<y.length;A++)g.push(y[A])}let w=new ia(r,void 0,g);return Ti(w,s),w})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,i1)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Kr:l.length>1?h=new Jt:l.length===1?h=l[0]:h=new Bt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ti(h,r),r.extensions&&ar(n,h,r),r.matrix!==void 0){let u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Jt;n.name&&(r.name=s.createUniqueName(n.name)),Ti(r,n),n.extensions&&ar(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Mn||d instanceof Yt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];vs[r.path]===vs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(vs[r.path]){case vs.weights:l=_i;break;case vs.rotation:l=yi;break;case vs.translation:case vs.scale:l=Mi;break;default:n.itemSize===1?l=_i:l=Mi;break}let h=s.interpolation!==void 0?jy[s.interpolation]:Gs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+vs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof yi?cd:kl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function s1(i,e,t){let n=e.attributes,s=new Hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let h=hd(uo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let v=hd(uo[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Pn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function im(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=ld[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return mt.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Ti(i,e),s1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Qy(i,e.targets,t):i})}function rm(i){let e=new Map,t=new Map,n=i.clone();return om(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function om(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)om(i.children[n],e.children[n],t)}var yd={};x0(yd,{Forest:()=>wa,G:()=>Wn,HAZE:()=>Ol,SKYC:()=>dm,SKYI:()=>fm,SUN:()=>ys,SUNC:()=>hm,SUNI:()=>um,TRK:()=>md,Terrain:()=>Sa,Trench:()=>ba,U:()=>Ut,buildProps:()=>_d,cliffs:()=>vd,ground:()=>po,hazePatch:()=>mo,initWorld:()=>xd,setSun:()=>gd,terrain:()=>on,world:()=>Ta});var ys=new F(-.86*Math.cos(.4189),Math.sin(.4189),.51*Math.cos(.4189)).normalize();function gd(i,e){let t=i*Math.PI/180,n=e*Math.PI/180;ys.set(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))}var hm=new Ce(1,.765,.5),um=1.52,dm=new Ce(.4,.57,.92),fm=.6,Wn={x:0,s:0},_s,cr,lr,fo,$i,Ta=()=>_s;function xd(i){_s=i,lr=i.nx,fo=i.ns,$i=i.st;let e=atob(i.h),t=new Uint8Array(e.length);for(let r=0;r<e.length;r++)t[r]=e.charCodeAt(r);let n=new Uint16Array(t.buffer),s=(i.hi-i.lo)/65535;cr=new Float32Array(n.length);for(let r=0,o=0;r<fo;r++)for(let a=0;a<lr;a++,o++)cr[o]=i.prof[r]+i.lo+n[o]*s;i.h=null,Nn=(i.cliffs||[]).filter(r=>r.e).map(r=>({x0:r.x-r.w,x1:r.x+r.w,s0:Math.min(...r.e)-4,s1:Math.max(...r.e)+6,e:Float32Array.from(r.e),d:Float32Array.from(r.d),c:r}))}var _a=new Float64Array(4),ya=new Float64Array(4),dd=new Float64Array(4),am=new Float64Array(4);function cm(i,e,t){let n=1-i;e[0]=n*n*n/6,e[1]=(3*i*i*i-6*i*i+4)/6,e[2]=(-3*i*i*i+3*i*i+3*i+1)/6,e[3]=i*i*i/6,t[0]=-n*n/2,t[1]=(3*i*i-4*i)/2,t[2]=(-3*i*i+2*i+1)/2,t[3]=i*i/2}function on(i,e){let t=(i+500)/$i,n=e/$i;t=t<1?1:t>lr-3.001?lr-3.001:t,n=n<1?1:n>fo-3.001?fo-3.001:n;let s=t|0,r=n|0;cm(t-s,_a,ya),cm(n-r,dd,am);let o=0,a=0,c=0;for(let l=0;l<4;l++){let h=(r-1+l)*lr+s-1,u=cr[h],d=cr[h+1],f=cr[h+2],m=cr[h+3],v=u*_a[0]+d*_a[1]+f*_a[2]+m*_a[3],x=u*ya[0]+d*ya[1]+f*ya[2]+m*ya[3];o+=v*dd[l],a+=x*dd[l],c+=v*am[l]}return Wn.x=a/$i,Wn.s=c/$i,Wn.c=0,o+o1(i,e)}var Nn=[],fd=i=>i<=0?0:i>=1?1:i*i*i*(i*(6*i-15)+10),pd=i=>i<=0||i>=1?0:30*i*i*(i-1)*(i-1),r1=i=>i<=0||i>=1?0:((120*i-180)*i+60)*i,vd=()=>Nn,Ma=1.1;function o1(i,e){let t=0;for(let n=0;n<Nn.length;n++){let s=Nn[n];if(i<=s.x0||i>=s.x1||e<s.s0||e>s.s1)continue;let r=i-s.x0,o=r|0,a=r-o,c=s.e[o],l=s.e[o+1],h=s.d[o],u=s.d[o+1],d=c+(l-c)*a,f=h+(u-h)*a,m=e-d;if(m<=-4||m>=6||(f>1&&(Wn.c=1),Ma>8))continue;let v=(m+4)/10,x=(m-.55)/Ma+.5,g=(m-1.2)/3.4,w=.86*fd(x)+.14*fd(g)-fd(v)-r1(v)*.006667,S=.86*pd(x)/Ma+.14*pd(g)/3.4-pd(v)/10;t-=f*w,Wn.s-=f*S,Wn.x-=(u-h)*w-f*S*(l-c)}return t}function po(i,e){let t=on(i,e),n=_s.kick;for(let s=0;s<n.length;s++){let r=n[s],o=e-r.s;if(o>0||o<-r.L||Math.abs(i-r.x)>r.W/2)continue;let a=1+o/r.L;t+=r.H*Math.pow(a,2.15),Wn.s+=r.H*2.15*Math.pow(a,1.15)/r.L}return t}var Ut={uPano:{value:null},uTime:{value:0},uSun:{value:ys},uSunC:{value:hm.clone().multiplyScalar(um)},uSkyC:{value:dm.clone().multiplyScalar(fm)},uBand:{value:null},uTint:{value:new Ce(1,1,1)},uFogC:{value:new Ce(.8,.84,.9)},uGrey:{value:0},uFogD:{value:2e3},uFogM:{value:.86},uTrk:{value:null},uTrkP:{value:new F(0,0,0)},uBack:{value:null},uWindV:{value:new F},uWindO:{value:new F},uGust:{value:0},uGustD:{value:new F(1,0,0)},uGustT:{value:0},uSet:{value:0},uDet:{value:1},uPat:{value:1},uTrkE:{value:1.15/3072},uPc:{value:new Xe(1e6,1e6)},uGlow:{value:0},uSunD:{value:ys},uSunH:{value:new Ce(1,.7,.4)},uSunV:{value:new F(0,0,1)}},Ol=`
uniform sampler2D uPano;uniform vec3 uTint,uFogC,uSunD,uSunH;uniform float uGrey,uFogD,uFogM,uGlow;
#ifndef HG
uniform float uGust;
#endif
vec2 panoUV(vec3 d){return vec2(.5+atan(d.x,-d.z)*.15915494,(asin(clamp(d.y,-1.,1.))*57.29578+20.)/90.);}
vec3 haze(vec3 c,vec3 toP){float d=length(toP);vec3 n=toP/d;
  vec3 hz=textureLod(uPano,vec2(panoUV(n).x,.262),6.).rgb;
  hz=mix(hz*uTint,uFogC,uGrey);
  float g=max(dot(n,uSunD),0.);hz+=uSunH*(pow(g,5.)*.09+pow(g,30.)*.13)*uGlow*(1.-uGrey);
  float f=1.-exp(-pow(d/(uFogD*(1.-.45*uGust)),1.25)); return mix(c,hz,min(f,uFogM));}`;function mo(i,e){return i.fog=!1,i.onBeforeCompile=t=>{for(let n of["uPano","uTime","uTint","uFogC","uGrey","uFogD","uFogM","uSunD","uSunH","uGlow","uGust","uWindV"])t.uniforms[n]=Ut[n];t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+Ol).replace("#include <fog_fragment>","gl_FragColor.rgb=haze(gl_FragColor.rgb,(inverse(viewMatrix)*vec4(-vViewPosition,0.)).xyz);"),e&&e(t)},i}var Jn=50,lm=[50,20,10,5,100],a1=[95,270,760,1e9],c1=[4,0,1,2],md="float trk(vec2 u){vec2 t=textureLod(uTrk,u,0.).rg;return t.r-.42*t.g*(1.-t.r);}",ba=class{constructor(e){this.R=e;let t=Math.min(3072,e.capabilities.maxTextureSize);Ut.uTrkE.value=1.15/t,this.rt=new yn(t,t,{depthBuffer:!1,format:so,wrapS:_n,wrapT:_n}),Ut.uTrk.value=this.rt.texture,this.cam=new Xi(0,1,1,0,-1,1),this.s=new xi,this.max=400,this.n=0,this.m=0,this.c=null;let n="attribute vec4 u;varying vec4 vU;void main(){vU=u;gl_Position=projectionMatrix*vec4(position,1.);}",s=(r,o,a)=>{let c=new It,l=new Float32Array(r*18),h=new Float32Array(r*24);c.setAttribute("position",new vt(l,3)),c.setAttribute("u",new vt(h,4));let u=new ut(c,new Ft({depthTest:!1,depthWrite:!1,side:Kt,toneMapped:!1,vertexShader:n,fragmentShader:o,...a}));return u.frustumCulled=!1,this.s.add(u),{g:c,p:l,u:h,M:u}};this.er=s(16,"void main(){gl_FragColor=vec4(0.);}",{blending:li}),this.er.M.renderOrder=0,this.cu=s(this.max,"varying vec4 vU;void main(){float e=length(vec2(vU.x,max(abs(vU.y)-vU.z,0.)));float c=1.-smoothstep(.20,.80,e),b=smoothstep(.48,.86,e)*(1.-smoothstep(.90,1.36,e));gl_FragColor=vec4(vU.w*c,vU.w*b,0.,1.);}",{transparent:!0,blending:Nc,blendEquation:Uc,blendSrc:ha,blendDst:ha}),this.cu.M.renderOrder=1}put(e,t,n,s){let r=t*18,o=t*24;for(let a of[0,1,2,0,2,3]){e.p[r++]=n[a][0],e.p[r++]=n[a][1],e.p[r++]=0;for(let c=0;c<4;c++)e.u[o++]=s?s[a][c]:0}}quad(e,t){let s=e.map(a=>a[0]),r=e.map(a=>a[1]),o=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)];for(let a=Math.floor(o[0]/64);a<=Math.floor(o[1]/64);a++)for(let c=Math.floor(o[2]/64);c<=Math.floor(o[3]/64);c++){let l=e.map(h=>[h[0]/64-a,h[1]/64-c]);t?this.n<this.max&&this.put(this.cu,this.n++,l,t):this.m<16&&this.put(this.er,this.m++,l)}}line(e,t,n,s){let r=t.x-e.x,o=t.z-e.z,a=Math.hypot(r,o);if(a<.01||a>4)return;let c=1.4,l=r/a,h=o/a,u=-h*n*c,d=l*n*c,f=(e.x+t.x)/2,m=(e.z+t.z)/2,v=a/2,x=v+n*c,g=v/n,w=x/n,S=Math.min(.98,s);this.quad([[f-l*x-u,m-h*x-d],[f-l*x+u,m-h*x+d],[f+l*x+u,m+h*x+d],[f+l*x-u,m+h*x-d]],[[-c,-w,g,S],[c,-w,g,S],[c,w,g,S],[-c,w,g,S]])}blob(e,t,n,s){let o=n*1.4,a=Math.min(.98,s);this.quad([[e-o,t-o],[e+o,t-o],[e+o,t+o],[e-o,t+o]],[[-1.4,-1.4,0,a],[1.4,-1.4,0,a],[1.4,1.4,0,a],[-1.4,1.4,0,a]])}rect(e,t,n,s){this.quad([[e,n],[t,n],[t,s],[e,s]],null)}move(e){let t=this.c,n=32;if(!t||Math.abs(e.x-t.x)>40||Math.abs(e.z-t.z)>40)this.c={x:e.x,z:e.z},this.wipe=!0,this.n=0;else{let s=e.x-t.x,r=e.z-t.z;Math.abs(s)>.5&&(s>0?this.rect(t.x+n,e.x+n,e.z-n,e.z+n-.01):this.rect(e.x-n,t.x-n,e.z-n,e.z+n-.01),t.x=e.x),Math.abs(r)>.5&&(r>0?this.rect(t.x-n,t.x+n-.01,t.z+n,e.z+n):this.rect(t.x-n,t.x+n-.01,e.z-n,t.z-n),t.z=e.z)}Ut.uTrkP.value.copy(e)}flush(){if(!this.n&&!this.wipe&&!this.m)return;let e=this.R,t=e.getRenderTarget(),n=new Ce;e.getClearColor(n);let s=e.getClearAlpha();if(e.setRenderTarget(this.rt),this.wipe&&(e.setClearColor(0,0),e.clear(),this.wipe=!1),this.n||this.m){for(let[r,o]of[[this.er,this.m],[this.cu,this.n]])r.g.setDrawRange(0,o*6),r.M.visible=o>0,r.g.attributes.position.needsUpdate=r.g.attributes.u.needsUpdate=!0;e.render(this.s,this.cam)}this.n=this.m=0,e.setRenderTarget(t),e.setClearColor(n,s)}},Sa=class{constructor(e,t){this.g=new Jt,e.add(this.g),this.idx=lm.map(c=>this.index(c)),this.cells=[],this.queue=[],this.mat=new Ft({lights:!0,uniforms:{...Il.clone(we.lights),...Ut,uLight:{value:t.light},uLight2:{value:t.light2},uSnow:{value:t.snow},uRock:{value:t.rock}},vertexShader:`#include <common>
        #include <shadowmap_pars_vertex>
        varying vec3 vW,vN; varying float vD;uniform vec2 uPc;uniform float uPat;
        void main(){vec3 transformed=position;transformed.y-=.45*uPat*smoothstep(20.5,17.,length(position.xz-uPc));vec4 worldPosition=vec4(transformed,1.);vW=position;vN=normal;vec3 transformedNormal=mat3(viewMatrix)*normalize(normal);
          vec4 mv=viewMatrix*worldPosition;vD=-mv.z;gl_Position=projectionMatrix*mv;
          #include <shadowmap_vertex>
        }`,fragmentShader:`#define HG
        #ifndef CLF
        #define CLF 1.
        #endif
        uniform float uGust;
        #include <common>
        #include <packing>
        #include <lights_pars_begin>
        #include <shadowmap_pars_fragment>
        #include <shadowmask_pars_fragment>
        ${Ol}
        varying vec3 vW,vN; varying float vD;
        uniform sampler2D uLight,uLight2,uSnow,uRock; uniform vec3 uSun,uSunC,uSkyC,uTrkP,uGustD; uniform sampler2D uTrk; uniform float uGustT,uSet,uTime,uDet,uTrkE;
        ${md}
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        vec2 hash2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
        // ice crystals: each cell holds one facet with its own tilt, and flashes when it lines up with the sun
        float glint(vec2 g,vec3 N,vec3 H,float w){vec2 id=floor(g),f=fract(g)-.5,r=hash2(id)-.5,o=(hash2(id+7.3)-.5)*.6;vec3 m=normalize(N+vec3(r.x,0.,r.y)*w);float k=max(dot(m,H),0.);return smoothstep(.9965,.9998,k)*smoothstep(.34,.0,length(f-o));}
        void main(){
          vec3 N0=normalize(vN),Ng=normalize(cross(dFdx(vW),dFdy(vW))),toC=cameraPosition-vW,V=normalize(toC); float d=length(toC), s=-vW.z;Ng*=sign(dot(Ng,V)+1e-5);N0=normalize(mix(N0,Ng,CLF*smoothstep(1.004,1.05,length(vN))*smoothstep(.62,.42,Ng.y)));
          vec2 luv=vec2((vW.x+500.)/1000.,s/2600.);vec3 L=texture2D(uLight,luv).rgb; float vis=mix(L.r,texture2D(uLight2,luv).r,uSet), groom=smoothstep(.35,.75,L.b), pow_=1.-groom;
          vec2 p=vW.xz; vec4 b=texture2D(uSnow,p.yx*.021+.3),a=texture2D(uSnow,p*.115); vec2 q=(b.rg-.5)*.95*mix(1.,.25,groom);
          float nr=1.-smoothstep(25.,170.,d),n3=(1.-smoothstep(5.,30.,d))*uDet; q+=(a.rg-.5)*1.35*nr*mix(1.,.16,groom); vec4 a2=vec4(.5);
          if(n3>.01){a2=texture2D(uSnow,p.yx*.61+.17);vec4 a3=texture2D(uSnow,p*2.3+.41);q+=((a2.rg-.5)*.95+(a3.rg-.5)*.62*(1.-smoothstep(2.,12.,d)))*n3*mix(1.,.45,groom);}
          // corduroy from the groomer, with worn and broken ridges
          float fw=fwidth(vW.x)*8.,wear=.55+.45*smoothstep(.30,.62,b.b*.5+a.b*.5),cord=cos(vW.x*48.+(a.b-.5)*1.3)*groom*(1.-smoothstep(.25,1.4,fw*6.))*wear;
          q.x+=cord*.38; float pass=abs(fract(vW.x/5.4+.5)-.5)*2.; float seam=smoothstep(.955,1.,pass)*groom;
          // tracks: real depth, with walls, a thrown-up edge and shadow from the sun
          float cut=0.,ss=1.,wT=(1.-smoothstep(24.,29.,max(abs(vW.x-uTrkP.x),abs(vW.z-uTrkP.z))))*step(d,70.);
          if(wT>0.){vec2 tu=p/64.;float e=uTrkE,SD=mix(.17,.10,groom),h0=trk(tu),hx=trk(tu+vec2(e,0.))-trk(tu-vec2(e,0.)),hz=trk(tu+vec2(0.,e))-trk(tu-vec2(0.,e));
            cut=h0*wT;float cw=smoothstep(.02,.16,abs(cut));q=mix(q,q*.35+(a.rg-.5)*.5+(a2.rg-.5)*.9*n3,cw*(1.-.4*groom));q+=vec2(hx,hz)*SD/(2.*e*64.)*wT*.85;
            if(d<26.){float hl=length(uSun.xz);vec2 sd=uSun.xz/hl;float tl=uSun.y/hl+dot(N0.xz,sd)/max(N0.y,.3),y0=-h0*SD,st=uDet>.8?.052:.10;for(int i=1;i<15;i++){float t=float(i)*st;if(t>.76)break;ss=min(ss,1.-smoothstep(-.004,.016+t*.045,-trk(tu+sd*t/64.)*SD-y0-t*tl));}ss=mix(1.,ss,wT*(1.-smoothstep(17.,26.,d)));}}
          vec3 N=normalize(N0+vec3(q.x,0.,q.y)*.62);
          float rk=smoothstep(.700,.600,N0.y+(b.b-.5)*.20+(a.b-.5)*.18*nr)*pow_;
          vec3 col=vec3(.905,.925,.955)*(1.-.05*seam)*(1.-.035*groom*step(.5,fract(vW.x/10.8)))*(1.-.05*(a.b-.5)*nr);
          vec3 rockc=vec3(.3);
          if(rk>.01){vec3 w=pow(abs(N0),vec3(4.));w/=w.x+w.y+w.z;
            vec4 rx=texture2D(uRock,vW.zy*.090),ry=texture2D(uRock,vW.xz*.090),rz=texture2D(uRock,vW.xy*.090),sx=texture2D(uRock,vW.zy*.019),sy=texture2D(uRock,vW.xz*.019),sz=texture2D(uRock,vW.xy*.019);
            float t2=sx.b*w.x+sy.b*w.y+sz.b*w.z,t1=mix(t2,rx.b*w.x+ry.b*w.y+rz.b*w.z,nr);
            vec3 rn=vec3(0.,rx.g-.5,rx.r-.5)*w.x*1.5+vec3(ry.r-.5,0.,ry.g-.5)*w.y*1.5+vec3(rz.r-.5,rz.g-.5,0.)*w.z*1.5;rn=rn*nr+(vec3(0.,sx.g-.5,sx.r-.5)*w.x+vec3(sy.r-.5,0.,sy.g-.5)*w.y+vec3(sz.r-.5,sz.g-.5,0.)*w.z)*1.7;
            float led=smoothstep(.52,.78,normalize(N0+rn*1.1*(.35+.65*nr)).y+(t1-.5)*.35);rk=mix(smoothstep(.30,.62,rk),rk,nr);rk*=1.-led; // snow sits on every ledge that will hold it
            rockc=mix(vec3(.055,.064,.082),vec3(.215,.220,.240),clamp(t1*.75+t2*.75-.32,0.,1.))*(.72+.5*t1);N=normalize(mix(N,normalize(N0+rn*1.55),rk));}
          float base=dot(N0,uSun),nd=dot(N,uSun); vec3 wr=mix(vec3(.17,.11,.05),vec3(0.),rk); vec3 nl=max((vec3(nd)+wr)/(1.+wr),0.);
          float sh=min(smoothstep(.06,.90,vis),getShadowMask())*ss; sh*=smoothstep(-.02,.10,base);
          float ao=mix(.38,1.,L.g)*(1.-.36*max(cut,0.));
          vec3 alb=mix(col,rockc,rk);
          vec3 c=alb*(uSunC*nl*sh*1.32+uSkyC*ao*(.62+.42*N.y+.85*dot(N-N0,vec3(.55,0.,-.6)))+vec3(.10,.085,.07)*sh*vis);
          // light that has travelled inside the snowpack comes out of the lit side of a wall
          c+=vec3(.030,.060,.105)*max(cut,0.)*(1.-sh)*vis*uSunC*(1.-rk);
          vec3 Hh=normalize(uSun+V); float nv=max(dot(N,V),0.),fwdS=max(dot(-V,uSun),0.);
          c+=uSunC*sh*(1.-rk)*(pow(max(dot(N,Hh),0.),28.)*.16+pow(1.-nv,4.)*pow(fwdS,5.)*.42*max(nd+.25,0.));
          c+=vec3(.05,.045,.05)*(1.-rk)*pow(fwdS,3.)*sh;
          if(d<46.&&sh>.05){float g=glint(p*31.,N,Hh,1.25)*(1.-smoothstep(7.,16.,d))+glint(p.yx*13.+3.,N,Hh,1.05)*(1.-smoothstep(16.,46.,d))*1.1;c+=vec3(1.,.96,.90)*g*sh*(1.-rk)*2.4*uDet;}
          // snow streaming over the surface in a gust
          if(uGust>.015&&d<420.){vec2 wd=uGustD.xz;float u=dot(p,wd)-uGustT,v=dot(p,vec2(-wd.y,wd.x));v+=sin(u*.10+v*.05)*1.3+sin(u*.031)*2.2;
            float s1=texture2D(uSnow,vec2(u*.012,v*.085)).b,s2=texture2D(uSnow,vec2(u*.031-uGustT*.006,v*.21+.4)).b,s3=texture2D(uSnow,vec2(u*.0035,v*.011+.7)).b;
            float gk=uGust*(1.-smoothstep(160.,420.,d)),s4=texture2D(uSnow,vec2(u*.012+.010,v*.085+.05)).b;float dr=smoothstep(.40,.72,s1*.62+s2*.38)*smoothstep(.30,.60,s3)*gk;c*=1.-.42*smoothstep(.40,.72,s4*.62+s2*.38)*smoothstep(.30,.60,s3)*gk;c=mix(c,(uSkyC*1.15+uSunC*(.55+.7*fwdS)*(.35+.65*vis)),min(.88,dr*(.95+.6*(1.-nv))));}
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb=haze(gl_FragColor.rgb,vW-cameraPosition);
        }
`});let n=(c,l,h)=>{let u=new Float32Array((c+1)*(c+1)*3),d=[];for(let m=0,v=0;m<=c;m++)for(let x=0;x<=c;x++,v+=3)u[v]=(x-c/2)*l,u[v+2]=(m-c/2)*l;for(let m=0;m<c;m++)for(let v=0;v<c;v++){if(h&&Math.max(Math.abs(v+.5-c/2),Math.abs(m+.5-c/2))*l<h)continue;let x=m*(c+1)+v;v+m&1?d.push(x,x+c+1,x+1,x+1,x+c+1,x+c+2):d.push(x,x+c+1,x+c+2,x,x+c+2,x+1)}let f=new It;return f.setAttribute("position",new vt(u,3)),f.setIndex(new vt(new Uint32Array(d),1)),f},s=new vi(cr,lr,fo,io,wn);s.needsUpdate=!0;let r=Math.max(1,...Nn.map(c=>c.e.length)),o=new Float32Array(r*Math.max(1,Nn.length)*2);Nn.forEach((c,l)=>c.e.forEach((h,u)=>{o[(l*r+u)*2]=h,o[(l*r+u)*2+1]=c.d[u]}));let a=new vi(o,r,Math.max(1,Nn.length),so,wn);a.needsUpdate=!0,this.pm=new Ft({lights:!0,uniforms:{...this.mat.uniforms,uH:{value:s},uCf:{value:a},uCb:{value:Nn.length?Nn.map(c=>new ht(c.x0,c.x1,c.s0,c.s1)):[new ht]}},fragmentShader:this.mat.fragmentShader,vertexShader:`#include <common>
        #include <shadowmap_pars_vertex>
        varying vec3 vW,vN; varying float vD;uniform vec2 uPc;uniform highp sampler2D uH,uCf;uniform sampler2D uTrk,uSnow,uLight;uniform vec4 uCb[${Math.max(1,Nn.length)}];
        ${md}
        void bs(float t,out vec4 w,out vec4 d){float m=1.-t;w=vec4(m*m*m,3.*t*t*t-6.*t*t+4.,-3.*t*t*t+3.*t*t+3.*t+1.,t*t*t)/6.;d=vec4(-m*m,3.*t*t-4.*t,-3.*t*t+2.*t+1.,t*t)*.5;}
        float s5(float u){u=clamp(u,0.,1.);return u*u*u*(u*(6.*u-15.)+10.);}float d5(float u){return u<=0.||u>=1.?0.:30.*u*u*(u-1.)*(u-1.);}float b5(float u){return u<=0.||u>=1.?0.:((120.*u-180.)*u+60.)*u;}
        void main(){vec2 o=position.xz,p=uPc+o;float md=max(abs(o.x),abs(o.y));
          vec2 g=clamp(vec2((p.x+500.)/${$i.toFixed(6)},-p.y/${$i.toFixed(6)}),vec2(1.),vec2(${lr-3.001},${fo-3.001}));ivec2 I=ivec2(g);vec2 f=g-vec2(I);vec4 wx,dx,wy,dy;bs(f.x,wx,dx);bs(f.y,wy,dy);float h=0.,gx=0.,gs=0.;
          for(int j=0;j<4;j++){vec4 r;for(int i=0;i<4;i++)r[i]=texelFetch(uH,I+ivec2(i-1,j-1),0).r;float q=dot(r,wx);h+=q*wy[j];gx+=dot(r,dx)*wy[j];gs+=q*dy[j];}gx/=${$i.toFixed(6)};gs/=${$i.toFixed(6)};float s=-p.y,cl=1.;
          for(int c=0;c<${Math.max(1,Nn.length)};c++){vec4 b=uCb[c];if(p.x<=b.x||p.x>=b.y||s<b.z||s>b.w)continue;float F=p.x-b.x;int k=int(F);vec2 A=texelFetch(uCf,ivec2(k,c),0).rg,B=texelFetch(uCf,ivec2(k+1,c),0).rg,m=mix(A,B,F-float(k));float t=s-m.x;if(t<=-4.||t>=6.)continue;if(m.y>1.)cl=2.;
            float u=(t+4.)*.1,v=t/1.1,w=(t-1.2)/3.4,R=.86*s5(v)+.14*s5(w)-s5(u)-b5(u)*.006667,dR=.86*d5(v)/1.1+.14*d5(w)/3.4-d5(u)*.1;h-=m.y*R;gs-=m.y*dR;gx-=(B.y-A.y)*R-m.y*dR*(B.x-A.x);}
          vec3 nn=normalize(vec3(-gx,1.,gs));float gr=smoothstep(.35,.75,textureLod(uLight,vec2((p.x+500.)/1000.,s/2600.),0.).b),wd=1.-smoothstep(4.1,5.4,md);
          if(wd>0.){vec2 tu=p/64.;const float e=.045/64.;float c=(trk(tu)*2.+trk(tu+vec2(e,0.))+trk(tu-vec2(e,0.))+trk(tu+vec2(0.,e))+trk(tu-vec2(0.,e)))/6.;h-=clamp(c,-.4,1.)*mix(.17,.10,gr)*wd;}
          h-=.34*smoothstep(20.2,21.8,md);
          vec3 transformed=vec3(p.x,h,p.y);vec4 worldPosition=vec4(transformed,1.);vW=transformed;vN=nn*cl;vec3 transformedNormal=mat3(viewMatrix)*nn;vec4 mv=viewMatrix*worldPosition;vD=-mv.z;gl_Position=projectionMatrix*mv;
          #include <shadowmap_vertex>
        }`}),this.patch=new Jt;for(let c of[n(168,.07),n(156,.28,5.6)]){let l=new ut(c,this.pm);l.frustumCulled=!1,l.receiveShadow=!0,this.patch.add(l)}e.add(this.patch);for(let c=0;c<52;c++)for(let l=0;l<20;l++){let h={i:l,j:c,x:-500+l*Jn+Jn/2,s:c*Jn+Jn/2,m:[],cur:-1};h.y=on(h.x,h.s),h.f=Nn.some(u=>h.x+Jn/2>u.x0&&h.x-Jn/2<u.x1&&h.s+Jn/2>u.s0&&h.s-Jn/2<u.s1),this.cells.push(h)}}index(e){let t=[],n=e+1,s=(a,c,l)=>t.push(a,c,l);for(let a=0;a<e;a++)for(let c=0;c<e;c++){let l=a*n+c;c+a&1?(s(l,l+1,l+n),s(l+1,l+n+1,l+n)):(s(l,l+1,l+n+1),s(l,l+n+1,l+n))}let r=n*n,o=[];for(let a=0;a<e;a++)o.push(a);for(let a=0;a<e;a++)o.push(a*n+e);for(let a=e;a>0;a--)o.push(e*n+a);for(let a=e;a>0;a--)o.push(a*n);this.rings=this.rings||[],this.rings.push(o);for(let a=0;a<o.length;a++){let c=o[a],l=o[(a+1)%o.length],h=r+a,u=r+(a+1)%o.length;s(c,h,l),s(l,h,u)}return new vt(new Uint16Array(t),1)}build(e,t){let n=lm[t],s=Jn/n,r=n+1,o=this.rings[t],a=new Float32Array((r*r+o.length)*3),c=new Float32Array(a.length),l=0;Ma=s<=.5?1.1:Math.max(1.1,s*2.3);for(let m=0;m<r;m++)for(let v=0;v<r;v++,l+=3){let x=e.x-Jn/2+v*s,g=e.s-Jn/2+m*s,w=on(x,g),S=1/Math.hypot(Wn.x,Wn.s,1);a[l]=x,a[l+1]=w,a[l+2]=-g;let M=S*(1+Wn.c);c[l]=-Wn.x*M,c[l+1]=M,c[l+2]=Wn.s*M}Ma=1.1;let h=e.i==0||e.i==19||e.j==51,u=e.f?1.4:s*.9;for(let m of o){for(let v=0;v<3;v++)a[l+v]=a[m*3+v],c[l+v]=c[m*3+v];a[l+1]-=h?60:u,l+=3}let d=new It;d.setAttribute("position",new vt(a,3)),d.setAttribute("normal",new vt(c,3)),d.setIndex(this.idx[t]),d.computeBoundingSphere();let f=new ut(d,this.mat);f.receiveShadow=!0,f.matrixAutoUpdate=!1,f.visible=!1,this.g.add(f),e.m[t]=f}update(e,t=2){let n=[];for(let s of this.cells){let r=Math.max(Math.abs(s.x-e.x),Math.abs(s.s+e.z))-Jn/2,o=0;for(;r>a1[o]*(s.lv==o?1.12:1);)o++;s.lv=o,s.f&&(o=c1[o]),s.want=o,s.m[o]?s.cur!=o&&(s.m[s.cur]&&(s.m[s.cur].visible=!1),s.m[o].visible=!0,s.cur=o):n.push([r,s,o]);for(let a of[4,0])s.lv>1&&s.m[a]&&s.cur!=a&&(this.g.remove(s.m[a]),s.m[a].geometry.dispose(),s.m[a]=null)}n.sort((s,r)=>s[0]-r[0]);for(let[,s,r]of n.slice(0,t))this.build(s,r),s.m[s.cur]&&(s.m[s.cur].visible=!1),s.m[r].visible=!0,s.cur=r;return n.length}},wa=class{constructor(e,t,n,s){let r=_s.trees,o=this.n=r.length/4;this.d=r,this.y=new Float32Array(o),this.vis=new Float32Array(o),this.grid=new Map;for(let l=0;l<o;l++){let h=r[l*4],u=r[l*4+1];this.y[l]=on(h,u)-.12,this.vis[l]=s(h-3.3,u-2);let d=(h>>3)+","+(u>>3);(this.grid.get(d)||this.grid.set(d,[]).get(d)).push(l)}let a=mo(new Zs({map:n.bough,alphaTest:.42,side:Kt,vertexColors:!0}),l=>{l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`float cd=length(vViewPosition);if(cd<4.2&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>(cd-1.6)/2.6)discard;
#include <map_fragment>`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"),l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`{vec3 vd=normalize((inverse(viewMatrix)*vec4(-vViewPosition,0.)).xyz);outgoingLight+=diffuseColor.rgb*uSunH*pow(max(dot(vd,uSunD),0.),3.)*(.55+.9*uGlow)*vColor.r;}
#include <opaque_fragment>`),l.vertexShader=`uniform float uTime,uGust;uniform vec3 uWindV;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float sw=transformed.y*transformed.y*.0011,fl=sin(uTime*(5.+3.*fract(position.x*3.1))+position.y*2.+instanceMatrix[3].z)*uGust*.035*length(position.xz);transformed.x+=sin(uTime*1.3+instanceMatrix[3].x)*sw*(1.+uGust*2.2)+fl;transformed.z+=cos(uTime*1.1+instanceMatrix[3].z)*sw*(1.+uGust*2.2);transformed.y+=fl*.7;transformed.xz+=(uWindV*mat3(instanceMatrix)).xz*sw*.55;`)});this.cap=[260,1500],this.m=[];for(let l=0;l<2;l++)for(let h=0;h<2;h++){let u=t["tree"+"AB"[h]+l].geometry,d=new Bi(u,a,this.cap[l]);d.frustumCulled=!1,d.castShadow=!1,d.receiveShadow=!1,d.setColorAt(0,new Ce(1,1,1)),d.count=0,e.add(d),this.m.push(d)}this.sh=[0,1].map(l=>{let h=new Bi(t["tree"+"AB"[l]+1].geometry,a,160);return h.frustumCulled=!1,h.castShadow=!0,h.count=0,h.userData.n=0,h.onBeforeRender=()=>{h.count=0},h.onBeforeShadow=()=>{h.count=h.userData.n},e.add(h),h});let c=new ps;c.setAttribute("position",new bt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]),this.off=new bn(new Float32Array(o*4),4),this.inf=new bn(new Float32Array(o*2),2),c.setAttribute("off",this.off),c.setAttribute("inf",this.inf),this.imp=new ut(c,new Ft({uniforms:{...Ut,uT:{value:n.imp}},vertexShader:`attribute vec4 off;attribute vec2 inf;varying vec2 vU;varying vec3 vN,vW;varying float vS;
      void main(){vec3 c=cameraPosition-off.xyz;c.y=0.;c=normalize(c);vec3 r=vec3(c.z,0.,-c.x);float S=off.w;vW=off.xyz+r*position.x*2.6*S+vec3(0.,(position.y*10.4-.2)*S,0.);
      vU=vec2((inf.x+.5+position.x*.496)*.5,position.y);vN=r*position.x*.9+c*.45+vec3(0.,.35,0.);vS=inf.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`#include <common>
      ${Ol}
      uniform sampler2D uT;uniform vec3 uSun,uSunC,uSkyC;varying vec2 vU;varying vec3 vN,vW;varying float vS;
      void main(){vec4 t=texture2D(uT,vU);if(t.a<.35)discard;vec3 n=normalize(vN);vec3 c=pow(t.rgb,vec3(2.2))*(uSunC*max(dot(n,uSun),0.)*1.15+uSkyC*1.05)*vS;gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb=haze(gl_FragColor.rgb,vW-cameraPosition);}`})),this.imp.frustumCulled=!1,e.add(this.imp),this.last=new F(1e9,0,0),this.near=38,this.mid=120}update(e,t){if(e.distanceToSquared(this.last)<9&&t.dot(this.ld)>.985)return;this.last.copy(e),this.ld=t.clone();let n=this.d,s=new Be,r=new Tt,o=new F(0,1,0),a=new F,c=new F,l=new Ce,h=[0,0,0,0],u=[0,0],d=0;for(let f=0;f<this.n;f++){let m=n[f*4],v=-n[f*4+1],x=n[f*4+2],g=m-e.x,w=v-e.z,S=Math.hypot(g,w);if(S>32&&g*t.x+w*t.z<S*.28)continue;let M=f&1,E=.52+.48*this.vis[f];if(S<this.mid){let L=S<this.near?0:1,D=L*2+M;if(S<52&&u[M]<160&&(s.compose(a.set(m,this.y[f],v),r.setFromAxisAngle(o,n[f*4+3]),c.set(x,x,x)),this.sh[M].setMatrixAt(u[M]++,s)),h[D]<this.cap[L]){s.compose(a.set(m,this.y[f],v),r.setFromAxisAngle(o,n[f*4+3]),c.set(x,x,x)),this.m[D].setMatrixAt(h[D],s);let _=.88+.24*(f*.618%1);this.m[D].setColorAt(h[D],l.setRGB(E*_,E*_,E*_)),h[D]++;continue}}let R=d*4;this.off.array[R]=m,this.off.array[R+1]=this.y[f],this.off.array[R+2]=v,this.off.array[R+3]=x,this.inf.array[d*2]=M,this.inf.array[d*2+1]=E*(.88+.24*(f*.618%1)),d++}this.sh.forEach((f,m)=>{f.userData.n=u[m],f.count=Math.max(1,u[m]),f.instanceMatrix.needsUpdate=!0}),this.m.forEach((f,m)=>{f.count=h[m],f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0}),this.imp.geometry.instanceCount=d,this.off.needsUpdate=this.inf.needsUpdate=!0}relight(e){let t=this.d;for(let n=0;n<this.n;n++)this.vis[n]=e(t[n*4]+ys.x*3.6,t[n*4+1]-ys.z*3.6);this.last.set(1e9,0,0)}around(e,t,n){let s=e>>3,r=t>>3;for(let o=-1;o<2;o++)for(let a=-1;a<2;a++){let c=this.grid.get(s+o+","+(r+a));if(c)for(let l of c)n(l,this.d[l*4],this.d[l*4+1],this.d[l*4+2])}}};function _d(i,e,t){let n={obst:[],rails:[],chairs:null,rocks:[]},s=new Be,r=new en,o=new Tt,a=(_,y,A=!0)=>e[_].map(P=>{let N=new Bi(P.geometry,P.material,y.length);return y.forEach((z,X)=>N.setMatrixAt(X,z)),N.castShadow=N.receiveShadow=A,N.computeBoundingSphere(),i.add(N),N}),c=(_,y,A,P=0,N=1)=>new Be().compose(new F(_,y,-A),new Tt().setFromAxisAngle(new F(0,1,0),P),new F(N,N,N)),l=new Map,h=(_,y)=>e[_].forEach(A=>{let P=A.geometry.clone(),N=P.attributes.position;for(let X=0;X<N.count;X++){let K=y(N.getX(X),N.getY(X),-N.getZ(X));N.setXYZ(X,K[0],K[1],-K[2])}N.needsUpdate=!0,P.computeVertexNormals(),P.computeBoundingBox();let z=A.material.name;for(let X of Object.keys(P.attributes))["position","normal","color"].includes(X)||P.deleteAttribute(X);(l.get(z)||l.set(z,{m:A.material,g:[]}).get(z)).g.push(P)});for(let _ of _s.kick)h("kicker",(y,A,P)=>{let N=_.x+y*(Math.abs(y)>.5,_.W),z=_.s+(P>0?P*2:P*_.L);return[N,on(N,z)+(A<0?A*2:A*_.H),z]});let u={rail:_=>.6,box:_=>.52,rainbow:_=>.505+1.55*Math.sin(Math.PI*_),log:_=>.7};for(let _ of _s.rails){let y=on(_.x,_.s),A=on(_.x,_.s+_.L),P=[];h(_.t,(N,z,X)=>[_.x+N,y+(A-y)*X/_.L+z,_.s+X]);for(let N=0;N<=12;N++){let z=N/12;P.push([_.s+z*_.L,y+(A-y)*z+u[_.t](z)])}n.rails.push({..._,pts:P})}for(let{m:_,g:y}of l.values()){let A=new Map;for(let P of y){P.computeBoundingSphere();let N=Math.floor(-P.boundingSphere.center.z/260);(A.get(N)||A.set(N,[]).get(N)).push(P)}for(let P of A.values()){let N=new ut(Qp(P),_);N.castShadow=N.receiveShadow=!0,i.add(N)}}let d=t.land,f=new Ft({lights:!0,uniforms:d.uniforms,defines:{CLF:"0."},fragmentShader:d.fragmentShader,vertexShader:`#include <common>
        #include <shadowmap_pars_vertex>
        varying vec3 vW,vN;varying float vD;void main(){vec4 worldPosition=instanceMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=normalize(mat3(instanceMatrix)*normal);vec3 transformed=vW,transformedNormal=mat3(viewMatrix)*vN;vec4 mv=viewMatrix*worldPosition;vD=-mv.z;gl_Position=projectionMatrix*mv;
        #include <shadowmap_vertex>
        }`});for(let _ of[0,1,2])e["rock"+_].forEach(y=>{y.material=f});let m=[[],[],[]],v=7,x=()=>(v=v*16807%2147483647)/2147483647;for(let _ of Nn)for(let y=4;y<_.e.length-5;y+=2.4+x()*3.6){let A=y|0,P=_.d[A];if(P<4.5)continue;let N=1+(x()*P/6|0);for(let z=0;z<N;z++){let X=1.1+x()*Math.min(2.6,P*.13),K=_.x0+y+x()*2-1,ee=_.e[A]+.75+x()*.5,G=on(K,_.e[A]-.6),ae=on(K,_.e[A]+2.2),se=ae+x()*x()*Math.max(.1,G-2.2-X-ae);m[x()*3|0].push(new Be().compose(new F(K,se,-ee),new Tt().setFromEuler(new en((x()-.5)*1.1,x()*6.28,(x()-.5)*.9)),new F(X*(.8+x()*.5),X*(.9+x()*.8),X*(.7+x()*.35))))}}m.forEach((_,y)=>{_.length&&n.rocks.push({m:a("rock"+y,_,!1),l:_,cliff:1})});let g=_s.rocks;for(let _=0;_<3;_++){let y=[];for(let A=_*4;A<g.length;A+=12){let P=g[A+2];y.push(c(g[A],on(g[A],g[A+1])-.18*P,g[A+1],g[A+3],P)),n.obst.push({x:g[A],s:g[A+1],r:P*.8,h:P*.62,rock:1})}n.rocks.push({m:a("rock"+_,y,!1),l:y})}n.rockLOD=_=>{for(let{m:y,l:A}of n.rocks){let P=0;for(let N of A)Math.abs(N.elements[14]-_)<(A.length>200?230:340)&&(y.forEach(z=>z.setMatrixAt(P,N)),P++);y.forEach(N=>{N.count=Math.max(1,P),N.receiveShadow=!0,N.frustumCulled=!1,N.instanceMatrix.needsUpdate=!0})}};let w=(_,y,A,P,N)=>a(_,[c(y,on(y,A),A,P,N)]);w("lodge",-66,2425,1.2,1.5),w("lodge",-120,2380,.9,.8),w("lodge",150,2440,-1.3,1),w("lodge",190,2390,-1,.7);for(let[_,y,A]of[[-66,2425,14],[-120,2380,8],[150,2440,9],[190,2390,7],[100,2385,6],[100,705,6]])n.obst.push({x:_,s:y,r:A,h:12});w("station",100,2385,0,1),w("station",100,705,0,1);let S=[];for(let _=1;_<14;_++){let y=705+120*_;S.push(c(100,on(100,y),y)),n.obst.push({x:100,s:y,r:.9,h:13})}a("tower",S);let M=[];for(let _=0;_<=14;_++){let y=705+120*_;M.push([y,on(100,y)+(_==0||_==14?5:12.42)])}n.cable=_=>{_=(_%(2*1680)+2*1680)%(2*1680);let A=_<1680,P=A?1680-_:_-1680,N=Math.min(13,P/120|0),z=P/120-N;return[A?103.4:96.6,M[N][1]+(M[N+1][1]-M[N][1])*z-5.2*z*(1-z),705+P,A]};let E=[];for(let _ of[96.6,103.4])for(let y=0;y<14;y++)for(let A=0;A<8;A++)for(let P of[A/8,(A+1)/8])E.push(_,M[y][1]+(M[y+1][1]-M[y][1])*P-5.2*P*(1-P),-(705+120*(y+P)));let R=new It;R.setAttribute("position",new bt(E,3)),i.add(new Ks(R,new ds({color:2765112}))),n.chairs=a("chair",Array.from({length:48},()=>new Be),!1),n.chairs.forEach(_=>_.frustumCulled=!1),w("arch",0,2385,0,1.25);let L=[],D=[];for(let _ of _s.kick)for(let y of[-1,1]){let A=_.x+y*(_.W/2+1.3);if(L.push(c(A,on(A,_.s-1),_.s-1,.2)),_.H>2)for(let P of[.45,.8]){let N=_.x+y*(_.W/2+2.6),z=_.s-_.L*P-3;D.push(c(N,on(N,z),z,Math.PI/2))}}for(let _ of[-9,-4.5,4.5,9])D.push(c(_+_*.2,on(_*1.2,706),706,0));for(let _ of[-12,12])D.push(c(240+_,on(240+_,700),700,0));return a("flag",L),a("banner",D),n}var l1=[[-.3,.1,0,.03,0,0],[.3,.1,0,-.03,.07,0]],ui=["b",.34,.24,-.02],Ms={Mute:{h:[ui,[0,-.05,.02,-.24]],f:l1,c:.96,p:.26,t:.25,how:"Opposite hand to the outside edge in front of the binding, skis crossed"},Safety:{h:[ui,[1,.07,.02,.02]],f:[[0,.05,.1,0,0,0],[-.08,.05,.35,.04,.05,0]],c:.95,p:.36,s:.22,how:"Same-side hand to the outside edge under the boot"},Stalefish:{h:[ui,[1,.06,.02,.26]],f:[[0,.12,0,-.02,0,-.06],[-.1,-.42,.25,.03,.07,.12]],c:.95,p:.3,t:-.35,s:.18,how:"Same-side hand behind the leg, at the heel"},Tail:{h:[ui,[1,0,.02,.78]],f:[[-.05,-.18,0,0,0,.02],[.06,-.66,.05,0,.1,.1]],c:.86,p:.16,t:-.4,s:.12,how:"Same-side hand to the tail"},Blunt:{h:[ui,[1,.02,.02,.82]],f:[[.34,-.55,0,.05,.02,.1],[-.34,-.8,0,-.05,.12,.16]],c:.9,p:.12,t:-.5,s:.14,how:"Tail grab with the skis crossed, right at the tip of the tail"},Japan:{h:[ui,[0,.05,.02,.06]],f:[[.3,-.85,-.25,.05,.1,.26],[-.1,.22,0,.03,-.05,-.22]],c:.9,p:.34,t:.15,s:.05,how:"Opposite hand behind the knee to the tucked ski, other leg out"},Critical:{h:[ui,[0,.05,.02,-.58]],f:[[-.36,.46,0,.05,.02,-.1],[.26,.12,0,-.02,.05,0]],c:.9,p:.52,t:.38,how:"Opposite hand to the inside edge, far up the nose"},Nose:{h:[ui,[1,0,.02,-.84]],f:[[0,.1,0,0,-.02,.05],[.05,.72,0,0,.05,-.14]],c:.88,p:.62,t:.22,how:"Same-side hand to the nose"},"High safety":{h:[ui,[1,.06,.02,-.22]],f:[[0,.05,0,0,0,.03],[-.06,.3,.25,.03,.05,-.05]],c:.94,p:.46,s:.16,how:"Safety, moved up in front of the toe piece"},Truckdriver:{h:[[0,-.05,.02,-.26],[1,.05,.02,-.26]],f:[[.12,.34,0,-.05,.05,-.1],[-.12,.34,0,.05,.05,-.1]],c:.98,p:.62,x:2,how:"Both hands, one on each ski at the toes"},"Roast beef":{h:[ui,[1,-.05,.02,.1]],f:[[.22,.1,0,-.12,0,-.05],[-.22,-.2,-.2,.1,.05,.06]],c:1,p:.62,t:.1,x:1.3,how:"Hand between the legs to the inside edge"},"Double tail":{h:[[0,0,.02,.76],[1,0,.02,.76]],f:[[.05,-.8,0,-.02,.12,.14],[-.05,-.8,0,.02,.12,.14]],c:.9,p:-.05,x:2,how:"Both hands, both tails"},Seatbelt:{h:[ui,[0,0,.02,.76]],f:[[-.3,-.72,-.1,.08,.12,.1],[.05,.25,0,.04,-.05,-.2]],c:.9,p:.14,t:.62,x:1.5,how:"Reach across your body to the opposite tail"},"Double Japan":{h:[[1,-.05,.02,.08],[0,.05,.02,.08]],f:[[-.12,-.62,0,-.02,.12,.18],[.12,-.62,0,.02,.12,.18]],c:1,p:.5,x:2.2,how:"Both hands behind the knees, crossed"},Octograb:{h:[[1,0,.02,.62],[0,-.05,.02,-.34]],f:[[-.42,.12,0,.1,.02,-.02],[.42,-.3,0,-.1,.09,.04]],c:1,p:.44,t:.3,x:2.4,how:"Skis crossed, one hand on a front, the other on the opposite tail"},"Double nose":{h:[[0,0,.02,-.82],[1,0,.02,-.82]],f:[[0,.78,0,0,.06,-.16],[0,.78,0,0,.06,-.16]],c:.9,p:.72,x:2,how:"Both hands, both noses"},Buick:{h:[[0,-.06,.02,.04],[0,.05,.02,-.24]],f:[[-.2,.1,-.2,0,.1,0],[-.05,.12,0,.1,-.1,.02]],c:1,p:.55,t:.55,s:-.18,x:2,how:"Both hands on the same ski"}},Qn=["b",.5,.18,0],go=["b",.12,-.05,.48],h1=["b",.3,-.2,.18],pm={"Spread eagle":{h:[Qn,Qn],f:[[.42,.05,.25,-.46,.1,0],[-.42,.05,-.25,.46,.1,0]],c:.3,p:.02},Daffy:{h:[["b",.42,.05,.2],["b",.42,.05,.2]],f:[[0,.95,0,0,.24,-.52],[0,-1.05,0,0,.26,.5]],c:.22,p:.06},Backscratcher:{h:[Qn,Qn],f:[[.04,-1.15,0,0,.22,.26],[-.04,-1.15,0,0,.22,.26]],c:.45,p:-.18},Twister:{h:[Qn,Qn],f:[[-.75,.02,0,0,.04,0],[-.75,.02,0,0,.04,0]],c:.25,p:.12,t:.85},Shifty:{h:[Qn,h1],f:[[1.25,0,0,.02,.02,-.1],[1.25,0,0,-.02,.02,.1]],c:.35,p:.14,t:-.45},"Screamin' seaman":{h:[Qn,Qn],f:[[-.4,.12,0,.26,.04,-.1],[.4,-.05,0,-.26,.06,.1]],c:.3,p:.08},Cossack:{h:[go,go],f:[[.3,.4,0,-.44,.4,-.4],[-.3,.4,0,.44,.4,-.4]],c:.55,p:.62},"Iron cross":{h:[Qn,Qn],f:[[-.42,-1.05,0,.03,.2,.24],[.42,-1.05,0,-.03,.26,.24]],c:.48,p:-.14},"Mule kick":{h:[Qn,["b",.3,.42,.05]],f:[[-.15,-.55,-.95,.4,.34,.14],[-.15,-.55,-.95,.34,.22,.14]],c:.5,p:.05,s:-.12},Zudnik:{h:[go,go],f:[[0,.3,0,0,.44,-.56],[0,.3,0,0,.44,-.56]],c:.55,p:.8},Kosak:{h:[go,go],f:[[.34,.3,0,-.4,.46,-.46],[-.34,.3,0,.4,.46,-.46]],c:.55,p:.86}},Sd="Mute",Ea=["Safety","Stalefish","Tail","Blunt","Japan","Critical","Nose","High safety"],Bl=["Truckdriver","Roast beef","Double tail","Seatbelt","Double Japan","Octograb","Double nose","Buick"],wd="Spread eagle",Aa=["Shifty","Mule kick","Backscratcher","Iron cross","Twister","Screamin' seaman","Daffy","Cossack"],Td=["Shifty","Mule kick","Backscratcher","Iron cross","Twister","Screamin' seaman","Zudnik","Kosak"],Ed=(i,e,t,n,s)=>{let r=Math.hypot(i,e);if(r<26)return t;let o=(Math.round(Math.atan2(e,i)/(Math.PI/4))+8)%8;return(r>74?s:n)[o]},bd=180/Math.PI,Md=["","","Double ","Triple ","Quad ","Quint "];function Ad(i){let e=(i.fc||i.rc>.12)&&!(i.sc>.18)?0:Math.abs(i.spin)*bd,t=Math.floor((e+75)/180)*180,n=i.fc?Math.floor(Math.abs(i.flip)/6.2832+.42):0,s=i.rc>.12?Math.floor(Math.abs(i.roll)/6.2832+.36):0,r="",o=0,a=t>=180?i.spin>0?"Right ":"Left ":"";if(s&&s>=n)o=s,r=t>=180?a+Md[Math.min(5,s)]+"Flatspin "+t:Md[Math.min(5,s)]+"Lincoln loop";else if(n){o=n;let u=i.flip>0,d=Md[Math.min(5,n)];t<180?r=d+(u?"Backflip":"Frontflip"):u&&t==180&&n==1?r="Underflip":r=a+d+(u?t/n>=720?"Cork ":"Rodeo ":t/n>=720?"Bio ":"Misty ")+t}else t>=180&&(r=a+t);i.sw&&(t||o)&&(r="Switch "+r[0].toLowerCase()+r.slice(1)),i.but&&(r=i.but+" butter "+(r?r[0].toLowerCase()+r.slice(1):""));let c=Object.entries(i.grabs).filter(u=>u[1]>.22).sort((u,d)=>d[1]-u[1]).slice(0,3),l=[],h=0;for(let[u,d]of c){let f=Ms[u]&&Ms[u].x||1;h+=(170+Math.min(d,2.2)*270)*f,l.push(u)}if(l.length){let u=l.map(d=>Ms[d]&&!r?d+" grab":r?d.toLowerCase():d).join(" to ");r=r?r+" "+u:u}return h+=t/180*160*(1+t/900)+o*750*(1+Math.max(0,o-1)*.3),o&&t>=360&&(h*=1.3),i.but&&(h*=1.25),{n:r.trim(),pts:h,S:t,inv:o,g:c.map(u=>u[0])}}function mm(i,e){let t=i.press?i.press>0?"Tail press":"Nose press":Math.abs(Math.sin(i.yaw0))>.7?i.blind?"Lipslide":"Boardslide":i.sw?"Switch 50-50":"50-50",n=Math.round(Math.abs(i.on)*bd/90)*90,s=Math.floor((Math.abs(e)*bd+40)/90)*90,r="";if(n>=180&&(r=n+" on "),r+=r?t.toLowerCase():t,i.swaps.length){if(i.swaps.length==1&&s>=270&&s<450)return{n:(n>=180?n+" on ":"")+(i.swaps[0]>0?"K-Fed":"Britney"),pts:900};r+=i.swaps.length>1?` ${i.swaps.length} swaps`:i.swaps[0]>0?" front swap":" blind swap"}let o=n*1.1+i.swaps.length*320;if(s>=180){let a=i.on&&Math.sign(e)!=Math.sign(i.on)&&n>=180;r+=(a?" pretzel ":" ")+s+" out",o+=s*(a?2:1.2)}return{n:r,pts:o}}var Rd=[{t:"Spins and flips",d:"Left thumb, in the air. Sideways spins, up flips forward, down flips back. Diagonals go off axis.",l:[["180","Spin"],["360","Spin"],["540","Spin"],["720","Spin"],["900","Spin"],["1080","Spin"],["1260+","Keep spinning"],["Backflip","Down"],["Frontflip","Up"],["Double backflip","Hold down"],["Underflip","Down, with half a spin"],["Rodeo","Down and sideways"],["Misty","Up and sideways"],["Cork","Spin two times or more, dip down once"],["Bio","Spin two times or more, dip up once"],["Lincoln loop","Hold Roll and push sideways"],["Flatspin","Roll, then let go of Roll and spin"]]},{t:"Grabs",d:"Hold Grab, then slide your thumb. A short slide picks a one-hand grab, a long slide a two-hand one.",l:[Sd,...Ea,...Bl].map((i,e)=>[i,(e==0?"Just hold":["Right","Down right","Down","Down left","Left","Up left","Up","Up right"][(e-1)%8]+(e>8?", far":""))+". "+Ms[i].how])},{t:"Style",d:"Hold Style in the air, then slide your thumb. Spreading out slows your spin.",l:[wd,...Aa,"Zudnik","Kosak"].map((i,e)=>[i,e==0?"Just hold":e>8?["Up, far","Up right, far"][e-9]:["Right","Down right","Down","Down left","Left","Up left","Up","Up right"][e-1]])},{t:"Rails",d:"Ride at a rail and it pulls you on. Steer to turn sideways, tap Jump to pop off.",l:[["50-50","Straight on"],["Boardslide","Turn sideways on it"],["Lipslide","Spin on backwards to sideways"],["Nose press","Push up while sliding"],["Tail press","Pull down while sliding"],["270 on","Spin onto the rail"],["270 out","Spin off the end"],["Front swap","Tap Jump while steering to face downhill"],["Blind swap","Tap Jump while steering away"],["K-Fed","Front swap, then 270 out"],["Britney","Blind swap, then 270 out"],["Pretzel","Spin on one way and off the other"]]},{t:"On snow",d:"",l:[["Nose butter","Hold Butter, push up, spin"],["Tail butter","Hold Butter, pull down, spin"],["Tree skim","Pass close to a trunk"],["Hand drag","Lay a fast carve right over"]]},{t:"Carving",d:"Roll the skis over with the left thumb and hold a clean edge. The skis bend, and let go like a spring.",l:[["Carved turn","Hold an edge without skidding, then switch"],["Linked carves","Four clean turns in a row"]]}];var u1=Math.PI*2,Hl=class{constructor(e,t,n){this.W=e.w,this.H=e.h;let s=this.parts=[],r=0;for(let h of e.parts)s.push({...h,o:r}),r+=h.r*h.c;this.n=r;let o=h=>new Float32Array(r*h);this.rest=o(3),this.rn=o(3),this.a=o(3),this.an=o(3),this.p=o(3),this.v=o(3),this.pp=o(3),this.nn=o(3),this.a0=o(3),this.mx=o(1),this.gap=o(1),this.ph=o(1),this.fl=o(1),this.wi=new Int16Array(r*4).fill(-1),this.ww=o(4);let a=[],c=e.bones.map(h=>t.bones.findIndex(u=>u.name==h));this.used=[...new Set(c)];for(let h of s){this.rest.set(h.p,h.o*3),this.rn.set(h.nr,h.o*3);let u=h.n=="torso"?.42:h.n[0]=="s"?.55:.6;this.mx.set(h.mx.map(d=>d<.0045?0:d*u),h.o),this.gap.set(h.gap,h.o);for(let d=0;d<h.r*h.c;d++){let f=h.p[d*3+1];h.n=="torso"&&f<.99&&(this.gap[h.o+d]=Math.min(this.gap[h.o+d],.0015)),h.n[0]=="p"&&(f>.7&&(this.mx[h.o+d]=0),f<.24&&(this.gap[h.o+d]=Math.min(this.gap[h.o+d],.002)))}h.w.forEach((d,f)=>{for(let m=0;m<d.length;m+=2)this.wi[(h.o+f)*4+m/2]=c[d[m]],this.ww[(h.o+f)*4+m/2]=d[m+1]});for(let d=0;d<h.r;d++)for(let f=0;f<h.c;f++){let m=h.o+d*h.c+f;this.ph[m]=d*.9+f/h.c*u1,a.push(m,h.o+d*h.c+(f+1)%h.c),d<h.r-1&&(a.push(m,m+h.c),a.push(m,h.o+(d+1)*h.c+(f+1)%h.c))}}this.ed=new Uint16Array(a),this.el=new Float32Array(a.length/2),this.sk=t,this.bind=n,this.vel=new F,this.acc=new F,this.t=0,this.fresh=!0;let l=()=>{let h=new vi(new Uint16Array(this.W*this.H*4),this.W,this.H,Tn,gs);return h.minFilter=h.magFilter=Qt,h.generateMipmaps=!1,h};this.td=l(),this.tn=l(),this.M=t.bones.map(()=>new Be),this.u={uCd:{value:this.td},uCn:{value:this.tn},uCt:{value:0},uCs:{value:new Xe(1/this.W,1/this.H)}}}patch(e,t=!0){return Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 _cage;uniform sampler2D uCd,uCn;uniform float uCt;uniform vec2 uCs;vec4 cgD,cgN;vec3 cgR;
      void cage(vec3 pos,vec3 nor){cgD=vec4(0.);cgN=vec4(0.);cgR=vec3(0.);if(_cage.y>=0.){vec2 q=(_cage.xy+.5)*uCs;cgD=textureLod(uCd,q,0.);cgN=textureLod(uCn,q,0.);
        // ripples that run down the fabric when it is flapping
        float a=cgD.a*_cage.z,f1=pos.y*74.+pos.x*31.+uCt*41.,f2=pos.y*39.-pos.x*58.+pos.z*47.+uCt*57.,f3=pos.z*92.+pos.y*21.-uCt*33.;
        float h=sin(f1)*.5+sin(f2)*.32+sin(f3)*.22;cgD.xyz+=nor*a*h*.0026;
        cgR=-(vec3(31.,74.,0.)*cos(f1)*.5+vec3(-58.,39.,47.)*cos(f2)*.32+vec3(0.,21.,92.)*cos(f3)*.22)*a*.0026;cgR-=nor*dot(nor,cgR);}}`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
#ifndef CGN
cage(position,normal);
#endif
transformed+=cgD.xyz;`),t&&(e.vertexShader=e.vertexShader.replace("#include <beginnormal_vertex>",`#define CGN
cage(position,normal);
#include <beginnormal_vertex>
objectNormal=normalize(objectNormal+cgR);`).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
objectNormal=normalize(objectNormal+cgN.xyz);`)),e}anchors(e){let t=this.sk.bones,n=this.sk.boneInverses,s=this.M;for(let u of this.used)s[u].multiplyMatrices(t[u].matrixWorld,n[u]).multiply(this.bind);let{rest:r,rn:o,a,an:c,wi:l,ww:h}=this;for(let u=0;u<this.n;u++){let d=u*3,f=r[d],m=r[d+1],v=r[d+2],x=o[d],g=o[d+1],w=o[d+2],S=0,M=0,E=0,R=0,L=0,D=0;for(let y=u*4;y<u*4+4;y++){let A=h[y];if(!A)break;let P=s[l[y]].elements;S+=A*(P[0]*f+P[4]*m+P[8]*v+P[12]),M+=A*(P[1]*f+P[5]*m+P[9]*v+P[13]),E+=A*(P[2]*f+P[6]*m+P[10]*v+P[14]),R+=A*(P[0]*x+P[4]*g+P[8]*w),L+=A*(P[1]*x+P[5]*g+P[9]*w),D+=A*(P[2]*x+P[6]*g+P[10]*w)}let _=1/(Math.hypot(R,L,D)||1);a[d]=S-e.x,a[d+1]=M-e.y,a[d+2]=E-e.z,c[d]=R*_,c[d+1]=L*_,c[d+2]=D*_}}step(e,t,n,s,r){if(e=Math.min(e,.05),e<=0)return;this.t+=e;let{a:o,an:a,p:c,v:l,a0:h,mx:u,gap:d,ed:f,el:m,ph:v,fl:x,n:g}=this;h.set(o),this.anchors(t),(this.fresh||Math.hypot(o[0]-h[0],o[1]-h[1],o[2]-h[2])>.9)&&(c.set(o),h.set(o),l.fill(0),this.vel.copy(n),this.acc.set(0,0,0),this.fresh=!1);let w=(n.x-this.vel.x)/e,S=(n.y-this.vel.y)/e,M=(n.z-this.vel.z)/e,E=1-Math.exp(-30*e),R=q=>Math.max(-70,Math.min(70,q));this.acc.x+=(R(w)-this.acc.x)*E,this.acc.y+=(R(S)-this.acc.y)*E,this.acc.z+=(R(M)-this.acc.z)*E,this.vel.copy(n);for(let q=0;q<m.length;q++){let J=f[q*2]*3,$=f[q*2+1]*3;m[q]=Math.hypot(o[J]-o[$],o[J+1]-o[$+1],o[J+2]-o[$+2])}let L=e>.03?4:e>.012?2:1,D=e/L,_=s.x-n.x,y=s.y-n.y,A=s.z-n.z,P=Math.hypot(_,y,A),N=_/(P||1),z=y/(P||1),X=A/(P||1),K=Math.min(P*P,1100),ee=this.t,G=3.2+P*.3;for(let q=1;q<=L;q++){let J=q/L,$=-this.acc.x*.8,be=-9.81-this.acc.y*.8,pe=-this.acc.z*.8,Pe=Math.exp(-(7.5+P*.16)*D);for(let C=0;C<g;C++){let ce=C*3,Te=u[C],re=a[ce],le=a[ce+1],ze=a[ce+2];if(Te<.0012){c[ce]=o[ce],c[ce+1]=o[ce+1],c[ce+2]=o[ce+2],l[ce]=l[ce+1]=l[ce+2]=0,x[C]=0;continue}let xe=re*N+le*z+ze*X,ke=o[ce]*N+o[ce+1]*z+o[ce+2]*X,Je=ee*G*2.1-ke*8+v[C]*.6,lt=ee*G*3.3+v[C]-ke*5,I=ee*G*.83+v[C]*.4,b=Math.sin(Je)*.52+Math.sin(lt)*.18+Math.sin(I)*.55,B=.35+.65*Math.max(0,Math.min(1,.55+xe)),U=xe<0?xe*1.05:.05+.24*xe,Y=K*(U+b*(xe<0?.1:.5)*B)*.55,H=K*.14,Me=Math.min(1,Te/.05),Q=re*Y+N*H,he=le*Y+z*H,ve=ze*Y+X*H,ne=.55+.45*Me;l[ce]=l[ce]*Pe+(Q*ne+$)*D,l[ce+1]=l[ce+1]*Pe+(he*ne+be)*D,l[ce+2]=l[ce+2]*Pe+(ve*ne+pe)*D,this.pp[ce]=c[ce],this.pp[ce+1]=c[ce+1],this.pp[ce+2]=c[ce+2],c[ce]+=l[ce]*D,c[ce+1]+=l[ce+1]*D,c[ce+2]+=l[ce+2]*D}for(let C=0;C<3;C++){for(let ce=0;ce<m.length;ce++){let Te=f[ce*2],re=f[ce*2+1],le=Te*3,ze=re*3,xe=u[Te]<.0012?0:1,ke=u[re]<.0012?0:1;if(!(xe+ke))continue;let Je=c[ze]-c[le],lt=c[ze+1]-c[le+1],I=c[ze+2]-c[le+2],b=Math.sqrt(Je*Je+lt*lt+I*I)||1e-5,B=m[ce],U=b>B*1.05?(b-B*1.05)/b*.85:b<B*.72?(b-B*.72)/b*.35:0;U&&(U/=xe+ke,c[le]+=Je*U*xe,c[le+1]+=lt*U*xe,c[le+2]+=I*U*xe,c[ze]-=Je*U*ke,c[ze+1]-=lt*U*ke,c[ze+2]-=I*U*ke)}for(let ce=0;ce<g;ce++){let Te=u[ce];if(Te<.0012)continue;let re=ce*3,le=h[re]+(o[re]-h[re])*J,ze=h[re+1]+(o[re+1]-h[re+1])*J,xe=h[re+2]+(o[re+2]-h[re+2])*J,ke=a[re],Je=a[re+1],lt=a[re+2],I=C?0:Math.min(.5,.0013/Te),b=(c[re]-le)*(1-I),B=(c[re+1]-ze)*(1-I),U=(c[re+2]-xe)*(1-I),Y=b*ke+B*Je+U*lt;b-=Y*ke,B-=Y*Je,U-=Y*lt,Y=Y>Te?Te:Y<-d[ce]?-d[ce]:Y;let H=Math.sqrt(b*b+B*B+U*U),Me=Te*.75;if(H>Me){let Q=Me/H;b*=Q,B*=Q,U*=Q}c[re]=le+b+Y*ke,c[re+1]=ze+B+Y*Je,c[re+2]=xe+U+Y*lt}}let it=this.nn;for(let C=0;C<g*3;C++)it[C]=c[C]-(h[C]+(o[C]-h[C])*J);for(let C of this.parts)for(let ce=0;ce<C.r;ce++)for(let Te=0;Te<C.c;Te++){let re=C.o+ce*C.c+Te;if(u[re]<.0012)continue;let le=C.o+ce*C.c+(Te+1)%C.c,ze=C.o+ce*C.c+(Te+C.c-1)%C.c,xe=C.o+Math.max(0,ce-1)*C.c+Te,ke=C.o+Math.min(C.r-1,ce+1)*C.c+Te;for(let Je=0;Je<3;Je++)c[re*3+Je]+=((it[le*3+Je]+it[ze*3+Je]+it[xe*3+Je]+it[ke*3+Je])*.25-it[re*3+Je])*.42}for(let C=0;C<g*3;C++)l[C]=(c[C]-this.pp[C])/D}let ae=this.nn;for(let q of this.parts)for(let J=0;J<q.r;J++)for(let $=0;$<q.c;$++){let be=q.o+J*q.c+$,pe=(q.o+J*q.c+($+1)%q.c)*3,Pe=(q.o+J*q.c+($+q.c-1)%q.c)*3,it=(q.o+Math.min(q.r-1,J+1)*q.c+$)*3,C=(q.o+Math.max(0,J-1)*q.c+$)*3,ce=be*3,Te=(le,ze)=>{let xe=le[pe]-le[Pe],ke=le[pe+1]-le[Pe+1],Je=le[pe+2]-le[Pe+2],lt=le[it]-le[C],I=le[it+1]-le[C+1],b=le[it+2]-le[C+2];ze[0]=ke*b-Je*I,ze[1]=Je*lt-xe*b,ze[2]=xe*I-ke*lt;let B=1/(Math.hypot(ze[0],ze[1],ze[2])||1);ze[0]*=B,ze[1]*=B,ze[2]*=B};Te(c,zl),Te(o,hr);let re=hr[0]*a[ce]+hr[1]*a[ce+1]+hr[2]*a[ce+2]<0?-1:1;ae[ce]=(zl[0]-hr[0])*re,ae[ce+1]=(zl[1]-hr[1])*re,ae[ce+2]=(zl[2]-hr[2])*re}let se=r.matrixWorld.elements,Ie=Go.toHalfFloat,nt=this.W,ft=this.td.image.data,st=this.tn.image.data,et=Math.min(.9,Math.max(0,(P-9)/22))*(1+.2*Math.sin(ee*2.3));this.flap=0;for(let q of this.parts)for(let J=-1;J<=q.r;J++)for(let $=-1;$<=q.c;$++){let be=J<0?0:J>=q.r?q.r-1:J,pe=q.o+be*q.c+($+q.c)%q.c,Pe=pe*3,it=((q.row+J)*nt+$+1)*4,C=c[Pe]-o[Pe],ce=c[Pe+1]-o[Pe+1],Te=c[Pe+2]-o[Pe+2],re=ae[Pe],le=ae[Pe+1],ze=ae[Pe+2],xe=a[Pe]*N+a[Pe+1]*z+a[Pe+2]*X;ft[it]=Ie(se[0]*C+se[1]*ce+se[2]*Te),ft[it+1]=Ie(se[4]*C+se[5]*ce+se[6]*Te),ft[it+2]=Ie(se[8]*C+se[9]*ce+se[10]*Te),ft[it+3]=Ie(et*(.3+.7*Math.max(0,Math.min(1,xe+.45)))),st[it]=Ie(se[0]*re+se[1]*le+se[2]*ze),st[it+1]=Ie(se[4]*re+se[5]*le+se[6]*ze),st[it+2]=Ie(se[8]*re+se[9]*le+se[10]*ze)}this.flap=et,this.td.needsUpdate=this.tn.needsUpdate=!0,this.u.uCt.value=ee%200}},zl=[0,0,0],hr=[0,0,0];var We=(i=0,e=0,t=0)=>new F(i,e,t),Ei=xs.lerp,Et=xs.clamp,xo=[{n:"Signal",a:"#b02f18",b:"#14202e",c:"#d9d4c8",p:"#8a775a",q:"#4a4133",h:"#e4e3de",l:"#ff7d1f",k:"#252d37",g:"#16323a",s:["#16283a","#e8472a","#f3efe6"]},{n:"Glacier",a:"#17627a",b:"#cfccc3",c:"#e0b24a",p:"#20272f",q:"#101418",h:"#20272f",l:"#3fc1ff",k:"#a67d22",g:"#cfccc3",s:["#e8e5dc","#1f7f98","#e0b24a"]},{n:"Larch",a:"#a87416",b:"#33261b",c:"#e8ddc0",p:"#3d4a3a",q:"#1f261e",h:"#33261b",l:"#ffc247",k:"#33403a",g:"#5d2f1c",s:["#33261b","#c98f22","#f1e6cb"]},{n:"Night lap",a:"#1b1a24",b:"#8f2f4c",c:"#d8d8d8",p:"#2d2c36",q:"#111016",h:"#121118",l:"#e84f7d",k:"#3d3850",g:"#1b1a24",s:["#17151f","#c43f68","#ffffff"]}],_m=[{a:"#2f6b4f",b:"#e9dfc6",c:"#e9dfc6",p:"#23292b",q:"#101415",h:"#e9dfc6",l:"#ffb347",k:"#23292b",g:"#1b2a24",s:["#e9dfc6","#2f6b4f","#23292b"]},{a:"#e0b429",b:"#2a2c33",c:"#f3f0e6",p:"#3b4658",q:"#222a36",h:"#2a2c33",l:"#5cc3ff",k:"#3b4658",g:"#2a2c33",s:["#2a2c33","#e0b429","#f3f0e6"]},{a:"#7f4a86",b:"#d9cbe0",c:"#ffffff",p:"#d6d3ca",q:"#a7a294",h:"#ffffff",l:"#e86fb0",k:"#4b2f52",g:"#4b2f52",s:["#ffffff","#7f4a86","#d9cbe0"]},{a:"#111418",b:"#111418",c:"#e8472a",p:"#111418",q:"#08090b",h:"#e8472a",l:"#111418",k:"#1c2127",g:"#e8472a",s:["#111418","#e8472a","#d8d8d8"]},{a:"#5f7f9c",b:"#22303d",c:"#dfe7ee",p:"#7b6242",q:"#4d3d29",h:"#22303d",l:"#ffd166",k:"#7b6242",g:"#22303d",s:["#dfe7ee","#5f7f9c","#c4703c"]},{a:"#c4703c",b:"#f1e6d2",c:"#3a2a20",p:"#49503c",q:"#2c3124",h:"#f1e6d2",l:"#79d0c0",k:"#3a2a20",g:"#49503c",s:["#49503c","#f1e6d2","#c4703c"]},{a:"#1f8f8a",b:"#0f3b46",c:"#ffd9a0",p:"#1b1f2a",q:"#0d0f15",h:"#1f8f8a",l:"#ff8f5a",k:"#0f3b46",g:"#0f3b46",s:["#0f3b46","#ffd9a0","#1f8f8a"]},{a:"#dcd8cd",b:"#a83232",c:"#1d1d1f",p:"#a83232",q:"#641c1c",h:"#1d1d1f",l:"#9ad1ff",k:"#1d1d1f",g:"#a83232",s:["#a83232","#dcd8cd","#1d1d1f"]}],zt={hips:We(0,.985,-.005),spine:We(0,1.105,-.002),clL:We(-.0238,1.4717,-.0275),clR:We(.0238,1.4717,-.0275),chest:We(0,1.225,0),neck:We(0,1.545,-.018),shL:We(-.2183,1.4413,-.0227),elL:We(-.3853,1.2456,-.0198),wrL:We(-.5222,1.1154,-.213),hpL:We(-.113,.9713,.0039),knL:We(-.1523,.5293,-.0317),anL:We(-.2022,.1045,-.0195),shR:We(.2183,1.4413,-.0227),elR:We(.3853,1.2456,-.0198),wrR:We(.5222,1.1154,-.213),hpR:We(.113,.9713,.0039),knR:We(.1523,.5293,-.0317),anR:We(.2022,.1045,-.0195)},Cd=[.0253,-.1019,.0076],Id=(i,e,t)=>(t=Et((t-i)/(e-i),0,1),t*t*(3-2*t));function d1(i,e){if(i.geometry.userData.lay)return;i.geometry.userData.lay=1;let t=i.geometry,n=t.attributes.position,s=t.attributes.normal;for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),c=n.getZ(r),l=s.getX(r),h=s.getY(r),u=s.getZ(r),d=0;if(e){d=-.027*Id(.7,.8,a);let f=Math.hypot(l,u)||1,m=.013*Id(.34,.2,a);n.setXYZ(r,o+l*d+l/f*m,a+h*d,c+u*d+u/f*m)}else Math.abs(o)<.31&&(d=.011*Id(.97,.82,a),n.setXYZ(r,o+l*d,a+h*d*.4,c+u*d))}n.needsUpdate=!0}var gm=i=>`#include <project_vertex>
float lf=${i};gl_Position.z+=lf*projectionMatrix[3][2]/max(gl_Position.w,.05);`,Xn=(i,e,t=new Be)=>{let n=i.clone().normalize(),s=We().crossVectors(n,e);s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize();let r=We().crossVectors(s,n);return t.makeBasis(s,n,r)},bs=new Be().makeRotationY(Math.PI),xm=new Tt().setFromRotationMatrix(bs),vm=()=>new Tt;function f1(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new Zo(n);return s.flipY=!1,s.colorSpace=Ot,s.anisotropy=8,s}var Gl=-.93,Wl=.83,Vl=i=>{let e=(r,o,a)=>(a=Et((a-r)/(o-r),0,1),a*a*(3-2*a)),t=i<.02?Ei(.0475,.0615,Math.pow(Et((.02-i)/.7,0,1),1.75)):Ei(.0475,.0585,Math.pow(Et((i-.02)/.58,0,1),1.75));i<-.755&&(t*=Math.pow(Math.max(0,1-Math.pow((-.755-i)/(-.755-Gl),2.25)),1/2.15)),i>.675&&(t*=Math.pow(Math.max(0,1-Math.pow((i-.675)/(Wl-.675),2.25)),1/2.15));let n=.06*Math.pow(Et((-.44-i)/(-.44-Gl),0,1),2.05)+.044*Math.pow(Et((i-.42)/(Wl-.42),0,1),2.05),s=Ei(.0055,.015,e(Gl+.12,-.26,i)*(1-e(.28,Wl-.1,i)));return[t,n-.0195,s]};function p1(i,e,t){let n=[];for(let d=0;d<=e;d++){let f=d/e;n.push(Ei(Gl,Wl,f-Math.sin(f*Math.PI*2)*.118))}let s=()=>({p:[],u:[],x:[]}),r=s(),o=s(),a=s(),c=(d,f,m)=>i<0?[(m?.75:.25)+d*2.07,(f+.98)/1.84]:[(Et(.5+d/.135,.01,.99)+i+(m?2:0))*.25,(f+.98)/1.84],l=(d,f,m,v)=>{let x=d.p.length/3;for(let g=0;g<=e;g++)for(let w=0;w<=f;w++){let S=m(n[g],w/f*2-1);d.p.push(S[0],S[1],n[g]),d.u.push(...c(S[0],n[g],S[2]))}for(let g=0;g<e;g++)for(let w=0;w<f;w++){let S=x+g*(f+1)+w,M=S+f+1;v?d.x.push(S,S+1,M,S+1,M+1,M):d.x.push(S,M,S+1,S+1,M,M+1)}},h=.0024;l(r,t,(d,f)=>{let[m,v,x]=Vl(d);return[f*m,v+x-h*Math.pow(Math.abs(f),14)]}),l(r,t,(d,f)=>{let[m,v]=Vl(d);return[f*m,v,1]},!0);for(let d of[-1,1])l(o,1,(f,m)=>{let[v,x,g]=Vl(f);return[d*v,m>0?x+g-h:x+.0024]},d>0),l(a,1,(f,m)=>{let[v,x]=Vl(f);return[d*v,m>0?x+.0024:x]},d>0);let u=d=>{let f=new It,m=d.p.length/3;return f.setAttribute("position",new bt(d.p,3)),f.setAttribute("uv",new bt(d.u,2)),f.setAttribute("color",new bt(new Float32Array(m*3).fill(1),3)),f.setIndex(d.x),f.computeVertexNormals(),f};return{face:u(r),wall:u(o),edge:u(a)}}var Ra=class{constructor(e,t,n,s=!1,r=null){this.S={},this.minor=[],this.root=new Jt,this.k={crouch:.3,lean:0,twist:0,pitch:.35,side:0,air:0,tuck:0,brake:0,look:0,pose:0,wob:0,pole:0,press:0},this.cf=[[0,0,0,0,0,0],[0,0,0,0,0,0]],this.cb={c:0,p:0,t:0,s:0},this.hw=[0,0],this.hs=[null,null],this.jp={},this.rag=null;let o=e.rig;this.root.add(o),o.updateMatrixWorld(!0),this.b={};let a=f=>mo(Object.assign(new Hi({vertexColors:!0,roughness:.75,envMap:t,envMapIntensity:.5}),f),m=>{m.fragmentShader=m.fragmentShader.replace("#include <dithering_fragment>","gl_FragColor.a=0.;")}),c=(f,m,v,x)=>{let g=a(f);g.vertexColors=!1,g.side=Kt,m&&(g.map=m),v&&(g.normalMap=v,g.normalScale=new Xe(1.15,1.15));let w=g.userData.cu={uA:{value:new Ce},uB:{value:new Ce},uC:{value:new Ce},uDust:{value:0},uSn:{value:n&&n.snow||null}},S=g.onBeforeCompile;return g.customProgramCacheKey=()=>"cloth"+!!r+!!v+x,g.onBeforeCompile=M=>{S(M),M.vertexShader=M.vertexShader.replace("#include <project_vertex>",gm(x)),this.cloth&&this.cloth.patch(M),Object.assign(M.uniforms,w),M.fragmentShader=M.fragmentShader.replace("#include <map_pars_fragment>","#define ACC "+(x.startsWith(".022")?"1.":"0.")+`
#include <map_pars_fragment>
uniform vec3 uA,uB,uC;uniform float uDust;uniform sampler2D uSn;`).replace("#include <map_fragment>",`vec3 zm=texture2D(map,vMapUv).rgb;vec3 zc=mix(uA,uB,smoothstep(.34,.66,zm.r));zc=mix(zc,uC,smoothstep(.20,.08,abs(zm.r-.5))*(1.-smoothstep(.03,.16,fwidth(zm.r)))*ACC);zc=mix(zc,vec3(.012,.013,.016),zm.g);
        zc*=mix(.42,1.,zm.b)*(.93+.14*texture2D(uSn,vMapUv*3.).b);float du=smoothstep(1.02-uDust*.62,1.12-uDust*.45,texture2D(uSn,vMapUv*2.3).b*.6+texture2D(uSn,vMapUv*7.).b*.4+(1.-zm.b)*.12);diffuseColor.rgb=mix(zc,vec3(.80,.85,.92),du);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*.30;
#include <opaque_fragment>`)},g};this.mj=c({roughness:.6},n&&n.jm,n&&n.jn,".022*(1.-smoothstep(.88,1.0,position.y))"),this.mp=c({roughness:.76},n&&n.pm,n&&n.pn,".020*(1.-smoothstep(.26,.36,position.y))"),this.ms=a({roughness:.22,envMapIntensity:.9,vertexColors:!1}),this.mm={};let l=f=>f.traverse(m=>{if(!m.isMesh)return;let v=m.material.name.replace(/\.\d+$/,"");if(s&&["rubber","foam","skin","blk","strap","steel","boot2","bootacc","edge"].includes(v)&&this.minor.push(m),m.castShadow=!s&&!["face","skin","lens","foam","buff","rubber","bootacc","edge","boot2","strap"].includes(v),m.receiveShadow=!s,m.frustumCulled=!1,v=="jacket")m.material=this.mj;else if(v=="pants")m.material=this.mp;else if(v=="ski")m.material=this.ms;else{if(!this.mm[v]){let x=m.material,g=a({color:x.color.clone(),roughness:x.roughness});if(v=="lens"&&(g.envMapIntensity=1.5,g.roughness=.05,g.metalness=.9),(v=="steel"||v=="edge")&&(g.metalness=.75,g.roughness=.32,g.envMapIntensity=1),v=="helmet"&&(g.roughness=.32,g.envMapIntensity=.8),(v=="rubber"||v=="foam"||v=="buff"||v=="face")&&(g.side=Kt),v=="strap"){let w=g.onBeforeCompile;g.customProgramCacheKey=()=>"strap",g.onBeforeCompile=S=>{w(S),S.vertexShader=S.vertexShader.replace("#include <project_vertex>",gm(".016"))}}this.mm[v]=g}m.material=this.mm[v]}});if(o.traverse(f=>{f.isBone&&(this.b[f.name]=f)}),l(o),o.traverse(f=>{f.isSkinnedMesh&&(f.material==this.mj||f.material==this.mp)&&d1(f,f.material==this.mp)}),r){let f=[];o.traverse(m=>{m.isSkinnedMesh&&f.push(m)}),this.cloth=new Hl(r,f[0].skeleton,f[0].bindMatrix);for(let m of f){let v=new jr({depthPacking:Rl,side:Kt});v.customProgramCacheKey=()=>"clothd",v.onBeforeCompile=x=>this.cloth.patch(x,!1),m.customDepthMaterial=v}}for(let f in this.b){let m=this.b[f];m.userData.q=m.getWorldQuaternion(vm())}for(let f in this.b)this.root.attach(this.b[f]);let h=(f,m,v,x)=>{this.b[f].userData.r=Xn(v.clone().sub(m),x).invert()},u=We(0,0,-1);h("hips",zt.hips,zt.spine,u),this.b.spine&&h("spine",zt.spine,zt.chest,u),h("chest",zt.chest,zt.neck,u);for(let f of"LR")this.b["clav"+f]&&h("clav"+f,zt["cl"+f],zt["sh"+f],u),h("uarm"+f,zt["sh"+f],zt["el"+f],u),h("farm"+f,zt["el"+f],zt["wr"+f],u),h("thigh"+f,zt["hp"+f],zt["kn"+f],u),h("shin"+f,zt["kn"+f],zt["an"+f],u);let d=(f,m)=>{let v=e[f].clone(!0);l(v),m&&(v.scale.x=-1);let x=new Jt;return x.add(v),this.root.add(x),x};this.head=d("head"),this.pack=d("pack"),this.pack.traverse(f=>{if(!f.isMesh)return;let m=f.geometry=f.geometry.clone(),v=m.attributes.position,x=m.index?Array.from(m.index.array):[...Array(v.count).keys()],g=[];for(let w=0;w<x.length;w+=3){let S=[x[w],x[w+1],x[w+2]];S.some(M=>v.getY(M)<-.15&&v.getZ(M)<.12)||g.push(...S)}m.setIndex(g)}),this.gL=d("glove"),this.gR=d("glove",1),this.pL=d("pole"),this.pR=d("pole"),this.fL=d("boot"),this.fR=d("boot"),this.sL=d("ski"),this.sR=d("ski"),n&&n.ski&&(this.skiTex=n.ski,this.ms.map=n.ski,this.ms.roughness=.24),this.mm.wall=a({color:new Ce("#0d1013"),roughness:.42,envMapIntensity:.7}),[this.sL,this.sR].forEach((f,m)=>{f.clear();let v=p1(this.skiTex?m:-1,s?26:88,s?4:10);[[v.face,this.ms],[v.wall,this.mm.wall],[v.edge,this.mm.edge]].forEach(([x,g],w)=>{let S=new ut(x,g);s&&w&&this.minor.push(S),S.castShadow=!s&&!w,S.receiveShadow=!s,S.frustumCulled=!1,f.add(S)})}),this.L1=zt.shL.distanceTo(zt.elL),this.L2=zt.elL.distanceTo(zt.wrL),this.T1=zt.hpL.distanceTo(zt.knL),this.T2=zt.knL.distanceTo(zt.anL)}kit(e){let t=typeof e=="object"?e:xo[e%xo.length],n=this.mm,s=(a,c)=>a&&a.color.set(c);s(n.helmet,t.h),s(n.lens,t.l),s(n.pack,t.k),s(n.buff,t.g),s(n.bootacc,t.s[1]);let r=this.mj.userData.cu,o=this.mp.userData.cu;if(r.uA.value.set(t.a),r.uB.value.set(t.b),r.uC.value.set(t.c),o.uA.value.set(t.p),o.uB.value.set(t.q),o.uC.value.set(t.c),this.skiTex){this.ms.color.set("#fff");return}this.ms.map&&this.ms.map.dispose(),this.ms.map=f1(256,1024,a=>{for(let c of[0,128]){if(a.fillStyle=c?t.s[1]:t.s[0],a.fillRect(c,0,128,1024),!c){let l=a.createLinearGradient(0,0,0,1024);l.addColorStop(0,t.s[1]),l.addColorStop(.34,t.s[1]),l.addColorStop(.36,t.s[0]),l.addColorStop(.78,t.s[0]),l.addColorStop(1,t.s[2]),a.fillStyle=l,a.fillRect(c,0,128,1024),a.strokeStyle=t.s[2],a.lineWidth=1.5;for(let h=0;h<13;h++){a.globalAlpha=.7,a.beginPath();for(let u=0;u<=128;u+=8)a.lineTo(c+u,235+h*8+Math.sin(u*.05+h*.5)*16-Math.abs(u-64)*.35);a.stroke()}a.globalAlpha=1,a.fillStyle="rgba(0,0,0,.5)",a.fillRect(c,455,128,3),a.fillRect(c,690,128,3)}a.save(),a.translate(c+64,c?540:800),a.rotate(-Math.PI/2),c&&a.scale(1,-1),a.fillStyle=c?t.s[0]:t.s[1],a.font=`800 ${c?58:44}px "Barlow Condensed",sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText("FIRST CHAIR",0,0),a.restore()}}),this.ms.color.set("#fff"),this.ms.needsUpdate=!0}near(e){if(this.nr!==e){this.nr=e;for(let t of this.minor)t.visible=e}}dress(e,t,n){if(!this.cloth)return;this.root.updateMatrixWorld(!0);let s=this.b.hips.getWorldPosition(We());this.cloth.step(e,s,t,n,this.root)}bone(e,t,n,s){let r=this.b[e];r&&(r.position.copy(t),r.quaternion.setFromRotationMatrix(Xn(n,s).multiply(r.userData.r)).multiply(r.userData.q))}limb(e,t,n,s,r){let o=t.clone().sub(e),a=o.length(),c=(n+s)*.9985;a>c&&(o.multiplyScalar(c/a),a=c),a<.12&&(o.set(0,-.12,0),a=.12);let l=o.clone().normalize(),h=(n*n-s*s+a*a)/(2*a),u=Math.sqrt(Math.max(0,n*n-h*h)),d=r.clone().addScaledVector(l,-r.dot(l)).normalize();return[e.clone().addScaledVector(l,h).addScaledVector(d,u),e.clone().add(o)]}update(e,t,n){e=Math.min(e,.05);let s=this.S,r=(U,Y,H,Me=1)=>{let Q=s[U]||(s[U]={x:Y,v:0}),he=Math.max(1,Math.ceil(e*H/.45)),ve=e/he;for(let ne=0;ne<he;ne++)Q.v+=(H*H*(Y-Q.x)-2*Me*H*Q.v)*ve,Q.x+=Q.v*ve;return Q.x},o=t.acc||We(),a=(U,Y=0)=>Math.sin(n*U+Y),c=this.k,l=(U,Y,H)=>(H=Et((H-U)/(Y-U),0,1),H*H*(3-2*H)),h=t.speed||0,u=t.air||0,d=t.ground||0;c.crouch=Et(r("crouch",t.crouch||0,30),-.05,1),c.lean=r("lean",t.lean||0,26,.95),c.air=Et(r("air",u,7),0,1),c.tuck=Et(r("tuck",t.tuck||0,6.5),0,1),c.brake=Et(r("brake",t.brake||0,8.5,.9),0,1.1),c.wob=Et(r("wob",t.wob||0,7),0,1),c.pole=Et(r("pole",t.pole||0,7),0,1),c.press=r("press",t.press||0,8,.8),c.twist=r("twist",t.twist||0,8.5,.62),c.pitch=r("pitch",(t.pitch||0)+Et(o.z*.011,-.14,.2),9.5,.62),c.side=r("side",(t.side||0)-Et(o.x*.0042,-.1,.1),8,.55),c.look=r("look",t.look||0,8.5,.8),c.lookp=r("lookp",t.lookp||0,7,.85),c.roll=r("roll",t.hroll||0,7,.8);let f=t.pose&&(Ms[t.pose]||pm[t.pose]);c.pose=Et(r("pose",f?1:0,11,.92),0,1.02);let m=11.5;for(let U=0;U<2;U++){for(let H=0;H<6;H++)this.cf[U][H]=r("f"+U+H,f?f.f[U][H]:0,m,.74);let Y=f&&f.h[U];Y&&(this.hs[U]=Y),this.hw[U]=Et(r("h"+U,Y?1:0,Y?10.5:12,.95),0,1)}for(let U in this.cb)this.cb[U]=r("b"+U,f&&f[U]||0,m,.72);let v=this.cb,x=c.lean,g=Math.abs(x),w=c.wob,S=a(11.3)*w,M=a(8.1,1)*w,E=t.chat||0,R=1-c.pose,L=Ei(Ei(.132,.152,Math.min(1,g*1.3)),.104,Math.min(1,c.pose+c.tuck*.35+c.air*.3)+0),D=[];for(let U of[-1,1]){let Y=U<0?0:1,H=this.cf[Y],Me=Math.sign(x)==U?1:-1,Q=d?r("gy"+Y,t.fy?t.fy[Y]:0,34,.8):r("gy"+Y,0,10),he=d?r("gp"+Y,t.fp?t.fp[Y]:0,28,.8):r("gp"+Y,0,10),ve=We(U*L+H[3],H[4]+Q+c.air*R*(.02+(U>0?.028:0)+.014*a(1.7,U*2))+E*.007*(a(97,U*2)+a(61,U)),H[5]+Me*-.095*Math.min(1,g*2)*(1-c.air)+c.air*R*U*.035*a(1.3)),ne=new en(H[1]+he+c.air*R*(.1+.05*a(1.9,U*1.4)-(t.near||0)*.12)+w*.1*a(9,U*2)-c.press*.24+E*.01*a(83,U*3),H[0]+U*w*.1-c.air*R*U*(.03+.03*a(1.5,U)),H[2]-x*.97+Me*-x*.05+c.air*R*U*(.03+.03*a(1.2,U*3)),"YXZ");c.press&&(ve.y+=c.press*c.press*.16),D.push([ve,vm().setFromEuler(ne),U])}let _=Ei(.93,.42,Et(c.crouch*R+v.c,0,1)),y=x*Ei(.8,.92,l(.3,1,g)),A=t.tired||0,P=.006*a(1.7)*(1-l(2,10,h))+A*.03*a(5.2),N=We(Math.sin(y)*_*.95+S*.05+(t.shift||0)*.055,Math.cos(y)*_+.035+P*.5,.045+.17*c.crouch+c.press*-.2+M*.05+c.brake*.03+Et(o.z*.0022,-.03,.03)),z=c.pitch*R+c.crouch*.46*R+c.tuck*.56+v.p+M*.18-c.press*.12+P,X=c.twist+v.t,K=-x*.52,ee=c.side+v.s+S*.22,G=We(Math.sin(y*.32-K*.2)+ee,Math.cos(z),-Math.sin(z)).normalize(),ae=We(-Math.sin(X),0,-Math.cos(X)),se=We(-Math.sin(X*.32),0,-Math.cos(X*.32)),Ie=We(-Math.sin(X*.66),0,-Math.cos(X*.66)),nt=U=>We().setFromMatrixColumn(U,2),ft=U=>We().setFromMatrixColumn(U,0).negate(),st,et,q,J,$,be,pe,Pe,it=()=>{be=G.clone().lerp(We(Math.sin(y)*.55,1,0),.55).normalize(),pe=be.clone().lerp(G,.58).normalize(),q=Xn(G,ae),J=ft(q),$=nt(q),Pe=N.clone().addScaledVector(be,.12),st=Pe.clone().addScaledVector(pe,.12),et=st.clone().addScaledVector(G,.32).addScaledVector($,.012)};it();let C=[null,null];for(let U=0;U<2;U++){let Y=this.hs[U];if(Y&&Y[0]!=="b"&&this.hw[U]>.01){let[H,Me]=D[Y[0]];C[U]=We(Y[1],Y[2]+.03,Y[3]).applyQuaternion(Me).add(H)}}for(let U=0;U<5;U++){let Y=!1;for(let H=0;H<2;H++)if(C[H]){let Me=st.clone().addScaledVector(G,.216).addScaledVector(J,(H?1:-1)*.212),Q=C[H].clone().sub(Me),he=Q.length()-.515;if(he>.01){let ve=Q.normalize();G.addScaledVector(ve.addScaledVector(G,-ve.dot(G)),Math.min(.5,he*1.7)*this.hw[H]*(C[0]&&C[1]?.6:1)).normalize(),N.addScaledVector(C[H].clone().sub(Me).normalize(),he*.22*this.hw[H]),Y=!0}}if(it(),!Y)break}let ce=Xn(be,se),Te=ft(ce);this.bone("hips",N,be,se),this.bone("spine",Pe,pe,Ie),this.bone("chest",st,G,ae);let re=this.jp;re.hips=N.clone(),re.neck=et.clone(),re.chest=st.clone(),D.forEach(([U,Y,H],Me)=>{let Q="LR"[Me],he=We(0,1,0).applyQuaternion(Y),ve=We(0,0,-1).applyQuaternion(Y),ne=N.clone().addScaledVector(Te,H*.113).addScaledVector(be,-.014),Se=U.clone().addScaledVector(he,.12).addScaledVector(ve,-.045),[He,Ne]=this.limb(ne,Se,this.T1,this.T2,ve.clone().multiplyScalar(.85).addScaledVector($,.35).addScaledVector(We(1,0,0),H*(.12+.1*c.air)+Math.sin(x)*.52));this.bone("thigh"+Q,ne,He.clone().sub(ne),ve),this.bone("shin"+Q,He,Ne.clone().sub(He),ve);let ye=[this.fL,this.fR][Me],Ke=[this.sL,this.sR][Me],k=Ne.clone().addScaledVector(he,-.12).addScaledVector(ve,.045);ye.position.copy(k),ye.quaternion.copy(Y),Ke.position.copy(k),Ke.quaternion.copy(Y),Ke.visible=!0,re["hp"+Q]=ne,re["kn"+Q]=He,re["an"+Q]=Ne,re["tip"+Q]=We(0,0,-.98).applyQuaternion(Y).add(k),re["tail"+Q]=We(0,0,.86).applyQuaternion(Y).add(k)});let le=Et((t.spin||0)/7,-1,1),ze=l(11,27,h)*d,xe=n*5.4,ke=t.idle||0,Je=l(.7,1.7,t.airT||0)*c.air*R*(1-Math.abs(le))*(1-(t.near||0)*.6);for(let U of[-1,1]){let Y=U<0?"L":"R",H=U<0?0:1,Me=st.clone().addScaledVector(G,.216).addScaledVector(J,U*.212).addScaledVector($,.018),Q=x*U,he=[.2+.02*ze,-.27-.02*ze+.012*a(3,U)+Q*.13,.335+.02*ze+Q*.045-Math.max(0,-Q)*.03],ve=(Lt,Mr,is,br)=>{he[0]+=(Lt-he[0])*br,he[1]+=(Mr-he[1])*br,he[2]+=(is-he[2])*br};if(ke&&ve(.155,-.4+.006*a(1.7),.235,ke),ve(.17,-.4,.24,A*.75*d*(1-c.tuck)),ve(-.1,-.17,.365,c.tuck),ve(.37+.02*a(1.6,U),-.06+.05*a(2.1,U*2),.17,Math.max(c.air*.86,c.brake*.42)),Je>.01){let Lt=n*4.6*U+U;he[1]+=(.13*Math.sin(Lt)+.06)*Je,he[2]+=.15*Math.cos(Lt)*Je,he[0]+=.05*Je}if(c.air>.05){let Lt=le*U*c.air*R;Lt>0?ve(.3,-.1,-.2,Lt*.85):ve(.02,-.1,.31,-Lt*.85)}if(c.pole>.01){let Lt=Math.sin(xe);he[0]+=(.13-he[0])*c.pole,he[1]+=(-.2+.13*Math.cos(xe)-he[1])*c.pole,he[2]+=(.1+.36*Lt-he[2])*c.pole}let ne=0;if(t.plant&&t.plant.s==U){let Lt=Et(t.plant.t/.46,0,1);ne=Math.sin(Math.PI*Math.pow(Lt,.8))*(t.plant.k||1),he[2]+=ne*.17-Math.sin(Math.PI*Et((Lt-.55)/.45,0,1))*.1,he[1]+=ne*.03,he[0]-=ne*.03}w>.02&&(he[0]+=a(9,U*2)*.1*w,he[1]+=(.12+a(11,U*3)*.24)*w,he[2]+=a(8,U+1)*.18*w),E>.01&&(he[1]+=E*.006*a(47,U));let Se=this.hs[H],He=this.hw[H],Ne=(Lt,Mr,is)=>Me.clone().addScaledVector(J,Lt*U).addScaledVector(G,Mr).addScaledVector($,is),ye=[0,1,2].map(Lt=>r("a"+H+Lt,he[Lt]-Et([o.x*U,o.y,-o.z][Lt]*.0032,-.075,.075),13,.5)),Ke=Ne(ye[0],ye[1],ye[2]);He>.01&&Se&&Ke.lerp(C[H]||Ne(Se[1],Se[2],Se[3]),He);let k=Ke.clone().sub(Me),me=Et(k.dot(G)*.16+.03,-.01,.075),_e=Et(k.dot($)*.1,-.045,.055),Re=Me.clone().addScaledVector(G,me).addScaledVector($,_e),ue=st.clone().addScaledVector(G,.2467).addScaledVector(J,U*.024).addScaledVector($,.0275);this.bone("clav"+Y,ue,Re.clone().sub(ue),$);let te=J.clone().multiplyScalar(U*(.85-.3*c.tuck)).addScaledVector(G,-.5).addScaledVector($,-.5),[Le,Ze]=this.limb(Re,Ke,this.L1,this.L2,te),Rt=Le.clone().sub(Re),yt=Ze.clone().sub(Le);this.bone("uarm"+Y,Re,Rt,$),this.bone("farm"+Y,Le,yt,$),re["sh"+Y]=Re,re["el"+Y]=Le,re["wr"+Y]=Ze;let Cn=U<0?this.gL:this.gR,gn=U<0?this.pL:this.pR,Va=[J.x*U*(.2+.25*He)*(c.tuck>.4?.4:1),-1+.4*c.air+.72*c.tuck+.35*He,.48+.1*ze+.45*c.tuck+.35*c.air+c.pole*(.35-.5*Math.sin(xe))-ne*.95-ke*.44],Yn=We(...[0,1,2].map(Lt=>r("p"+H+Lt,Va[Lt]-Et([o.x,o.y,o.z][Lt]*(Lt==1?.004:.012),-.35,.35),12,.42))).normalize();Cn.position.copy(Ze),Cn.quaternion.setFromRotationMatrix(Xn(yt.clone().negate(),Yn.clone().negate())).multiply(xm),gn.position.set(Cd[0]*-U,Cd[1],Cd[2]).applyQuaternion(Cn.quaternion).add(Ze);let yr=We(0,0,-1).applyQuaternion(Cn.quaternion).negate();gn.quaternion.setFromUnitVectors(We(0,-1,0),yr.lerp(Yn,.55).normalize()),Yn.copy(yr),re["pg"+Y]=gn.position.clone(),re["pt"+Y]=Yn.clone().multiplyScalar(1.04).add(gn.position)}this.head.position.copy(et);let lt=t.wup||We(0,1,0),I=G.clone().lerp(lt,.62).normalize(),b=We(-Math.sin(c.look)*Math.cos(c.lookp),Math.sin(c.lookp)-.06,-Math.cos(c.look)*Math.cos(c.lookp));b.addScaledVector(ae,.18),I.addScaledVector(J,c.roll).normalize();let B=Et(-b.y,-.5,.8);I.addScaledVector(b,B*.55).normalize(),this.head.quaternion.setFromRotationMatrix(Xn(I,b).multiply(bs)),re.head=et.clone().addScaledVector(I,.16),this.pack.position.copy(st).addScaledVector(G,.15).addScaledVector(pe,-.15).addScaledVector($,.012),this.pack.quaternion.setFromRotationMatrix(Xn(pe.clone().lerp(G,.3).normalize(),ae).multiply(bs))}ragStart(e,t,n,s,r=0,o=We(0,1,0)){this.root.updateMatrixWorld(!0);let a={},c=this.jp,l=this.root.matrixWorld,h={head:.13,neck:.1,hips:.13,shL:.09,shR:.09,elL:.06,elR:.06,wrL:.06,wrR:.06,hpL:.11,hpR:.11,knL:.08,knR:.08,anL:.09,anR:.09,tipL:.02,tailL:.02,tipR:.02,tailR:.02,pgL:.02,ptL:.02,pgR:.02,ptR:.02};for(let m in h){let v=c[m].clone().applyMatrix4(l),x=Et((v.clone().sub(n).dot(o)+.9)/1.25,0,1.25),g=e.clone().multiplyScalar(r>=0?Ei(1-r,1.06,x):Ei(1,1+r,x)).addScaledVector(o,Math.max(0,r)*Math.min(2.4,e.length()*.13)).add(We().crossVectors(t,v.clone().sub(n)));a[m]={p:v,o:v.clone(),v:g,r:h[m],s:/tip|tail/.test(m)?.25:/p[gt]/.test(m)?.1:1}}let u=[],d=(m,v,x,g=1)=>u.push([a[m],a[v],x||a[m].p.distanceTo(a[v].p),g]);d("hips","neck",.56),d("hpL","hpR",.226);for(let m of"LR")d("hips","hp"+m,.114),d("neck","sh"+m,.235),d("sh"+m,"hips",.503),d("sh"+m,"hp"+m,.48,.6),d("hp"+m,"neck",.584),d("sh"+m,"el"+m,this.L1),d("el"+m,"wr"+m,this.L2),d("hp"+m,"kn"+m,this.T1),d("kn"+m,"an"+m,this.T2),d("head","sh"+m,.33,.5),d("tip"+m,"tail"+m,1.84),d("pg"+m,"pt"+m,1.04);d("shL","shR",.424),d("head","neck",.16);let f=[];for(let m of"LR")s||f.push([a["pg"+m],a["wr"+m],.105],[a["tip"+m],a["an"+m],1.032],[a["tail"+m],a["an"+m],.824]);if(this.rag={N:a,C:u,L:f,eject:s,t:0,min:[["wrL","hips",.24],["wrR","hips",.24],["anL","hips",.42],["anR","hips",.42],["anL","anR",.2],["knL","knR",.17],["elL","neck",.2],["elR","neck",.2],["head","hips",.45],["knL","neck",.3],["knR","neck",.3]].map(([m,v,x])=>[a[m],a[v],x]),hit:0,B:[["head","hips"],["neck","knL"],["neck","knR"],["shL","anL"],["shR","anR"],["shL","anR"],["shR","anL"],["hips","anL"],["hips","anR"],["head","knL"],["head","knR"],["wrL","hips"],["wrR","hips"],["wrL","shR"],["wrR","shL"],["knL","knR"]].map(([m,v])=>[a[m],a[v],a[m].p.distanceTo(a[v].p)*(/^an/.test(v)?.8:/^kn/.test(v)&&m!="knL"?.86:.94)]),brace:r>.35?1:.25},s)for(let m of"LR"){let v=m=="L"?-1:1;for(let x of["tip","tail"])a[x+m].v.add(We(v*2+Math.random()*3-1.5,2.5+Math.random()*2.5,Math.random()*5-3.5)).add(We(0,(x=="tip"?1:-1)*(1.5+Math.random()*3),0));for(let x of["pg","pt"])a[x+m].v.add(We(v*3*Math.random(),2+Math.random()*2,Math.random()*4-2))}}ragStep(e,t,n,s){let r=this.rag;r.t+=e,r.hit=0;let o=r.N.hips.v.length(),a=r.brace*.16*Math.exp(-r.t/2.2)*Math.min(1,o/6);for(let c in r.N){let l=r.N[c];l.v.y-=9.81*e,l.v.multiplyScalar(1-.1*e),l.o.copy(l.p),l.p.addScaledVector(l.v,e)}for(let c=0;c<5;c++){for(let[l,h,u,d]of r.C){let f=h.p.clone().sub(l.p),m=f.length()||1e-4,v=l.s+h.s,x=(m-u)/m*d;l.p.addScaledVector(f,x*h.s/v),h.p.addScaledVector(f,-x*l.s/v)}for(let[l,h,u]of r.L){let d=h.p.clone().sub(l.p),f=d.length()||1e-4,m=l.s+h.s,v=(f-u)/f;l.p.addScaledVector(d,v*h.s/m),h.p.addScaledVector(d,-v*l.s/m)}for(let[l,h,u]of r.B){let d=h.p.clone().sub(l.p),f=d.length()||1e-4,m=l.s+h.s,v=(f-u)/f*a;l.p.addScaledVector(d,v*h.s/m),h.p.addScaledVector(d,-v*l.s/m)}for(let[l,h,u]of r.min){let d=h.p.clone().sub(l.p),f=d.length()||1e-4;if(f<u){let m=(f-u)/f*.5;l.p.addScaledVector(d,m),h.p.addScaledVector(d,-m)}}for(let l in r.N){let h=r.N[l],u=t(h.p.x,-h.p.z)-(h.r>.05?.05:0);if(h.p.y<u+h.r){let d=1/Math.hypot(n.x,n.s,1),f=-n.x*d,m=d,v=n.s*d,x=(u+h.r-h.p.y)*m;if(h.p.x+=f*x,h.p.y+=m*x,h.p.z+=v*x,c==4){let g=h.p.x-h.o.x,w=h.p.y-h.o.y,S=h.p.z-h.o.z,M=g*f+w*m+S*v,E=h.r>.05?Math.min(.55,e*(o>7?4.6:3.2)+x*(o>7?1.6:.9)):e*1.6;h.p.x-=(g-M*f)*E,h.p.y-=(w-M*m)*E,h.p.z-=(S-M*v)*E;let R=h.v.x*f+h.v.y*m+h.v.z*v;h.r>.05&&R<-2.5&&(r.hit=Math.max(r.hit,-R)),R<-1.6&&(h.b=[f,m,v,-R*(h.r>.05?.3:.18)])}}}}for(let c in r.N){let l=r.N[c];l.v.copy(l.p).sub(l.o).divideScalar(e),l.b&&(l.v.x+=l.b[0]*l.b[3],l.v.y+=l.b[1]*l.b[3],l.v.z+=l.b[2]*l.b[3],l.b=null);let h=l.v.length();h>45&&l.v.multiplyScalar(45/h)}return r.N.hips.v.length()}ragDraw(){let e=this.rag.N;this.root.position.set(0,0,0),this.root.quaternion.identity();let t=u=>e[u].p,n=t("neck").clone().sub(t("hips")).normalize(),s=t("shR").clone().sub(t("shL")).normalize(),r=We().crossVectors(n,s).normalize(),o=n.clone(),a=t("hips").clone().addScaledVector(o,.24),c=t("hpR").clone().sub(t("hpL")),l=We().crossVectors(n,c).normalize();this.bone("hips",t("hips"),o,l),this.bone("spine",t("hips").clone().addScaledVector(o,.12),o,l.clone().lerp(r,.5)),this.bone("chest",a,n,r);for(let u of"LR"){let d=t("kn"+u),f=t("an"+u),m=t("hp"+u),v=t("sh"+u),x=t("el"+u),g=t("wr"+u),w=d.clone().sub(m.clone().add(f).multiplyScalar(.5)),S=w.lengthSq()>.0016?w.normalize():l.clone();this.bone("thigh"+u,m,d.clone().sub(m),S),this.bone("shin"+u,d,f.clone().sub(d),S);let M=a.clone().addScaledVector(n,.2467).addScaledVector(s,u=="L"?-.024:.024).addScaledVector(r,.0275);this.bone("clav"+u,M,v.clone().sub(M),r),this.bone("uarm"+u,v,x.clone().sub(v),r),this.bone("farm"+u,x,g.clone().sub(x),r);let E=u=="L",R=E?this.fL:this.fR,L=E?this.sL:this.sR,D=E?this.gL:this.gR,_=E?this.pL:this.pR,y=t("tip"+u).clone().sub(t("tail"+u)).normalize(),A=d.clone().sub(f),P=this.rag.eject?S:y,N=A.clone().addScaledVector(P,-A.dot(P)).normalize();this.rag.eject?(R.quaternion.setFromRotationMatrix(Xn(A,S).multiply(bs)),R.position.copy(f).addScaledVector(A.normalize(),-.12).addScaledVector(S,.045)):(R.quaternion.setFromRotationMatrix(Xn(N,y).multiply(bs)),R.position.copy(f).addScaledVector(N,-.12).addScaledVector(y,.045)),L.position.copy(t("tail"+u)).lerp(t("tip"+u),.4674);let z=this.rag.eject?We(Math.sin(this.rag.t*(E?4:-5)),1,.2).lerp(We(0,1,0),Math.min(1,this.rag.t*.8)):N;L.quaternion.setFromRotationMatrix(Xn(z.addScaledVector(y,-z.dot(y)),y).multiply(bs)),this.rag.eject||L.position.copy(R.position);let X=g.clone().sub(x);D.position.copy(g),D.quaternion.setFromRotationMatrix(Xn(X.negate(),this.rag.eject?r:t("pg"+u).clone().sub(t("pt"+u)))).multiply(xm),_.position.copy(t("pg"+u)),_.quaternion.setFromUnitVectors(We(0,-1,0),t("pt"+u).clone().sub(t("pg"+u)).normalize())}this.head.position.copy(t("neck"));let h=t("head").clone().sub(t("neck"));this.head.quaternion.setFromRotationMatrix(Xn(h,r).multiply(bs)),this.pack.position.copy(a),this.pack.quaternion.setFromRotationMatrix(Xn(n,r).multiply(bs))}};var m1="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",vo=class{constructor(e){this.R=e,this.q=new ut(new zi(2,2)),this.q.frustumCulled=!1,this.s=new xi,this.s.add(this.q),this.c=new qs,this.blurOn=!0;let t=(n,s,r={})=>new Ft({uniforms:n,vertexShader:m1,fragmentShader:`varying vec2 v;
`+s,depthTest:!1,depthWrite:!1,toneMapped:!1,...r});this.bright=t({t:{value:null},p:{value:new Xe}},"uniform sampler2D t;uniform vec2 p;void main(){vec3 c=(texture2D(t,v+p*vec2(-1.,-1.)).rgb+texture2D(t,v+p*vec2(1.,-1.)).rgb+texture2D(t,v+p*vec2(-1.,1.)).rgb+texture2D(t,v+p).rgb)*.25;float l=dot(c,vec3(.3,.6,.1));gl_FragColor=vec4(c*smoothstep(.78,1.,l),l);}"),this.blur=t({t:{value:null},d:{value:new Xe}},"uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,v)*.227;c+=(texture2D(t,v+d*1.385)+texture2D(t,v-d*1.385))*.316;c+=(texture2D(t,v+d*3.231)+texture2D(t,v-d*3.231))*.0703;gl_FragColor=c;}"),this.shaft=t({t:{value:null},s:{value:new Xe},k:{value:0},as:{value:2}},"uniform sampler2D t;uniform vec2 s;uniform float k,as;void main(){vec2 d=(s-v)*.036,p=v+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*437.5);float a=0.,w=1.;for(int i=0;i<26;i++){a+=smoothstep(.84,1.,texture2D(t,clamp(p,0.,1.)).a)*w;w*=.952;p+=d;}gl_FragColor=vec4(vec3(a/15.*.55*k*exp(-length((s-v)*vec2(as*.8,1.))*1.25)),1.);}"),this.mo=t({t:{value:null},iv:{value:new Be},pv:{value:new Be},pl:{value:new ht(0,1,0,0)},cp:{value:new F},k:{value:.5},mx:{value:.03}},`uniform sampler2D t;uniform mat4 iv,pv;uniform vec4 pl;uniform vec3 cp;uniform float k,mx;
      void main(){vec4 c=texture2D(t,v);if(c.a<.5){gl_FragColor=c;return;}vec4 f=iv*vec4(v*2.-1.,1.,1.);vec3 d=normalize(f.xyz/f.w-cp);float dn=dot(d,pl.xyz),h=dot(cp,pl.xyz)+pl.w,D=dn<-.004?min(h/-dn,900.):900.;
      vec4 q=pv*vec4(cp+d*D,1.);vec2 w=(v-(q.xy/q.w*.5+.5))*k;float l=length(w);if(l<.0007||q.w<=0.){gl_FragColor=c;return;}w*=min(1.,mx/l);float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5;vec3 s=c.rgb;float n=1.;for(int i=0;i<8;i++){vec4 e=texture2D(t,clamp(v+w*((float(i)+.5+j)/8.-.5),0.,1.));float a=step(.5,e.a);s+=e.rgb*a;n+=a;}gl_FragColor=vec4(s/n,1.);}`),this.fin=t({t:{value:null},b:{value:null},b2:{value:null},g:{value:null},px:{value:new Xe},mb:{value:0},f:{value:new Xe(.5,.55)},sh:{value:.2},sc:{value:new Ce(1,.82,.55)},time:Ut.uTime,warm:{value:1},ex:{value:1},ti:{value:0},s:{value:new F},as:{value:2},fl:{value:0}},`uniform sampler2D t,b,b2,g;uniform vec2 px,f;uniform float mb,sh,time,warm,ex,as,fl,ti;uniform vec3 sc,s;
      float gh(vec2 c,float r,float w){float d=length((v-c)*vec2(as,1.));return smoothstep(r,r-w,d)*(.35+.65*smoothstep(r-w*3.,r,d));}
      void main(){vec2 o=v-f;float r=dot(o,o);vec2 ca=(v-.5)*dot(v-.5,v-.5)*.0042;vec3 c;
        if(mb>.002){vec2 d=o*smoothstep(.06,.50,r)*mb;c=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5;for(int i=0;i<6;i++)c+=texture2D(t,v-d*((float(i)+j)/5.)).rgb;c/=6.;c=mix(texture2D(t,v).rgb,c,smoothstep(.04,.14,r));}
        else c=texture2D(t,v).rgb;
        c.r=mix(c.r,texture2D(t,v+ca).r,.8);c.b=mix(c.b,texture2D(t,v-ca).b,.8);
        vec3 n=texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb;vec3 c0=texture2D(t,v).rgb;c+=clamp((c0*4.-n)*sh*.25,-.06,.06)*(1.-smoothstep(.05,.25,r)*min(1.,mb*8.));
        vec3 b1=texture2D(b,v).rgb,B2=texture2D(b2,v).rgb;c=1.-(1.-clamp(c,0.,1.))*(1.-clamp(b1*.13+B2*(.17+.09*fl)*mix(vec3(1.),sc,.5),0.,1.));c+=texture2D(g,v).r*sc;
        // sun in the lens
        if(s.z>.001){vec2 S=s.xy,m=vec2(.5)-S;vec3 F=vec3(0.);F+=vec3(.9,.55,.25)*gh(S+m*1.55,.055,.012);F+=vec3(.35,.7,.45)*gh(S+m*1.95,.028,.010);F+=vec3(.4,.55,1.)*gh(S+m*2.5,.11,.02)*.6;F+=vec3(1.,.6,.4)*gh(S+m*.55,.018,.010);float ds=length((v-S)*vec2(as,1.));F+=vec3(1.,.75,.5)*exp(-abs(v.y-S.y)*110.)*exp(-abs(v.x-S.x)*3.2)*.45;c+=F*s.z*.10+sc*exp(-ds*4.5)*s.z*.10;}
        c*=ex;c=clamp(c,0.,1.);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.10-.42*ti);c=mix(c,c*c*(3.-2.*c),.30);
        c+=mix(vec3(-.012,.0,.022),vec3(.018,.006,-.022),smoothstep(.15,.85,l))*warm;
        c*=1.-smoothstep(.16,.62,dot((v-.5)*vec2(1.05,.95),(v-.5)*vec2(1.05,.95)))*.34;c*=1.-ti*.62*smoothstep(.07,.42,dot(v-.5,v-.5));
        c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*91.,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;
        gl_FragColor=vec4(c,1.);}`),this.pv=new Be,this.cut=!0,this.occ=0}size(e,t){let n={depthBuffer:!1};["main","a","b","c1","c2","g","m2"].forEach(r=>this[r]&&this[r].dispose&&this[r].dispose()),this.w=e,this.h=t,this.main=new yn(e,t,{samples:4,type:Gn}),this.main.isXRRenderTarget=!0,this.main.texture.internalFormat="RGBA8",this.main.texture.colorSpace=Ot;let s=r=>new yn(Math.max(1,e/r|0),Math.max(1,t/r|0),n);this.m2=s(1),this.a=s(4),this.b=s(4),this.c1=s(16),this.c2=s(16),this.g=s(8)}pass(e,t){this.q.material=e,this.R.setRenderTarget(t),this.R.render(this.s,this.c)}render(e,t,n={}){let s=this.R,r=this.w,o=this.h;s.setRenderTarget(this.main),s.clear(),s.render(e,t);let a=this.main.texture,c=new Be().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);if(this.blurOn&&!this.cut&&n.k>0){let S=this.mo.uniforms;S.t.value=a,S.iv.value.copy(c).invert(),S.pv.value.copy(this.pv),S.cp.value.copy(t.position),S.pl.value.set(n.n.x,n.n.y,n.n.z,-n.n.dot(n.p)),S.k.value=n.k,S.mx.value=n.mx||.03,this.pass(this.mo,this.m2),a=this.m2.texture}this.pv.copy(c),this.cut=!1;let l=this.bright.uniforms;l.t.value=a,l.p.value.set(1/r,1/o),this.pass(this.bright,this.a);let h=new F().copy(ys).multiplyScalar(1e3).add(t.position).project(t),u=h.z<1&&Math.abs(h.x)<1.7&&Math.abs(h.y)<1.7,d=u?1-Math.max(0,Math.max(Math.abs(h.x),Math.abs(h.y))-.92)/.78:0,f=this.shaft.uniforms;f.t.value=this.a.texture,f.s.value.set(h.x*.5+.5,h.y*.5+.5),f.as.value=r/o,f.k.value=this.sunk*d,this.pass(this.shaft,this.g);let m=this.blur.uniforms,v=(S,M,E,R)=>{m.t.value=S.texture,m.d.value.set(E,0),this.pass(this.blur,M),m.t.value=M.texture,m.d.value.set(0,R),this.pass(this.blur,S)},x=4/r,g=4/o;for(let S of[1,2.2])v(this.a,this.b,x*S,g*S);m.t.value=this.a.texture,m.d.value.set(x*2,0),this.pass(this.blur,this.c1);for(let S of[1,1.8])v(this.c1,this.c2,x*4*S,g*4*S);let w=this.fin.uniforms;this.occ+=((n.sun??1)-this.occ)*.12,w.t.value=a,w.b.value=this.a.texture,w.b2.value=this.c1.texture,w.g.value=this.g.texture,w.px.value.set(1/r,1/o),w.as.value=r/o,w.s.value.set(h.x*.5+.5,h.y*.5+.5,Math.max(0,d)*this.occ*this.flare),w.fl.value=this.flare,this.pass(this.fin,null)}};vo.prototype.sunk=.5;vo.prototype.flare=0;var ym=`
      uniform sampler2D uP;uniform vec3 uSunC,uSkyC,uSunV;uniform float l;
      // puffs are lit volumes: each picture stores how much light gets through from the left, right and top
      vec4 puff(vec2 uv,float id,float ang,float thick){float c=cos(ang),s=sin(ang);vec2 q=mat2(c,-s,s,c)*(uv-.5);if(max(abs(q.x),abs(q.y))>.49)return vec4(0.);id=floor(id);vec2 t=(vec2(mod(id,4.),1.-floor(id/4.))+vec2(q.x+.5,q.y+.5))*vec2(.25,.5);vec4 p=texture2D(uP,t);
        vec3 L=uSunV;vec2 lx=mat2(c,-s,s,c)*L.xy;float a=p.a*thick,back=max(-L.z,0.),lit=max(lx.x,0.)*p.r+max(-lx.x,0.)*p.g+max(lx.y,0.)*p.b+max(-lx.y,0.)*.28+max(L.z,0.)*.80+back*(exp(-p.a*2.6)*2.1+.16);
        return vec4(uSkyC*(.86+.40*p.b)+uSunC*lit*1.12*max(l,.42),a);}`,Pd="vec3 tm(vec3 c){c*=.98;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}",Xl=class{constructor(e,t){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.a=new Float32Array(t*3);let n=this.g=new It;n.setAttribute("position",new vt(this.p,3)),n.setAttribute("a",new vt(this.a,3)),n.setAttribute("ve",new vt(this.v,3)),this.log=null,this.m=new $s(n,new Ft({transparent:!0,depthWrite:!1,uniforms:{h:{value:800},l:{value:1},uP:{value:null},uSunV:Ut.uSunV,uSunC:Ut.uSunC,uSkyC:Ut.uSkyC,cv:{value:new F},as:{value:1}},vertexShader:`attribute vec3 a,ve;varying float o,sd,big,sp;varying vec2 dr;uniform float h,as;uniform vec3 cv;
      void main(){vec4 m=viewMatrix*vec4(position,1.);float t=a.x/a.y;o=t>=1.||a.y<=0.?0.:pow(1.-t,1.5)*min(1.,t*18.);sd=fract(a.z*91.7+a.y*7.3);big=step(.045,a.z);sp=0.;dr=vec2(1.,0.);
        float s=h*a.z*(1.+(1.-exp(-t*3.2))*3.6*big)/-m.z;if(big<.5){vec3 r=(viewMatrix*vec4(ve-cv,0.)).xyz;vec2 w=(r.xy+m.xy*r.z/-m.z)*.011*h/-m.z*.5;float k=length(w);dr=k>.01?w/k:dr;s=max(s,1.4);sp=min(k/s,9.);s*=1.+sp;}
        gl_PointSize=min(s,h*.42);if(-m.z<1.8)o*=max(0.,(-m.z-.35)/1.45);gl_Position=o<=0.?vec4(2.):projectionMatrix*m;}`,fragmentShader:`varying float o,sd,big,sp;varying vec2 dr;${ym}
      ${Pd}
      void main(){vec2 p=vec2(gl_PointCoord.x,1.-gl_PointCoord.y);vec4 c;if(big>.5){c=puff(p,sd*7.99,sd*37.,.92);c.a*=o*.66;}
        else{vec2 q=(p-.5)*(1.+sp)*2.;float u=dot(q,dr),v=dot(q,vec2(-dr.y,dr.x));u=max(abs(u)-sp,0.);float r=length(vec2(u,v));c=vec4(uSkyC*1.0+uSunC*(.75+max(-uSunV.z,0.)*1.1)*l,smoothstep(1.,.25,r)*o*.95/(1.+sp*.30));}
        if(c.a<.004)discard;gl_FragColor=vec4(tm(c.rgb),c.a);}`})),this.m.frustumCulled=!1,this.m.renderOrder=5,e.add(this.m)}emit(e,t,n,s,r,o,a,c){this.log&&this.log(e,t,n,s,r,o,a,c);let l=this.i,h=l*3;this.i=(l+1)%this.n,this.p[h]=e,this.p[h+1]=t,this.p[h+2]=n,this.v[h]=s,this.v[h+1]=r,this.v[h+2]=o,this.a[h]=0,this.a[h+1]=a,this.a[h+2]=c}puff(e,t,n,s,r=1){for(let o=0;o<n;o++){let a=Math.random()*6.283,c=Math.sqrt(Math.random())*s,l=Math.random()<.45;this.emit(e.x+Math.cos(a)*.35,e.y+.08,e.z+Math.sin(a)*.35,t.x*.5+Math.cos(a)*c,.8+Math.random()*s*.75,t.z*.5+Math.sin(a)*c,l?.5+Math.random()*.6:.7+Math.random()*1.3,l?.01+Math.random()*.018:(.13+Math.random()*.28)*r)}}step(e){let{p:t,v:n,a:s}=this,r=Ut.uWindV.value;for(let o=0;o<this.n*3;o+=3){if(s[o]>=s[o+1])continue;let a=s[o+2]>.045,c=Math.exp(-(a?3:.75)*e),l=1-c;if(s[o]+=e,n[o]=n[o]*c+r.x*l*.9,n[o+1]=n[o+1]*c-(a?1.9:8.4)*e,n[o+2]=n[o+2]*c+r.z*l*.9,t[o]+=n[o]*e,t[o+1]+=n[o+1]*e,t[o+2]+=n[o+2]*e,s[o]>.12){let h=a?s[o+2]*.8:0;if(n[o+1]<0&&(o/3+this.tk&7)==0){let u=po(t[o],-t[o+2])+h;t[o+1]<u&&(a?(t[o+1]=u,n[o+1]=0):s[o]=s[o+1])}}}this.tk=(this.tk||0)+1;for(let o of["position","a","ve"])this.g.attributes[o].needsUpdate=!0}},ql=class{constructor(e,t=120){this.n=t,this.i=0,this.q=0;let n=this.g=new ps;n.setAttribute("position",new bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.p=new Float32Array(t*4),this.b=new Float32Array(t*4),this.v=new Float32Array(t*3),n.setAttribute("ip",new bn(this.p,4)),n.setAttribute("ib",new bn(this.b,4)),this.m=new ut(n,new Ft({transparent:!0,depthWrite:!1,uniforms:{l:{value:1},uP:{value:null},uSunV:Ut.uSunV,uSunC:Ut.uSunC,uSkyC:Ut.uSkyC},vertexShader:"attribute vec4 ip,ib;varying vec2 u;varying float o,id;void main(){u=position.xy*.5+.5;float t=ib.x/ib.y;o=t>=1.?0.:smoothstep(0.,.22,t)*(1.-smoothstep(.45,1.,t))*ib.z;id=ib.w;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=ip.w*(.7+t*1.1);m.xy+=position.xy*vec2(s*2.1,s*.72);o*=smoothstep(1.2,4.5,-m.z);gl_Position=o<=0.?vec4(2.):projectionMatrix*m;}",fragmentShader:`varying vec2 u;varying float o,id;${ym}
      ${Pd}
      void main(){vec4 c=puff(u,4.+fract(id)*3.99,(fract(id*7.)-.5)*.5,1.);c.rgb*=mix(.74,1.12,smoothstep(.15,.75,u.y));c.a*=o;if(c.a<.004)discard;gl_FragColor=vec4(tm(c.rgb),c.a);}`})),this.m.frustumCulled=!1,this.m.renderOrder=4,e.add(this.m)}add(e,t,n,s,r,o){let a=this.i;this.i=(a+1)%this.n,this.p.set([e,t,n,s],a*4),this.b.set([0,r,o,Math.random()*4],a*4)}step(e,t,n,s,r){for(this.q+=e*n*(24+r.length()*1.2);this.q>1;){this.q--;let o=r.length(),a=o>3,c=Math.atan2(r.z,r.x),l=a?c+(Math.random()-.5)*2.2:Math.random()*6.283,h=4+Math.pow(Math.random(),.8)*38,u=s.x+Math.cos(l)*h-t.x*.7+r.x*.8,d=s.z+Math.sin(l)*h-t.z*.7+r.z*.8,f=.7+Math.random()*2.3;this.add(u,po(u,-d)+f*.32,d,f,1.5+Math.random()*1.7,(.26+Math.random()*.42)*Math.min(1,n*1.3))}for(let o=0;o<this.n;o++){let a=o*4;if(this.b[a]>=this.b[a+1])continue;this.b[a]+=e;let c=this.p;c[a]+=t.x*e*.82,c[a+2]+=t.z*e*.82;let l=po(c[a],-c[a+2])+c[a+3]*(.34+.5*this.b[a]/this.b[a+1]);c[a+1]+=(l-c[a+1])*Math.min(1,e*4)}this.g.attributes.ip.needsUpdate=this.g.attributes.ib.needsUpdate=!0}},Yl=class{constructor(e,t=900){this.n=t,this.i=0;let n=this.p=new Float32Array(t*8*3),s=this.u=new Float32Array(t*8*2),r=[];for(let a=0;a<t;a++)for(let c=0;c<2;c++){let l=a*8+c*4;r.push(l,l+1,l+3,l,l+3,l+2)}let o=this.g=new It;o.setAttribute("position",new vt(n,3)),o.setAttribute("uv",new vt(s,2)),o.setIndex(r),this.m=new ut(o,new Ft({transparent:!0,depthWrite:!1,side:Kt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,vertexShader:"varying vec2 u;varying float d;void main(){u=uv;vec4 m=viewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying float d;void main(){float e=abs(u.x-.5)*2.;float a=smoothstep(1.,.5,e)*u.y*smoothstep(17.,28.,d)*(1.-smoothstep(120.,320.,d));gl_FragColor=vec4(.42,.52,.70,a*.42);}"})),this.m.frustumCulled=!1,e.add(this.m),this.last=null}cut(){this.last=null}add(e,t,n,s,r){let o=[e,t];if(!(this.last&&this.last[0].distanceToSquared(e)<.16)){if(this.last){let a=this.i*8;this.i=(this.i+1)%this.n;for(let c=0;c<2;c++)[this.last[c],o[c]].forEach((l,h)=>{for(let u of[0,1]){let d=a+c*4+h*2+u,f=l.x+n.x*(u-.5)*s,m=l.z+n.z*(u-.5)*s;this.p[d*3]=f,this.p[d*3+1]=po(f,-m)+.025,this.p[d*3+2]=m,this.u[d*2]=u,this.u[d*2+1]=r}});this.g.attributes.position.needsUpdate=this.g.attributes.uv.needsUpdate=!0}this.last=o.map(a=>a.clone())}}},Kl=class{constructor(e,t=2600){let n=new ps,s=new Float32Array(t*4);for(let r=0;r<t*4;r++)s[r]=Math.random()*36;n.setAttribute("position",new bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("ip",new bn(s,4)),this.g=n,this.n=t,this.m=new ut(n,new Ft({transparent:!0,depthWrite:!1,uniforms:{c:{value:new F},cv:{value:new F},t:Ut.uTime,o:Ut.uWindO,w:Ut.uWindV,f:{value:1},k:{value:.012},o_:{value:.7},uSunC:Ut.uSunC,uSkyC:Ut.uSkyC,uSunV:Ut.uSunV},vertexShader:`attribute vec4 ip;uniform vec3 c,cv,o,w;uniform float t,f,k;varying vec2 q;varying float a,sp;
      void main(){float r=fract(ip.w*7.31),fa=f*(.6+.8*r);vec3 p=ip.xyz+o*(.8+.3*r)+vec3(sin(t*(.5+r)+ip.z)*.9,-t*fa,cos(t*(.4+r)+ip.x)*.7);p=mod(p-c+18.,36.)-18.+c;vec4 m=viewMatrix*vec4(p,1.);vec3 v=(viewMatrix*vec4(w*(.8+.3*r)-vec3(0.,fa,0.)-cv,0.)).xyz;
        vec2 d=(v.xy+m.xy*v.z/max(-m.z,.5))*.013;float s=k*(.55+.9*r),L=length(d);vec2 e=L>1e-4?d/L:vec2(1.,0.);L=min(L*.5,.9);sp=L/s;q=vec2(position.x*(1.+sp),position.y);a=smoothstep(18.,7.,-m.z)*smoothstep(.45,1.5,-m.z)/(1.+sp*.16);m.xy+=e*position.x*(s+L)+vec2(-e.y,e.x)*position.y*s;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying float a,sp;uniform float o_;uniform vec3 uSunC,uSkyC,uSunV;
      ${Pd}
      void main(){float r=length(vec2(max(abs(q.x)-sp,0.),q.y));gl_FragColor=vec4(tm(uSkyC*1.1+uSunC*(.7+max(-uSunV.z,0.)*1.2)),smoothstep(1.,.15,r)*a*o_);}`})),this.m.frustumCulled=!1,this.m.renderOrder=6,e.add(this.m),this.set(0)}set(e){this.s=e,this.m.material.uniforms.f.value=e?1.7:.45,this.mix(0)}mix(e){let t=this.m.material.uniforms,n=this.s;this.g.instanceCount=Math.min(this.n,(n?1700:150)+e*(n?900:1900)|0),t.k.value=(n?.017:.0075)+e*.0065,t.o_.value=n?.9:.55+.3*e}},Pt={on:!1,mute:!1,init(){if(!this.on)try{let i=this.A=new(window.AudioContext||window.webkitAudioContext),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate),t=e.getChannelData(0);for(let u=0;u<t.length;u++)t[u]=Math.random()*2-1;this.b=e;let n=i.createBuffer(1,i.sampleRate*2,i.sampleRate),s=n.getChannelData(0),r=0;for(let u=0;u<s.length;u++)r=(r+.02*(Math.random()*2-1))/1.02,s[u]=r*3.5;this.br=n;let o=i.createDynamicsCompressor();this.out=i.createGain(),this.out.gain.value=this.mute?0:.85,this.out.connect(o).connect(i.destination);let a=(u,d,f,m)=>{let v=i.createBufferSource();v.buffer=u,v.loop=!0;let x=i.createBiquadFilter();x.type=d,x.frequency.value=f,x.Q.value=m;let g=i.createGain();return g.gain.value=0,v.connect(x).connect(g).connect(this.out),v.start(0,Math.random()),{F:x,g,s:v}};this.wind=a(n,"lowpass",700,.3),this.whis=a(e,"bandpass",900,2.5),this.snow=a(e,"highpass",1900,.4),this.low=a(n,"lowpass",240,.5),this.rail=a(e,"bandpass",2600,9),this.rail2=a(e,"bandpass",4100,14),this.gst=a(n,"bandpass",420,.9),this.how=a(e,"bandpass",620,14),this.flp=a(n,"bandpass",300,.7);let c=i.createOscillator(),l=i.createGain(),h=i.createOscillator();c.type="sawtooth",c.frequency.value=13,h.frequency.value=8.3,l.gain.value=0,c.connect(l),h.connect(l),l.connect(this.flp.g.gain),c.start(),h.start(),this.fm=[c,l],this.edg=a(e,"bandpass",3400,1.6),this.brt=a(e,"bandpass",900,1.1),this.on=!0}catch{}},breath(i,e){if(!this.on)return;let t=this.A.currentTime,n=Math.sin(e),s=n>0;this.brt.g.gain.setTargetAtTime(i*Math.max(0,Math.abs(n)-.25)*(s?.1:.15),t,.05),this.brt.F.frequency.setTargetAtTime(s?1500:780,t,.06)},air(i,e,t,n,s){if(!this.on)return;let r=this.A.currentTime,o=(c,l,h=.12)=>c.setTargetAtTime(l,r,h);o(this.gst.g.gain,i*.75),o(this.gst.F.frequency,260+i*520),o(this.how.g.gain,i*i*.16),o(this.how.F.frequency,430+i*420+60*Math.sin(r*2.1));let a=Math.max(0,Math.min(1,e));o(this.flp.g.gain,a*.12),o(this.fm[1].gain,a*.16),o(this.fm[0].frequency,9+t*.42),o(this.edg.g.gain,Math.min(.16,n*s*t*.0075),.04),o(this.edg.F.frequency,2500+t*60+n*900,.06)},set(i,e,t,n,s,r){if(!this.on)return;let o=this.A.currentTime,a=(l,h,u=.1)=>l.setTargetAtTime(h,o,u),c=1+.25*Math.sin(o*1.7)*Math.sin(o*.63);a(this.wind.g.gain,Math.min(.9,.05+i*i*.0011+(r||0)*.25)*(n?1.25:1)*c),a(this.wind.F.frequency,300+i*42,.15),a(this.whis.g.gain,Math.min(.1,i*i*11e-5)*c),a(this.whis.F.frequency,500+i*34,.2),a(this.snow.g.gain,n||t?0:Math.min(.26,(i*.0022+e*i*.013)*(1-s*.6)),.035),a(this.snow.F.frequency,3e3-e*1500,.05),a(this.low.g.gain,n||t?0:Math.min(.8,i*.02*(.4+s)+e*i*.02),.05),a(this.rail.g.gain,t?.34:0,.02),a(this.rail2.g.gain,t?.16:0,.02),a(this.rail.F.frequency,2100+i*50,.05)},hit(i,e,t,n,s,r="lowpass"){if(!this.on)return;let o=this.A,a=o.currentTime,c=o.createBufferSource(),l=o.createBiquadFilter(),h=o.createGain();c.buffer=s||this.b,l.type=r,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(t,a+n*.7),h.gain.setValueAtTime(i,a),h.gain.exponentialRampToValueAtTime(.001,a+n),c.connect(l).connect(h).connect(this.out),c.start(a,Math.random()),c.stop(a+n+.05)},thump(i){this.hit(.3+.8*i,420+500*i,60,.38+.2*i),this.hit(.1+.22*i,2600,900,.22,null,"bandpass")},clank(){this.hit(.5,3200,1900,.12,null,"bandpass")},chime(i){if(!this.on)return;let e=this.A,t=e.currentTime;[0,7,12,16,19].slice(0,Math.max(1,Math.min(5,i))).forEach((n,s)=>{let r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.value=330*2**(n/12);let a=t+s*.06;o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(.07,a+.015),o.gain.exponentialRampToValueAtTime(.001,a+.6),r.connect(o).connect(this.out),r.start(a),r.stop(a+.65)})}};var $l=(i=0,e=0,t=0)=>new F(i,e,t),pn={base:$l(.8,0,.3),dir:$l(1,0,.2).normalize(),g:0,want:0,t:0,next:9,len:0,peak:0,off:$l(),v:$l(),storm:0,onGust:null,set(i){this.storm=i?1:0,this.base.set(i?4.5:1.1,0,i?1.6:.5),this.next=Math.min(this.next,i?3:9)},gust(i=1){let e=(Math.random()<.5?0:Math.PI)+(Math.random()-.5)*1.1;this.dir.set(Math.cos(e),0,Math.sin(e)*.8).normalize(),this.t=0,this.len=2.6+Math.random()*3.2,this.peak=(7+Math.random()*7)*i*(1+this.storm*.35),this.onGust&&this.onGust(this)},step(i,e,t){if(this.len>0){this.t+=i;let n=this.t/this.len;this.want=n<1?this.peak*Math.min(1,this.t/.75)*(.72+.28*Math.sin(this.t*4.1)*Math.sin(this.t*1.7+1)):0,n>=1&&this.g<.3&&(this.len=0)}else!t&&(this.next-=i)<0&&(this.next=(this.storm?5:13)+Math.random()*(this.storm?6:15),this.gust());this.g+=(this.want-this.g)*(1-Math.exp(-(this.want>this.g?3.2:1.1)*i)),this.v.copy(this.base).addScaledVector(this.dir,this.g).multiplyScalar(1+.18*Math.sin(e*1.9)*Math.sin(e*.73)),this.off.addScaledVector(this.v,i);for(let n of["x","z"])Math.abs(this.off[n])>4e3&&(this.off[n]=0);Ut.uWindV.value.copy(this.v),Ut.uWindO.value.copy(this.off),Ut.uGust.value=Math.min(1,this.g/12)},at(i,e,t,n){let s=Math.sin(i*.21-this.off.x*.21+t*1.3)*Math.cos(e*.17-this.off.z*.17+t*.9);return n.copy(this.v).multiplyScalar(1+s*.35)}};var{terrain:Ji,ground:an,G:mr,U:xt,HAZE:g1,SUN:Ld}=yd,oe=i=>document.querySelector(i),tt=(i=0,e=0,t=0)=>new F(i,e,t),{clamp:fe,lerp:_t}=xs,gt=(i,e)=>1-Math.exp(-i*e),$t=(i,e,t)=>(t=fe((t-i)/(e-i),0,1),t*t*(3-2*t)),As=i=>(i%=Math.PI*2,i>Math.PI?i-Math.PI*2:i<-Math.PI?i+Math.PI*2:i),Qi=[{id:"summit",n:"Summit to base",g:"dia",d:"The whole mountain, any way down",x:0,s:62,end:2372,m:[4e3,1e4,2e4],lane:i=>i<640?20*Math.sin(i/60):16+2*Math.sin(i/30)},{id:"glades",n:"The glades",g:"dia",d:"Tight spruce, pillows and logs",x:-238,s:600,end:1740,m:[2500,6e3,12e3],lane:null},{id:"park",n:"Terrain park",g:"sq",d:"Four jumps, 23 rails and boxes",x:0,s:716,end:1600,m:[4e3,9e3,16e3],lane:i=>16+2*Math.sin(i/30)},{id:"air",n:"Big air",g:"dbl",d:"Two cliffs, then the big kicker",x:240,s:705,end:1590,m:[3500,8e3,14e3],lane:i=>240+27*(Math.sin(i/500)>0?1:-1)}],Dd={id:"free",n:"Open mountain",g:"dia",d:"",x:0,s:300,end:2372,m:[4e3,1e4,2e4],lane:null},fi=[{n:"Golden hour",set:"b",sun:[1,.72,.44],si:1.56,sky:[.4,.54,.92],ki:.47,tint:[1,1,1],fog:[.8,.84,.9],grey:0,d:2300,m:.8,warm:.75,sh:.62,glow:1,halo:0,flare:1},{n:"Bluebird",set:"a",sun:[1,.93,.83],si:1.38,sky:[.36,.57,1],ki:.47,tint:[1,1,1],fog:[.8,.86,.95],grey:0,d:3e3,m:.72,warm:.2,sh:.25,glow:.1,halo:1,flare:.5},{n:"Last light",set:"b",sun:[1,.47,.24],si:1.28,sky:[.42,.48,.88],ki:.37,tint:[1,.88,.9],fog:[.78,.66,.7],grey:.04,d:1900,m:.82,warm:1.2,sh:.8,glow:1.5,halo:0,flare:1},{n:"Storm day",set:"a",sun:[.8,.86,1],si:.3,sky:[.66,.74,.88],ki:1.12,tint:[1,1,1],fog:[.7,.745,.79],grey:.96,d:190,m:.985,warm:-.4,sh:0,glow:0,halo:0,flare:0,storm:1}],x1={a:[-118,27],b:[-33,9.5]},Qe={best:{},kit:0,mute:!1,seen2:0,cond:0,book:{},view:0,gfx:0};try{Object.assign(Qe,JSON.parse(localStorage.getItem("firstchair")||"{}"))}catch{}var Ci=()=>{try{localStorage.setItem("firstchair",JSON.stringify(Qe))}catch{}};Pt.mute=Qe.mute;var ji=oe("#stage"),Da=844,yo=390,_o=!1,ws=1,Ql=0,eh=0,v1=i=>matchMedia(i).matches,rh=v1("(pointer:coarse)")||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),Rs=rh,dr=(i,e)=>Rs?i:e,oh=i=>_o?{x:i.clientY,y:innerWidth-i.clientX}:{x:(i.clientX-Ql)/ws,y:(i.clientY-eh)/ws},_1=oe("#c"),qn=new Nl({canvas:_1,antialias:!1,powerPreference:"high-performance"});qn.toneMapping=Wc;qn.toneMappingExposure=.98;qn.shadowMap.enabled=!0;qn.shadowMap.type=Dc;qn.autoClear=!1;var Rn=new xi,Ue=new jt(50,2,.12,9e3),hn=new vo(qn),gr=1,Xd=[["Ultra",2.5],["High",1.8],["Fast",1.25]],th=1,y1=[44e5,28e5,14e5],qd=()=>{xt.uDet.value=Qe.gfx==2?.6:1,xt.uPat.value=Qe.gfx==2?0:1,hn.blurOn=Qe.gfx<2};function Eo(){let i=innerWidth,e=innerHeight,t,n;rh?(_o=e>i,t=_o?e:i,n=_o?i:e,ws=1,Ql=eh=0):(_o=!1,t=i,n=Math.min(e,Math.round(i/1.34)),Ql=0,eh=Math.round((e-n)/2),ws=fe(Math.min(t/940,n/540),.55,2.2)),Da=t/ws,yo=n/ws,ji.style.width=Da+"px",ji.style.height=yo+"px",ji.style.transform=rh?"":`translate(${Ql}px,${eh}px) scale(${ws})`,ji.classList.toggle("rot",_o),th=Math.min(devicePixelRatio||1,Xd[Qe.gfx][1],Math.sqrt(y1[Qe.gfx]/(t*n))),qn.setPixelRatio(1);let s=Math.round(t*th*gr),r=Math.round(n*th*gr);qn.setSize(s,r,!1),hn.size(s,r),Ue.aspect=Da/yo,Ue.updateProjectionMatrix()}addEventListener("resize",Eo);var di=new fs(16777215,1),es=new fs(16777215,0),nh=new ra(16777215,16777215,1);for(let[i,e,t,n]of[[di,8,2048,120],[es,46,2048,220]])i.castShadow=!0,i.shadow.mapSize.set(t,t),i.shadow.bias=e<20?-4e-4:-.001,i.shadow.normalBias=e<20?.018:.06,i.shadow.radius=e<20?2.4:1.6,Object.assign(i.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:n}),i.userData.r=e,Rn.add(i,i.target);Rn.add(nh);es.shadow.autoUpdate=!1;var Lm=0,Na=new Kl(Rn),ah=new ql(Rn),Dm="";function Yd(i){let e=fi[i%fi.length];O.cond=e,e.set!=Dm&&wo[e.set]&&Kd(e.set);let t=n=>new Ce(...n);xt.uSunC.value.copy(t(e.sun)).multiplyScalar(e.si),xt.uSkyC.value.copy(t(e.sky)).multiplyScalar(e.ki),xt.uTint.value.setRGB(...e.tint,qt),xt.uFogC.value.setRGB(...e.fog,qt),xt.uGrey.value=e.grey,xt.uFogD.value=e.d,xt.uFogM.value=e.m,di.color.copy(t(e.sun)),di.intensity=e.si*Math.PI*1.22,nh.color.copy(t(e.sky)),nh.groundColor.setRGB(.66,.72,.84),nh.intensity=e.ki*Math.PI*1.12,hn.fin.uniforms.warm.value=e.warm,hn.fin.uniforms.sc.value.copy(t(e.sun)).lerp(new Ce(1,1,1),.25),hn.sunk=e.sh,hn.flare=e.flare,Na.set(e.storm),pn.set(e.storm),xt.uGlow.value=e.glow,xt.uSunH.value.setRGB(e.sun[0],e.sun[1]*.95,e.sun[2]*.9,qt),ch.uniforms.uHalo.value=e.halo,qn.toneMappingExposure=.98}var ch=new Ft({uniforms:{...xt,uFlat:{value:0},uHalo:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vec4 p=inverse(projectionMatrix)*vec4(position.xy,1.,1.);vD=(inverse(viewMatrix)*vec4(p.xyz/p.w,0.)).xyz;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`#include <common>
  ${g1}
  varying vec3 vD;uniform vec3 uSun,uSunC;uniform sampler2D uBand;uniform float uFlat,uHalo;void main(){vec3 d=normalize(vD);vec2 uv=panoUV(d);float el=asin(clamp(d.y,-1.,1.))*57.29578;vec3 c=textureLod(uPano,uv,0.).rgb;
  float az=atan(d.x,-d.z)*57.29578;if(uFlat<.5&&abs(az)<108.){vec3 b=textureLod(uBand,vec2((az+108.)/216.,(el+20.)/36.),0.).rgb;c=mix(b,c,max(smoothstep(14.,15.8,el),smoothstep(103.,107.5,abs(az))));}
  c=mix(c,textureLod(uPano,vec2(uv.x,.14),7.).rgb,smoothstep(-15.,-19.,el));c*=uTint;c=mix(c,uFogC*(1.+.10*d.y),uGrey);
  float a=max(dot(d,uSun),0.);vec3 g=uSunC/max(uSunC.r,.001);c+=mix(vec3(1.),g,.75)*(pow(a,9000.)*6.+pow(a,1400.)*1.1+pow(a,220.)*.42+pow(a,40.)*.13+pow(a,6.)*(.06+.05*uGlow))*(1.-uGrey);if(uHalo>0.&&a>.6){float an=acos(min(a,1.))*57.29578,rg=exp(-pow((an-22.)/.9,2.))+.35*smoothstep(22.,23.,an)*exp(-(an-22.)*.22);float dog=exp(-pow((an-22.6)/1.1,2.))*exp(-pow((el-asin(uSun.y)*57.29578)/1.6,2.));c+=(vec3(1.,.93,.86)*rg*.050+vec3(1.,.82,.62)*dog*.34)*uHalo*(1.-uGrey);}
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`}),uh=new ut(new zi(2,2),ch);uh.frustumCulled=!1;uh.renderOrder=-10;Rn.add(uh);var O={mode:"load",run:Qi[0],cond:fi[0]},p={pos:tt(),vel:tt(),rp:tt(),rq:new Tt,p0:tt(),q0:new Tt,ed:0,ev:0,head:0,up:tt(0,1,0),n:tt(0,1,0),q:new Tt,state:"ground",edge:0,L:tt(),Iy:1.6,Ix:8,cx:0,cv:0,wob:0},Wt=new Xl(Rn,2600),_r=new Yl(Rn),ti,So,mn,Ri,Ve,Zl={},Cs=[],Es=()=>1,ts=()=>1,Is={"world.json":1.98,"models.json":5.3,"cage.json":.06,"light.jpg":1.8,"light2.jpg":.6,"bough.png":1.33,"snow.jpg":.68,"rock.jpg":.77,"powder.png":.46,"ski.jpg":.83,"imp.png":.37,"jacket_n.jpg":.63,"jacket_m.jpg":.27,"pants_n.jpg":.52,"pants_m.jpg":.27},ur=fi[Qe.cond%fi.length].set;Is[`pano_${ur}.jpg`]=.4;Is[`band_${ur}.jpg`]=1.8;var Od={},M1=Object.values(Is).reduce((i,e)=>i+e),Mm=()=>{oe("#bar i").style.transform=`scaleX(${Math.min(1,Object.values(Od).reduce((i,e)=>i+e,0)/M1)})`};async function Nm(i){let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);let t=e.body.getReader(),n=[],s=0;for(;;){let{done:r,value:o}=await t.read();if(r)break;n.push(o),s+=o.length,Od[i]=Math.min(Is[i],s/1e6),Mm()}return Od[i]=Is[i],Mm(),new Blob(n)}var b1=i=>Nm(i).then(e=>e.text()).then(JSON.parse),Um=i=>Nm(i).then(e=>new Promise((t,n)=>{let s=new Image;s.onload=()=>t(s),s.onerror=()=>n(Error("image "+i));let r=new FileReader;r.onload=()=>s.src=r.result.replace(/^data:[^;]*/,"data:image/"+(i.endsWith("png")?"png":"jpeg")),r.readAsDataURL(e)}));function Un(i,e={}){let t=new Yt(i);return t.anisotropy=e.an||4,t.wrapS=e.rep?_n:e.s||zn,t.wrapT=e.rep?_n:zn,e.srgb&&(t.colorSpace=Ot),e.flip===!1&&(t.flipY=!1),e.nomip&&(t.generateMipmaps=!1,t.minFilter=Qt),t.needsUpdate=!0,t}var wo={},ih={},Nd=null;function Kd(i){let e=wo[i];if(Dm=i,gd(...x1[i]),xt.uSet.value=i=="b"?1:0,!e.tp){let t=qn.capabilities.maxTextureSize,n=e.band;if(n.width>t){let s=document.createElement("canvas");s.width=t,s.height=n.height,s.getContext("2d").drawImage(n,0,0,t,n.height),n=s}e.tp=Un(e.pano,{s:_n,an:2}),e.tb=Un(n,{nomip:1})}if(xt.uPano.value=e.tp,xt.uBand.value=e.tb,!e.env){Nd=Nd||new lo(qn);let t=new xi,n=ch.clone();n.uniforms={...ch.uniforms,uFlat:{value:1},uHalo:{value:0}},n.fragmentShader=n.fragmentShader.replace("gl_FragColor=vec4(c,1.)","gl_FragColor=vec4(pow(max(c,vec3(.001)),vec3(2.2))*1.6,1.)");let s=new ut(uh.geometry,n);s.frustumCulled=!1,t.add(s);let r=xt.uGrey.value,o=xt.uTint.value.clone();xt.uGrey.value=0,xt.uTint.value.setRGB(1,1,1),e.env=Nd.fromScene(t,.02).texture,xt.uGrey.value=r,xt.uTint.value.copy(o)}Es=ih[i]||Es,mn&&mn.relight(Es),es&&(es.shadow.needsUpdate=!0);for(let t of[Ve,...Cs.map(n=>n.r)])t&&t.root.traverse(n=>{n.isMesh&&n.material&&n.material.envMap&&(n.material.envMap=e.env)});return e.env}async function Fm(i){if(wo[i])return;let e=["pano","band"];e.forEach(s=>Is[`${s}_${i}.jpg`]=Is[`${s}_${i}.jpg`]||1);let[t,n]=await Promise.all(e.map(s=>Um(`${s}_${i}.jpg`)));wo[i]={pano:t,band:n}}async function S1(){let i=Object.keys(Is),e=await Promise.all(i.map(M=>M.endsWith("json")?b1(M):Um(M))),t={};i.forEach((M,E)=>t[M.split(".")[0]]=e[E]),oe("#loadmsg").textContent="Grooming the hill",await new Promise(M=>setTimeout(M,30)),xd(t.world);let n=new Fl,s=M=>Uint8Array.from(atob(M),E=>E.charCodeAt(0)).buffer,r=t.models,o=async M=>{let E=await n.parseAsync(s(r[M]),""),R={};for(let L of[...E.scene.children])R[L.name]=L;return R};Object.assign(Zl,await o("tree"));let a=await o("props");for(let M in a){let E=[];a[M].traverse(R=>{if(R.isMesh){let L=R.material;E.push({geometry:R.geometry,material:mo(new Zs({color:L.color,vertexColors:!0,emissive:L.emissive,emissiveIntensity:L.name=="glow"?.55:0,name:L.name,side:L.name=="accent"||L.name=="dye"?2:0}))})}}),Zl[M]=E}let c=document.createElement("canvas");c.width=500,c.height=1300;let l=c.getContext("2d",{willReadFrequently:!0}),h=M=>(l.drawImage(M,0,0,500,1300),l.getImageData(0,0,500,1300).data),u=(M,E)=>(R,L)=>M[(fe(Math.round(1299-L/2),0,1299)*500+fe(Math.round((R+500)/2),0,499))*4+E]/255,d=h(t.light);ih.a=u(d,0),ih.b=u(h(t.light2),0),Es=ih[ur];let f=u(d,2);ts=(M,E)=>$t(.35,.75,f(M,E));let m=Un(t.snow,{rep:1,an:8});ti=new ba(qn),So=new Sa(Rn,{light:Un(t.light,{an:8}),light2:Un(t.light2,{an:8}),snow:m,rock:Un(t.rock,{rep:1,an:8})}),mn=new wa(Rn,Zl,{bough:Un(t.bough,{srgb:1,flip:!1}),imp:Un(t.imp,{})},Es),Ri=_d(Rn,Zl,{land:So.mat});let v=Un(t.powder);Wt.m.material.uniforms.uP.value=ah.m.material.uniforms.uP.value=v,wo[ur]={pano:t["pano_"+ur],band:t["band_"+ur]};let x=Kd(ur);await(document.fonts&&document.fonts.load('800 58px "Barlow Condensed"')).catch(()=>0);let g={flip:!1,an:8},w={jn:Un(t.jacket_n,g),jm:Un(t.jacket_m,g),pn:Un(t.pants_n,g),pm:Un(t.pants_m,g),snow:m,ski:Un(t.ski,{srgb:1,flip:!1,an:8})};Ve=new Ra(await o("skier"),x,w,!1,t.cage),Ve.kit(Qe.kit),Rn.add(Ve.root);let S=await o("npc");for(let M=0;M<8;M++){let E=new Ra({...S,rig:rm(S.rig)},x,{jm:w.jm,pm:w.pm,snow:m},!0);E.kit(_m[M]),E.root.scale.setScalar([1,.95,1.03,.98,1,.93,1.04,.97][M]),E.root.visible=!1,Rn.add(E.root),Cs.push({r:E,i:M,t:F1[M],s:-1e3,x:0,h:0,ph:M*2.1,on:!1})}}var de={x:0,y:0,keys:new Set,jump:null,grab:null,style:null},ln=null,Mo=oe("#pad"),km=oe("#knob"),Ai={jump:oe("#jump"),grab:oe("#grab"),style:oe("#style")},fr=oe("#wheel"),jl=-1e9,Ua=i=>{if(!!de.lock!==i){de.lock=i,Ai.style.classList.toggle("lock",i);try{i&&navigator.vibrate&&navigator.vibrate(18)}catch{}}};function Om(){if(p.state=="air")return;let i=performance.now();if(de.lock){Ua(!1),jl=-1e9;return}i-jl<420?(Ua(!0),jl=-1e9):jl=i}var bm=(i,e)=>{let t=i.offsetWidth/2+12,n=i.offsetLeft+i.offsetWidth/2,s=i.offsetTop+i.offsetHeight/2;return Math.hypot(e.x-n,e.y-s)<t};function Bm(i){Rs!==i&&(Rs=i,ji.classList.toggle("keys",!i),zm())}function zm(){oe("#maph").textContent=dr("Drag to look around, pinch to zoom","Drag or use the arrow keys, scroll to zoom, Enter to drop in"),oe("#tip").textContent=dr("Turn your phone sideways","Arrow keys to steer, Space to jump")}ji.classList.toggle("keys",!Rs);zm();addEventListener("pointerdown",i=>{if(i.pointerType=="touch")Bm(!0);else if(!Rs&&O.mode=="ride")return},!0);addEventListener("click",i=>{i.detail&&document.activeElement&&document.activeElement.blur&&document.activeElement.blur()});var Sm=0;addEventListener("mousemove",()=>{ji.classList.remove("idle"),clearTimeout(Sm),Sm=setTimeout(()=>{O.mode=="ride"&&!Rs&&ji.classList.add("idle")},1600)});addEventListener("pointerdown",i=>{if(O.mode!="ride"||i.target.closest("button,a")||!Rs&&i.pointerType!="touch")return;Pt.init(),i.preventDefault();let e=oh(i);if(e.x<Da*.45&&!ln){ln={id:i.pointerId,x:e.x,y:e.y,vx:0,vy:0},Mo.style.left=e.x+"px",Mo.style.top=e.y+"px",Mo.classList.add("on");return}let t=!de.grab&&bm(Ai.grab,e)?"grab":!de.style&&bm(Ai.style,e)?"style":de.jump?null:"jump";t&&(t=="style"&&Om(),de[t]={id:i.pointerId,x:e.x,y:e.y,dx:0,dy:0},Ai[t].classList.add("on"),t!="jump"&&w1(t))},{passive:!1});addEventListener("pointermove",i=>{let e=oh(i);if(ln&&i.pointerId==ln.id){let t=e.x-ln.x,n=e.y-ln.y,s=Math.hypot(t,n),r=52;s>r&&(s>r*1.5&&(ln.x+=t*(1-r*1.5/s),ln.y+=n*(1-r*1.5/s)),t*=r/s,n*=r/s),km.style.transform=`translate(${t}px,${n}px)`;let o=a=>Math.sign(a)*Math.max(0,Math.abs(a)/r-.1)/.9;ln.vx=o(t),ln.vy=o(n)}for(let t of["jump","grab","style"])de[t]&&i.pointerId==de[t].id&&(de[t].dx=e.x-de[t].x,de[t].dy=e.y-de[t].y,t!="jump"&&Gm(t))});var Hm=i=>{ln&&i.pointerId==ln.id&&(ln=null,km.style.transform="",Mo.classList.remove("on"),Mo.style.left=Mo.style.top="");for(let e of["jump","grab","style"])de[e]&&i.pointerId==de[e].id&&(de[e]=null,Ai[e].classList.remove("on"),e!="jump"&&(fr.hidden=!0,oe("#hud").classList.remove("pick")))};addEventListener("pointerup",Hm);addEventListener("pointercancel",Hm);addEventListener("keydown",i=>{if(!(i.target.closest&&i.target.closest("button")&&(i.code=="Space"||i.code=="Enter"))&&!(i.ctrlKey||i.metaKey||i.altKey)){if(/^(Arrow|Key|Digit|Space|Shift)/.test(i.code)&&Bm(!1),!i.repeat&&T1(i)){i.preventDefault();return}/^Shift/.test(i.code)&&!i.repeat&&O.mode=="ride"&&Om(),de.keys.add(i.code),/Arrow|Space/.test(i.code)&&O.mode=="ride"&&i.preventDefault(),i.code=="Escape"&&(O.mode=="ride"||O.mode=="pause")&&oe("#book").hidden&&za(O.mode=="ride"),i.code=="KeyR"&&O.mode=="ride"&&Oa(O.run),i.code=="KeyT"&&O.mode=="ride"&&oe("#view").click()}});addEventListener("keyup",i=>de.keys.delete(i.code));addEventListener("blur",()=>de.keys.clear());document.addEventListener("contextmenu",i=>i.preventDefault());var Vm=i=>i.replace("Screamin' seaman","Screamin\u2019 seaman");function w1(i){if(p.state!="air"&&i=="style")return;let e=i=="grab"?Ea:Aa,t=Ai[i],n=t.offsetLeft+t.offsetWidth/2,s=t.offsetTop+t.offsetHeight/2;fr.style.left=n+"px",fr.style.top=s+"px",fr.innerHTML='<div id="wn"></div>'+e.map((r,o)=>{let a=o*Math.PI/4,c=82;return`<i data-i="${o}" style="left:${(Math.cos(a)*c*1.22).toFixed(0)}px;top:${(Math.sin(a)*c).toFixed(0)}px">${r.replace("Backscratcher","Back-<br>scratcher").replace(" ","<br>")}</i>`}).join(""),fr.hidden=!1,oe("#hud").classList.add("pick"),Gm(i)}function Gm(i){if(fr.hidden)return;let e=de[i],t=Bd(i),n=Math.hypot(e.dx,e.dy)>74,s=i=="grab"?n?Bl:Ea:n?Td:Aa;fr.querySelectorAll("i").forEach((r,o)=>{let a=s[o].replace("Backscratcher","Back-<br>scratcher").replace(" ","<br>");r.dataset.s!=a&&(r.dataset.s=a,r.innerHTML=a),r.className=s[o]==t?"on":""})}var Bd=i=>{let e=de[i];return i=="grab"?Ed(e.dx,e.dy,Sd,Ea,Bl):Ed(e.dx,e.dy,wd,Aa,Td)},wm={KeyJ:"Mute",KeyK:"Safety",KeyL:"Tail",KeyI:"Japan",KeyU:"Nose",KeyO:"Critical",KeyP:"Blunt",KeyH:"Stalefish",KeyY:"High safety",Digit1:"Truckdriver",Digit2:"Roast beef",Digit3:"Double tail",Digit4:"Seatbelt",Digit5:"Double Japan",Digit6:"Octograb",Digit7:"Double nose",Digit8:"Buick",KeyZ:"Spread eagle",KeyX:"Daffy",KeyC:"Backscratcher",KeyV:"Twister",KeyB:"Shifty",KeyN:"Iron cross",KeyM:"Cossack",Comma:"Screamin' seaman",Period:"Mule kick",Slash:"Zudnik",Quote:"Kosak"};function T1(i){let e=i.code,t=e=="Enter"||e=="NumpadEnter",n=s=>(oe(s).click(),!0);if(e=="KeyF"&&!oe("#full").hidden)return n("#full");if(!oe("#book").hidden)return e=="Escape"?n("#bookx"):!1;if(O.mode=="menu"){let s=e=="ArrowDown"||e=="KeyS"?1:e=="ArrowUp"||e=="KeyW"?-1:0;if(s)return vr=(vr+s+Qi.length)%Qi.length,oe("#runs").querySelectorAll(".card").forEach((r,o)=>r.setAttribute("aria-pressed",o==vr)),!0;if(t)return n("#drop");if(e=="KeyM")return n("#mapb")}else if(O.mode=="map"){if(t)return n("#mapgo");if(e=="Escape")return n("#mapx")}else if(O.mode=="over"){if(t)return n("#again");if(e=="Escape")return n("#home")}else if(O.mode=="pause"){if(t)return n("#resume")}else if(O.mode=="replay"){if(t||e=="Escape")return n("#rpx")}else if(O.mode=="ride"&&t&&!oe("#rply").hidden)return n("#rply");return!1}function E1(){let i=n=>de.keys.has(n)?1:0,e=i("ArrowRight")+i("KeyD")-i("ArrowLeft")-i("KeyA"),t=i("ArrowDown")+i("KeyS")-i("ArrowUp")-i("KeyW");if(de.x=fe(e||ln&&ln.vx||0,-1,1),de.y=fe(t||ln&&ln.vy||0,-1,1),de.hold=!!de.jump||!!i("Space"),de.but=!!de.style||!!i("ShiftLeft")||!!i("ShiftRight")||!!de.lock,de.but&&p.state=="ground"&&!Qe.seenB&&(Qe.seenB=1,Ci(),Ts.unshift([dr("Tap Butter twice to lock it, then your thumb is free to jump.","Tap Shift twice to lock a butter, then load your jump with Space."),O.t])),de.pose=null,de.grab)de.pose=Bd("grab");else if(de.style)de.pose=Bd("style");else for(let n in wm)de.keys.has(n)&&(de.pose=wm[n])}var En=9.81,Fe=tt(),sn=tt(),Ht=tt(),Zi=tt(),Ps=new Tt,Fa=new Tt,zd=new Be,An=tt(),ns=(i,e,t)=>{let n=an(i,-e);return t.set(-mr.x,1,mr.s).normalize(),n},$d=(i,e)=>e.set(Math.sin(i),0,-Math.cos(i));function Ls(i,e,t){let n=$d(i,Ht).addScaledVector(e,-Ht.dot(e)).normalize(),s=sn.crossVectors(n,e).normalize();return zd.makeBasis(s,e,Fe.copy(n).negate()),t.setFromRotationMatrix(zd)}function Oa(i){Ua(!1),O.run=i,O.mode="ride",Object.assign(O,{t:0,score:0,combo:0,comboT:0,top:0,bigAir:0,bigDist:0,best:null,near:0,tricks:0,crash:0,done:!1,free:!1,rail:0,slow:1,learn:[],gmax:1,bc:null,bcs:null,link:0,linkT:-9}),ot.c=0,ot.ev.length=0,pn.next=Math.min(pn.next,6+Math.random()*5),oe("#rply").hidden=!0,p.pos.set(i.x,Ji(i.x,i.s),-i.s),p.vel.set(0,0,-3),Object.assign(p,{stam:1,stamT:0,ed:0,ev:0,fx:0,fp:0,rb:1,unw:0,plant:null,sk:.1,skv:0,gn:1,gf:1,gk:0,gkT:0,off:0,latG:0,over:0,slip:0,head:0,state:"ground",airT:0,charge:0,edge:0,yawv:0,air:null,rail:null,vis:0,sw:0,swT:0,revert:0,cx:0,cv:0,wob:0,un:0,but:null,dust:0,br:0,tk:0,press:0,rec:0}),p.L.set(0,0,0),ns(p.pos.x,p.pos.z,p.up),p.n.copy(p.up),Ls(0,p.up,p.q),Ve.rag=null,_r.cut(),ti&&(ti.c=null),p.rp.copy(p.pos),p.p0.copy(p.pos),p.rq.copy(p.q),p.q0.copy(p.q),Cs.forEach(e=>e.s=-1e3),La.clear(),i.id=="free"&&(p.ct=0,qm(),p.vel.set(0,0,-3)),ie.init=!0,pi("hud"),oe("#trick").className="",oe("#run").textContent=i.n,t0(!0),Ts.length=0,Qe.seen2<2&&(Qe.seen2++,Ci(),[[dr("Left thumb steers. Push up to tuck, pull down to brake.","Left and right to steer, up to tuck, down to brake."),1],[dr("Hold Jump to load up, let go to pop.","Hold Space to load up, let go to pop."),6.2],[dr("In the air, the left thumb spins and flips. Let go to open up and land.","In the air, the arrows spin and flip. Let go to open up and land."),11.4],[dr("Hold Grab and slide your thumb to pick one.","Hold J, K, L or I for a grab. The rest are listed when you pause."),16.6]].forEach(e=>Ts.push(e)))}var Ts=[];function Ds(i,e="",t=""){let n=oe("#trick");n.className="",n.offsetWidth,n.innerHTML="";let s=document.createElement("b"),r=document.createElement("span");s.textContent=i,r.textContent=e,n.append(s,r),n.className="on "+t}function To(i,e,t){O.combo=Math.min(8,O.comboT>0?O.combo+1:1),O.comboT=6;let n=Math.round(i*(1+(O.combo-1)*.25));return O.score+=n,(!O.best||n>O.best.v)&&(O.best={v:n,n:e}),t||O.tricks++,n}function pr(i){let e=!1;for(let t of i)Qe.book[t]||(Qe.book[t]=1,e=!0,O.learn.push(t));e&&Ci()}function Wm(i,e){let t=[...e.g];e.S>=180&&!e.inv&&t.push(e.S>=1260?"1260+":""+e.S);let n=e.n;/backflip/i.test(n)&&t.push(/Double|double/.test(n)?"Double backflip":"Backflip");for(let s of["Frontflip","Underflip","Rodeo","Misty","Cork","Bio","Lincoln loop","Flatspin"])n.toLowerCase().includes(s.toLowerCase())&&t.push(s);pr(t)}function lh(i){Ua(!1),p.un=0,p.state="air",p.airT=0,p.vel.addScaledVector(p.n,i);let e=Fe.set(p.vel.x,0,p.vel.z);e.lengthSq()<.01&&$d(p.head,e),e.normalize(),p.air={spin:p.but?p.but.a:0,flip:0,roll:0,grabs:{},from:p.pos.clone(),ax:tt(-e.z,0,e.x),dir:e.clone(),sw:p.sw,lock:de.hold,tl:9,maxh:0,pt:0,rail:null,pop:i,bt:!!p.but,but:p.but&&Math.abs(p.but.a)>.6?p.but.n:null},p.but=null;let t=p.yawv||0;p.L.set(0,1,0).applyQuaternion(p.q).multiplyScalar(-(t*.9+de.x*2.4)*1.45),Math.abs(de.y)>.3&&p.L.addScaledVector(p.air.ax,de.y*7*1.5),_r.cut(),p.cv-=i*.5}var A1={side:"Landed sideways",tree:"Hugged a tree",rock:"Found a rock",wall:"That was solid",rider:"Took out a skier",edge:"Caught an edge",back:"Backseat slam",front:"Over the front",over:"Over-rotated",under:"Under-rotated",flat:"Landed too deep",legs:"Legs gave out"},xr=()=>$t(.46,.04,p.stam??1);function Xm(i,e=1.1){i<=0||(p.stam=Math.max(0,p.stam-i),p.stamT=Math.max(p.stamT,e),p.stam<.34&&!Qe.seenS&&(Qe.seenS=1,Ci(),Ts.unshift(["Hard hits tire his legs: weaker jumps, less grip. Ride easy and they come back.",O.t])))}function R1(i){let e=p.state=="ground"&&p.gf||1;p.gT=e>2.2?(p.gT||0)+i:Math.max(0,(p.gT||0)-i*2),p.state=="ground"&&e>2.2&&p.gT>.55?Xm((e-1.9)*.2*i,.5):(p.stamT-=i)<=0&&(p.state=="ground"||p.state=="rail")&&(p.stam=Math.min(1,p.stam+i*(p.state=="ground"?.15-.05*(p.tk||0):.06)))}function bo(i){if(p.state=="crash")return;let e=p.vel.length(),t=i=="tree"||i=="rock"||i=="wall",n=e>12.5||t;ph(0),Ve.root.updateMatrixWorld(!0);let s=tt(0,0,0);p.air&&s.copy(p.w||tt()).multiplyScalar(.8);let r={edge:.74,side:.78,over:.74,under:.74,front:.55,legs:.42,flat:.3,back:-.22}[i]||0;if(t&&s.addScaledVector(Fe.set(-p.vel.z,0,p.vel.x).normalize().negate(),2.5+e*.12),(i=="back"||i=="flat")&&s.addScaledVector(Fe.set(-p.vel.z,0,p.vel.x).normalize(),1.2),p.state="crash",p.ct=0,p.still=0,p.up0=0,p.bt=0,p.rail=null,p.air=null,p.but=null,O.crash++,O.combo=0,O.comboT=0,t&&(p.vel.multiplyScalar(i=="rock"?.45:.16),p.vel.y+=1.5),Ua(!1),Ve.ragStart(p.vel,s,p.pos.clone().addScaledVector(p.up,.9),n,r,p.up),r>.5)for(let o=0;o<60;o++){let a=sn.set(Math.random()-.5,0,Math.random()-.5);Wt.emit(p.pos.x+a.x*1.6,p.pos.y+.05,p.pos.z+a.z*1.6,p.vel.x*(.25+Math.random()*.5)+a.x*5,1.2+Math.random()*4.2,p.vel.z*(.25+Math.random()*.5)+a.z*5,.6+Math.random(),Math.random()<.5?.012+Math.random()*.02:.14+Math.random()*.24)}if(Pt.thump(1),t&&Pt.clank(),Wt.puff(p.pos,p.vel,70,5,1.3),t&&i=="tree")for(let o=0;o<60;o++)Wt.emit(p.pos.x+Math.random()*3-1.5,p.pos.y+2+Math.random()*4,p.pos.z+Math.random()*3-1.5,Math.random()-.5,-1,Math.random()-.5,1.6,.08+Math.random()*.2);Ds(A1[i]||"Yard sale",e>16?"Yard sale":"Combo lost","bad"),ie.shake=1,Ym();try{navigator.vibrate&&navigator.vibrate(80)}catch{}_r.cut()}function qm(){Ve.rag=null,p.state="ground";let i=p.pos.x,e=-p.pos.z+1;for(let t=0;t<30;t++){let n=!1;mn.around(i,e,(s,r,o)=>{Math.hypot(r-i,(o-e)*(o>e?.35:1))<2.4&&(n=!0)});for(let s of Ri.obst)Math.hypot(s.x-i,(s.s-e)*(s.s>e?.3:1))<s.r+1.6&&(n=!0);if(!n)break;i+=(t&1?1:-1)*(t+1)*1.1}p.pos.set(i,an(i,e),-e),p.head=0,p.vel.set(0,0,-3),p.rp.copy(p.pos),p.p0.copy(p.pos),Object.assign(p,{stam:Math.max(p.stam??1,.5),stamT:.6,ed:0,ev:0,fx:0,fp:0,rb:1,plant:null,gn:1,sw:0,edge:0,yawv:0,cx:.3,cv:0,wob:.3,charge:0,revert:0,airT:0}),p.L.set(0,0,0),ns(p.pos.x,p.pos.z,p.n),p.up.copy(p.n),Ls(0,p.up,p.q),ie.init=!0,setTimeout(()=>oe("#fade").classList.remove("on"),60)}function C1(i){let e=p.air,t=p.vel,n=-t.dot(p.n),s=An.copy(p.n).applyQuaternion(Ps.copy(p.q).invert()),r=-Math.asin(fe(s.z,-1,1)),o=Math.asin(fe(s.x,-1,1)),a=s.y,c=tt(0,0,-1).applyQuaternion(p.q);c.addScaledVector(p.n,-c.dot(p.n));let l=Math.atan2(c.x,-c.z),h=Math.atan2(t.x,-t.z),u=Math.hypot(t.x,t.z),d=As(l-h),f=Math.abs(d)>Math.PI/2;f&&(d=As(d+Math.PI));let m=Math.abs(d),v=Math.hypot(p.pos.x-e.from.x,p.pos.z-e.from.z),x=p.airT;p.pos.y=i;let g=1-ts(p.pos.x,-p.pos.z),w=n-g*3.6,S=1+n*n/(2*En*(1.3+g*.6)),M=p.stam,E=1+fe(m*.7+Math.abs(r)*.6+Math.abs(o)*.5,0,.8),R=x>.3?fe((S-3.8)/20,0,.9)*E:0,L=xr();if(x>.45){let X=a<.45?r>.5?"back":r<-.5?"front":"edge":m>_t(1.12,.74,$t(5,15,u))&&u>4.5?Math.abs(e.spin)>1.9?e.spin*d>0?"over":"under":"side":Math.abs(o)>.8&&u>7?"edge":R>=M&&M<.34&&S>5?"legs":w>18.5-L*4?"flat":w>14.5-L*3&&(Math.abs(r)>.3||m>.5)?r>0?"back":"front":null;if(X){p.air.w=1,bo(X);return}}t.addScaledVector(p.n,n),p.state="ground",p.sw=f?1:0,p.swT=0,p.head=l,p.yawv=fe(-Fe.set(0,1,0).applyQuaternion(p.q).dot(p.L)/1.9,-3,3)*(x>.4?.35:0),p.up.set(0,1,0).applyQuaternion(p.q).lerp(p.n,.35).normalize(),p.L.set(0,0,0);let D=1+n*n/(2*En*(1.3+g*.6));Xm(R,1.3),p.gf=1.5,p.gk=D,p.gkT=1.6,O.gmax=Math.max(O.gmax||1,D),p.ed=0,p.ev=0,p.unw=0,p.sk=.05,p.skv=fe(n*.1,0,1.2),p.cv+=fe(n,0,20)*.44,Pt.thump(fe(n/16,.05,1));let _=fe(n/14,0,1);n>2.5&&Wt.puff(p.pos,t,fe(n*(4+g*5),8,95)|0,fe(n*.34,1.2,5),.7+g*.7),ti.blob(p.pos.x,p.pos.z,.35+_*.35,.35+.6*g*_),ie.shake=Math.max(ie.shake,fe(n/17,0,.95)),ie.kick.v-=fe(n,0,16)*.062,ie.y.v-=fe(n,0,14)*.1,p.dust=Math.min(1,p.dust+g*_*.5);let y=1-(m/1*.55+Math.abs(r)/.9*.38+Math.abs(o)/.8*.25+Math.max(0,w-10)/9*.42),A="";if(x>.5&&y<.62&&(p.wob=fe(1.1-y,.3,1),r>.28?(A="Backseat",p.rec=-.9):Math.abs(o)>.28?(A="Hand drag",p.rec=.2):m>.38?A=e.spin*d>0?"Over-rotated":"Under-rotated":r<-.28?(A="Over the front",p.rec=.8):A="Heavy",t.multiplyScalar(1-(.62-y)*.35)),e.rail){P1(e.rail,e);return}if(x<.55)return;O.bigAir=Math.max(O.bigAir,x),O.bigDist=Math.max(O.bigDist,v);let P=Ad(e),N=A||(y>.8?"Stomped":"Clean"),z=P.pts+(x>.9?x*90+Math.max(0,v-12)*8:0);if(P.n&&(z*=y>.8?1.3:A?.6:1.1),P.n){let X=To(z,P.n);Ds(P.n,`${X.toLocaleString()}   ${N}   ${v.toFixed(0)} m   ${D.toFixed(1)} G`,A?"":"good"),I1(X,P.n),Pt.chime(A?1:P.inv+P.S/360+1|0),Wm(e,P)}else if(x>1){let X=To(z,`${v.toFixed(0)} m air`,!0);Ds(`${v.toFixed(0)} m air`,`${X.toLocaleString()}   ${N}   ${x.toFixed(1)} s   ${D.toFixed(1)} G`,"")}}function I1(i,e){(!O.bc||i>O.bc.v)&&(O.bc={v:i,n:e,at:ot.t+1.1}),Ym()}function Ym(){p.off=5,oe("#rply").hidden=!1}function P1(i,e){let t=mm(i,e.spin),n=(200+i.len*28)*(i.t=="rainbow"||i.t=="log"?1.5:1)*(Math.abs(Math.sin(i.yaw0))>.7?1.4:1)+t.pts,s=t.n+(i.t=="rail"?"":" "+i.t),r=To(n,s);Ds(s,`${r.toLocaleString()}   ${i.len.toFixed(0)} m slide`,"good"),Pt.chime(2+i.swaps.length),O.rail++;let o=[];for(let a of["50-50","Boardslide","Lipslide","Nose press","Tail press","K-Fed","Britney"])t.n.toLowerCase().includes(a.toLowerCase())&&o.push(a);/ on /.test(t.n)&&o.push("270 on"),/ out/.test(t.n)&&o.push("270 out"),/pretzel/.test(t.n)&&o.push("Pretzel"),i.swaps.some(a=>a>0)&&o.push("Front swap"),i.swaps.some(a=>a<0)&&o.push("Blind swap"),pr(o)}var Km=(i,e)=>{let t=fe((e-i.s)/i.L,0,1)*12,n=Math.min(11,t|0);return _t(i.pts[n][1],i.pts[n+1][1],t-n)};function Tm(i){let e=null,t=1e9,n=-p.pos.z,s=p.vel;if(s.z>-3)return;for(let l of Ri.rails){let h=l.s-n;if(h<-l.L*.45||h>20)continue;let u=l.x-p.pos.x,d=p.state=="air"?3.2:3.8;if(Math.abs(u)>d||de.x*u<0&&Math.abs(de.x)>.65)continue;let f=Math.abs(u)+Math.max(0,h)*.12;f<t&&(t=f,e=l)}if(O.near_rail=e,!e)return;let r=Math.max(.6,e.s-n),o=e.x-p.pos.x,a=r/Math.max(4,-s.z),c=fe(o/Math.max(.12,a),-9,9);s.x+=(c-s.x)*gt(p.state=="air"?3.2:6.5,i),p.state=="ground"&&Math.abs(As(p.head))<.9&&(p.head+=(Math.atan2(s.x,-s.z)-p.head)*gt(5,i))}function Em(){let i=p.pos.x,e=-p.pos.z,t=p.vel;if(t.z>-2.5)return!1;for(let n of Ri.rails){if(Math.abs(i-n.x)>1.6||e<n.s-1.9||e>n.s+n.L-1)continue;let s=p.pos.y-Km(n,e);if(p.state=="ground"?e<n.s+2.2&&s>-1.1:s<.55&&s>-1.1&&t.y<3.2&&e>n.s-1.1){let r=p.air,o=0;if(r&&p.airT>.45){let l=Ad(r);if(o=r.spin,l.g.length||l.inv||l.S>=360){let h=To(l.pts*.9,l.n);Ds(l.n+" to rail",h.toLocaleString(),"good"),Wm(r,l)}}let a=tt(0,0,-1).applyQuaternion(p.q),c=Math.atan2(a.x,-a.z);return p.state="rail",p.rail={r:n,t:n.t,u:Math.max(n.s-.2,e),v:Math.max(6.5,Math.hypot(t.x,t.z)),yaw:c,yaw0:Math.round(c/(Math.PI/2))*Math.PI/2,on:o,blind:o*Math.sin(c)>0,sw:p.sw,len:0,swaps:[],hop:0,press:0,pt:0,lock:de.hold,tm:0},p.air=null,p.L.set(0,0,0),t.x=0,p.cv+=1.6,Pt.thump(.14),Pt.clank(),_r.cut(),!0}}return!1}function L1(i){let e=p.rail,t=e.r,n=p.pos,s=p.vel,r=fe((e.u-t.s)/t.L,0,1)*12,o=Math.min(11,r|0),a=t.pts[o],c=t.pts[o+1],l=(a[1]-c[1])/(c[0]-a[0]),h=1/Math.hypot(1,l),u=Math.abs(Math.sin(e.yaw));e.tm+=i,e.v=Math.max(4.5,e.v+(En*l*h-.45-u*.5)*i),e.u+=e.v*h*i,e.len+=e.v*i,n.x+=(t.x-n.x)*gt(13,i),n.z=-e.u,e.hop=Math.max(0,e.hop-i);let d=e.hop>0?Math.sin(e.hop/.4*Math.PI)*.42:0;if(n.y=Km(t,e.u)+d,s.set(0,-l*h*e.v,-h*e.v),e.hop>0)e.yaw+=e.sd*Math.PI*i/.4;else{Math.abs(de.x)>.25&&(e.yaw+=de.x*3.6*i,e.yaw=fe(e.yaw,e.base-1.7||-9,e.base+1.7||9));let f=Math.round(e.yaw/(Math.PI/2))*Math.PI/2;Math.abs(de.x)<.25&&(e.yaw+=(f-e.yaw)*gt(9,i)),Math.abs(Math.sin(e.yaw))>.85&&e.tm>.12&&(e.yaw0=f)}if(Math.abs(de.y)>.55&&(e.pt+=i,e.pt>.35&&(e.press=de.y)),p.press=_t(p.press||0,Math.abs(de.y)>.55?-de.y:0,gt(7,i)),p.head=e.yaw,p.n.set(0,h,-l*h),p.up.lerp(p.n,gt(14,i)).normalize(),Ls(p.head,p.up,p.q),de.hold)e.lock||(p.charge=Math.min(1,p.charge+i*2.2));else{if(!e.lock&&p.charge>.02)if(Math.abs(de.x)>.35&&e.u<t.s+t.L-2.2&&e.hop<=0){e.sd=Math.sign(de.x);let m=Math.sin(e.yaw);e.swaps.push(Math.abs(m)>.6?e.sd*m<0?1:-1:1),e.hop=.4,p.cv-=2,Pt.clank(),p.charge=0}else{Am(2.7+p.charge*2.3);return}e.lock=!1,p.charge=0}if(e.u>=t.s+t.L){Am(1);return}Math.random()<.4&&Wt.emit(n.x,n.y,n.z,Math.random()*2-1,.8,s.z*.7,.3,.02)}function Am(i){let e=p.rail;if(p.rail=null,p.charge=0,p.press=0,p.sw=Math.cos(p.head)<-.3?1:0,p.n.set(0,1,0),p.yawv=0,lh(i),p.air.rail=e,Math.abs(Math.sin(p.head))>.7&&Math.abs(de.x)<.2){let t=p.head,n=Math.cos(t)>=0?0:Math.PI;p.L.copy(Fe.set(0,1,0)).multiplyScalar(-As(Math.round((t-Math.sign(Math.sin(t))*.8)/Math.PI)*Math.PI-t)*3.2)}}function D1(i){let e=p.pos,t=p.vel;if(E1(),p.state=="crash"){p.ct+=i;let r=Ve.ragStep(i,an,mr),o=Ve.rag.N,a=o.hips;e.copy(a.p),e.y=Math.max(an(e.x,-e.z),a.p.y-.13),t.copy(a.v),Ve.rag.hit>3&&(Pt.thump(fe(Ve.rag.hit/16,.1,.8)),Wt.puff(e,t,fe(Ve.rag.hit*3,6,40)|0,3,1),ie.shake=Math.max(ie.shake,fe(Ve.rag.hit/20,0,.6)),p.dust=Math.min(1,p.dust+.22)),r>2&&Math.random()<r*.05&&Wt.puff(e,t,2,2.2,.8);for(let c of["hips","shL","shR","knL","knR"]){let l=o[c];l.p.y-an(l.p.x,-l.p.z)<.16?(l.tp&&ti.line(l.tp,l.p,.17,.5),(l.tp||(l.tp=tt())).copy(l.p)):l.tp=null}r<1.1&&(p.still+=i),de.hold||(p.up0=1),(p.still>.55||p.ct>6||p.ct>1.1&&de.hold&&p.up0)&&!p.fading&&(p.fading=.28,oe("#fade").classList.add("on")),p.fading&&(p.fading-=i,p.fading<=0&&(p.fading=0,qm()));return}let n=t.length();O.top=Math.max(O.top,n),R1(i),p.state=="ground"&&(p.wob=Math.max(p.wob,xr()*.15));let s=p.ld||0;if(p.cv+=(-92*p.cx-12.5*p.cv+s*13)*i,p.cx=fe(p.cx+p.cv*i,-.35,1),p.wob*=Math.exp(-1.9*i),p.rec=(p.rec||0)*Math.exp(-2.4*i),p.state=="rail"){p.ld=0,L1(i);return}if(p.state=="ground"&&Tm(i),p.state=="ground"){let r=de.but&&n>2,o=r?0:fe(-de.y,0,1),a=r?0:fe(de.y,0,1),c=ts(e.x,-e.z),l=1-c;t.y-=En*i;let h=t.dot(p.n);h<0&&t.addScaledVector(p.n,-h);let u=$d(p.head,Ht).addScaledVector(p.n,-Ht.dot(p.n)).normalize().clone(),d=sn.crossVectors(u,p.n).normalize().clone(),f=t.dot(u),m=t.dot(d),v=f<0?-1:1,x=xr(),g=fe(.55+.45*(p.gn||1),.5,1.45),w=En*(c*2.1+l*1.5)*g*(1-.18*x),S=Math.abs(p.ed),M=Math.abs(p.slip||0),E=0,R=0;if(r)p.but||(p.but={a:0,n:de.y<=.1?"Nose":"Tail"}),Math.abs(de.y)>.3&&(p.but.n=de.y<0?"Nose":"Tail"),p.yawv+=(de.x*4.6-p.yawv)*gt(4.5,i),p.but.a+=p.yawv*i,p.press=_t(p.press||0,p.but.n=="Nose"?1:-1,gt(7,i)),p.ed*=Math.exp(-8*i),p.ev=0,p.fx=p.fp=0;else{if(p.press=(p.press||0)*Math.exp(-8*i),p.but){let Te=Math.floor((Math.abs(p.but.a)*57.3+50)/180)*180;if(Te>=180){let le=To(Te*1.5+80,p.but.n+" butter "+Te);Ds(p.but.n+" butter "+Te,le.toLocaleString(),"good"),pr([p.but.n+" butter"]),Pt.chime(2)}p.sw=f<0?1:0,p.swT=0,p.but=null;let re=Math.atan2(Math.abs(m),Math.abs(f)+.01);if(n>8&&re>1){bo("edge");return}n>6&&re>.55&&(p.wob=Math.max(p.wob,.75),t.multiplyScalar(.93))}let $=de.x*_t(.5,1.12,$t(3,17,n))*(1-o*.4)*(1-a*.45),be=$*p.ed<-.004,pe=_t(6.6,8.6,c)*(1-.12*$t(18,32,n))+(p.unw||0)*7+(be?2:0)-x*2.2;p.ev+=(pe*pe*($-p.ed)-2*.84*pe*p.ev)*i,p.ed=fe(p.ed+p.ev*i,-1.25,1.25);let Pe=_t(12,14.5,c),it=$t(.03,.28,S)/(Pe*Math.max(.36,Math.cos(S*.97))),C=w/Math.max(3,n),ce=n*it;R=fe(ce/Math.max(.05,C)-1,0,1),E=Math.sign(p.ed)*Math.min(ce,C)*(1+R*.2)+de.x*_t(1.75,.1,$t(3.5,13,n))*(1-o*.3),p.yawv+=(E-p.yawv)*gt(_t(6.5,11,c),i)}if(p.head+=p.yawv*i,p.sw&&!r&&(p.swT+=i,p.swT>3.2&&!p.charge&&Math.abs(de.x)<.4&&!p.revert&&(p.revert=1)),p.revert>0){let $=i*2.4;p.revert-=$,p.head+=$*Math.PI,p.revert<=0&&(p.revert=0,p.sw=0)}let L=Math.atan2(Math.abs(m),Math.abs(f)+.01);if(p.slip=L,!p.revert){let $=r?.1:1,be=w*i*1.1,pe=fe(m*(1-Math.exp(-_t(7.5,15,c)*i)),-be,be)*$,Pe=Math.max(0,f*f+m*m-(m-pe)*(m-pe));m-=pe,r||(f=v*_t(Math.abs(f),Math.sqrt(Pe),.92*(1-$t(.1,.6,L))))}let D=Math.abs(p.yawv*f)/En,_=1-$t(.07,.3,L);if(!r&&(p.fx+=(fe(D/1.75,0,1.1)*_*(1-a)-(p.fx||0))*gt(3.2,i),p.fp=Math.max((p.fp||0)*Math.exp(-1.5*i),p.fx),S>.42&&(p.rb=0),!p.rb&&S<.27&&p.ev*p.ed<0&&n>6)){p.rb=1;let $=p.fp,be=Math.sign(de.x)||-Math.sign(p.ed);if(p.plant={s:be,t:0,k:fe(.45+$*.6,0,1)},$>.24&&(p.cv-=$*3.6,p.unw=$,f+=v*$*$*1.5,O.link=(O.t-(O.linkT||-9)<3.4?O.link:0)+($>.42?1:0),O.linkT=O.t,$>.42&&pr(["Carved turn"]),O.link>=4&&O.link%4==0)){let pe=100+Math.min(4,O.link/4)*50;O.score+=pe,Ds("Linked carves",`${pe}   \xD7${O.link}`,"mini"),pr(["Linked carves"])}p.fp*=.25}{let $=!r&&!p.revert&&n>8.5&&Math.abs(m)>4.4&&L>.24&&p.ed*m>0&&S>.4?(Math.abs(m)-2.4)*S*(1.2-a*.7):0;if(p.bt=$?(p.bt||0)+i*$:Math.max(0,(p.bt||0)-i*4),$&&(p.wob=Math.max(p.wob,Math.min(.7,p.bt*2.2))),p.bt>.42){p.bt=0,bo("edge");return}}p.unw=(p.unw||0)*Math.exp(-5.5*i),p.plant&&(p.plant.t+=i)>.5&&(p.plant=null),p.latG=D,p.over=R;let y=r?.12:Math.min(1,L*1.1),A=.034+l*(.03+.1*fe(p.skv||0,-.2,.4))+y*.34+S*.01+a*(.62+.2*c),P=(_t(.0056,.0025,o)+l*.0011)*n*n+En*A*p.n.y,N=Math.hypot(f,m);if(N>.01){let $=Math.max(0,1-P*i/N);f*=$,m*=$}if(p.pole=0,Math.abs(f)<5&&a<.2&&!r){o>.3||p.n.y>.985?(f+=v*2.4*i,p.pole=1):f+=v*.9*i;let $=Math.atan2(p.n.x,-p.n.z);p.n.y<.995&&(p.head+=As($-p.head+(p.sw?Math.PI:0))*gt(1.4,i))}t.set(0,0,0).addScaledVector(u,f).addScaledVector(d,m),Math.abs(e.x)>430&&(t.x-=Math.sign(e.x)*(Math.abs(e.x)-430)*8*i);let z=p.yawv*f/En;p.edge+=(fe(Math.atan(z)*.6+p.ed*.42,-1.1,1.1)*(1-a)*(r?.2:1)-p.edge)*gt(15,i),p.br=a,p.tk=o,Math.abs(p.edge)>1&&n>13&&pr(["Hand drag"]),de.hold&&(p.charge=Math.min(1,p.charge+i*1.7));let X=Zi.copy(e).clone();e.addScaledVector(t,i);let K=t.length(),ee=p.n.clone(),G=ns(e.x,e.z,An);if(G-e.y>.95&&K>6){p.n.copy(An),e.y=G,bo("wall");return}if(!de.hold&&p.charge>0){let $=p.charge;p.charge=0,e.y=Math.max(e.y,G),lh((2+$*2.9)*(1-.36*xr())+(p.unw||0)*1.3),Pt.thump(.05);return}let ae=t.dot(An);if(p.gn=_t(p.gn??1,fe((-h-ae)/i/En,0,9),gt(20,i)),p.gf=_t(p.gf||1,Math.hypot(p.gn,p.latG||0),gt(9,i)),p.ld=(p.ld||0)+(fe(-ae/i/En,-1,6)+Math.max(0,1/Math.max(.35,Math.cos(p.edge))-1)*.9-(p.ld||0))*gt(22,i),e.y<=G+1e-5)e.y=G,p.n.copy(An);else if(e.y-G<.32&&(p.un=(p.un||0)*Math.exp(-7*i)+Math.max(0,ae))<1.05){e.y=G,p.n.copy(An);let $=t.length();t.addScaledVector(An,-ae),t.lengthSq()>1&&t.setLength($)}else{let $=p.charge;lh($?1+$*2:0),p.charge=0,$&&(p.air.lock=!0);return}if(p.up.lerp(p.n,gt(13,i)).normalize(),Ls(p.head,p.up,p.q),Em())return;let se=Ht.set(Math.cos(p.head),0,Math.sin(p.head)).clone(),Ie=Math.abs(p.edge),nt=.05+Math.min(.42,L*.55+a*.4),ft=_t(fe((p.sk||.15)/.17,.25,.98),.22+Ie*.62+a*.2,c);{let $=l*_t(.165,.085,$t(4,19,K))*(1+fe(p.gn-1,-.6,1.2)*.5);p.skv=(p.skv||0)+(($-(p.sk||0))*64-(p.skv||0)*6.2)*i,p.sk=fe((p.sk||0)+p.skv*i,0,.168),p.cv+=p.skv*l*i*9}for(let $ of[-1,1]){let be=tt(e.x+se.x*$*.14+u.x*.62*v,0,e.z+se.z*$*.14+u.z*.62*v),pe=$<0?"tL":"tR";p[pe]&&p[pe].distanceToSquared(be)>9e-4?(N1(p[pe],be,nt*2.1,ft),p[pe].copy(be)):p[pe]||(p[pe]=be)}if(!p.revert&&!r){let $=-.85*v;_r.add(Fe.copy(e).addScaledVector(u,$).addScaledVector(se,-.13),sn.copy(e).addScaledVector(u,$).addScaledVector(se,.13),se,.15+nt*.6,.75+.25*Ie)}let st=Math.min(1,K/15),et=($t(.2,1,Ie)*(.75+R*1.1)+$t(.1,.6,L)*1.5+a*1.6)*st*(.55+l*.75)*fe(p.gn,.3,1.8),q=(et*330+l*st*34)*i;q=(q|0)+(Math.random()<q%1?1:0);let J=L>.12?Math.sign(t.dot(se)):-Math.sign(p.edge);for(let $=0;$<q;$++){let be=Math.random()>et/(et+l*st*.22+.01),pe=be?.35+Math.random()*.5:(Math.random()-.68)*1.5,Pe=be?Math.random()<.5?-1:1:J||1,it=Math.random()<(be?.55:.4),C=be?1+Math.random()*1.8:2.2+Math.random()*5.8*Math.min(1.35,et+.15),ce=be?.7+Math.random()*1.5:.8+Math.random()*3.5*Math.min(1.25,et+.2);Wt.emit(e.x+u.x*pe*v+se.x*Pe*.17,e.y+.03,e.z+u.z*pe*v+se.z*Pe*.17,t.x*(be?.72:.55)+se.x*Pe*C,ce,t.z*(be?.72:.55)+se.z*Pe*C,it?.7+Math.random()*1.1:.4+Math.random()*.6,it?(.1+Math.random()*.26)*(.55+Math.min(1.2,et)*.55):.008+Math.random()*.018)}l*st>.5&&(p.dust=Math.min(.75,p.dust+i*.03)),p.dust*=Math.exp(-.035*i*(.3+c))}else{p.tL=p.tR=null;let r=p.air;if(p.airT+=i,p.ld=-1,t.y-=En*i,pn.at(e.x,e.z,At,Fe),Fe.sub(t),t.addScaledVector(Fe,.0021*Fe.length()*i*(p.Ix>9?1.25:1)),e.addScaledVector(t,i),de.hold||(r.lock=!1),Tm(i),r.pt-=i,r.pt<=0){r.pt=.06;let D=e.clone(),_=t.clone();r.tl=9;for(let y=0;y<5.5;y+=.06){_.y-=En*.06,D.addScaledVector(_,.06);let A=an(D.x,-D.z);if(D.y<=A){r.tl=y,r.ln=tt(-mr.x,1,mr.s).normalize(),(r.lp||(r.lp=tt())).copy(D);break}}}r.tl-=i;let o=de.pose&&(Ms[de.pose]?"g":"s");r.g=de.pose,o&&p.airT>.16&&(r.grabs[de.pose]=(r.grabs[de.pose]||0)+i);let a=Fe.set(0,1,0).applyQuaternion(p.q).clone(),c=de.hold&&!r.lock,l=Math.abs(de.x)>.12||Math.abs(de.y)>.3,h=!l,u=a.y<.3,d=o=="g"?1:o=="s"?-.6:l?.72:u&&r.tl<1.3?1:0,f=d>=0?_t(2.05,1.15,d):2.9,m=d>=0?_t(10.4,5.5,d):11.5;p.Iy+=(f-p.Iy)*gt(7,i),p.Ix+=(m-p.Ix)*gt(7,i);let v=gt(p.airT<.35?7.5:3.6,i),x=(D,_)=>{let y=p.L.dot(D);p.L.addScaledVector(D,(_-y)*v)},g=Math.abs(de.y)>.3,w=p.airT+(r.tl<8?r.tl:1)<.62&&r.pop<1.5&&!r.bt&&!r.rail&&Math.abs(r.spin)<.5,S=Math.abs(de.x)>.12&&!w;if(r.hop=w,S?c?(x(r.dir,de.x*7*3.9),r.rc=(r.rc||0)+i):(x(a,-de.x*1.45*6.5),r.sc=(r.sc||0)+i):p.L.addScaledVector(a,-p.L.dot(a)*(1-Math.exp(-(r.tl<.7?3.4:.5)*i))),g&&(x(r.ax,de.y*7*4.15),r.fc=1),!g&&!(c&&S)){let D=r.tl<6&&r.ln?r.ln:An.set(0,1,0),_=Math.acos(fe(a.dot(D),-1,1)),y=Zi.crossVectors(a,D),A=Ht.copy(p.L).addScaledVector(a,-p.L.dot(a)).divideScalar(p.Ix);y.lengthSq()<.02&&(y.copy(A),y.lengthSq()<.1&&y.copy(r.ax)),y.normalize();let P=A.dot(y),N=Math.abs(r.flip)+Math.abs(r.rc?r.roll:0),z=Math.max(.14,r.tl-.14),X=null;if(N<.7&&_<1||_<.75&&N>4.6||_<.12)X=y.clone().multiplyScalar(Math.min(_*4.5,6));else{let K=P<-.3,ee=K?6.2832-_:_;K&&ee/z>7.6&&(K=!1,ee=_),r.tl<ee/4.4+.34?X=y.clone().multiplyScalar((K?-1:1)*Math.min(ee/z,8.5)):A.length()<2.8&&A.length()>.2&&(X=A.clone().setLength(2.8))}X&&p.L.addScaledVector(X.sub(A),p.Ix*gt(r.tl<1.2?10:5,i))}r.tl<.26&&p.L.multiplyScalar(Math.exp(-4*i));let M=p.L.dot(a),E=p.L.clone().addScaledVector(a,-M).divideScalar(p.Ix).addScaledVector(a,M/p.Iy);p.w=E;let R=E.length();if(R>1e-4&&(Ps.setFromAxisAngle(Fe.copy(E).divideScalar(R),R*i),p.q.premultiply(Ps).normalize()),r.spin-=E.dot(a)*i,r.flip+=E.dot(r.ax)*i,r.roll+=E.dot(r.dir)*i,p.airT>.22&&!u){let D=r.hop?7:h?r.tl<.8?4.6:.8:0;if(D){let _=r.tl<6&&r.ln?r.ln:p.up,y=Math.atan2(t.x,-t.z),A=Fe.set(0,0,-1).applyQuaternion(p.q),P=Math.atan2(A.x,-A.z),N=Math.abs(As(P-y)),z=N,X=Math.min(N,Math.PI-N);r.hop||(D*=1-.93*$t(.66,1.18,X)),(r.tl<.8||!Object.keys(r.grabs).length||h)&&(Ls(z>Math.PI/2?y+Math.PI:y,_,Fa),p.q.slerp(Fa,gt(D,i)))}}Math.abs(e.x)>450&&(t.x-=Math.sign(e.x)*12*i);let L=ns(e.x,e.z,p.n);if(r.maxh=Math.max(r.maxh,e.y-L),Em()||e.y<=L&&(C1(L),p.state=="crash"))return}U1()}var N1=(i,e,t,n)=>{ti.line(i,e,t,n),Wt.log&&ot.ev.push([ot.t,i.x,i.z,e.x,e.z,t,n])},La=new Map;function U1(){let i=p.pos,e=-i.z,t=p.vel.length();if(p.state=="crash")return;let n=null;mn.around(i.x,e,(s,r,o,a)=>{let c=Math.hypot(r-i.x,o-e),l=i.y-mn.y[s];if(!(l>8.6*a)){if(c<.4+.18*a&&l<7*a)t>5.5?n="tree":i.x+=(i.x-r)/c*.3;else if(c<2&&t>8.5&&l<6*a){let h=La.get(s);!h||O.t-h.t>4?La.set(s,{t:O.t,d:c,s:o}):h.d=Math.min(h.d,c)}}});for(let[s,r]of La){if(!r.done&&e>r.s+1.2){r.done=1,O.near++,pr(["Tree skim"]);let o=To(55+(2-r.d)*70,"Tree skim",!0);(O.near%2==1||O.combo>3)&&Ds("Tree skim",`${o}   \xD7${O.combo}`,"mini")}O.t-r.t>5&&La.delete(s)}for(let s of Ri.obst){if(Math.abs(s.s-e)>16)continue;let r=Math.hypot(s.x-i.x,s.s-e),o=i.y-Ji(s.x,s.s);r<s.r+.2&&o<s.h&&(t>5.5?n=s.rock?"rock":"wall":i.x+=(i.x-s.x)/(r||1)*.4)}for(let s of Cs)s.on&&Math.hypot(s.x-i.x,s.s-e)<.62&&i.y-s.y<1.6&&t>7&&(n="rider");n&&bo(n)}var F1=[{v:15.5,a:.95,l:46},{v:10.5,a:.62,l:15},{v:8,a:.8,l:30,up:1},{v:22,a:.2,l:95,tuck:.85},{v:15,a:.34,l:38,j:1},{v:0,rest:1},{v:12.5,a:.78,l:24},{v:15,a:.3,l:44,j:1}],Rm=(i,e,t)=>{let n=i.t,s=O.run,r=s.lane;i.s=n.rest?e+70+Math.random()*230:t?e+18+i.i*22+Math.random()*40:n.v>p.vel.length()+1&&Math.random()<.6?e-32:e+130+Math.random()*150,i.b=n.rest?(Math.random()<.5?-1:1)*(15+Math.random()*9):n.j?(Math.random()-.5)*2:(Math.random()-.5)*(r?34:64),i.free=!r,i.px=p.pos.x,i.h=0,i.vy=0,i.air=0,i.cr=0,i.sp=0,i.yaw=0,i.av=0,i.tL=i.tR=null,i.up=null,i.x=Hd(i,i.s),i.y=an(i.x,i.s),i.v=n.v*(.9+Math.random()*.2);for(let o=0;o<14;o++){let a=!1;if(mn.around(i.x,i.s,(c,l,h)=>{Math.hypot(l-i.x,h-i.s)<2.6&&(a=!0)}),!a)break;i.b+=(o&1?1:-1)*(o+1)*1.7,i.x=Hd(i,i.s)}},Hd=(i,e)=>{if(i.t.j&&!i.free){let t=null;for(let n of Ta().kick)Math.abs(n.x-O.run.lane(e))<34&&n.s>e-2&&n.s<e+150&&n.W>8&&(!t||n.s<t.s)&&(t=n);if(t)return t.x+i.b*.9}return fe((i.free?i.px:O.run.lane(e))+i.b,-400,400)};function k1(i){let e=-p.pos.z,t=Qe.gfx==2?4:8;for(let n of Cs){let s=n.r,r=n.t;if(n.i>=t){s.root.visible=n.on=!1;continue}if(n.s<-500?Rm(n,e,!0):(n.s<e-(r.rest?22:42)||n.s>e+340)&&Rm(n,e,!1),n.s>2350||n.s<40){s.root.visible=n.on=!1,n.s>2350&&e<2200&&(n.s=-400);continue}if(n.on=!0,r.rest)n.y=ns(n.x,-n.s,An),n.h=n.i&1?-1.2:1.2;else{let h=n.y,u=!n.air;if(u){n.ph+=n.v*i*6.283/r.l;let m=r.a*Math.sin(n.ph)+fe((Hd(n,n.s+18)-n.x)/(r.j?16:30),-.7,.7);if(mn.around(n.x+Math.sin(n.h)*8,n.s+8,(x,g,w)=>{let S=g-(n.x+Math.sin(n.h)*(w-n.s));w>n.s&&Math.abs(S)<2.3&&(m-=Math.sign(S||1)*(2.4-Math.abs(S))*.75)}),!r.j)for(let x of vd())n.s>x.s0-150&&n.s<x.s1&&n.x>x.x0-7&&n.x<x.x1+7&&(m+=(n.x<(x.x0+x.x1)/2?-1:1)*.9);for(let x of[p,...Cs]){if(x===n||x!==p&&!x.on)continue;let g=x===p?e:x.s,w=x===p?p.pos.x:x.x,S=g-n.s,M=w-n.x;(x===p?S<3&&S>-Math.max(24,(p.vel.length()-n.v)*3.2)&&Math.abs(M)<4.6||S>=0&&S<9&&Math.abs(M)<2.4:S>=0&&S<11&&Math.abs(M)<2.4)&&(m-=Math.sign(M||(n.i&1?1:-1))*.85)}let v=fe((fe(m,-1.25,1.25)-n.h)*2.6,-1.7,1.7);n.dh=_t(n.dh||0,v,gt(6,i)),n.h+=n.dh*i}else n.dh=0;let d=n.x;n.x+=Math.sin(n.h)*n.v*i,n.s+=Math.cos(n.h)*n.v*i;let f=ns(n.x,-n.s,An);if(u){let m=n.y+n.vy*i-4.9*i*i;if(m>f+.05&&n.vy>-14){n.air=1,n.y=m,n.at=0,n.vy-=En*i;let v=m,x=n.vy,g=0;for(;g<4&&(v+=x*.1,x-=.981,!(v<an(n.x+Math.sin(n.h)*n.v*g,n.s+Math.cos(n.h)*n.v*g)));g+=.1);n.T=Math.max(.2,g),n.tr=r.j&&g>.9?[0,360,-360,540,-540,720][Math.random()*(g>1.9?6:3)|0]*Math.PI/180:0,n.po=r.j&&g>.8?["Mute","Safety","Japan","Tail","Spread eagle",null][Math.random()*6|0]:null}else n.vy=i>0?_t(n.vy,(f-h)/i,gt(18,i)):0,n.y=f}else{n.at+=i,n.vy-=En*i,n.y+=n.vy*i;let m=fe(n.at/n.T,0,1);n.yaw=n.tr*m*m*(3-2*m),n.y<=f&&(n.y=f,n.cr=fe(-n.vy*.06,.15,.6),n.air=0,n.yaw=0,n.vy=0,n.tr=0,n.po=null)}}n.cr*=Math.exp(-2.6*i),n.up=(n.up||An.clone()).lerp(n.air?Fe.set(0,1,0).lerp(An,.5):An,gt(n.air?3:12,i)).normalize();let o=n.x-Ue.position.x,a=-n.s-Ue.position.z,c=Math.hypot(o,a),l=Fe.set(o,0,a).dot(Ue.getWorldDirection(sn));if(s.root.visible=c<190&&(c<9||l>-2),!s.root.visible){n.tL=n.tR=null;continue}if(s.near(c<26),Ls(n.h+n.yaw,n.up,s.root.quaternion),s.root.position.set(n.x,n.y,-n.s),n.wait=(n.wait||0)-1,n.dt=(n.dt||0)+i,c<55||n.wait<=0){n.wait=c<110?2:4;let h=n.air?0:fe(Math.atan((n.dh||0)*n.v/En)*1.05,-.95,.95),u=n.air?$t(.45,.1,n.T-n.at):0;s.update(n.dt,r.rest?{idle:1,crouch:.05,shift:Math.sin(At*.4+n.ph),twist:.12*Math.sin(At*.3+n.ph),pitch:.07,look:.6*Math.sin(At*.35+n.ph*2),ground:1}:{crouch:fe((r.up?.16:.3)+n.cr+Math.abs(h)*.12+(r.tuck||0)*.35,0,1),lean:h,twist:h*.12+fe(n.h*.4,-.4,.4),pitch:.28,tuck:n.air?0:r.tuck||0,look:fe(n.h*.4-h*.3,-.8,.8),ground:n.air?0:1,speed:n.v,air:n.air?.8:0,airT:n.at||0,near:u,spin:n.air?n.tr/n.T:0,pose:n.air&&u<.3&&n.at>.15?n.po:null},At+n.ph*9),n.dt=0}if(c<30&&!n.air&&!r.rest){for(let u of[-1,1]){let d=tt(n.x+Math.cos(n.h)*u*.14+Math.sin(n.h)*.5,0,-n.s+Math.sin(n.h)*u*.14-Math.cos(n.h)*.5),f=u<0?"tL":"tR";n[f]&&ti.line(n[f],d,.13,.5),n[f]=d}let h=Math.abs(n.dh||0)*n.v/9;Math.random()<h*i*60&&Wt.emit(n.x,n.y+.05,-n.s,-Math.sign(n.dh)*Math.cos(n.h)*(1+Math.random()*3),1+Math.random()*1.8,-n.v*.5,.7,.1+Math.random()*.16)}else n.tL=n.tR=null}}var hh=class{constructor(){this.x=tt(),this.v=tt()}to(e,t,n,s=1){let r=Math.max(1,Math.ceil(t*n/.4)),o=t/r;for(let a=0;a<r;a++)for(let c of["x","y","z"])this.v[c]+=(n*n*(e[c]-this.x[c])-2*s*n*this.v[c])*o,this.x[c]+=this.v[c]*o;return this.x}set(e){this.x.copy(e),this.v.set(0,0,0)}},Ss=class{constructor(e=0){this.x=e,this.v=0}to(e,t,n,s=1){let r=Math.max(1,Math.ceil(t*n/.4)),o=t/r;for(let a=0;a<r;a++)this.v+=(n*n*(e-this.x)-2*s*n*this.v)*o,this.x+=this.v*o;return this.x}set(e){this.x=e,this.v=0}},ie={d:tt(0,0,-1),yaw:new Ss,off:new hh,look:new hh,y:new Ss,roll:new Ss,fov:new Ss(50),kick:new Ss,dy:new Ss,shake:0,init:!0,big:0,vy:0,q:new Tt,lv:tt(),acc:tt(),cut:0},$m=["Chase","Close","Helmet","Side"],O1=[3,2,0,1],Ud=(i,e)=>Math.sin(i+e)*.5+Math.sin(i*2.13+e*1.7)*.3+Math.sin(i*4.37+e*2.9)*.2;function sh(i,e,t=1){let n=xt.uGust.value,s=(.0022+(O.mode=="ride"?xr()*.006:0)+e*13e-5+n*.0045)*t,r=(Math.max(0,e-9)*45e-6+n*.001)*t,o=ie.shake*ie.shake;ie.shake=Math.max(0,ie.shake-ie.dt*1.9);let a=c=>s*Ud(i*1.15,c)+r*Ud(i*17,c*3)+o*.03*Ud(i*31,c*5);Ue.rotateX(a(1)+ie.kick.x),Ue.rotateY(a(4)),Ue.rotateZ(a(8)*.8)}function Vd(i){ie.dt=i;let e=p.rp,t=p.vel,n=t.length();if(O.mode=="map"){G1(i);return}if(O.mode=="replay"){H1(i);return}let s=Qe.view==2&&O.mode=="ride"&&p.state!="crash";Ve.head.visible=!s,Ve.pack.visible=!s,Ve.gone=s;let r=s?.05:.12;if(Ue.near!=r&&(Ue.near=r),O.mode=="menu"||O.mode=="load"){let ee=-.62+Math.sin(At*.11)*.3,G=3.5,ae=e.x+Math.sin(ee)*G,se=e.z+Math.cos(ee)*G;Ue.position.set(ae,Math.max(e.y+1.22+.05*Math.sin(At*.23),Ji(ae,-se)+.6),se),Ue.fov=34,Ue.updateProjectionMatrix(),Fe.set(Math.cos(ee),0,-Math.sin(ee)),Ue.lookAt(sn.copy(e).addScaledVector(Fe,-.95).add(Ht.set(0,.93,0))),sh(At,0,1.1),ie.init=!0;return}let o=p.state=="crash",a=p.state=="air",c=a&&p.air?p.air.tl:9;ie.acc.lerp(Fe.copy(t).sub(ie.lv).divideScalar(Math.max(i,.004)).clampLength(0,45),gt(9,i)),ie.lv.copy(t);let l=Math.hypot(t.x,t.z),h=l>1?Math.atan2(t.x,-t.z):p.head,u=ie.fov;if(s){let ee=Ve.head.getWorldQuaternion(Ps),G=Fa.setFromRotationMatrix(zd.lookAt(tt(),Fe.set(t.x,t.y*.55-l*.1,t.z).normalize(),sn.set(0,1,0).lerp(p.up,.65).normalize()));n<2&&G.copy(p.rq),a?G.slerp(p.rq,.86):G.multiply(Ps.setFromAxisAngle(Fe.set(0,0,1),-p.edge*.3)),(ie.init||ie.mode!=2)&&(ie.q.copy(G),ie.init=!1),ie.q.slerp(G,gt(a?16:9,i)),ie.mode=2,Ve.root.updateMatrixWorld(!0),Fe.set(0,.16,0).applyMatrix4(Ve.head.matrixWorld),Ue.quaternion.copy(ie.q),Ue.position.copy(Fe).add(sn.set(0,.05,-.04).applyQuaternion(ie.q)),ie.kick.to(0,i,17,.3),Ue.rotateX(-.33),sh(At,n*1.5,1.3),u.to(86+fe(n-8,0,26)*.35,i,3.5),Ue.fov=u.x,Ue.updateProjectionMatrix();return}ie.mode==2&&(ie.init=!0),ie.mode=0;let d=Qe.view==1,f=Qe.view==3&&!o,m=h+(a||o?0:fe(p.yawv*.16,-.22,.22));ie.init&&(ie.yaw.set(m),ie.off.set(tt()),ie.y.set(e.y),ie.vy=0,u.set(50)),m=ie.yaw.x+As(m-ie.yaw.x),a&&l<3||ie.yaw.to(m,i,a?2.2:o?1.4:3.6,.92);let v=ie.yaw.x,x=Math.sin(v),g=-Math.cos(v),w=Math.cos(v),S=Math.sin(v);ie.d.set(x,0,g);let M=a?fe((p.airT-.25)/.8,0,1):0;ie.big=ie.init?0:_t(ie.big,M,gt(2.4,i));let E=ie.big,R=(f?2.6:d?2.95:3.65)+n*(f?.01:d?.022:.036)+E*(f?.9:1.25)+(o?1.3:0),L=f?1.02+E*.1:(d?1.42:1.46)-$t(12,30,n)*.22+E*.1,D=f?1.95+E*.35:(d?.42:0)-p.edge*(d?.18:.42)*(a?0:1);ie.vy+=(t.y-ie.vy)*gt(5,i),ie.y.v+=(ie.vy-ie.y.v)*gt(7,i),ie.y.to(e.y+ie.vy*.02,i,a?9:7.5,1),Math.abs(ie.y.x-e.y)>2.2&&(ie.y.x=e.y+Math.sign(ie.y.x-e.y)*2.2),sn.set(-x*R+w*D,L,-g*R+S*D),ie.init?ie.off.set(sn):(ie.off.v.addScaledVector(ie.acc,-i*.42),ie.off.to(sn,i,5.2,.86)),Ue.position.set(e.x+ie.off.x.x,ie.y.x+ie.off.x.y,e.z+ie.off.x.z);let _=Ue.position,y=an(_.x,-_.z)+(o?.8:f?.6:.92),A=e.x,P=e.y+1.1,N=e.z;for(let ee of[.3,.55,.8]){let G=_t(A,_.x,ee),ae=_t(N,_.z,ee),se=an(G,-ae)+.38;y=Math.max(y,P+(se-P)/ee)}ie.dy.to(Math.max(0,y-_.y),i,y>_.y?16:4,1),_.y+=ie.dy.x;let z=an(_.x,-_.z)+.55;_.y<z&&(_.y=z);let X=f?1.75+n*.018:2.4+n*.075;Ht.set(x*X-w*p.edge*.25*(f?0:1),0,g*X);let K=a||o?0:fe(t.y/Math.max(l,3),-.75,.2);Ht.y=f?.62-Math.abs(p.edge)*.2+K*X*.95:d?.7-n*.008-E*.08+K*X*.55:1.02-(a?0:n*.016)-E*.12+K*X*.22,a&&p.air&&p.air.lp&&c<1.6&&p.airT>.4&&(Zi.copy(p.air.lp).sub(e),Zi.clampLength(0,14),Ht.lerp(Zi,.3*$t(1.6,.5,c))),O.mode=="over"&&Ht.addScaledVector(Fe.set(-ie.d.z,0,ie.d.x),1.5),ie.init?ie.look.set(Ht):ie.look.to(Ht,i,6.8,.9),ie.init=!1,Zi.set(e.x,_t(ie.y.x,e.y,.45),e.z).add(ie.look.x),Ue.up.set(0,1,0),Ue.lookAt(Zi),ie.kick.to(0,i,15,.3),ie.roll.to(-p.edge*(d?.13:.115)*Math.min(1,n/12)+(a?0:-p.yawv*.012),i,4.6,.8),Ue.rotateZ(ie.roll.x),sh(At,n),u.to(f?45+fe(n-8,0,30)*.22+E*4:47+fe(n-8,0,30)*.62+E*2.5+(d?3:0),i,3.1,.9),Ue.fov=u.x,Ue.updateProjectionMatrix()}var ot={n:480,f:null,i:0,c:0,t:0,ev:[],keep:null,nodes:null};function Zm(){return ot.nodes||(ot.nodes=[...Object.values(Ve.b),Ve.head,Ve.pack,Ve.gL,Ve.gR,Ve.pL,Ve.pR,Ve.fL,Ve.fR,Ve.sL,Ve.sR,Ve.root])}function B1(i){let e=Zm(),t=e.length*7+8;if(ot.f||(ot.f=Array.from({length:ot.n},()=>new Float32Array(t))),ot.t+=i,ot.ac=(ot.ac||0)+i,ot.ac<1/62)return;ot.ac=0;let n=ot.f[ot.i],s=0;for(let r of e){let o=r.position,a=r.quaternion;n[s++]=o.x,n[s++]=o.y,n[s++]=o.z,n[s++]=a.x,n[s++]=a.y,n[s++]=a.z,n[s++]=a.w}for(n[s++]=ot.t,n[s++]=p.rp.x,n[s++]=p.rp.y,n[s++]=p.rp.z,n[s++]=p.vel.x,n[s++]=p.vel.y,n[s++]=p.vel.z,n[s]=p.state=="air"?1:p.state=="rail"?2:p.state=="crash"?3:0,ot.i=(ot.i+1)%ot.n,ot.c=Math.min(ot.n,ot.c+1);ot.ev.length&&ot.ev[0][0]<ot.t-8.2;)ot.ev.shift()}var Ba=()=>{let i=[];for(let e=ot.c;e>0;e--)i.push(ot.f[(ot.i-e+ot.n)%ot.n].slice());return{f:i,ev:ot.ev.slice()}},Ee=null;function dh(i,e){if(!i||i.f.length<40)return;let t=ot.nodes.length*7,n=i.f,s=n.map(c=>c[t+7]==1),r=n.length-1,o=-1,a=-1;for(let c=r;c>0;c--)if(s[c]&&o<0){let l=c;for(;l>0&&s[l];)l--;n[c][t]-n[l][t]>.7&&(o=c,a=l),c=l}for(Ee={c:i,o:t,t:n[Math.max(0,a>=0?Zd(n,t,n[a][t]-1.7):0)][t],end:n[r][t],a0:a>=0?n[a][t]:null,a1:o>=0?n[o][t]:null,from:e,ev:0,shot:-1,tripod:tt(),ang:Math.random()<.5?-1:1,k:0,rag:Ve.rag};Ee.ev<i.ev.length&&i.ev[Ee.ev][0]<Ee.t;)Ee.ev++;O.mode="replay",pi("replay"),Ve.cloth.fresh=!0,Ve.head.visible=Ve.pack.visible=!0,_r.cut(),Ue.near=.12}var Zd=(i,e,t)=>{let n=0;for(;n<i.length-2&&i[n+1][e]<t;)n++;return n};function z1(i){let{c:e,o:t}=Ee,n=e.f,s=Ee.a0!==null&&Ee.t>Ee.a0-.12&&Ee.t<Ee.a1+.28?.4:.92;if(Ee.sl=_t(Ee.sl??s,s,gt(5,i)),Ee.t+=i*Ee.sl,Ee.t>=Ee.end-.02){jm();return}Ee.k=Zd(n,t,Ee.t);let r=n[Ee.k],o=n[Ee.k+1],a=fe((Ee.t-r[t])/Math.max(1e-4,o[t]-r[t]),0,1),c=0;for(let h of Zm())h.position.set(_t(r[c],o[c],a),_t(r[c+1],o[c+1],a),_t(r[c+2],o[c+2],a)),Ps.set(r[c+3],r[c+4],r[c+5],r[c+6]),Fa.set(o[c+3],o[c+4],o[c+5],o[c+6]),h.quaternion.slerpQuaternions(Ps,Fa,a),c+=7;p.rp.set(_t(r[t+1],o[t+1],a),_t(r[t+2],o[t+2],a),_t(r[t+3],o[t+3],a)),Ee.v=Fe.set(r[t+4],r[t+5],r[t+6]).clone(),Ee.air=r[t+7]==1;let l=Wt.log;for(Wt.log=null;Ee.ev<e.ev.length&&e.ev[Ee.ev][0]<=Ee.t;){let h=e.ev[Ee.ev++];h.length==9?Wt.emit(...h.slice(1)):ti.line({x:h[1],z:h[2]},{x:h[3],z:h[4]},h[5],h[6])}Wt.log=l}function H1(i){let e=p.rp,t=Ee.v||tt(0,0,-1),n=Math.hypot(t.x,t.z)||1,s=t.x/n,r=t.z/n,o=Ee.a0===null?Ee.t<Ee.end-3?0:2:Ee.t<Ee.a0-.25?0:Ee.t<Ee.a1-.45?1:2;if(o!=Ee.shot){if(Ee.shot=o,Ee.new=!0,o==2){let h=Ee.o,u=Zd(Ee.c.f,h,Math.min(Ee.end-.1,(Ee.a1??Ee.end-1.4)+.55)),d=Ee.c.f[u],f=d[h+1]-r*3.4*Ee.ang+s*5,m=d[h+3]+s*3.4*Ee.ang+r*5;Ee.tripod.set(f,an(f,-m)+.75,m)}hn.cut=!0}let a=sn.copy(e);a.y+=.95;let c=42;if(o==0)Fe.set(e.x+s*2.1-r*3.3*Ee.ang,0,e.z+r*2.1+s*3.3*Ee.ang),Fe.y=Math.max(e.y+.75,an(Fe.x,-Fe.z)+.55),c=46;else if(o==1){let h=(Ee.t-Ee.a0)*.55*Ee.ang+1*Ee.ang,u=s*Math.cos(h)-r*Math.sin(h),d=r*Math.cos(h)+s*Math.sin(h);Fe.set(e.x+u*4.9,e.y+.35,e.z+d*4.9),Fe.y=Math.max(Fe.y,an(Fe.x,-Fe.z)+.7),c=44}else{Fe.copy(Ee.tripod);let h=Fe.distanceTo(e);c=fe(2*Math.atan(2.5/h)*57.3,20,58)}Fe.sub(e),Ee.new&&(ie.off.set(Fe),ie.look.set(tt()),ie.fov.set(c),Ee.lp=null);let l=Ee.lp?Ht.copy(e).sub(Ee.lp):Ht.set(0,0,0);if(Ee.lp=(Ee.lp||tt()).copy(e),Ee.new?Ee.new=!1:o==2&&ie.look.x.addScaledVector(l,-.16),ie.off.to(Fe,i,3.6,.95),ie.look.to(tt(),i,o==2?4.5:7,.9),o==2)Ue.position.copy(Ee.tripod);else{Ue.position.copy(e).add(ie.off.x);let h=an(Ue.position.x,-Ue.position.z)+.5;Ue.position.y<h&&(Ue.position.y=h)}Ue.up.set(0,1,0),Ue.lookAt(a.add(ie.look.x)),ie.kick.set(0),ie.shake=0,sh(At,o==2?0:5,1.2),Ue.fov=ie.fov.to(c,i,4,1),Ue.updateProjectionMatrix()}function jm(){let i=Ee.from;Ee=null,hn.cut=!0,ie.init=!0,Ve.cloth.fresh=!0,Ve.rag&&Ve.ragDraw(),i=="ride"?(O.mode="pause",za(!1)):i=="over"?(O.mode="over",pi("over")):(O.mode="pause",pi("pausebox"))}var Ye={x:0,s:300,d:230,vx:0,vs:0,pt:new Map},ei=null;function Jm(){if(O.mode="map",pi("map"),hn.cut=!0,!ei){ei=new Jt;let i=new Vn({color:15222570,transparent:!0,opacity:.92,depthTest:!1}),e=new ut(new ea(.8,1,48),i);e.rotation.x=-Math.PI/2;let t=new ut(new Qo(.035,.035,1,8),i);t.position.y=.5;let n=new ut(new ta(.22,16,12),i);n.position.y=1,ei.add(e,t,n),ei.renderOrder=20,ei.traverse(s=>{s.renderOrder=20}),Rn.add(ei)}ei.visible=!0,Ve.root.visible=!1,oe("#pins").innerHTML=Qi.map((i,e)=>`<button class="pin" data-i="${e}">${i.n}</button>`).join(""),e0(!0)}function Qm(){ei.visible=!1,Ve.root.visible=!0,ie.init=!0,hn.cut=!0}var V1=(i,e)=>{if((Ta().cliffs||[]).some(s=>Math.abs((s.x??s[0]??1e9)-i)<45&&Math.abs((s.s??s[1]??1e9)-e)<60))return"Cliff band";let n=0;for(let s=-3;s<=3;s++)for(let r=-3;r<=3;r++)mn.around(i+s*24,e+r*24,()=>n++);return Ri.rails.some(s=>Math.abs(s.x-i)<45&&e>s.s-60&&e<s.s+60)?"Terrain park":Ta().kick.some(s=>Math.abs(s.x-i)<40&&Math.abs(s.s-e)<70)?"Jump line":n>150?"Tight trees":n>40?"Open trees":e<620?"High alpine":ts(i,e)>.5?"Groomed run":"Powder field"};function e0(i){if(!i&&Gd++%8)return;let e=Ji(Ye.x,Ye.s),t=Math.atan(Math.hypot(mr.x,mr.s))*57.3;oe("#mz").textContent=V1(Ye.x,Ye.s),oe("#ma").textContent=`${Math.round(2750+e).toLocaleString()} m`,oe("#ms").textContent=`${t.toFixed(0)}\xB0 slope`}function G1(i){let e=a=>de.keys.has(a)?1:0,t=e("ArrowRight")+e("KeyD")-e("ArrowLeft")-e("KeyA"),n=e("ArrowUp")+e("KeyW")-e("ArrowDown")-e("KeyS"),s=e("Equal")+e("NumpadAdd")-e("Minus")-e("NumpadSubtract");t&&(Ye.vx=t*Ye.d*.75),n&&(Ye.vs=n*Ye.d*1),s&&(Ye.d=fe(Ye.d*(1-s*i*1.4),70,620)),Ye.x=fe(Ye.x+Ye.vx*i,-420,420),Ye.s=fe(Ye.s+Ye.vs*i,45,2150),Ye.vx*=Math.exp(-5*i),Ye.vs*=Math.exp(-5*i);let r=Ji(Ye.x,Ye.s);Fe.set(Ye.x,r,-Ye.s),sn.set(Ye.x,r+Ye.d*.62,-Ye.s+Ye.d*.8),sn.y=Math.max(sn.y,Ji(Ye.x,Math.max(0,Ye.s-Ye.d*.8))+Ye.d*.34),(ie.init||!hn.mapped)&&(ie.off.set(sn),ie.look.set(Fe),ie.init=!1,hn.mapped=!0),ie.off.to(sn,i,5,1),ie.look.to(Fe,i,6,1),Ue.position.copy(ie.off.x),Ue.up.set(0,1,0),Ue.lookAt(ie.look.x),Ue.fov=46,Ue.near=.5,Ue.updateProjectionMatrix(),Ue.updateMatrixWorld(),p.rp.copy(Fe);let o=Ye.d*.03;ei.position.copy(Fe),ei.position.y+=.2,ei.scale.set(o,o*2.6,o),ns(Fe.x,Fe.z,An),ei.children[0].quaternion.setFromUnitVectors(tt(0,0,1),Zi.copy(An).multiply(tt(1,2.6,1)).normalize()),oe("#pins").childNodes.forEach((a,c)=>{let l=Qi[c];Ht.set(l.x,Ji(l.x,l.s)+6,-l.s).project(Ue);let h=Ht.z<1&&Math.abs(Ht.x)<1.05&&Ht.y<.66&&Ht.y>-.92;a.style.display=h?"":"none",h&&(a.style.transform=`translate(-50%,-100%) translate(${((Ht.x*.5+.5)*Da).toFixed(1)}px,${((.5-Ht.y*.5)*yo).toFixed(1)}px)`)}),e0()}var pi=i=>{for(let e of["load","menu","hud","over","pausebox","book","map","replay"])oe("#"+e).hidden=e!=i&&!(i=="pausebox"&&e=="hud")},Gd=0;function t0(i){if(Gd++,!i&&Gd%5)return;oe("#score").textContent=Math.round(O.score).toLocaleString(),oe("#kmh").textContent=Math.round(p.vel.length()*3.6),oe("#mult").textContent=O.combo>1&&O.comboT>0?"\xD7"+(1+(O.combo-1)*.25).toFixed(2).replace(/0$/,""):"";let e=O.run,t=-p.pos.z;oe("#prog i").style.transform=`scaleX(${fe((t-e.s)/(e.end-e.s),0,1)})`;let n=e.m.findIndex(c=>O.score<c);oe("#target").textContent=n<0?"Gold secured":`${["Bronze","Silver","Gold"][n]} at ${e.m[n].toLocaleString()}`;let s=p.state=="air",r=(c,l)=>{let h=c.firstElementChild;h.textContent!=l&&(h.textContent=l)};if(!Rs){let c=oe("#keys"),l=O.t<26||O.mode=="pause",h=l?s&&p.airT>.35?"air":p.state=="rail"?"rail":"snow":"";c.dataset.v!=h&&(c.dataset.v=h),oe("#lockk").hidden=!de.lock}r(Ai.jump,s?"Roll":"Jump"),r(Ai.style,s?"Style":de.lock?"Locked":"Butter"),Ai.grab.classList.toggle("dim",!s),Ai.jump.style.setProperty("--c",p.charge||0),oe("#air").textContent=s&&p.airT>.8?p.air.g?Vm(p.air.g):p.airT.toFixed(1)+" s":p.state=="rail"?p.rail.len.toFixed(0)+" m":"";{let c=p.stam??1,l=oe("#stam");l.style.setProperty("--s",c.toFixed(3)),l.className=c<.18?"low out":c<.46?"low":c>.995&&p.gkT<=0?"full":""}let o=p.gkT>0?p.gk:p.gf||1,a=oe("#gee");a.textContent=(O.mode=="ride"&&p.state=="air"&&!(p.gkT>0)?0:o).toFixed(1),a.parentNode.className=p.state=="air"&&!(p.gkT>0)?"":o>7?"hot":o>3.2?"warm":""}var n0=(i,e)=>i.m.filter(t=>e>=t).length,W1=["No medal yet","Bronze","Silver","Gold"],X1=i=>i=="sq"?'<svg viewBox="0 0 24 24" aria-label="Intermediate"><rect x="4" y="4" width="16" height="16" fill="#1668c4"/></svg>':i=="dia"?'<svg viewBox="0 0 24 24" aria-label="Expert"><path d="M12 1l11 11-11 11L1 12z" fill="#11151a"/></svg>':'<svg viewBox="0 0 24 24" aria-label="Experts only"><path d="M7.5 4l7 8-7 8-7-8zM16.5 4l7 8-7 8-7-8z" fill="#11151a"/></svg>',vr=0;function Ao(){O.mode="menu",pi("menu"),Ve.rag=null,p.pos.set(0,Ji(0,64),-64),p.vel.set(0,0,0),ns(0,-64,p.n),p.up.copy(p.n),p.rp.copy(p.pos),p.p0.copy(p.pos),Ve.root.visible=!0,Ve.cloth.fresh=!0,Object.assign(p,{ed:0,ev:0,plant:null,sk:0,gn:1,latG:0,over:0,slip:0,yawv:0,head:-1.75,state:"ground",edge:0,charge:0,sw:0,cx:0,cv:0,wob:0,dust:.12,br:0,tk:0,press:0,vis:0,pole:0,air:null,ld:0,rec:0}),Ls(p.head,p.up,p.q),p.rq.copy(p.q),p.q0.copy(p.q),_r.cut(),ti.c=null,Cs.forEach(i=>{i.r.root.visible=i.on=!1}),fh()}function fh(){oe("#runs").innerHTML=Qi.map((e,t)=>{let n=Qe.best[e.id]||0,s=n0(e,n);return`<button class="card" id="run-${e.id}" aria-pressed="${t==vr}" data-i="${t}">${X1(e.g)}<span><b>${e.n}</b><small>${e.d}</small></span><span class="m"><i class="${s>0?"b":""}"></i><i class="${s>1?"s":""}"></i><i class="${s>2?"g":""}"></i></span></button>`}).join(""),oe("#kitname").textContent=xo[Qe.kit%xo.length].n,oe("#condname").textContent=fi[Qe.cond%fi.length].n;let i=Rd.flatMap(e=>e.l);oe("#gfxn").textContent=Xd[Qe.gfx][0],oe("#bookn").textContent=`${i.filter(e=>Qe.book[e[0]]).length}/${i.length}`}oe("#runs").onclick=i=>{let e=i.target.closest(".card");if(!e)return;let t=+e.dataset.i;if(t==vr){i0(t);return}vr=t,oe("#runs").querySelectorAll(".card").forEach((n,s)=>n.setAttribute("aria-pressed",s==t))};var i0=i=>{Pt.init(),oe("#fade").classList.add("on"),setTimeout(()=>{Oa(Qi[i]),Ha(),oe("#fade").classList.remove("on")},260)};oe("#drop").onclick=()=>i0(vr);oe("#kit").onclick=()=>{Qe.kit=(Qe.kit+1)%xo.length,Ve.kit(Qe.kit),Ci(),fh()};var Fd=!1;oe("#cond").onclick=async()=>{if(Fd)return;Fd=!0;let i=(Qe.cond+1)%fi.length,e=fi[i].set;oe("#condname").textContent=fi[i].n+(wo[e]?"":" \u2026");try{await Fm(e),Qe.cond=i,Yd(i),Ci(),fh()}catch{oe("#condname").textContent="didn\u2019t load, tap to retry"}Fd=!1};oe("#gfx").onclick=()=>{Qe.gfx=(Qe.gfx+1)%Xd.length,gr=1,qd(),Eo(),Ci(),fh()};oe("#mapb").onclick=()=>{Pt.init(),Jm()};oe("#mapx").onclick=()=>{Qm(),Ao()};oe("#mapgo").onclick=()=>{Dd.x=Ye.x,Dd.s=Ye.s,Pt.init(),oe("#fade").classList.add("on"),setTimeout(()=>{Qm(),Oa(Dd),Ha(),oe("#fade").classList.remove("on")},260)};oe("#pins").onclick=i=>{let e=i.target.closest(".pin");if(e){let t=Qi[e.dataset.i];Ye.x=t.x,Ye.s=t.s}};var s0=()=>{oe("#view span").textContent=$m[Qe.view]};s0();var q1=()=>{Qe.view=O1[Qe.view]??0,ie.init=!0,hn.cut=!0,Ci(),s0()};oe("#view").onclick=q1;oe("#rply").onclick=()=>{O.mode=="ride"&&ot.c>60&&dh(Ba(),"ride")};oe("#rpx").onclick=()=>Ee&&jm();oe("#replayp").onclick=()=>dh(Ba(),"pause");oe("#replayo").onclick=()=>dh(O.bcs||Ba(),"over");{let i=oe("#map");i.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;let t=oh(e);Ye.pt.set(e.pointerId,t)}),addEventListener("pointermove",e=>{let t=Ye.pt.get(e.pointerId);if(!t||O.mode!="map")return;let n=oh(e),s=Ye.d*.0032*(390/yo);if(Ye.pt.size==1){let r=(t.x-n.x)*s,o=(n.y-t.y)*s*1.5;Ye.x+=r,Ye.s+=o,Ye.vx=r*22,Ye.vs=o*22}else{let r=[...Ye.pt].find(c=>c[0]!=e.pointerId)[1],o=Math.hypot(t.x-r.x,t.y-r.y),a=Math.hypot(n.x-r.x,n.y-r.y);Ye.d=fe(Ye.d*o/Math.max(20,a),70,620)}Ye.pt.set(e.pointerId,n)});for(let e of["pointerup","pointercancel"])addEventListener(e,t=>Ye.pt.delete(t.pointerId));i.addEventListener("wheel",e=>{Ye.d=fe(Ye.d*(1+e.deltaY*.001),70,620)},{passive:!0})}var r0="menu",Y1=()=>{r0=O.mode,oe("#booklist").innerHTML=Rd.map(i=>`<section><h3>${i.t}</h3>${i.d?`<p>${i.d}</p>`:""}<ul>${i.l.map(([e,t])=>`<li class="${Qe.book[e]?"got":""}"><b>${Vm(e)}</b><span>${t}</span></li>`).join("")}</ul></section>`).join(""),pi("book"),oe("#booklist").scrollTop=0};oe("#bookb").onclick=oe("#bookp").onclick=Y1;oe("#bookx").onclick=()=>pi(r0=="pause"?"pausebox":"menu");var o0=()=>document.querySelectorAll(".mute").forEach(i=>i.textContent=Qe.mute?"Sound off":"Sound on");o0();document.querySelectorAll(".mute").forEach(i=>i.onclick=()=>{Qe.mute=Pt.mute=!Qe.mute,Ci(),o0(),Pt.init(),Pt.on&&(Pt.out.gain.value=Qe.mute?0:.85)});{let i=oe("#full"),e=document.fullscreenEnabled&&ji.requestFullscreen;i.hidden=!e,i.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:"hide"}).then(()=>{rh&&screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}).catch(()=>{i.hidden=!0})},document.addEventListener("fullscreenchange",()=>{i.firstElementChild.textContent=document.fullscreenElement?"on":"off",setTimeout(Eo,60)})}function za(i){O.mode=i?"pause":"ride",pi(i?"pausebox":"hud"),Pt.on&&Pt.set(0,0,0,1,0)}oe("#pause").onclick=()=>za(!0);oe("#resume").onclick=()=>za(!1);var a0=()=>{Pt.init(),oe("#fade").classList.add("on"),setTimeout(()=>{Oa(O.run),Ha(),oe("#fade").classList.remove("on")},260)};oe("#restart").onclick=a0;oe("#quit").onclick=Ao;oe("#again").onclick=()=>a0();oe("#home").onclick=Ao;oe("#keep").onclick=()=>{O.done=!0,O.free=!0,O.mode="ride",pi("hud")};document.addEventListener("visibilitychange",()=>{document.hidden&&O.mode=="ride"&&za(!0)});function K1(){O.done=!0,O.mode="over";let i=O.run,e=Math.round(O.score),t=Qe.best[i.id]||0,n=n0(i,e);e>t&&(Qe.best[i.id]=e,Ci()),oe("#om").className="m"+n,oe("#om").innerHTML='<svg viewBox="0 0 64 64"><path d="M20 2h24l-6 24H26z" class="rib"/><circle cx="32" cy="42" r="20"/><path d="M18 50l9-15 5 7 4-5 10 13z" class="pk"/></svg>',oe("#oname").textContent=W1[n],oe("#oscore").textContent=e.toLocaleString(),oe("#obest").textContent=e>t&&t?`New best, up from ${t.toLocaleString()}`:e>t?"First score on the board":t?`Your best is ${t.toLocaleString()}`:"Land something to get on the board";let s=Math.floor(O.t/60),r=[["Best trick",O.best?`${O.best.n}, ${O.best.v.toLocaleString()}`:"None landed"],["Longest air",O.bigDist?`${O.bigDist.toFixed(0)} m, ${O.bigAir.toFixed(1)} s`:"Stayed on snow"],["Top speed",`${Math.round(O.top*3.6)} km/h`],["Hardest landing",O.gmax>1.5?O.gmax.toFixed(1)+" G":"Soft"],["Crashes",O.crash],["New in the trick book",O.learn.length?O.learn.length+(O.learn.length>1?" tricks":" trick"):"None"]];oe("#ostats").innerHTML="";for(let[o,a]of r){let c=document.createElement("div"),l=document.createElement("dt"),h=document.createElement("dd");l.textContent=o,h.textContent=a,c.append(l,h),oe("#ostats").append(c)}oe("#keep").hidden=i.end>2300,oe("#replayo").textContent=O.bc?"Watch best trick":"Replay",pi("over"),Pt.chime(n+2)}var At=0,Wd=0,Ca=0,Jl=1/120;function $1(i){let e=Ri.chairs,t=new Be,n=new Tt;for(let s=0;s<48;s++){let[r,o,a,c]=Ri.cable(i*2.4+s*70);n.setFromEuler(new en(Math.sin(i*.8+s)*.04,c?Math.PI:0,0)),t.compose(tt(r,o,-a),n,tt(1,1,1)),e.forEach(l=>l.setMatrixAt(s,t))}e.forEach(s=>s.instanceMatrix.needsUpdate=!0)}var Cm=tt(),Im=tt(),Ia=new Tt,Pm=tt();function ph(i){if(Ve.mj.userData.cu.uDust.value=(p.dust||0)*.8,Ve.mp.userData.cu.uDust.value=Math.min(1,(p.dust||0)*1.15),Im.copy(p.vel).sub(Pm).divideScalar(Math.max(i,.004)).clampLength(0,60),Pm.copy(p.vel),Cm.lerp(Im,gt(16,i)),p.state=="crash"){Ve.rag&&(Ve.ragDraw(),Ve.dress(i,Ve.rag.N.hips.v,pn.v));return}let e=p.air,t=p.state=="air"?1:0,n=p.state=="rail",s=p.vel.length(),r=t?$t(.62,.18,e.tl):0,o=xt.uGust.value,a=Ve.root;Ia.copy(p.rq).invert();let c=Fe.copy(Cm).applyQuaternion(Ia).clone(),l=tt(0,1,0).applyQuaternion(Ia),h=Fe.copy(pn.v).applyQuaternion(Ia).clone(),u={crouch:fe(.3+p.cx+(p.charge||0)*.42,0,1),lean:p.edge,twist:p.edge*.3,pitch:.29+Math.max(0,p.rec||0)*.5,tuck:0,brake:0,air:0,look:p.edge*-.36,lookp:-.05,wob:p.wob,press:p.press||0,acc:c,wup:l,speed:s,ground:0,side:-h.x*o*.006,hroll:0,airT:p.airT,near:r,spin:0};if(p.rec<0&&(u.pitch+=p.rec*.42),O.mode=="menu"||O.mode=="map"){let m=Math.sin(At*.37)*.7+Math.sin(At*.83)*.3;u={...u,idle:1,crouch:.045+.012*Math.sin(At*1.5),lean:0,shift:m,twist:Math.sin(At*.29)*.12,pitch:.06+.01*Math.sin(At*1.5),look:.52*Math.sin(At*.31)+.12*Math.sin(At*.9),lookp:-.03+.05*Math.sin(At*.43),side:.022*m-h.x*o*.007,ground:1,speed:0,acc:tt()}}else if(p.state=="ground"){let m=fe(As(p.head+(p.sw?Math.PI:0)),-1.2,1.2),v=$t(12,30,s);u.ground=1,u.tuck=(p.tk||0)*(1-Math.abs(p.edge)*.55)*(p.pole?0:1),u.pole=p.pole||0,u.crouch=fe(u.crouch+u.tuck*.35+(p.br||0)*.24+(p.but?.18:0)+v*.09+Math.min(.1,(p.latG||0)*.05)-(p.unw||0)*.2,0,1),u.brake=p.br||0,u.pitch+=v*.07+(u.pole?.18+.16*Math.sin(At*5.4):0)+o*.05,u.twist=p.sw?p.edge*.2:fe(m*.42,-.55,.55)*(1-u.brake*.5)+p.edge*.1,u.look=fe(m*.35-p.edge*.3-de.x*.22,-1,1),u.lookp=-.04-.05*v,u.plant=p.plant,u.chat=$t(9,30,s)*ts(p.pos.x,-p.pos.z)*(.35+Math.abs(p.edge)*.9+(p.over||0)),u.hroll=-p.edge*.05;let x=p.vis||0,g=p.rp,w=p.up;u.fy=[0,0],u.fp=[0,0];let S=sn.set(0,0,-1).applyQuaternion(p.rq).clone(),M=Ht.set(1,0,0).applyQuaternion(p.rq).clone();x&&(S.applyAxisAngle(w,x),M.applyAxisAngle(w,x));for(let E of[0,1]){let R=E?.14:-.14,L=A=>{let P=g.x+M.x*R+S.x*A,N=g.z+M.z*R+S.z*A;return an(P,-N)-(g.y-(w.x*(P-g.x)+w.z*(N-g.z))/w.y)},D=L(.72),_=L(-.58),y=L(0);u.fy[E]=fe(Math.max((D+_)*.5,y)*w.y,-.16,.24),u.fp[E]=fe(Math.atan((D-_)/1.3),-.32,.32)}if((p.sk||0)>.02&&s>3)for(let E of[0,1])u.fp[E]+=p.sk*.5}if(n&&(u.ground=1,u.crouch=fe(.42+p.cx+(p.charge||0)*.3+(p.rail.hop>0?.2:0),0,1),u.brake=.8,u.twist=Math.sin(p.head)*-.62,u.side=.045*Math.sin(At*4.1)+.025*Math.sin(At*7.3),u.look=Math.sin(p.head)*.9,u.lookp=-.22),t){let m=fe((8-p.Ix)/3,0,1),v=p.w?-p.w.dot(Fe.set(0,1,0).applyQuaternion(p.q)):0;if(u.spin=v,u.crouch=fe(.2+m*.52+p.cx*.5+$t(0,.35,p.airT)*.05-r*.26*(1-m*.4),0,1),u.air=1-m*.55,u.pitch=.2+m*.12+r*.05,u.twist=fe(-v*.11,-.75,.75),u.pose=e.tl>.4||p.airT<.6?e.g:null,u.look=fe(-v*.16,-1.05,1.05),u.lookp=-.12,e.lp&&e.tl<3){let x=Fe.copy(e.lp).sub(p.rp).applyQuaternion(Ia).normalize(),g=$t(1.7,.4,e.tl)*(x.z<.35?1:.35);u.look=_t(u.look,fe(Math.atan2(-x.x,-x.z),-1.15,1.15),g),u.lookp=_t(u.lookp,fe(Math.asin(x.y),-.95,.3),g)}}let d=O.mode=="ride"?xr():0;u.tired=d,u.crouch=fe(u.crouch+d*(t?0:.11),0,1),u.pitch+=d*(t?.03:.13),u.lookp-=d*.1,Ve.update(i,u,At);let f=p.state=="ground"?(p.br||0)*1.12:0;if(p.vis+=(f-(p.vis||0))*gt(7,i),a.quaternion.copy(p.rq),Math.abs(p.vis)>.01&&a.quaternion.multiply(Ps.setFromAxisAngle(Fe.set(0,1,0),p.vis)),t){let m=Fe.set(0,1,0).applyQuaternion(p.rq),v=Math.min(1,p.airT*4);a.position.copy(p.rp);let x=sn.lerpVectors(p.up,Ht.set(0,1,0),v*.6).normalize();a.position.addScaledVector(x,.9*v).addScaledVector(m,-.9*v)}else{let m=ts(p.pos.x,-p.pos.z);p.snk=_t(p.snk||0,p.state=="ground"&&xt.uPat.value?(1-m)*(p.sk||0)*.56*(1-.75*(p.br||0))+m*Math.abs(p.edge)*.006:0,gt(14,i)),a.position.copy(p.rp).addScaledVector(p.up,.012-p.snk)}Ve.dress(i,p.vel,pn.v)}function ka(i){{let u=1;if(O.mode=="ride"&&p.state=="air"&&p.air){let d=p.air.tl;p.airT+(d<8?d:1)>.75&&d>.26&&p.airT>.06&&(u=de.grab||de.style||de.pose?.52:.8)}O.slow=(O.slow??1)+(u-(O.slow??1))*gt(u<(O.slow??1)?9:7,i),O.mode!="ride"&&(O.slow=1),i*=O.slow}if(At+=i,xt.uTime.value=At,O.mode!="pause"&&(pn.step(i,At,O.mode=="menu"&&0),xt.uGustD.value.copy(pn.dir),xt.uGustT.value+=(pn.g*1.05+2)*i,xt.uGustT.value>5e3&&(xt.uGustT.value=0)),O.mode=="ride"){Ca+=i;let u=0;for(;Ca>=Jl&&u++<12&&(p.p0.copy(p.pos),p.q0.copy(p.q),ot.sim=1,D1(Jl),Ca-=Jl,O.mode=="ride"););let d=fe(Ca/Jl,0,1);p.p0.distanceToSquared(p.pos)<4?(p.rp.lerpVectors(p.p0,p.pos,d),p.rq.slerpQuaternions(p.q0,p.q,d)):(p.rp.copy(p.pos),p.rq.copy(p.q)),u>=12&&(Ca=0),O.t+=i,O.comboT>0&&p.state=="ground"&&(O.comboT-=i,O.comboT<=0&&(O.combo=0));for(let f=0;f<Ts.length;f++)if(O.t>Ts[f][1]&&p.state!="crash"){let m=oe("#hint");m.textContent=Ts[f][0],m.className="",m.offsetWidth,m.className="on",Ts.splice(f,1);break}Pt.set(p.vel.length(),Math.abs(p.edge)*.8+(p.br||0)*.8,p.state=="rail",p.state!="ground"&&p.state!="rail",1-ts(p.pos.x,-p.pos.z),O.cond.storm),t0(),-p.pos.z>O.run.end&&!O.done&&p.state=="ground"?K1():-p.pos.z>2440&&O.free&&(O.free=!1,Ao())}else O.mode=="over"&&(Z1(i),p.rp.copy(p.pos),p.rq.copy(p.q));O.mode=="replay"?(z1(i),Ee&&(Wt.step(i*(Ee.sl||1)),Ve.dress(i*(Ee.sl||1),Ee.v,pn.v),Vd(i))):O.mode!="pause"&&(Wt.step(i),O.mode!="map"&&ph(i),(O.mode=="ride"||O.mode=="over")&&k1(i),O.mode=="ride"&&(B1(i),O.bc&&O.bc.at&&ot.t>O.bc.at&&(O.bcs=Ba(),O.bc.at=0),p.off>0&&(p.off-=i)<=0&&(oe("#rply").hidden=!0),p.gkT-=i),Vd(i));let e=O.mode=="replay"&&Ee?Ee.v:O.mode=="ride"||O.mode=="over"?p.vel:tt(),t=xt.uGust.value;ah.step(O.mode=="pause"?0:i,pn.v,O.mode=="map"?0:t,p.rp,e),Na.mix(t);{let u=O.cond,d=1-.3*t*(u.storm?.4:1);xt.uSunC.value.setRGB(...u.sun).multiplyScalar(u.si*d),di.intensity=u.si*Math.PI*1.22*d}if(Na.m.material.uniforms.cv.value.copy(e),Wt.m.material.uniforms.cv.value.copy(e),Pt.air(O.mode=="pause"?0:t,O.mode=="ride"&&Ve.cloth?Ve.cloth.flap*.42:0,e.length(),p.state=="ground"&&O.mode=="ride"?Math.abs(p.edge):0,ts(p.pos.x,-p.pos.z)),t>.35&&Math.random()<i*9){let u=Math.random()*6.28,d=8+Math.random()*26;mn.around(p.rp.x+Math.cos(u)*d,-p.rp.z+Math.sin(u)*d,(f,m,v,x)=>{if(Math.random()<.25)for(let g=0;g<4;g++)Wt.emit(m+Math.random()*2-1,mn.y[f]+(2+Math.random()*5)*x,-v+Math.random()*2-1,pn.v.x*.5,-.3,pn.v.z*.5,1.2+Math.random(),.16+Math.random()*.22)})}let n=p.rp;for(let u of[di,es]){let d=u.userData.r,f=u.target.position;f.copy(n),d>20?f.addScaledVector(ie.d,24):(O.mode=="ride"||O.mode=="over")&&f.addScaledVector(ie.d,2.4);let m=2*d/u.shadow.mapSize.x*4;f.x=Math.round(f.x/m)*m,f.y=Math.round(f.y/m)*m,f.z=Math.round(f.z/m)*m,u.position.copy(f).addScaledVector(Ld,d>20?110:55)}if(Lm++%4==0&&(es.shadow.needsUpdate=!0),ti.move(n),ti.flush(),So.patch.visible=xt.uPat.value>0&&O.mode!="map",O.mode=="map")xt.uTrkP.value.set(1e6,0,1e6),xt.uPc.value.set(1e6,1e6);else{let d=O.mode=="ride"?1.2:0;xt.uPc.value.set(Math.round((n.x-ie.d.x*d)/.28)*.28,Math.round((n.z-ie.d.z*d)/.28)*.28)}So.update(Ue.position,2),Math.abs(Ue.position.z-(ka.rz??1e9))>40&&Ri.rockLOD(ka.rz=Ue.position.z),Ue.updateMatrixWorld(),Ue.getWorldDirection(Fe),Fe.y=0,Fe.normalize(),mn.update(Ue.position,Fe),$1(At);let s=yo*ws*th*gr,r=Wt.m.material.uniforms,o=Es(n.x,-n.z)*(O.cond.storm?.3:1);r.h.value=s/Math.tan(Ue.fov*Math.PI/360)*.5,r.l.value=o,ah.m.material.uniforms.l.value=o*(1+.35*t),Na.m.material.uniforms.c.value.copy(Ue.position),xt.uSunV.value.copy(Ld).transformDirection(Ue.matrixWorldInverse);let a=e.length(),c=hn.fin.uniforms;c.mb.value=fe((a-17)/26,0,1)*.022,Fe.copy(p.rp),Fe.y+=1,Fe.project(Ue),c.f.value.set(fe(Fe.x*.5+.5,.2,.8),fe(Fe.y*.5+.5,.2,.8)),Ue.getWorldDirection(Fe);let l=1+.12*(1-Es(Ue.position.x,-Ue.position.z))-.09*Math.pow(Math.max(0,Fe.dot(Ld)),3)*(1-O.cond.grey);c.ex.value+=(l-c.ex.value)*gt(1.4,i);let h=O.mode=="ride"?xr():0;c.ti.value+=(h*(.72+.28*Math.sin(At*5.2))-c.ti.value)*gt(5,i),Pt.breath(O.mode=="ride"?h:0,At*5.2),c0=i}function Z1(i){let e=p.vel;e.multiplyScalar(Math.exp(-1.3*i)),p.br=fe(e.length()/6,0,1),p.tk=0,p.edge*=Math.exp(-4*i),p.cv+=(-92*p.cx-12.5*p.cv)*i,p.cx=fe(p.cx+p.cv*i,-.3,1),p.pos.addScaledVector(e,i),p.pos.y=ns(p.pos.x,p.pos.z,p.n),p.up.lerp(p.n,.2).normalize(),Ls(p.head,p.up,p.q),p.br>.3&&Wt.puff(p.pos,e,2,2,.7)}function Ha(){Lm=0,ie.init=!0,hn.cut=!0,O.mode!="map"&&(p.rp.copy(p.pos),p.rq.copy(p.q)),ph(.016),Vd(.016);for(let i=0;i<6&&So.update(Ue.position,40);i++);mn.last.set(1e9,0,0)}var Pa=16,kd=0;function j1(i){Pa+=(i-Pa)*.05,!(O.mode!="ride"||O.t<2)&&(Pa>23?++kd>40&&(kd=0,Pa=16,gr>.6?(gr=Math.max(.56,gr-(Pa>34?.2:.13)),Eo()):es.castShadow?(es.castShadow=!1,mn.near=32,mn.mid=95):di.shadow.mapSize.x>1024&&(di.shadow.mapSize.set(1024,1024),di.shadow.map&&di.shadow.map.dispose(),di.shadow.map=null)):kd=0)}var c0=.016,J1=tt(0,1,0);function jd(){let i=O.mode=="ride"||O.mode=="replay"||O.mode=="over";hn.render(Rn,Ue,{k:i?fe(.0085/Math.max(c0,.004),.12,.75):0,mx:.034,n:O.mode=="ride"?p.n:J1,p:Zi.set(p.rp.x,an(p.rp.x,-p.rp.z),p.rp.z),sun:Es(Ue.position.x,-Ue.position.z)})}function l0(i){if(requestAnimationFrame(l0),window.__fc.stop)return;let e=Math.min(100,i-Wd);Wd=i,j1(e),ka(Math.min(.05,e/1e3)),jd()}Wt.log=(...i)=>{O.mode=="ride"&&ot.ev.push([ot.t,...i])};window.__fc={P:p,wind:pn,rec:ot,replay:dh,clip:Ba,openMap:Jm,map:Ye,useSet:Kd,needSet:Fm,gfx:qd,spray:Wt,drift:ah,flakes:Na,trench:()=>ti,sun:di,sun2:es,VIEWS:$m,st:O,I:de,RUNS:Qi,CONDS:fi,ground:an,terrain:Ji,tick:ka,render:jd,start:Oa,warm:Ha,menu:Ao,size:Eo,cam:Ue,R:qn,crash:bo,conditions:Yd,pose:ph,land:()=>So,forest:()=>mn,built:()=>Ri,rider:()=>Ve,npcs:Cs,scene:Rn,camS:ie,takeoff:lh,post:hn,save:Qe,groom:(i,e)=>ts(i,e)};qd();Eo();S1().then(()=>{Yd(Qe.cond),Ao(),Ha(),ka(.016),jd(),oe("#fade").classList.remove("on"),window.__fc.ready=!0,requestAnimationFrame(i=>{Wd=i,l0(i)})}).catch(i=>{console.error(i),oe("#loadmsg").textContent="The mountain didn\u2019t load ("+i.message+"). Check your connection and reopen the page."});export{Qi as RUNS};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
