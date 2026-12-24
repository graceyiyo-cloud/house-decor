(()=>{var yp=Object.defineProperty;var vp=(n,t)=>{for(var e in t)yp(n,e,{get:t[e],enumerable:!0})};var Ln={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mp=0,ku=1,bp=2;var nd=1,Ah=2,bi=3,oi=0,un=1,vn=2,$i=0,Qs=1,Hu=2,Vu=3,Gu=4,Sp=5,gs=100,wp=101,Ep=102,Tp=103,Ap=104,Cp=200,Rp=201,Pp=202,Ip=203,lc=204,cc=205,Lp=206,Dp=207,Up=208,Np=209,Op=210,Fp=211,zp=212,Bp=213,kp=214,hc=0,uc=1,fc=2,sr=3,dc=4,pc=5,mc=6,gc=7,Ch=0,Hp=1,Vp=2,Ji=0,Gp=1,Wp=2,Xp=3,qp=4,Yp=5,Zp=6,$p=7;var id=300,rr=301,or=302,_c=303,xc=304,Ha=306,Gr=1e3,xs=1001,yc=1002,Mn=1003,Jp=1004;var Po=1005;var si=1006,Pl=1007;var ys=1008;var Ei=1009,sd=1010,rd=1011,Wr=1012,Rh=1013,vs=1014,ri=1015,ro=1016,Ph=1017,Ih=1018,ar=1020,od=35902,ad=1021,ld=1022,Xn=1023,cd=1024,hd=1025,tr=1026,lr=1027,Lh=1028,Dh=1029,ud=1030,Uh=1031;var Nh=1033,oa=33776,aa=33777,la=33778,ca=33779,vc=35840,Mc=35841,bc=35842,Sc=35843,wc=36196,Ec=37492,Tc=37496,Ac=37808,Cc=37809,Rc=37810,Pc=37811,Ic=37812,Lc=37813,Dc=37814,Uc=37815,Nc=37816,Oc=37817,Fc=37818,zc=37819,Bc=37820,kc=37821,ha=36492,Hc=36494,Vc=36495,fd=36283,Gc=36284,Wc=36285,Xc=36286;var ua=2300,qc=2301,Il=2302,Wu=2400,Xu=2401,qu=2402;var Kp=3200,jp=3201;var dd=0,Qp=1,Yi="",hn="srgb",fr="srgb-linear",Va="linear",ue="srgb";var Ns=7680;var Yu=519,t0=512,e0=513,n0=514,pd=515,i0=516,s0=517,r0=518,o0=519,Zu=35044;var $u="300 es",Si=2e3,fa=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ju=1234567,er=Math.PI/180,Xr=180/Math.PI;function dr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function Oh(n,t){return(n%t+t)%t}function a0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function l0(n,t,e){return n!==t?(e-n)/(t-n):0}function Hr(n,t,e){return(1-e)*n+e*t}function c0(n,t,e,i){return Hr(n,t,1-Math.exp(-e*i))}function h0(n,t=1){return t-Math.abs(Oh(n,t*2)-t)}function u0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function f0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function d0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function p0(n,t){return n+Math.random()*(t-n)}function m0(n){return n*(.5-Math.random())}function g0(n){n!==void 0&&(Ju=n);let t=Ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _0(n){return n*er}function x0(n){return n*Xr}function y0(n){return(n&n-1)===0&&n!==0}function v0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function M0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function b0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ga={DEG2RAD:er,RAD2DEG:Xr,generateUUID:dr,clamp:Ke,euclideanModulo:Oh,mapLinear:a0,inverseLerp:l0,lerp:Hr,damp:c0,pingpong:h0,smoothstep:u0,smootherstep:f0,randInt:d0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:_0,radToDeg:x0,isPowerOfTwo:y0,ceilPowerOfTwo:v0,floorPowerOfTwo:M0,setQuaternionFromProperEuler:b0,normalize:en,denormalize:Js},Rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],w=s[1],v=s[4],_=s[7],C=s[2],T=s[5],A=s[8];return r[0]=o*x+a*w+l*C,r[3]=o*m+a*v+l*T,r[6]=o*d+a*_+l*A,r[1]=c*x+h*w+f*C,r[4]=c*m+h*v+f*T,r[7]=c*d+h*_+f*A,r[2]=u*x+p*w+g*C,r[5]=u*m+p*v+g*T,r[8]=u*d+p*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new kt;function md(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S0(){let n=da("canvas");return n.style.display="block",n}var Ku={};function Br(n){n in Ku||(Ku[n]=!0,console.warn(n))}function w0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function E0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function T0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(n.r=wi(n.r),n.g=wi(n.g),n.b=wi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(n.r=nr(n.r),n.g=nr(n.g),n.b=nr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yi?Va:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ju=[.64,.33,.3,.6,.15,.06],Qu=[.2126,.7152,.0722],tf=[.3127,.329],ef=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[fr]:{primaries:ju,whitePoint:tf,transfer:Va,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:Qu,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:ju,whitePoint:tf,transfer:ue,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:Qu,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});var Os,Yc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Os===void 0&&(Os=da("canvas")),Os.width=t.width,Os.height=t.height;let i=Os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wi(e[i]/255)*255):e[i]=wi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A0=0,pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var C0=0,fn=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=xs,s=xs,r=si,o=ys,a=Xn,l=Ei,c=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=dr(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=id;fn.DEFAULT_ANISOTROPY=1;var fe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(p+1)/2,C=(d+1)/2,T=(h+u)/4,A=(f+x)/4,I=(g+m)/4;return v>_&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=A/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=I/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=I/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends Ti{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Zc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==p||h!==g){let m=1-a,d=l*u+c*p+h*g+f*x,w=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let C=Math.sqrt(v),T=Math.atan2(C,d*w);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}let _=a*w;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=C,c*=C,h*=C,f*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-a*p,t[e+2]=c*g+h*p+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new R,sf=new Sn,wn=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Io.copy(i.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),Lo.subVectors(this.max,Ir),Fs.subVectors(t.a,Ir),zs.subVectors(t.b,Ir),Bs.subVectors(t.c,Ir),Hi.subVectors(zs,Fs),Vi.subVectors(Bs,zs),cs.subVectors(Fs,Bs);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return!Nl(e,Fs,zs,Bs,Lo)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,Fs,zs,Bs,Lo))?!1:(Do.crossVectors(Hi,Vi),e=[Do.x,Do.y,Do.z],Nl(e,Fs,zs,Bs,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_i=[new R,new R,new R,new R,new R,new R,new R,new R],Vn=new R,Io=new wn,Fs=new R,zs=new R,Bs=new R,Hi=new R,Vi=new R,cs=new R,Ir=new R,Lo=new R,Do=new R,hs=new R;function Nl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){hs.fromArray(n,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),h=i.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var R0=new wn,Lr=new R,Ol=new R,ai=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):R0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Ol)),this.expandByPoint(Lr.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new R,Fl=new R,Uo=new R,Gi=new R,zl=new R,No=new R,Bl=new R,Ms=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fl.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Uo),a=Gi.dot(this.direction),l=-Gi.dot(Uo),c=Gi.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Fl).addScaledVector(Uo,u),p}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,i,s,r){zl.subVectors(e,t),No.subVectors(i,t),Bl.crossVectors(zl,No);let o=this.direction.dot(Bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let l=a*this.direction.dot(No.crossVectors(Gi,No));if(l<0)return null;let c=a*this.direction.dot(zl.cross(Gi));if(c<0||l+c>o)return null;let h=-a*Gi.dot(Bl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,p,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P0,t,I0)}lookAt(t,e,i){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Wi.crossVectors(i,_n),Wi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Wi.crossVectors(i,_n)),Wi.normalize(),Oo.crossVectors(_n,Wi),s[0]=Wi.x,s[4]=Oo.x,s[8]=_n.x,s[1]=Wi.y,s[5]=Oo.y,s[9]=_n.y,s[2]=Wi.z,s[6]=Oo.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],w=i[3],v=i[7],_=i[11],C=i[15],T=s[0],A=s[4],I=s[8],b=s[12],M=s[1],P=s[5],k=s[9],z=s[13],X=s[2],Z=s[6],q=s[10],tt=s[14],W=s[3],ot=s[7],lt=s[11],wt=s[15];return r[0]=o*T+a*M+l*X+c*W,r[4]=o*A+a*P+l*Z+c*ot,r[8]=o*I+a*k+l*q+c*lt,r[12]=o*b+a*z+l*tt+c*wt,r[1]=h*T+f*M+u*X+p*W,r[5]=h*A+f*P+u*Z+p*ot,r[9]=h*I+f*k+u*q+p*lt,r[13]=h*b+f*z+u*tt+p*wt,r[2]=g*T+x*M+m*X+d*W,r[6]=g*A+x*P+m*Z+d*ot,r[10]=g*I+x*k+m*q+d*lt,r[14]=g*b+x*z+m*tt+d*wt,r[3]=w*T+v*M+_*X+C*W,r[7]=w*A+v*P+_*Z+C*ot,r[11]=w*I+v*k+_*q+C*lt,r[15]=w*b+v*z+_*tt+C*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*p-i*l*p)+x*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+m*(+e*c*f-e*a*p-r*o*f+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],w=f*m*c-x*u*c+x*l*p-a*m*p-f*l*d+a*u*d,v=g*u*c-h*m*c-g*l*p+o*m*p+h*l*d-o*u*d,_=h*x*c-g*f*c+g*a*p-o*x*p-h*a*d+o*f*d,C=g*f*l-h*x*l-g*a*u+o*x*u+h*a*m-o*f*m,T=e*w+i*v+s*_+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=w*A,t[1]=(x*u*r-f*m*r-x*s*p+i*m*p+f*s*d-i*u*d)*A,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*d+i*l*d)*A,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*p-i*l*p)*A,t[4]=v*A,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*d+e*u*d)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*A,t[8]=_*A,t[9]=(g*f*r-h*x*r-g*i*p+e*x*p+h*i*d-e*f*d)*A,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*d+e*a*d)*A,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*p-e*a*p)*A,t[12]=C*A,t[13]=(h*x*s-g*f*s+g*i*u-e*x*u-h*i*m+e*f*m)*A,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,g=r*f,x=o*h,m=o*f,d=a*f,w=l*c,v=l*h,_=l*f,C=i.x,T=i.y,A=i.z;return s[0]=(1-(x+d))*C,s[1]=(p+_)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(u+d))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+v)*A,s[9]=(m-w)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let c=1/r,h=1/o,f=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Si){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,g;if(a===Si)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fa)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Si){let l=this.elements,c=1/(e-t),h=1/(i-s),f=1/(o-r),u=(e+t)*c,p=(i+s)*h,g,x;if(a===Si)g=(o+r)*f,x=-2*f;else if(a===fa)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ks=new R,Gn=new Kt,P0=new R(0,0,0),I0=new R(1,1,1),Wi=new R,Oo=new R,_n=new R,rf=new Kt,of=new Sn,Pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},L0=0,af=new R,Hs=new Sn,yi=new Kt,Fo=new R,Dr=new R,D0=new R,U0=new Sn,lf=new R(1,0,0),cf=new R(0,1,0),hf=new R(0,0,1),uf={type:"added"},N0={type:"removed"},Vs={type:"childadded",child:null},kl={type:"childremoved",child:null},je=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new R,e=new Pn,i=new Sn,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new kt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fo.copy(t):Fo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Dr,Fo,this.up):yi.lookAt(Fo,Dr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(yi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,D0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,U0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};je.DEFAULT_UP=new R(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new R,vi=new R,Hl=new R,Mi=new R,Gs=new R,Ws=new R,ff=new R,Vl=new R,Gl=new R,Wl=new R,Xl=new fe,ql=new fe,Yl=new fe,Zi=class n{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Wn.subVectors(s,e),vi.subVectors(i,e),Hl.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(vi),l=Wn.dot(Hl),c=vi.dot(vi),h=vi.dot(Hl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,i),Yl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Yl,r.z),o}static isFrontFacing(t,e,i,s){return Wn.subVectors(i,e),vi.subVectors(t,e),Wn.cross(vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Wn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,i),Ws.subVectors(r,i),Vl.subVectors(t,i);let l=Gs.dot(Vl),c=Ws.dot(Vl);if(l<=0&&c<=0)return e.copy(i);Gl.subVectors(t,s);let h=Gs.dot(Gl),f=Ws.dot(Gl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Gs,o);Wl.subVectors(t,r);let p=Gs.dot(Wl),g=Ws.dot(Wl);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ws,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return ff.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(ff,a);let d=1/(m+x+u);return o=x*d,a=u*d,e.copy(i).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Zl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Oh(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zl(o,r,t+1/3),this.g=Zl(o,r,t),this.b=Zl(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=gd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ne.fromWorkingColorSpace(Je.copy(this),t),Math.round(Ke(Je.r*255,0,255))*65536+Math.round(Ke(Je.g*255,0,255))*256+Math.round(Ke(Je.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Je.copy(this),e);let i=Je.r,s=Je.g,r=Je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=hn){ne.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,s=Je.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(zo);let i=Hr(Xi.h,zo.h,e),s=Hr(Xi.s,zo.s,e),r=Hr(Xi.l,zo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Bt;Bt.NAMES=gd;var O0=0,Ki=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=dr(),this.name="",this.blending=Qs,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bs=class extends Ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new R,Bo=new Rt,bn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zu,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Js(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Js(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Js(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Js(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zu&&(t.usage=this.usage),t}};var ga=class extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _a=class extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}},F0=0,Rn=new Kt,$l=new je,Xs=new R,xn=new wn,Ur=new wn,Be=new R,ke=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?_a:ga)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(xn.min,Ur.min),xn.expandByPoint(Be),Be.addVectors(xn.max,Ur.max),xn.expandByPoint(Be)):(xn.expandByPoint(Ur.min),xn.expandByPoint(Ur.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),Be.add(Xs)),s=Math.max(s,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new R,l[I]=new R;let c=new R,h=new R,f=new R,u=new Rt,p=new Rt,g=new Rt,x=new R,m=new R;function d(I,b,M){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),p.sub(u),g.sub(u);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(x),a[b].add(x),a[M].add(x),l[I].add(m),l[b].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,b=w.length;I<b;++I){let M=w[I],P=M.start,k=M.count;for(let z=P,X=P+k;z<X;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new R,_=new R,C=new R,T=new R;function A(I){C.fromBufferAttribute(s,I),T.copy(C);let b=a[I];v.copy(b),v.sub(C.multiplyScalar(C.dot(b))).normalize(),_.crossVectors(T,b);let P=_.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,b=w.length;I<b;++I){let M=w[I],P=M.start,k=M.count;for(let z=P,X=P+k;z<X;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,f=new R;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new bn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},df=new Kt,us=new Ms,ko=new ai,pf=new R,Ho=new R,Vo=new R,Go=new R,Jl=new R,Wo=new R,mf=new R,Xo=new R,Re=class extends je{constructor(t=new ke,e=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Jl.fromBufferAttribute(f,t),o?Wo.addScaledVector(Jl,h):Wo.addScaledVector(Jl.sub(e),h))}e.add(Wo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(ko.containsPoint(us.origin)===!1&&(us.intersectSphere(ko,pf)===null||us.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),us.copy(t.ray).applyMatrix4(df),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,C=v;_<C;_+=3){let T=a.getX(_),A=a.getX(_+1),I=a.getX(_+2);s=qo(this,d,t,i,c,h,f,T,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let w=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=qo(this,o,t,i,c,h,f,w,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,C=v;_<C;_+=3){let T=_,A=_+1,I=_+2;s=qo(this,d,t,i,c,h,f,T,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let w=m,v=m+1,_=m+2;s=qo(this,o,t,i,c,h,f,w,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function z0(n,t,e,i,s,r,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===oi,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xo);return c<e.near||c>e.far?null:{distance:c,point:Xo.clone(),object:n}}function qo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ho),n.getVertexPosition(l,Vo),n.getVertexPosition(c,Go);let h=z0(n,t,e,i,Ho,Vo,Go,mf);if(h){let f=new R;Zi.getBarycoord(mf,Ho,Vo,Go,f),s&&(h.uv=Zi.getInterpolatedAttribute(s,a,l,c,f,new Rt)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,a,l,c,f,new Rt)),o&&(h.normal=Zi.getInterpolatedAttribute(o,a,l,c,f,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};Zi.getNormal(Ho,Vo,Go,u.normal),h.face=u,h.barycoord=f}return h}var qn=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function g(x,m,d,w,v,_,C,T,A,I,b){let M=_/A,P=C/I,k=_/2,z=C/2,X=T/2,Z=A+1,q=I+1,tt=0,W=0,ot=new R;for(let lt=0;lt<q;lt++){let wt=lt*P-z;for(let qt=0;qt<Z;qt++){let ae=qt*M-k;ot[x]=ae*w,ot[m]=wt*v,ot[d]=X,c.push(ot.x,ot.y,ot.z),ot[x]=0,ot[m]=0,ot[d]=T>0?1:-1,h.push(ot.x,ot.y,ot.z),f.push(qt/A),f.push(1-lt/I),tt+=1}}for(let lt=0;lt<I;lt++)for(let wt=0;wt<A;wt++){let qt=u+wt+Z*lt,ae=u+wt+Z*(lt+1),N=u+(wt+1)+Z*(lt+1),H=u+(wt+1)+Z*lt;l.push(qt,ae,H),l.push(ae,N,H),W+=6}a.addGroup(p,W,b),p+=W,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function nn(n){let t={};for(let e=0;e<n.length;e++){let i=cr(n[e]);for(let s in i)t[s]=i[s]}return t}function B0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _d(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var k0={clone:cr,merge:nn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=B0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},xa=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new R,gf=new Rt,_f=new Rt,He=class extends xa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,gf,_f),e.subVectors(_f,gf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(er*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Ys=1,Jc=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new He(qs,Ys,t,e);r.layers=this.layers,this.add(r);let o=new He(qs,Ys,t,e);o.layers=this.layers,this.add(o);let a=new He(qs,Ys,t,e);a.layers=this.layers,this.add(a);let l=new He(qs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new He(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ya=class extends fn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kc=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:$i});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=si),new Jc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Kl=new R,G0=new R,W0=new kt,yn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kl.subVectors(i,e).cross(G0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Kl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||W0.getNormalMatrix(t),s=this.coplanarPoint(Kl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new ai,Yo=new R,Yr=class{constructor(t=new yn,e=new yn,i=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],w=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,m-p,_-d).normalize(),i[1].setComponents(l+r,u+c,m+p,_+d).normalize(),i[2].setComponents(l+o,u+h,m+g,_+w).normalize(),i[3].setComponents(l-o,u-h,m-g,_-w).normalize(),i[4].setComponents(l-a,u-f,m-x,_-v).normalize(),e===Si)i[5].setComponents(l+a,u+f,m+x,_+v).normalize();else if(e===fa)i[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Yo.x=s.normal.x>0?t.max.x:t.min.x,Yo.y=s.normal.y>0?t.max.y:t.min.y,Yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function X0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var va=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let w=d*u-o;for(let v=0;v<c;v++){let _=v*f-r;g.push(_,-w,0),x.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){let v=w+c*d,_=w+c*(d+1),C=w+1+c*(d+1),T=w+1+c*d;p.push(v,_,T),p.push(_,C,T)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fm=`uniform bool receiveShadow;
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
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Wm=`struct PhysicalMaterial {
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
}`,Xm=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,t_=`#define DISTANCE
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define MATCAP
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
}`,h_=`#define MATCAP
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
}`,u_=`#define NORMAL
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
}`,f_=`#define NORMAL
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
}`,d_=`#define PHONG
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
}`,p_=`#define PHONG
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
}`,m_=`#define STANDARD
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
}`,g_=`#define STANDARD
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
}`,__=`#define TOON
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
}`,x_=`#define TOON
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
}`,y_=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,b_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:Z0,alphamap_pars_fragment:$0,alphatest_fragment:J0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:fm,color_pars_vertex:dm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:_m,displacementmap_pars_vertex:xm,displacementmap_vertex:ym,emissivemap_fragment:vm,emissivemap_pars_fragment:Mm,colorspace_fragment:bm,colorspace_pars_fragment:Sm,envmap_fragment:wm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Tm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:zm,envmap_vertex:Cm,fog_vertex:Rm,fog_pars_vertex:Pm,fog_fragment:Im,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Um,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Om,lights_pars_begin:Fm,lights_toon_fragment:Bm,lights_toon_pars_fragment:km,lights_phong_fragment:Hm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Km,map_fragment:jm,map_pars_fragment:Qm,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:fg,normal_vertex:dg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:xg,opaque_fragment:yg,packing:vg,premultiplied_alpha_fragment:Mg,project_vertex:bg,dithering_fragment:Sg,dithering_pars_fragment:wg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Cg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Pg,skinbase_vertex:Ig,skinning_pars_vertex:Lg,skinning_vertex:Dg,skinnormal_vertex:Ug,specularmap_fragment:Ng,specularmap_pars_fragment:Og,tonemapping_fragment:Fg,tonemapping_pars_fragment:zg,transmission_fragment:Bg,transmission_pars_fragment:kg,uv_pars_fragment:Hg,uv_pars_vertex:Vg,uv_vertex:Gg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:Zg,cube_vert:$g,cube_frag:Jg,depth_vert:Kg,depth_frag:jg,distanceRGBA_vert:Qg,distanceRGBA_frag:t_,equirect_vert:e_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:o_,meshlambert_vert:a_,meshlambert_frag:l_,meshmatcap_vert:c_,meshmatcap_frag:h_,meshnormal_vert:u_,meshnormal_frag:f_,meshphong_vert:d_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:__,meshtoon_frag:x_,points_vert:y_,points_frag:v_,shadow_vert:M_,shadow_frag:b_,sprite_vert:S_,sprite_frag:w_},at={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ii={basic:{uniforms:nn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:nn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:nn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:nn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:nn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:nn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:nn([at.points,at.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:nn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:nn([at.common,at.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:nn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:nn([at.sprite,at.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:nn([at.common,at.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:nn([at.lights,at.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ii.physical={uniforms:nn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Zo={r:0,b:0,g:0},ds=new Pn,E_=new Kt;function T_(n,t,e,i,s,r,o){let a=new Bt(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function g(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?e:t).get(v)),v}function x(w){let v=!1,_=g(w);_===null?d(a,l):_&&_.isColor&&(d(_,1),v=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Ha)?(h===void 0&&(h=new Re(new qn(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:cr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(v.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(ds)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==ue,(f!==_||u!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Re(new va(2,2),new li({name:"BackgroundMaterial",uniforms:cr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,v){w.getRGB(Zo,_d(n)),i.buffers.color.setClear(Zo.r,Zo.g,Zo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(a,l)},render:x,addToRenderList:m}}function A_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(M,P,k,z,X){let Z=!1,q=f(z,k,P);r!==q&&(r=q,c(r.object)),Z=p(M,z,k,X),Z&&g(M,z,k,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,_(M,P,k,z),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,P,k){let z=k.wireframe===!0,X=i[M.id];X===void 0&&(X={},i[M.id]=X);let Z=X[P.id];Z===void 0&&(Z={},X[P.id]=Z);let q=Z[z];return q===void 0&&(q=u(l()),Z[z]=q),q}function u(M){let P=[],k=[],z=[];for(let X=0;X<e;X++)P[X]=0,k[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,P,k,z){let X=r.attributes,Z=P.attributes,q=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let lt=X[W],wt=Z[W];if(wt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),lt===void 0||lt.attribute!==wt||wt&&lt.data!==wt.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function g(M,P,k,z){let X={},Z=P.attributes,q=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let lt=Z[W];lt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));let wt={};wt.attribute=lt,lt&&lt.data&&(wt.data=lt.data),X[W]=wt,q++}r.attributes=X,r.attributesNum=q,r.index=z}function x(){let M=r.newAttributes;for(let P=0,k=M.length;P<k;P++)M[P]=0}function m(M){d(M,0)}function d(M,P){let k=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;k[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),X[M]!==P&&(n.vertexAttribDivisor(M,P),X[M]=P)}function w(){let M=r.newAttributes,P=r.enabledAttributes;for(let k=0,z=P.length;k<z;k++)P[k]!==M[k]&&(n.disableVertexAttribArray(k),P[k]=0)}function v(M,P,k,z,X,Z,q){q===!0?n.vertexAttribIPointer(M,P,k,X,Z):n.vertexAttribPointer(M,P,k,z,X,Z)}function _(M,P,k,z){x();let X=z.attributes,Z=k.getAttributes(),q=P.defaultAttributeValues;for(let tt in Z){let W=Z[tt];if(W.location>=0){let ot=X[tt];if(ot===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let lt=ot.normalized,wt=ot.itemSize,qt=t.get(ot);if(qt===void 0)continue;let ae=qt.buffer,N=qt.type,H=qt.bytesPerElement,Q=N===n.INT||N===n.UNSIGNED_INT||ot.gpuType===Rh;if(ot.isInterleavedBufferAttribute){let J=ot.data,st=J.stride,yt=ot.offset;if(J.isInstancedInterleavedBuffer){for(let Ut=0;Ut<W.locationSize;Ut++)d(W.location+Ut,J.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)m(W.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Ut=0;Ut<W.locationSize;Ut++)v(W.location+Ut,wt/W.locationSize,N,lt,st*H,(yt+wt/W.locationSize*Ut)*H,Q)}else{if(ot.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)d(W.location+J,ot.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let J=0;J<W.locationSize;J++)m(W.location+J);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let J=0;J<W.locationSize;J++)v(W.location+J,wt/W.locationSize,N,lt,wt*H,wt/W.locationSize*J*H,Q)}}else if(q!==void 0){let lt=q[tt];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(W.location,lt);break;case 3:n.vertexAttrib3fv(W.location,lt);break;case 4:n.vertexAttrib4fv(W.location,lt);break;default:n.vertexAttrib1fv(W.location,lt)}}}}w()}function C(){I();for(let M in i){let P=i[M];for(let k in P){let z=P[k];for(let X in z)h(z[X].object),delete z[X];delete P[k]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let k in P){let z=P[k];for(let X in z)h(z[X].object),delete z[X];delete P[k]}delete i[M.id]}function A(M){for(let P in i){let k=i[P];if(k[M.id]===void 0)continue;let z=k[M.id];for(let X in z)h(z[X].object),delete z[X];delete k[M.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function C_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,i,1)}function l(c,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function R_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Xn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===ro&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ei&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ri&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:T}}function P_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new yn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,v=w*4,_=d.clippingState||null;l.value=_,_=h(g,u,v,p);for(let C=0;C!==v;++C)_[C]=e[C];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(w,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function I_(n){let t=new WeakMap;function e(o,a){return a===_c?o.mapping=rr:a===xc&&(o.mapping=or),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===_c||a===xc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Kc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ma=class extends xa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ks=4,xf=[.125,.215,.35,.446,.526,.582],_s=20,jl=new Ma,yf=new Bt,Ql=null,tc=0,ec=0,nc=!1,ms=(1+Math.sqrt(5))/2,Zs=1/ms,vf=[new R(-ms,Zs,0),new R(ms,Zs,0),new R(-Zs,0,ms),new R(Zs,0,ms),new R(0,ms,-Zs),new R(0,ms,Zs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ba=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ql=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ql,tc,ec),this._renderer.xr.enabled=nc,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ql=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:ro,format:Xn,colorSpace:fr,depthBuffer:!1},s=Mf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L_(r)),this._blurMaterial=D_(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,jl)}_sceneToCubeUV(t,e,i,s){let a=new He(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(yf),h.toneMapping=Ji,h.autoClear=!1;let p=new bs({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new Re(new qn,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(yf),x=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):w===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let v=this._cubeSize;$o(s,w*v,d>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$o(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,jl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vf[(s-r-1)%vf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Re(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*_s-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let d=[],w=0;for(let A=0;A<_s;++A){let I=A/x,b=Math.exp(-I*I/2);d.push(b),A===0?w+=b:A<m&&(w+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let _=this._sizeLods[s],C=3*_*(s>v-Ks?s-v+Ks:0),T=4*(this._cubeSize-_);$o(e,C,T,3*_,2*_),l.setRenderTarget(e),l.render(f,jl)}};function L_(n){let t=[],e=[],i=[],s=n,r=n-Ks+1+xf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ks?l=xf[o-n+Ks-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,d=1,w=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,I=T>2?0:-1,b=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];w.set(b,x*g*T),v.set(u,m*g*T);let M=[T,T,T,T,T,T];_.set(M,d*g*T)}let C=new ke;C.setAttribute("position",new bn(w,x)),C.setAttribute("uv",new bn(v,m)),C.setAttribute("faceIndex",new bn(_,d)),t.push(C),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Mf(n,t,e){let i=new Ai(n,t,e);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $o(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function D_(n,t,e){let i=new Float32Array(_s),s=new R(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function bf(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Sf(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function U_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===_c||l===xc,h=l===rr||l===or;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ba(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ba(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function N_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function O_(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let v=0,_=w.length;v<_;v+=3){let C=w[v+0],T=w[v+1],A=w[v+2];u.push(C,T,T,A,A,C)}}else if(g!==void 0){let w=g.array;x=g.version;for(let v=0,_=w.length/3-1;v<_;v+=3){let C=v+0,T=v+1,A=v+2;u.push(C,T,T,A,A,C)}}else return;let m=new(md(u)?_a:ga)(u,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function F_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*o),e.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,u*o,g),e.update(p,i,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function f(u,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)c(u[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,x,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*x[w];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function z_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function B_(n,t,e){let i=new WeakMap,s=new fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*C*4*f),A=new ma(T,_,C,f);A.type=ri,A.needsUpdate=!0;let I=v*4;for(let M=0;M<f;M++){let P=m[M],k=d[M],z=w[M],X=_*C*4*M;for(let Z=0;Z<P.count;Z++){let q=Z*I;p===!0&&(s.fromBufferAttribute(P,Z),T[X+q+0]=s.x,T[X+q+1]=s.y,T[X+q+2]=s.z,T[X+q+3]=0),g===!0&&(s.fromBufferAttribute(k,Z),T[X+q+4]=s.x,T[X+q+5]=s.y,T[X+q+6]=s.z,T[X+q+7]=0),x===!0&&(s.fromBufferAttribute(z,Z),T[X+q+8]=s.x,T[X+q+9]=s.y,T[X+q+10]=s.z,T[X+q+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Rt(_,C)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function k_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Sa=class extends fn{constructor(t,e,i,s,r,o,a,l,c,h=tr){if(h!==tr&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===tr&&(i=vs),i===void 0&&h===lr&&(i=ar),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yd=new fn,wf=new Sa(1,1),vd=new ma,Md=new $c,bd=new ya,Ef=[],Tf=[],Af=new Float32Array(16),Cf=new Float32Array(9),Rf=new Float32Array(4);function pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wa(n,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function H_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function W_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function X_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,i))return;Rf.set(i),n.uniformMatrix2fv(this.addr,!1,Rf),Oe(e,i)}}function q_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,i))return;Cf.set(i),n.uniformMatrix3fv(this.addr,!1,Cf),Oe(e,i)}}function Y_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,i))return;Af.set(i),n.uniformMatrix4fv(this.addr,!1,Af),Oe(e,i)}}function Z_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function j_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wf.compareFunction=pd,r=wf):r=yd,e.setTexture2D(t||r,s)}function ix(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Md,s)}function sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bd,s)}function rx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||vd,s)}function ox(n){switch(n){case 5126:return H_;case 35664:return V_;case 35665:return G_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return $_;case 35668:case 35672:return J_;case 35669:case 35673:return K_;case 5125:return j_;case 36294:return Q_;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ax(n,t){n.uniform1fv(this.addr,t)}function lx(n,t){let e=pr(t,this.size,2);n.uniform2fv(this.addr,e)}function cx(n,t){let e=pr(t,this.size,3);n.uniform3fv(this.addr,e)}function hx(n,t){let e=pr(t,this.size,4);n.uniform4fv(this.addr,e)}function ux(n,t){let e=pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function fx(n,t){let e=pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dx(n,t){let e=pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function px(n,t){n.uniform1iv(this.addr,t)}function mx(n,t){n.uniform2iv(this.addr,t)}function gx(n,t){n.uniform3iv(this.addr,t)}function _x(n,t){n.uniform4iv(this.addr,t)}function xx(n,t){n.uniform1uiv(this.addr,t)}function yx(n,t){n.uniform2uiv(this.addr,t)}function vx(n,t){n.uniform3uiv(this.addr,t)}function Mx(n,t){n.uniform4uiv(this.addr,t)}function bx(n,t,e){let i=this.cache,s=t.length,r=Wa(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||yd,r[o])}function Sx(n,t,e){let i=this.cache,s=t.length,r=Wa(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Md,r[o])}function wx(n,t,e){let i=this.cache,s=t.length,r=Wa(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bd,r[o])}function Ex(n,t,e){let i=this.cache,s=t.length,r=Wa(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vd,r[o])}function Tx(n){switch(n){case 5126:return ax;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return _x;case 5125:return xx;case 36294:return yx;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}var jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ox(e.type)}},Qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ic=/(\w+)(\])?(\[|\.)?/g;function Pf(n,t){n.seq.push(t),n.map[t.id]=t}function Ax(n,t,e){let i=n.name,s=i.length;for(ic.lastIndex=0;;){let r=ic.exec(i),o=ic.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(e,c===void 0?new jc(a,n,t):new Qc(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new th(a),Pf(e,f)),e=f}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ax(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function If(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Cx=37297,Rx=0;function Px(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Lf=new kt;function Ix(n){ne._getMatrix(Lf,ne.workingColorSpace,n);let t=`mat3( ${Lf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case Va:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Df(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Px(n.getShaderSource(t),o)}else return s}function Lx(n,t){let e=Ix(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dx(n,t){let e;switch(t){case Gp:e="Linear";break;case Wp:e="Reinhard";break;case Xp:e="Cineon";break;case qp:e="ACESFilmic";break;case Zp:e="AgX";break;case $p:e="Neutral";break;case Yp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new R;function Ux(){ne.getLuminanceCoefficients(Jo);let n=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Ox(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function kr(n){return n!==""}function Uf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(n){return n.replace(zx,kx)}var Bx=new Map;function kx(n,t){let e=Zt[t];if(e===void 0){let i=Bx.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return eh(e)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(n){return n.replace(Hx,Vx)}function Vx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Gx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Wx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===or&&(t="ENVMAP_MODE_REFRACTION"),t}function qx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ch:t="ENVMAP_BLENDING_MULTIPLY";break;case Hp:t="ENVMAP_BLENDING_MIX";break;case Vp:t="ENVMAP_BLENDING_ADD";break}return t}function Yx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Zx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Gx(e),c=Wx(e),h=Xx(e),f=qx(e),u=Yx(e),p=Nx(e),g=Ox(r),x=s.createProgram(),m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),d.length>0&&(d+=`
`)):(m=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),d=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ji?Dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Lx("linearToOutputTexel",e.outputColorSpace),Ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=eh(o),o=Uf(o,e),o=Nf(o,e),a=eh(a),a=Uf(a,e),a=Nf(a,e),o=Of(o),a=Of(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=w+m+o,_=w+d+a,C=If(s,s.VERTEX_SHADER,v),T=If(s,s.FRAGMENT_SHADER,_);s.attachShader(x,C),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(C).trim(),X=s.getShaderInfoLog(T).trim(),Z=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,T);else{let tt=Df(s,C,"vertex"),W=Df(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+tt+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||X==="")&&(q=!1);q&&(P.diagnostics={runnable:Z,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(C),s.deleteShader(T),I=new ir(s,x),b=Fx(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Cx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var $x=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ih(t),e.set(t,i)),i}},ih=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function Jx(n,t,e,i,s,r,o){let a=new qr,l=new nh,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,k,z){let X=k.fog,Z=z.geometry,q=b.isMeshStandardMaterial?k.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),W=tt&&tt.mapping===Ha?tt.image.height:null,ot=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wt=lt!==void 0?lt.length:0,qt=0;Z.morphAttributes.position!==void 0&&(qt=1),Z.morphAttributes.normal!==void 0&&(qt=2),Z.morphAttributes.color!==void 0&&(qt=3);let ae,N,H,Q;if(ot){let le=ii[ot];ae=le.vertexShader,N=le.fragmentShader}else ae=b.vertexShader,N=b.fragmentShader,l.update(b),H=l.getVertexShaderID(b),Q=l.getFragmentShaderID(b);let J=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),yt=z.isInstancedMesh===!0,Ut=z.isBatchedMesh===!0,ce=!!b.map,Pt=!!b.matcap,Jt=!!tt,U=!!b.aoMap,Ue=!!b.lightMap,Ft=!!b.bumpMap,xt=!!b.normalMap,rt=!!b.displacementMap,he=!!b.emissiveMap,Ct=!!b.metalnessMap,E=!!b.roughnessMap,y=b.anisotropy>0,B=b.clearcoat>0,K=b.dispersion>0,et=b.iridescence>0,$=b.sheen>0,Et=b.transmission>0,ht=y&&!!b.anisotropyMap,mt=B&&!!b.clearcoatMap,ee=B&&!!b.clearcoatNormalMap,nt=B&&!!b.clearcoatRoughnessMap,gt=et&&!!b.iridescenceMap,Lt=et&&!!b.iridescenceThicknessMap,Nt=$&&!!b.sheenColorMap,_t=$&&!!b.sheenRoughnessMap,jt=!!b.specularMap,Yt=!!b.specularColorMap,ge=!!b.specularIntensityMap,D=Et&&!!b.transmissionMap,ct=Et&&!!b.thicknessMap,Y=!!b.gradientMap,j=!!b.alphaMap,pt=b.alphaTest>0,ut=!!b.alphaHash,Vt=!!b.extensions,Ce=Ji;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ce=n.toneMapping);let Ze={shaderID:ot,shaderType:b.type,shaderName:b.name,vertexShader:ae,fragmentShader:N,defines:b.defines,customVertexShaderID:H,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&z._colorsTexture!==null,instancing:yt,instancingColor:yt&&z.instanceColor!==null,instancingMorph:yt&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:fr,alphaToCoverage:!!b.alphaToCoverage,map:ce,matcap:Pt,envMap:Jt,envMapMode:Jt&&tt.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:Ue,bumpMap:Ft,normalMap:xt,displacementMap:u&&rt,emissiveMap:he,normalMapObjectSpace:xt&&b.normalMapType===Qp,normalMapTangentSpace:xt&&b.normalMapType===dd,metalnessMap:Ct,roughnessMap:E,anisotropy:y,anisotropyMap:ht,clearcoat:B,clearcoatMap:mt,clearcoatNormalMap:ee,clearcoatRoughnessMap:nt,dispersion:K,iridescence:et,iridescenceMap:gt,iridescenceThicknessMap:Lt,sheen:$,sheenColorMap:Nt,sheenRoughnessMap:_t,specularMap:jt,specularColorMap:Yt,specularIntensityMap:ge,transmission:Et,transmissionMap:D,thicknessMap:ct,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Qs&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:pt,alphaHash:ut,combine:b.combine,mapUv:ce&&x(b.map.channel),aoMapUv:U&&x(b.aoMap.channel),lightMapUv:Ue&&x(b.lightMap.channel),bumpMapUv:Ft&&x(b.bumpMap.channel),normalMapUv:xt&&x(b.normalMap.channel),displacementMapUv:rt&&x(b.displacementMap.channel),emissiveMapUv:he&&x(b.emissiveMap.channel),metalnessMapUv:Ct&&x(b.metalnessMap.channel),roughnessMapUv:E&&x(b.roughnessMap.channel),anisotropyMapUv:ht&&x(b.anisotropyMap.channel),clearcoatMapUv:mt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(b.sheenRoughnessMap.channel),specularMapUv:jt&&x(b.specularMap.channel),specularColorMapUv:Yt&&x(b.specularColorMap.channel),specularIntensityMapUv:ge&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:ct&&x(b.thicknessMap.channel),alphaMapUv:j&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(xt||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(ce||j),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:st,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:qt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ce,decodeVideoTexture:ce&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:he&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vn,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Vt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&b.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(w(M,b),v(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],P;if(M){let k=ii[M];P=k0.clone(k.uniforms)}else P=b.uniforms;return P}function C(b,M){let P;for(let k=0,z=h.length;k<z;k++){let X=h[k];if(X.cacheKey===M){P=X,++P.usedTimes;break}}return P===void 0&&(P=new Zx(n,M,b,r),h.push(P)),P}function T(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function Kx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function jx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function zf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,p,g,x,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function a(f,u,p,g,x,m){let d=o(f,u,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,u,p,g,x,m){let d=o(f,u,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||jx),i.length>1&&i.sort(u||zf),s.length>1&&s.sort(u||zf)}function h(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Qx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Bf,n.set(i,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function t1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Bt};break;case"SpotLight":e={position:new R,direction:new R,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function e1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var n1=0;function i1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function s1(n){let t=new t1,e=e1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let s=new R,r=new Kt,o=new Kt;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,w=0,v=0,_=0,C=0,T=0,A=0;c.sort(i1);for(let b=0,M=c.length;b<M;b++){let P=c[b],k=P.color,z=P.intensity,X=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*z,f+=k.g*z,u+=k.b*z;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],z);A++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,W=e.get(P);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=q,p++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(k).multiplyScalar(z),q.distance=X,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[x]=q;let tt=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,tt.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=tt.matrix,P.castShadow){let W=e.get(P);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=Z,_++}x++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(k).multiplyScalar(z),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=q,m++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let tt=P.shadow,W=e.get(P);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,W.shadowCameraNear=tt.camera.near,W.shadowCameraFar=tt.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(z),q.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[d]=q,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==w||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==C||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=w,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=C,I.numLightProbes=A,i.version=n1++)}function l(c,h){let f=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let v=c[d];if(v.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function kf(n){let t=new s1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function r1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kf(n),t.set(s,[a])):r>=o.length?(a=new kf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var sh=class extends Ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rh=class extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`;function l1(n,t,e){let i=new Yr,s=new Rt,r=new Rt,o=new fe,a=new sh({depthPacking:jp}),l=new rh,c={},h=e.maxTextureSize,f={[oi]:un,[un]:oi,[vn]:vn},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:o1,fragmentShader:a1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Re(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let d=this.type;this.render=function(T,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending($i),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=d!==bi&&this.type===bi,X=d===bi&&this.type!==bi;for(let Z=0,q=T.length;Z<q;Z++){let tt=T[Z],W=tt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();if(s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||z===!0||X===!0){let wt=this.type!==bi?{minFilter:Mn,magFilter:Mn}:{};W.map!==null&&W.map.dispose(),W.map=new Ai(s.x,s.y,wt),W.map.texture.name=tt.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let lt=W.getViewportCount();for(let wt=0;wt<lt;wt++){let qt=W.getViewport(wt);o.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),k.viewport(o),W.updateMatrices(tt,wt),i=W.getFrustum(),_(A,I,W.camera,tt,this.type)}W.isPointLightShadow!==!0&&this.type===bi&&w(W,I),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,P)};function w(T,A){let I=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ai(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,I,u,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,I,p,x,null)}function v(T,A,I,b){let M=null,P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=M.uuid,z=A.uuid,X=c[k];X===void 0&&(X={},c[k]=X);let Z=X[z];Z===void 0&&(Z=M.clone(),X[z]=Z,A.addEventListener("dispose",C)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,b===bi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=n.properties.get(M);k.light=I}return M}function _(T,A,I,b,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===bi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let z=t.update(T),X=T.material;if(Array.isArray(X)){let Z=z.groups;for(let q=0,tt=Z.length;q<tt;q++){let W=Z[q],ot=X[W.materialIndex];if(ot&&ot.visible){let lt=v(T,ot,b,M);T.onBeforeShadow(n,T,A,I,z,lt,W),n.renderBufferDirect(I,null,z,lt,T,W),T.onAfterShadow(n,T,A,I,z,lt,W)}}}else if(X.visible){let Z=v(T,X,b,M);T.onBeforeShadow(n,T,A,I,z,Z,null),n.renderBufferDirect(I,null,z,Z,T,null),T.onAfterShadow(n,T,A,I,z,Z,null)}}let k=T.children;for(let z=0,X=k.length;z<X;z++)_(k[z],A,I,b,M)}function C(T){T.target.removeEventListener("dispose",C);for(let I in c){let b=c[I],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var c1={[hc]:uc,[fc]:mc,[dc]:gc,[sr]:pc,[uc]:hc,[mc]:fc,[gc]:dc,[pc]:sr};function h1(n,t){function e(){let D=!1,ct=new fe,Y=null,j=new fe(0,0,0,0);return{setMask:function(pt){Y!==pt&&!D&&(n.colorMask(pt,pt,pt,pt),Y=pt)},setLocked:function(pt){D=pt},setClear:function(pt,ut,Vt,Ce,Ze){Ze===!0&&(pt*=Ce,ut*=Ce,Vt*=Ce),ct.set(pt,ut,Vt,Ce),j.equals(ct)===!1&&(n.clearColor(pt,ut,Vt,Ce),j.copy(ct))},reset:function(){D=!1,Y=null,j.set(-1,0,0,0)}}}function i(){let D=!1,ct=!1,Y=null,j=null,pt=null;return{setReversed:function(ut){if(ct!==ut){let Vt=t.get("EXT_clip_control");ct?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=pt;pt=null,this.setClear(Ce)}ct=ut},getReversed:function(){return ct},setTest:function(ut){ut?J(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!D&&(n.depthMask(ut),Y=ut)},setFunc:function(ut){if(ct&&(ut=c1[ut]),j!==ut){switch(ut){case hc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=ut}},setLocked:function(ut){D=ut},setClear:function(ut){pt!==ut&&(ct&&(ut=1-ut),n.clearDepth(ut),pt=ut)},reset:function(){D=!1,Y=null,j=null,pt=null,ct=!1}}}function s(){let D=!1,ct=null,Y=null,j=null,pt=null,ut=null,Vt=null,Ce=null,Ze=null;return{setTest:function(le){D||(le?J(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(le){ct!==le&&!D&&(n.stencilMask(le),ct=le)},setFunc:function(le,kn,mi){(Y!==le||j!==kn||pt!==mi)&&(n.stencilFunc(le,kn,mi),Y=le,j=kn,pt=mi)},setOp:function(le,kn,mi){(ut!==le||Vt!==kn||Ce!==mi)&&(n.stencilOp(le,kn,mi),ut=le,Vt=kn,Ce=mi)},setLocked:function(le){D=le},setClear:function(le){Ze!==le&&(n.clearStencil(le),Ze=le)},reset:function(){D=!1,ct=null,Y=null,j=null,pt=null,ut=null,Vt=null,Ce=null,Ze=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,w=null,v=null,_=null,C=null,T=null,A=new Bt(0,0,0),I=0,b=!1,M=null,P=null,k=null,z=null,X=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,tt=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=tt>=2);let ot=null,lt={},wt=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),ae=new fe().fromArray(wt),N=new fe().fromArray(qt);function H(D,ct,Y,j){let pt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(D,ut),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<Y;Vt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(ct+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return ut}let Q={};Q[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(sr),Ft(!1),xt(ku),J(n.CULL_FACE),U($i);function J(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function st(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function yt(D,ct){return f[D]!==ct?(n.bindFramebuffer(D,ct),f[D]=ct,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ct),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ut(D,ct){let Y=p,j=!1;if(D){Y=u.get(ct),Y===void 0&&(Y=[],u.set(ct,Y));let pt=D.textures;if(Y.length!==pt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Vt=pt.length;ut<Vt;ut++)Y[ut]=n.COLOR_ATTACHMENT0+ut;Y.length=pt.length,j=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,j=!0);j&&n.drawBuffers(Y)}function ce(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let Pt={[gs]:n.FUNC_ADD,[wp]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};Pt[Tp]=n.MIN,Pt[Ap]=n.MAX;let Jt={[Cp]:n.ZERO,[Rp]:n.ONE,[Pp]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[Op]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[Lp]:n.DST_ALPHA,[Ip]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[Np]:n.ONE_MINUS_DST_COLOR,[Dp]:n.ONE_MINUS_DST_ALPHA,[Fp]:n.CONSTANT_COLOR,[zp]:n.ONE_MINUS_CONSTANT_COLOR,[Bp]:n.CONSTANT_ALPHA,[kp]:n.ONE_MINUS_CONSTANT_ALPHA};function U(D,ct,Y,j,pt,ut,Vt,Ce,Ze,le){if(D===$i){x===!0&&(st(n.BLEND),x=!1);return}if(x===!1&&(J(n.BLEND),x=!0),D!==Sp){if(D!==m||le!==b){if((d!==gs||_!==gs)&&(n.blendEquation(n.FUNC_ADD),d=gs,_=gs),le)switch(D){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hu:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,v=null,C=null,T=null,A.set(0,0,0),I=0,m=D,b=le}return}pt=pt||ct,ut=ut||Y,Vt=Vt||j,(ct!==d||pt!==_)&&(n.blendEquationSeparate(Pt[ct],Pt[pt]),d=ct,_=pt),(Y!==w||j!==v||ut!==C||Vt!==T)&&(n.blendFuncSeparate(Jt[Y],Jt[j],Jt[ut],Jt[Vt]),w=Y,v=j,C=ut,T=Vt),(Ce.equals(A)===!1||Ze!==I)&&(n.blendColor(Ce.r,Ce.g,Ce.b,Ze),A.copy(Ce),I=Ze),m=D,b=!1}function Ue(D,ct){D.side===vn?st(n.CULL_FACE):J(n.CULL_FACE);let Y=D.side===un;ct&&(Y=!Y),Ft(Y),D.blending===Qs&&D.transparent===!1?U($i):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let j=D.stencilWrite;a.setTest(j),j&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),he(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function xt(D){D!==Mp?(J(n.CULL_FACE),D!==P&&(D===ku?n.cullFace(n.BACK):D===bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),P=D}function rt(D){D!==k&&(q&&n.lineWidth(D),k=D)}function he(D,ct,Y){D?(J(n.POLYGON_OFFSET_FILL),(z!==ct||X!==Y)&&(n.polygonOffset(ct,Y),z=ct,X=Y)):st(n.POLYGON_OFFSET_FILL)}function Ct(D){D?J(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function E(D){D===void 0&&(D=n.TEXTURE0+Z-1),ot!==D&&(n.activeTexture(D),ot=D)}function y(D,ct,Y){Y===void 0&&(ot===null?Y=n.TEXTURE0+Z-1:Y=ot);let j=lt[Y];j===void 0&&(j={type:void 0,texture:void 0},lt[Y]=j),(j.type!==D||j.texture!==ct)&&(ot!==Y&&(n.activeTexture(Y),ot=Y),n.bindTexture(D,ct||Q[D]),j.type=D,j.texture=ct)}function B(){let D=lt[ot];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(D){ae.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ae.copy(D))}function _t(D){N.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),N.copy(D))}function jt(D,ct){let Y=c.get(ct);Y===void 0&&(Y=new WeakMap,c.set(ct,Y));let j=Y.get(D);j===void 0&&(j=n.getUniformBlockIndex(ct,D.name),Y.set(D,j))}function Yt(D,ct){let j=c.get(ct).get(D);l.get(ct)!==j&&(n.uniformBlockBinding(ct,j,D.__bindingPointIndex),l.set(ct,j))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ot=null,lt={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,w=null,v=null,_=null,C=null,T=null,A=new Bt(0,0,0),I=0,b=!1,M=null,P=null,k=null,z=null,X=null,ae.set(0,0,n.canvas.width,n.canvas.height),N.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:st,bindFramebuffer:yt,drawBuffers:Ut,useProgram:ce,setBlending:U,setMaterial:Ue,setFlipSided:Ft,setCullFace:xt,setLineWidth:rt,setPolygonOffset:he,setScissorTest:Ct,activeTexture:E,bindTexture:y,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:et,texImage2D:gt,texImage3D:Lt,updateUBOMapping:jt,uniformBlockBinding:Yt,texStorage2D:ee,texStorage3D:nt,texSubImage2D:$,texSubImage3D:Et,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Nt,viewport:_t,reset:ge}}function Hf(n,t,e,i){let s=u1(i);switch(e){case ad:return n*t;case cd:return n*t;case hd:return n*t*2;case Lh:return n*t/s.components*s.byteLength;case Dh:return n*t/s.components*s.byteLength;case ud:return n*t*2/s.components*s.byteLength;case Uh:return n*t*2/s.components*s.byteLength;case ld:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case Nh:return n*t*4/s.components*s.byteLength;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(n,16)*Math.max(t,8)/4;case vc:case bc:return Math.max(n,8)*Math.max(t,8)/2;case wc:case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ha:case Hc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fd:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u1(n){switch(n){case Ei:case sd:return{byteLength:1,components:1};case Wr:case rd:case ro:return{byteLength:2,components:1};case Ph:case Ih:return{byteLength:2,components:4};case vs:case Rh:case ri:return{byteLength:4,components:1};case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function f1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return p?new OffscreenCanvas(E,y):da("canvas")}function x(E,y,B){let K=1,et=Ct(E);if((et.width>B||et.height>B)&&(K=B/Math.max(et.width,et.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let $=Math.floor(K*et.width),Et=Math.floor(K*et.height);f===void 0&&(f=g($,Et));let ht=y?g($,Et):f;return ht.width=$,ht.height=Et,ht.getContext("2d").drawImage(E,0,0,$,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Et+")."),ht}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(E,y,B,K,et=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=y;if(y===n.RED&&(B===n.FLOAT&&($=n.R32F),B===n.HALF_FLOAT&&($=n.R16F),B===n.UNSIGNED_BYTE&&($=n.R8)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.R8UI),B===n.UNSIGNED_SHORT&&($=n.R16UI),B===n.UNSIGNED_INT&&($=n.R32UI),B===n.BYTE&&($=n.R8I),B===n.SHORT&&($=n.R16I),B===n.INT&&($=n.R32I)),y===n.RG&&(B===n.FLOAT&&($=n.RG32F),B===n.HALF_FLOAT&&($=n.RG16F),B===n.UNSIGNED_BYTE&&($=n.RG8)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RG8UI),B===n.UNSIGNED_SHORT&&($=n.RG16UI),B===n.UNSIGNED_INT&&($=n.RG32UI),B===n.BYTE&&($=n.RG8I),B===n.SHORT&&($=n.RG16I),B===n.INT&&($=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGB8UI),B===n.UNSIGNED_SHORT&&($=n.RGB16UI),B===n.UNSIGNED_INT&&($=n.RGB32UI),B===n.BYTE&&($=n.RGB8I),B===n.SHORT&&($=n.RGB16I),B===n.INT&&($=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGBA8UI),B===n.UNSIGNED_SHORT&&($=n.RGBA16UI),B===n.UNSIGNED_INT&&($=n.RGBA32UI),B===n.BYTE&&($=n.RGBA8I),B===n.SHORT&&($=n.RGBA16I),B===n.INT&&($=n.RGBA32I)),y===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),y===n.RGBA){let Et=et?Va:ne.getTransfer(K);B===n.FLOAT&&($=n.RGBA32F),B===n.HALF_FLOAT&&($=n.RGBA16F),B===n.UNSIGNED_BYTE&&($=Et===ue?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(E,y){let B;return E?y===null||y===vs||y===ar?B=n.DEPTH24_STENCIL8:y===ri?B=n.DEPTH32F_STENCIL8:y===Wr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===vs||y===ar?B=n.DEPTH_COMPONENT24:y===ri?B=n.DEPTH_COMPONENT32F:y===Wr&&(B=n.DEPTH_COMPONENT16),B}function C(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Mn&&E.minFilter!==si?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),I(y),y.isVideoTexture&&h.delete(y)}function A(E){let y=E.target;y.removeEventListener("dispose",A),M(y)}function I(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,K=u.get(B);if(K){let et=K[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(E),Object.keys(K).length===0&&u.delete(B)}i.remove(E)}function b(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let B=E.source,K=u.get(B);delete K[y.__cacheKey],o.memory.textures--}function M(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let et=0;et<y.__webglFramebuffer[K].length;et++)n.deleteFramebuffer(y.__webglFramebuffer[K][et]);else n.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)n.deleteFramebuffer(y.__webglFramebuffer[K]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=E.textures;for(let K=0,et=B.length;K<et;K++){let $=i.get(B[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(B[K])}i.remove(E)}let P=0;function k(){P=0}function z(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function X(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Z(E,y){let B=i.get(E);if(E.isVideoTexture&&rt(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(B,E,y);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function q(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){N(B,E,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function tt(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){N(B,E,y);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function W(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){H(B,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let ot={[Gr]:n.REPEAT,[xs]:n.CLAMP_TO_EDGE,[yc]:n.MIRRORED_REPEAT},lt={[Mn]:n.NEAREST,[Jp]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Pl]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},wt={[t0]:n.NEVER,[o0]:n.ALWAYS,[e0]:n.LESS,[pd]:n.LEQUAL,[n0]:n.EQUAL,[r0]:n.GEQUAL,[i0]:n.GREATER,[s0]:n.NOTEQUAL};function qt(E,y){if(y.type===ri&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===si||y.magFilter===Pl||y.magFilter===Po||y.magFilter===ys||y.minFilter===si||y.minFilter===Pl||y.minFilter===Po||y.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ot[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ot[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ot[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,lt[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,lt[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Mn||y.minFilter!==Po&&y.minFilter!==ys||y.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ae(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let K=y.source,et=u.get(K);et===void 0&&(et={},u.set(K,et));let $=X(y);if($!==E.__cacheKey){et[$]===void 0&&(et[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),et[$].usedTimes++;let Et=et[E.__cacheKey];Et!==void 0&&(et[E.__cacheKey].usedTimes--,Et.usedTimes===0&&b(y)),E.__cacheKey=$,E.__webglTexture=et[$].texture}return B}function N(E,y,B){let K=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=n.TEXTURE_3D);let et=ae(E,y),$=y.source;e.bindTexture(K,E.__webglTexture,n.TEXTURE0+B);let Et=i.get($);if($.version!==Et.__version||et===!0){e.activeTexture(n.TEXTURE0+B);let ht=ne.getPrimaries(ne.workingColorSpace),mt=y.colorSpace===Yi?null:ne.getPrimaries(y.colorSpace),ee=y.colorSpace===Yi||ht===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let nt=x(y.image,!1,s.maxTextureSize);nt=he(y,nt);let gt=r.convert(y.format,y.colorSpace),Lt=r.convert(y.type),Nt=v(y.internalFormat,gt,Lt,y.colorSpace,y.isVideoTexture);qt(K,y);let _t,jt=y.mipmaps,Yt=y.isVideoTexture!==!0,ge=Et.__version===void 0||et===!0,D=$.dataReady,ct=C(y,nt);if(y.isDepthTexture)Nt=_(y.format===lr,y.type),ge&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,nt.width,nt.height,0,gt,Lt,null));else if(y.isDataTexture)if(jt.length>0){Yt&&ge&&e.texStorage2D(n.TEXTURE_2D,ct,Nt,jt[0].width,jt[0].height);for(let Y=0,j=jt.length;Y<j;Y++)_t=jt[Y],Yt?D&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,_t.width,_t.height,gt,Lt,_t.data):e.texImage2D(n.TEXTURE_2D,Y,Nt,_t.width,_t.height,0,gt,Lt,_t.data);y.generateMipmaps=!1}else Yt?(ge&&e.texStorage2D(n.TEXTURE_2D,ct,Nt,nt.width,nt.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,gt,Lt,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Nt,nt.width,nt.height,0,gt,Lt,nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Yt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Nt,jt[0].width,jt[0].height,nt.depth);for(let Y=0,j=jt.length;Y<j;Y++)if(_t=jt[Y],y.format!==Xn)if(gt!==null)if(Yt){if(D)if(y.layerUpdates.size>0){let pt=Hf(_t.width,_t.height,y.format,y.type);for(let ut of y.layerUpdates){let Vt=_t.data.subarray(ut*pt/_t.data.BYTES_PER_ELEMENT,(ut+1)*pt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ut,_t.width,_t.height,1,gt,Vt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,nt.depth,gt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Nt,_t.width,_t.height,nt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,nt.depth,gt,Lt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Nt,_t.width,_t.height,nt.depth,0,gt,Lt,_t.data)}else{Yt&&ge&&e.texStorage2D(n.TEXTURE_2D,ct,Nt,jt[0].width,jt[0].height);for(let Y=0,j=jt.length;Y<j;Y++)_t=jt[Y],y.format!==Xn?gt!==null?Yt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Nt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?D&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,_t.width,_t.height,gt,Lt,_t.data):e.texImage2D(n.TEXTURE_2D,Y,Nt,_t.width,_t.height,0,gt,Lt,_t.data)}else if(y.isDataArrayTexture)if(Yt){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Nt,nt.width,nt.height,nt.depth),D)if(y.layerUpdates.size>0){let Y=Hf(nt.width,nt.height,y.format,y.type);for(let j of y.layerUpdates){let pt=nt.data.subarray(j*Y/nt.data.BYTES_PER_ELEMENT,(j+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,gt,Lt,pt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,Lt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,gt,Lt,nt.data);else if(y.isData3DTexture)Yt?(ge&&e.texStorage3D(n.TEXTURE_3D,ct,Nt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,Lt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,gt,Lt,nt.data);else if(y.isFramebufferTexture){if(ge)if(Yt)e.texStorage2D(n.TEXTURE_2D,ct,Nt,nt.width,nt.height);else{let Y=nt.width,j=nt.height;for(let pt=0;pt<ct;pt++)e.texImage2D(n.TEXTURE_2D,pt,Nt,Y,j,0,gt,Lt,null),Y>>=1,j>>=1}}else if(jt.length>0){if(Yt&&ge){let Y=Ct(jt[0]);e.texStorage2D(n.TEXTURE_2D,ct,Nt,Y.width,Y.height)}for(let Y=0,j=jt.length;Y<j;Y++)_t=jt[Y],Yt?D&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,gt,Lt,_t):e.texImage2D(n.TEXTURE_2D,Y,Nt,gt,Lt,_t);y.generateMipmaps=!1}else if(Yt){if(ge){let Y=Ct(nt);e.texStorage2D(n.TEXTURE_2D,ct,Nt,Y.width,Y.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Lt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,gt,Lt,nt);m(y)&&d(K),Et.__version=$.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function H(E,y,B){if(y.image.length!==6)return;let K=ae(E,y),et=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let $=i.get(et);if(et.version!==$.__version||K===!0){e.activeTexture(n.TEXTURE0+B);let Et=ne.getPrimaries(ne.workingColorSpace),ht=y.colorSpace===Yi?null:ne.getPrimaries(y.colorSpace),mt=y.colorSpace===Yi||Et===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let ee=y.isCompressedTexture||y.image[0].isCompressedTexture,nt=y.image[0]&&y.image[0].isDataTexture,gt=[];for(let j=0;j<6;j++)!ee&&!nt?gt[j]=x(y.image[j],!0,s.maxCubemapSize):gt[j]=nt?y.image[j].image:y.image[j],gt[j]=he(y,gt[j]);let Lt=gt[0],Nt=r.convert(y.format,y.colorSpace),_t=r.convert(y.type),jt=v(y.internalFormat,Nt,_t,y.colorSpace),Yt=y.isVideoTexture!==!0,ge=$.__version===void 0||K===!0,D=et.dataReady,ct=C(y,Lt);qt(n.TEXTURE_CUBE_MAP,y);let Y;if(ee){Yt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,jt,Lt.width,Lt.height);for(let j=0;j<6;j++){Y=gt[j].mipmaps;for(let pt=0;pt<Y.length;pt++){let ut=Y[pt];y.format!==Xn?Nt!==null?Yt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Nt,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,jt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Nt,_t,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,jt,ut.width,ut.height,0,Nt,_t,ut.data)}}}else{if(Y=y.mipmaps,Yt&&ge){Y.length>0&&ct++;let j=Ct(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,jt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,gt[j].width,gt[j].height,Nt,_t,gt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,jt,gt[j].width,gt[j].height,0,Nt,_t,gt[j].data);for(let pt=0;pt<Y.length;pt++){let Vt=Y[pt].image[j].image;Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Vt.width,Vt.height,Nt,_t,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,jt,Vt.width,Vt.height,0,Nt,_t,Vt.data)}}else{Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Nt,_t,gt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,jt,Nt,_t,gt[j]);for(let pt=0;pt<Y.length;pt++){let ut=Y[pt];Yt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Nt,_t,ut.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,jt,Nt,_t,ut.image[j])}}}m(y)&&d(n.TEXTURE_CUBE_MAP),$.__version=et.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Q(E,y,B,K,et,$){let Et=r.convert(B.format,B.colorSpace),ht=r.convert(B.type),mt=v(B.internalFormat,Et,ht,B.colorSpace),ee=i.get(y),nt=i.get(B);if(nt.__renderTarget=y,!ee.__hasExternalTextures){let gt=Math.max(1,y.width>>$),Lt=Math.max(1,y.height>>$);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,$,mt,gt,Lt,y.depth,0,Et,ht,null):e.texImage2D(et,$,mt,gt,Lt,0,Et,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),xt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,et,nt.__webglTexture,0,Ft(y)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,et,nt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function J(E,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let K=y.depthTexture,et=K&&K.isDepthTexture?K.type:null,$=_(y.stencilBuffer,et),Et=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Ft(y);xt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,$,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,E)}else{let K=y.textures;for(let et=0;et<K.length;et++){let $=K[et],Et=r.convert($.format,$.colorSpace),ht=r.convert($.type),mt=v($.internalFormat,Et,ht,$.colorSpace),ee=Ft(y);B&&xt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,mt,y.width,y.height):xt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,mt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,mt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let et=K.__webglTexture,$=Ft(y);if(y.depthTexture.format===tr)xt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(y.depthTexture.format===lr)xt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function yt(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",et)};K.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");st(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=n.createRenderbuffer(),J(y.__webglDepthbuffer[K],E,!1);else{let et=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),J(y.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(E,y,B){let K=i.get(E);y!==void 0&&Q(K.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&yt(E)}function ce(E){let y=E.texture,B=i.get(E),K=i.get(y);E.addEventListener("dispose",A);let et=E.textures,$=E.isWebGLCubeRenderTarget===!0,Et=et.length>1;if(Et||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=y.version,o.memory.textures++),$){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let mt=0;mt<y.mipmaps.length;mt++)B.__webglFramebuffer[ht][mt]=n.createFramebuffer()}else B.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)B.__webglFramebuffer[ht]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Et)for(let ht=0,mt=et.length;ht<mt;ht++){let ee=i.get(et[ht]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&xt(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let mt=et[ht];B.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);let ee=r.convert(mt.format,mt.colorSpace),nt=r.convert(mt.type),gt=v(mt.internalFormat,ee,nt,mt.colorSpace,E.isXRRenderTarget===!0),Lt=Ft(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,gt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),J(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),qt(n.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)Q(B.__webglFramebuffer[ht][mt],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else Q(B.__webglFramebuffer[ht],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(y)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ht=0,mt=et.length;ht<mt;ht++){let ee=et[ht],nt=i.get(ee);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),qt(n.TEXTURE_2D,ee),Q(B.__webglFramebuffer,E,ee,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),m(ee)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),qt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)Q(B.__webglFramebuffer[mt],E,y,n.COLOR_ATTACHMENT0,ht,mt);else Q(B.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,ht,0);m(y)&&d(ht),e.unbindTexture()}E.depthBuffer&&yt(E)}function Pt(E){let y=E.textures;for(let B=0,K=y.length;B<K;B++){let et=y[B];if(m(et)){let $=w(E),Et=i.get(et).__webglTexture;e.bindTexture($,Et),d($),e.unbindTexture()}}}let Jt=[],U=[];function Ue(E){if(E.samples>0){if(xt(E)===!1){let y=E.textures,B=E.width,K=E.height,et=n.COLOR_BUFFER_BIT,$=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(E),ht=y.length>1;if(ht)for(let mt=0;mt<y.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[mt]);let ee=i.get(y[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,et,n.NEAREST),l===!0&&(Jt.length=0,U.length=0,Jt.push(n.COLOR_ATTACHMENT0+mt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Jt.push($),U.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<y.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[mt]);let ee=i.get(y[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ft(E){return Math.min(s.maxSamples,E.samples)}function xt(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function rt(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function he(E,y){let B=E.colorSpace,K=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==fr&&B!==Yi&&(ne.getTransfer(B)===ue?(K!==Xn||et!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function Ct(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=tt,this.setTextureCube=W,this.rebindTextures=Ut,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=xt}function d1(n,t){function e(i,s=Yi){let r,o=ne.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===od)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sd)return n.BYTE;if(i===rd)return n.SHORT;if(i===Wr)return n.UNSIGNED_SHORT;if(i===Rh)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===ro)return n.HALF_FLOAT;if(i===ad)return n.ALPHA;if(i===ld)return n.RGB;if(i===Xn)return n.RGBA;if(i===cd)return n.LUMINANCE;if(i===hd)return n.LUMINANCE_ALPHA;if(i===tr)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===Lh)return n.RED;if(i===Dh)return n.RED_INTEGER;if(i===ud)return n.RG;if(i===Uh)return n.RG_INTEGER;if(i===Nh)return n.RGBA_INTEGER;if(i===oa||i===aa||i===la||i===ca)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===Mc||i===bc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wc||i===Ec||i===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wc||i===Ec)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===Oc||i===Fc||i===zc||i===Bc||i===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ha||i===Hc||i===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ha)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fd||i===Gc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var oh=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},p1={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},m1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g1=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new li({vertexShader:m1,fragmentShader:g1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,x=new ah,m=e.getContextAttributes(),d=null,w=null,v=[],_=[],C=new Rt,T=null,A=new He;A.viewport=new fe;let I=new He;I.viewport=new fe;let b=[A,I],M=new oh,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let H=v[N];return H===void 0&&(H=new Vr,v[N]=H),H.getTargetRaySpace()},this.getControllerGrip=function(N){let H=v[N];return H===void 0&&(H=new Vr,v[N]=H),H.getGripSpace()},this.getHand=function(N){let H=v[N];return H===void 0&&(H=new Vr,v[N]=H),H.getHandSpace()};function z(N){let H=_.indexOf(N.inputSource);if(H===-1)return;let Q=v[H];Q!==void 0&&(Q.update(N.inputSource,N.frame,c||o),Q.dispatchEvent({type:N.type,data:N.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let N=0;N<v.length;N++){let H=_[N];H!==null&&(_[N]=null,v[N].disconnect(H))}P=null,k=null,x.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,w=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let H={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Ai(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let H=null,Q=null,J=null;m.depth&&(J=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=m.stencil?lr:tr,Q=m.stencil?ar:vs);let st={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(st),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Ai(u.textureWidth,u.textureHeight,{format:Xn,type:Ei,depthTexture:new Sa(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(N){for(let H=0;H<N.removed.length;H++){let Q=N.removed[H],J=_.indexOf(Q);J>=0&&(_[J]=null,v[J].disconnect(Q))}for(let H=0;H<N.added.length;H++){let Q=N.added[H],J=_.indexOf(Q);if(J===-1){for(let yt=0;yt<v.length;yt++)if(yt>=_.length){_.push(Q),J=yt;break}else if(_[yt]===null){_[yt]=Q,J=yt;break}if(J===-1)break}let st=v[J];st&&st.connect(Q)}}let q=new R,tt=new R;function W(N,H,Q){q.setFromMatrixPosition(H.matrixWorld),tt.setFromMatrixPosition(Q.matrixWorld);let J=q.distanceTo(tt),st=H.projectionMatrix.elements,yt=Q.projectionMatrix.elements,Ut=st[14]/(st[10]-1),ce=st[14]/(st[10]+1),Pt=(st[9]+1)/st[5],Jt=(st[9]-1)/st[5],U=(st[8]-1)/st[0],Ue=(yt[8]+1)/yt[0],Ft=Ut*U,xt=Ut*Ue,rt=J/(-U+Ue),he=rt*-U;if(H.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(he),N.translateZ(rt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),st[10]===-1)N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Ct=Ut+rt,E=ce+rt,y=Ft-he,B=xt+(J-he),K=Pt*ce/E*Ct,et=Jt*ce/E*Ct;N.projectionMatrix.makePerspective(y,B,K,et,Ct,E),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ot(N,H){H===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(H.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let H=N.near,Q=N.far;x.texture!==null&&(x.depthNear>0&&(H=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),M.near=I.near=A.near=H,M.far=I.far=A.far=Q,(P!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,k=M.far),A.layers.mask=N.layers.mask|2,I.layers.mask=N.layers.mask|4,M.layers.mask=A.layers.mask|I.layers.mask;let J=N.parent,st=M.cameras;ot(M,J);for(let yt=0;yt<st.length;yt++)ot(st[yt],J);st.length===2?W(M,A,I):M.projectionMatrix.copy(A.projectionMatrix),lt(N,M,J)};function lt(N,H,Q){Q===null?N.matrix.copy(H.matrixWorld):(N.matrix.copy(Q.matrixWorld),N.matrix.invert(),N.matrix.multiply(H.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Xr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let wt=null;function qt(N,H){if(h=H.getViewerPose(c||o),g=H,h!==null){let Q=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let J=!1;Q.length!==M.cameras.length&&(M.cameras.length=0,J=!0);for(let yt=0;yt<Q.length;yt++){let Ut=Q[yt],ce=null;if(p!==null)ce=p.getViewport(Ut);else{let Jt=f.getViewSubImage(u,Ut);ce=Jt.viewport,yt===0&&(t.setRenderTargetTextures(w,Jt.colorTexture,u.ignoreDepthValues?void 0:Jt.depthStencilTexture),t.setRenderTarget(w))}let Pt=b[yt];Pt===void 0&&(Pt=new He,Pt.layers.enable(yt),Pt.viewport=new fe,b[yt]=Pt),Pt.matrix.fromArray(Ut.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ut.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(ce.x,ce.y,ce.width,ce.height),yt===0&&(M.matrix.copy(Pt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),J===!0&&M.cameras.push(Pt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let yt=f.getDepthInformation(Q[0]);yt&&yt.isValid&&yt.texture&&x.init(t,yt,s.renderState)}}for(let Q=0;Q<v.length;Q++){let J=_[Q],st=v[Q];J!==null&&st!==void 0&&st.update(J,H,c||o)}wt&&wt(N,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}let ae=new xd;ae.setAnimationLoop(qt),this.setAnimationLoop=function(N){wt=N},this.dispose=function(){}}},ps=new Pn,_1=new Kt;function x1(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,_d(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,w,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===un&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===un&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=t.get(d),v=w.envMap,_=w.envMapRotation;v&&(m.envMap.value=v,ps.copy(_),ps.x*=-1,ps.y*=-1,ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(ps)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function y1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,v){let _=v.program;i.uniformBlockBinding(w,_)}function c(w,v){let _=s[w.id];_===void 0&&(g(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",m));let C=v.program;i.updateUBOMapping(w,C);let T=t.render.frame;r[w.id]!==T&&(u(w),r[w.id]=T)}function h(w){let v=f();w.__bindingPointIndex=v;let _=n.createBuffer(),C=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let v=s[w.id],_=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,A=_.length;T<A;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,M=I.length;b<M;b++){let P=I[b];if(p(P,T,b,C)===!0){let k=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],X=0;for(let Z=0;Z<z.length;Z++){let q=z[Z],tt=x(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,k+X,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,X),X+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,v,_,C){let T=w.value,A=v+"_"+_;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{let I=C[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return C[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(w){let v=w.uniforms,_=0,C=16;for(let A=0,I=v.length;A<I;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,P=b.length;M<P;M++){let k=b[M],z=Array.isArray(k.value)?k.value:[k.value];for(let X=0,Z=z.length;X<Z;X++){let q=z[X],tt=x(q),W=_%C,ot=W%tt.boundary,lt=W+ot;_+=ot,lt!==0&&C-lt<tt.storage&&(_+=C-lt),k.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=tt.storage}}}let T=_%C;return T>0&&(_+=C-T),w.__size=_,w.__cache={},this}function x(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Zr=class{constructor(t={}){let{canvas:e=S0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,w=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=Ji,this.toneMappingExposure=1;let _=this,C=!1,T=0,A=0,I=null,b=-1,M=null,P=new fe,k=new fe,z=null,X=new Bt(0),Z=0,q=e.width,tt=e.height,W=1,ot=null,lt=null,wt=new fe(0,0,q,tt),qt=new fe(0,0,q,tt),ae=!1,N=new Yr,H=!1,Q=!1,J=new Kt,st=new Kt,yt=new R,Ut=new fe,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Jt(){return I===null?W:1}let U=i;function Ue(S,O){return e.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){let O="webgl2";if(U=Ue(O,S),U===null)throw Ue(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ft,xt,rt,he,Ct,E,y,B,K,et,$,Et,ht,mt,ee,nt,gt,Lt,Nt,_t,jt,Yt,ge,D;function ct(){Ft=new N_(U),Ft.init(),Yt=new d1(U,Ft),xt=new R_(U,Ft,t,Yt),rt=new h1(U,Ft),xt.reverseDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),he=new z_(U),Ct=new Kx,E=new f1(U,Ft,rt,Ct,xt,Yt,he),y=new I_(_),B=new U_(_),K=new X0(U),ge=new A_(U,K),et=new O_(U,K,he,ge),$=new k_(U,et,K,he),Nt=new B_(U,xt,E),nt=new P_(Ct),Et=new Jx(_,y,B,Ft,xt,ge,nt),ht=new x1(_,Ct),mt=new Qx,ee=new r1(Ft),Lt=new T_(_,y,B,rt,$,p,l),gt=new l1(_,$,xt),D=new y1(U,he,xt,rt),_t=new C_(U,Ft,he),jt=new F_(U,Ft,he),he.programs=Et.programs,_.capabilities=xt,_.extensions=Ft,_.properties=Ct,_.renderLists=mt,_.shadowMap=gt,_.state=rt,_.info=he}ct();let Y=new lh(_,U);this.xr=Y,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Ft.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ft.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(q,tt,!1))},this.getSize=function(S){return S.set(q,tt)},this.setSize=function(S,O,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,tt=O,e.width=Math.floor(S*W),e.height=Math.floor(O*W),V===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(q*W,tt*W).floor()},this.setDrawingBufferSize=function(S,O,V){q=S,tt=O,W=V,e.width=Math.floor(S*V),e.height=Math.floor(O*V),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(wt)},this.setViewport=function(S,O,V,G){S.isVector4?wt.set(S.x,S.y,S.z,S.w):wt.set(S,O,V,G),rt.viewport(P.copy(wt).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(qt)},this.setScissor=function(S,O,V,G){S.isVector4?qt.set(S.x,S.y,S.z,S.w):qt.set(S,O,V,G),rt.scissor(k.copy(qt).multiplyScalar(W).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){rt.setScissorTest(ae=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){lt=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(S=!0,O=!0,V=!0){let G=0;if(S){let F=!1;if(I!==null){let it=I.texture.format;F=it===Nh||it===Uh||it===Dh}if(F){let it=I.texture.type,ft=it===Ei||it===vs||it===Wr||it===ar||it===Ph||it===Ih,vt=Lt.getClearColor(),Mt=Lt.getClearAlpha(),zt=vt.r,Gt=vt.g,bt=vt.b;ft?(g[0]=zt,g[1]=Gt,g[2]=bt,g[3]=Mt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=zt,x[1]=Gt,x[2]=bt,x[3]=Mt,U.clearBufferiv(U.COLOR,0,x))}else G|=U.COLOR_BUFFER_BIT}O&&(G|=U.DEPTH_BUFFER_BIT),V&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),ee.dispose(),Ct.dispose(),y.dispose(),B.dispose(),$.dispose(),ge.dispose(),D.dispose(),Et.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Lu),Y.removeEventListener("sessionend",Du),ls.stop()};function j(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=he.autoReset,O=gt.enabled,V=gt.autoUpdate,G=gt.needsUpdate,F=gt.type;ct(),he.autoReset=S,gt.enabled=O,gt.autoUpdate=V,gt.needsUpdate=G,gt.type=F}function ut(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Vt(S){let O=S.target;O.removeEventListener("dispose",Vt),Ce(O)}function Ce(S){Ze(S),Ct.remove(S)}function Ze(S){let O=Ct.get(S).programs;O!==void 0&&(O.forEach(function(V){Et.releaseProgram(V)}),S.isShaderMaterial&&Et.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,V,G,F,it){O===null&&(O=ce);let ft=F.isMesh&&F.matrixWorld.determinant()<0,vt=gp(S,O,V,G,F);rt.setMaterial(G,ft);let Mt=V.index,zt=1;if(G.wireframe===!0){if(Mt=et.getWireframeAttribute(V),Mt===void 0)return;zt=2}let Gt=V.drawRange,bt=V.attributes.position,ie=Gt.start*zt,_e=(Gt.start+Gt.count)*zt;it!==null&&(ie=Math.max(ie,it.start*zt),_e=Math.min(_e,(it.start+it.count)*zt)),Mt!==null?(ie=Math.max(ie,0),_e=Math.min(_e,Mt.count)):bt!=null&&(ie=Math.max(ie,0),_e=Math.min(_e,bt.count));let xe=_e-ie;if(xe<0||xe===1/0)return;ge.setup(F,G,vt,V,Mt);let cn,se=_t;if(Mt!==null&&(cn=K.get(Mt),se=jt,se.setIndex(cn)),F.isMesh)G.wireframe===!0?(rt.setLineWidth(G.wireframeLinewidth*Jt()),se.setMode(U.LINES)):se.setMode(U.TRIANGLES);else if(F.isLine){let Tt=G.linewidth;Tt===void 0&&(Tt=1),rt.setLineWidth(Tt*Jt()),F.isLineSegments?se.setMode(U.LINES):F.isLineLoop?se.setMode(U.LINE_LOOP):se.setMode(U.LINE_STRIP)}else F.isPoints?se.setMode(U.POINTS):F.isSprite&&se.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)se.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))se.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Tt=F._multiDrawStarts,gi=F._multiDrawCounts,re=F._multiDrawCount,Hn=Mt?K.get(Mt).bytesPerElement:1,Us=Ct.get(G).currentProgram.getUniforms();for(let gn=0;gn<re;gn++)Us.setValue(U,"_gl_DrawID",gn),se.render(Tt[gn]/Hn,gi[gn])}else if(F.isInstancedMesh)se.renderInstances(ie,xe,F.count);else if(V.isInstancedBufferGeometry){let Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,gi=Math.min(V.instanceCount,Tt);se.renderInstances(ie,xe,gi)}else se.render(ie,xe)};function le(S,O,V){S.transparent===!0&&S.side===vn&&S.forceSinglePass===!1?(S.side=un,S.needsUpdate=!0,Ro(S,O,V),S.side=oi,S.needsUpdate=!0,Ro(S,O,V),S.side=vn):Ro(S,O,V)}this.compile=function(S,O,V=null){V===null&&(V=S),d=ee.get(V),d.init(O),v.push(d),V.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),S!==V&&S.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let G=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let it=F.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let vt=it[ft];le(vt,V,F),G.add(vt)}else le(it,V,F),G.add(it)}),v.pop(),d=null,G},this.compileAsync=function(S,O,V=null){let G=this.compile(S,O,V);return new Promise(F=>{function it(){if(G.forEach(function(ft){Ct.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){F(S);return}setTimeout(it,10)}Ft.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let kn=null;function mi(S){kn&&kn(S)}function Lu(){ls.stop()}function Du(){ls.start()}let ls=new xd;ls.setAnimationLoop(mi),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(S){kn=S,Y.setAnimationLoop(S),S===null?ls.stop():ls.start()},Y.addEventListener("sessionstart",Lu),Y.addEventListener("sessionend",Du),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,O,I),d=ee.get(S,v.length),d.init(O),v.push(d),st.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),N.setFromProjectionMatrix(st),Q=this.localClippingEnabled,H=nt.init(this.clippingPlanes,Q),m=mt.get(S,w.length),m.init(),w.push(m),Y.enabled===!0&&Y.isPresenting===!0){let it=_.xr.getDepthSensingMesh();it!==null&&Rl(it,O,-1/0,_.sortObjects)}Rl(S,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ot,lt),Pt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Pt&&Lt.addToRenderList(m,S),this.info.render.frame++,H===!0&&nt.beginShadows();let V=d.state.shadowsArray;gt.render(V,S,O),H===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(d.setupLights(),O.isArrayCamera){let it=O.cameras;if(F.length>0)for(let ft=0,vt=it.length;ft<vt;ft++){let Mt=it[ft];Nu(G,F,S,Mt)}Pt&&Lt.render(S);for(let ft=0,vt=it.length;ft<vt;ft++){let Mt=it[ft];Uu(m,S,Mt,Mt.viewport)}}else F.length>0&&Nu(G,F,S,O),Pt&&Lt.render(S),Uu(m,S,O);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(_,S,O),ge.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(d=v[v.length-1],H===!0&&nt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Rl(S,O,V,G){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||N.intersectsSprite(S)){G&&Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(st);let ft=$.update(S),vt=S.material;vt.visible&&m.push(S,ft,vt,V,Ut.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||N.intersectsObject(S))){let ft=$.update(S),vt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ut.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ut.copy(ft.boundingSphere.center)),Ut.applyMatrix4(S.matrixWorld).applyMatrix4(st)),Array.isArray(vt)){let Mt=ft.groups;for(let zt=0,Gt=Mt.length;zt<Gt;zt++){let bt=Mt[zt],ie=vt[bt.materialIndex];ie&&ie.visible&&m.push(S,ft,ie,V,Ut.z,bt)}}else vt.visible&&m.push(S,ft,vt,V,Ut.z,null)}}let it=S.children;for(let ft=0,vt=it.length;ft<vt;ft++)Rl(it[ft],O,V,G)}function Uu(S,O,V,G){let F=S.opaque,it=S.transmissive,ft=S.transparent;d.setupLightsView(V),H===!0&&nt.setGlobalState(_.clippingPlanes,V),G&&rt.viewport(P.copy(G)),F.length>0&&Co(F,O,V),it.length>0&&Co(it,O,V),ft.length>0&&Co(ft,O,V),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Nu(S,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Ai(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?ro:Ei,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let it=d.state.transmissionRenderTarget[G.id],ft=G.viewport||P;it.setSize(ft.z,ft.w);let vt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(X),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),Pt&&Lt.render(V);let Mt=_.toneMapping;_.toneMapping=Ji;let zt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),H===!0&&nt.setGlobalState(_.clippingPlanes,G),Co(S,V,G),E.updateMultisampleRenderTarget(it),E.updateRenderTargetMipmap(it),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let bt=0,ie=O.length;bt<ie;bt++){let _e=O[bt],xe=_e.object,cn=_e.geometry,se=_e.material,Tt=_e.group;if(se.side===vn&&xe.layers.test(G.layers)){let gi=se.side;se.side=un,se.needsUpdate=!0,Ou(xe,V,G,cn,se,Tt),se.side=gi,se.needsUpdate=!0,Gt=!0}}Gt===!0&&(E.updateMultisampleRenderTarget(it),E.updateRenderTargetMipmap(it))}_.setRenderTarget(vt),_.setClearColor(X,Z),zt!==void 0&&(G.viewport=zt),_.toneMapping=Mt}function Co(S,O,V){let G=O.isScene===!0?O.overrideMaterial:null;for(let F=0,it=S.length;F<it;F++){let ft=S[F],vt=ft.object,Mt=ft.geometry,zt=G===null?ft.material:G,Gt=ft.group;vt.layers.test(V.layers)&&Ou(vt,O,V,Mt,zt,Gt)}}function Ou(S,O,V,G,F,it){S.onBeforeRender(_,O,V,G,F,it),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(_,O,V,G,S,it),F.transparent===!0&&F.side===vn&&F.forceSinglePass===!1?(F.side=un,F.needsUpdate=!0,_.renderBufferDirect(V,O,G,F,S,it),F.side=oi,F.needsUpdate=!0,_.renderBufferDirect(V,O,G,F,S,it),F.side=vn):_.renderBufferDirect(V,O,G,F,S,it),S.onAfterRender(_,O,V,G,F,it)}function Ro(S,O,V){O.isScene!==!0&&(O=ce);let G=Ct.get(S),F=d.state.lights,it=d.state.shadowsArray,ft=F.state.version,vt=Et.getParameters(S,F.state,it,O,V),Mt=Et.getProgramCacheKey(vt),zt=G.programs;G.environment=S.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(S.isMeshStandardMaterial?B:y).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",Vt),zt=new Map,G.programs=zt);let Gt=zt.get(Mt);if(Gt!==void 0){if(G.currentProgram===Gt&&G.lightsStateVersion===ft)return zu(S,vt),Gt}else vt.uniforms=Et.getUniforms(S),S.onBeforeCompile(vt,_),Gt=Et.acquireProgram(vt,Mt),zt.set(Mt,Gt),G.uniforms=vt.uniforms;let bt=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=nt.uniform),zu(S,vt),G.needsLights=xp(S),G.lightsStateVersion=ft,G.needsLights&&(bt.ambientLightColor.value=F.state.ambient,bt.lightProbe.value=F.state.probe,bt.directionalLights.value=F.state.directional,bt.directionalLightShadows.value=F.state.directionalShadow,bt.spotLights.value=F.state.spot,bt.spotLightShadows.value=F.state.spotShadow,bt.rectAreaLights.value=F.state.rectArea,bt.ltc_1.value=F.state.rectAreaLTC1,bt.ltc_2.value=F.state.rectAreaLTC2,bt.pointLights.value=F.state.point,bt.pointLightShadows.value=F.state.pointShadow,bt.hemisphereLights.value=F.state.hemi,bt.directionalShadowMap.value=F.state.directionalShadowMap,bt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,bt.spotShadowMap.value=F.state.spotShadowMap,bt.spotLightMatrix.value=F.state.spotLightMatrix,bt.spotLightMap.value=F.state.spotLightMap,bt.pointShadowMap.value=F.state.pointShadowMap,bt.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Gt,G.uniformsList=null,Gt}function Fu(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=ir.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function zu(S,O){let V=Ct.get(S);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function gp(S,O,V,G,F){O.isScene!==!0&&(O=ce),E.resetTextureUnits();let it=O.fog,ft=G.isMeshStandardMaterial?O.environment:null,vt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:fr,Mt=(G.isMeshStandardMaterial?B:y).get(G.envMap||ft),zt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Gt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),bt=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,_e=!!V.morphAttributes.color,xe=Ji;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xe=_.toneMapping);let cn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,se=cn!==void 0?cn.length:0,Tt=Ct.get(G),gi=d.state.lights;if(H===!0&&(Q===!0||S!==M)){let Cn=S===M&&G.id===b;nt.setState(G,S,Cn)}let re=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==gi.state.version||Tt.outputColorSpace!==vt||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==Mt||G.fog===!0&&Tt.fog!==it||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==zt||Tt.vertexTangents!==Gt||Tt.morphTargets!==bt||Tt.morphNormals!==ie||Tt.morphColors!==_e||Tt.toneMapping!==xe||Tt.morphTargetsCount!==se)&&(re=!0):(re=!0,Tt.__version=G.version);let Hn=Tt.currentProgram;re===!0&&(Hn=Ro(G,O,F));let Us=!1,gn=!1,Rr=!1,ye=Hn.getUniforms(),ni=Tt.uniforms;if(rt.useProgram(Hn.program)&&(Us=!0,gn=!0,Rr=!0),G.id!==b&&(b=G.id,gn=!0),Us||M!==S){rt.buffers.depth.getReversed()?(J.copy(S.projectionMatrix),E0(J),T0(J),ye.setValue(U,"projectionMatrix",J)):ye.setValue(U,"projectionMatrix",S.projectionMatrix),ye.setValue(U,"viewMatrix",S.matrixWorldInverse);let Bi=ye.map.cameraPosition;Bi!==void 0&&Bi.setValue(U,yt.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&ye.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ye.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,gn=!0,Rr=!0)}if(F.isSkinnedMesh){ye.setOptional(U,F,"bindMatrix"),ye.setOptional(U,F,"bindMatrixInverse");let Cn=F.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),ye.setValue(U,"boneTexture",Cn.boneTexture,E))}F.isBatchedMesh&&(ye.setOptional(U,F,"batchingTexture"),ye.setValue(U,"batchingTexture",F._matricesTexture,E),ye.setOptional(U,F,"batchingIdTexture"),ye.setValue(U,"batchingIdTexture",F._indirectTexture,E),ye.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&ye.setValue(U,"batchingColorTexture",F._colorsTexture,E));let Pr=V.morphAttributes;if((Pr.position!==void 0||Pr.normal!==void 0||Pr.color!==void 0)&&Nt.update(F,V,Hn),(gn||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,ye.setValue(U,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ni.envMap.value=Mt,ni.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(ni.envMapIntensity.value=O.environmentIntensity),gn&&(ye.setValue(U,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&_p(ni,Rr),it&&G.fog===!0&&ht.refreshFogUniforms(ni,it),ht.refreshMaterialUniforms(ni,G,W,tt,d.state.transmissionRenderTarget[S.id]),ir.upload(U,Fu(Tt),ni,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ir.upload(U,Fu(Tt),ni,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ye.setValue(U,"center",F.center),ye.setValue(U,"modelViewMatrix",F.modelViewMatrix),ye.setValue(U,"normalMatrix",F.normalMatrix),ye.setValue(U,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Cn=G.uniformsGroups;for(let Bi=0,ki=Cn.length;Bi<ki;Bi++){let Bu=Cn[Bi];D.update(Bu,Hn),D.bind(Bu,Hn)}}return Hn}function _p(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function xp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,O,V){Ct.get(S.texture).__webglTexture=O,Ct.get(S.depthTexture).__webglTexture=V;let G=Ct.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let V=Ct.get(S);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,V=0){I=S,T=O,A=V;let G=!0,F=null,it=!1,ft=!1;if(S){let Mt=Ct.get(S);if(Mt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(U.FRAMEBUFFER,null),G=!1;else if(Mt.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Mt.__hasExternalTextures)E.rebindTextures(S,Ct.get(S.texture).__webglTexture,Ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let bt=S.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&Ct.has(bt)&&(S.width!==bt.image.width||S.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ft=!0);let Gt=Ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?F=Gt[O][V]:F=Gt[O],it=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?F=Ct.get(S).__webglMultisampledFramebuffer:Array.isArray(Gt)?F=Gt[V]:F=Gt,P.copy(S.viewport),k.copy(S.scissor),z=S.scissorTest}else P.copy(wt).multiplyScalar(W).floor(),k.copy(qt).multiplyScalar(W).floor(),z=ae;if(rt.bindFramebuffer(U.FRAMEBUFFER,F)&&G&&rt.drawBuffers(S,F),rt.viewport(P),rt.scissor(k),rt.setScissorTest(z),it){let Mt=Ct.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,V)}else if(ft){let Mt=Ct.get(S.texture),zt=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.__webglTexture,V||0,zt)}b=-1},this.readRenderTargetPixels=function(S,O,V,G,F,it,ft){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){rt.bindFramebuffer(U.FRAMEBUFFER,vt);try{let Mt=S.texture,zt=Mt.format,Gt=Mt.type;if(!xt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-G&&V>=0&&V<=S.height-F&&U.readPixels(O,V,G,F,Yt.convert(zt),Yt.convert(Gt),it)}finally{let Mt=I!==null?Ct.get(I).__webglFramebuffer:null;rt.bindFramebuffer(U.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(S,O,V,G,F,it,ft){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){let Mt=S.texture,zt=Mt.format,Gt=Mt.type;if(!xt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-G&&V>=0&&V<=S.height-F){rt.bindFramebuffer(U.FRAMEBUFFER,vt);let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,it.byteLength,U.STREAM_READ),U.readPixels(O,V,G,F,Yt.convert(zt),Yt.convert(Gt),0);let ie=I!==null?Ct.get(I).__webglFramebuffer:null;rt.bindFramebuffer(U.FRAMEBUFFER,ie);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await w0(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,it),U.deleteBuffer(bt),U.deleteSync(_e),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,V=0){S.isTexture!==!0&&(Br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let G=Math.pow(2,-V),F=Math.floor(S.image.width*G),it=Math.floor(S.image.height*G),ft=O!==null?O.x:0,vt=O!==null?O.y:0;E.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,ft,vt,F,it),rt.unbindTexture()},this.copyTextureToTexture=function(S,O,V=null,G=null,F=0){S.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],O=arguments[2],F=arguments[3]||0,V=null);let it,ft,vt,Mt,zt,Gt,bt,ie,_e,xe=S.isCompressedTexture?S.mipmaps[F]:S.image;V!==null?(it=V.max.x-V.min.x,ft=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Mt=V.min.x,zt=V.min.y,Gt=V.isBox3?V.min.z:0):(it=xe.width,ft=xe.height,vt=xe.depth||1,Mt=0,zt=0,Gt=0),G!==null?(bt=G.x,ie=G.y,_e=G.z):(bt=0,ie=0,_e=0);let cn=Yt.convert(O.format),se=Yt.convert(O.type),Tt;O.isData3DTexture?(E.setTexture3D(O,0),Tt=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),Tt=U.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),Tt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let gi=U.getParameter(U.UNPACK_ROW_LENGTH),re=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Hn=U.getParameter(U.UNPACK_SKIP_PIXELS),Us=U.getParameter(U.UNPACK_SKIP_ROWS),gn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mt),U.pixelStorei(U.UNPACK_SKIP_ROWS,zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Gt);let Rr=S.isDataArrayTexture||S.isData3DTexture,ye=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let ni=Ct.get(S),Pr=Ct.get(O),Cn=Ct.get(ni.__renderTarget),Bi=Ct.get(Pr.__renderTarget);rt.bindFramebuffer(U.READ_FRAMEBUFFER,Cn.__webglFramebuffer),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let ki=0;ki<vt;ki++)Rr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(S).__webglTexture,F,Gt+ki),S.isDepthTexture?(ye&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,F,_e+ki),U.blitFramebuffer(Mt,zt,it,ft,bt,ie,it,ft,U.DEPTH_BUFFER_BIT,U.NEAREST)):ye?U.copyTexSubImage3D(Tt,F,bt,ie,_e+ki,Mt,zt,it,ft):U.copyTexSubImage2D(Tt,F,bt,ie,_e+ki,Mt,zt,it,ft);rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ye?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Tt,F,bt,ie,_e,it,ft,vt,cn,se,xe.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,F,bt,ie,_e,it,ft,vt,cn,xe.data):U.texSubImage3D(Tt,F,bt,ie,_e,it,ft,vt,cn,se,xe):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,bt,ie,it,ft,cn,se,xe.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,bt,ie,xe.width,xe.height,cn,xe.data):U.texSubImage2D(U.TEXTURE_2D,F,bt,ie,it,ft,cn,se,xe);U.pixelStorei(U.UNPACK_ROW_LENGTH,gi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Hn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Us),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gn),F===0&&O.generateMipmaps&&U.generateMipmap(Tt),rt.unbindTexture()},this.copyTextureToTexture3D=function(S,O,V=null,G=null,F=0){return S.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,S=arguments[2],O=arguments[3],F=arguments[4]||0),Br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,V,G,F)},this.initRenderTarget=function(S){Ct.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),rt.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,rt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var $r=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ch=class extends fn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Mn,h=Mn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wa=class extends bn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new Kt,Vf=new Kt,Ko=[],Gf=new wn,v1=new Kt,Nr=new Re,Or=new ai,Ea=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,v1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Gf.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Gf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Or.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Vf.multiplyMatrices(i,$s),Nr.matrixWorld=Vf,Nr.raycast(t,Ko);for(let o=0,a=Ko.length;o<a;o++){let l=Ko[o];l.instanceId=r,l.object=this,e.push(l)}Ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ch(new Float32Array(s*this.count),s,this.count,Lh,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var hr=class extends Ki{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ta=new R,Aa=new R,Wf=new Kt,Fr=new Ms,jo=new ai,sc=new R,Xf=new R,hh=class extends je{constructor(t=new ke,e=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s-1),Aa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ta.distanceTo(Aa);t.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;Wf.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(Wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=h.getX(x),w=h.getX(x+1),v=Qo(this,t,Fr,l,d,w);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=Qo(this,t,Fr,l,x,m);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=Qo(this,t,Fr,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){let x=Qo(this,t,Fr,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Ta.fromBufferAttribute(o,s),Aa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ta,Aa,sc,Xf)>i)return;sc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(sc);if(!(l<t.near||l>t.far))return{distance:l,point:Xf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var qf=new R,Yf=new R,Jr=class extends hh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)qf.fromBufferAttribute(e,s),Yf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qf.distanceTo(Yf);t.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ca=class extends fn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Kr=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,x=[],m=i/2,d=0;w(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(p,2));function w(){let _=new R,C=new R,T=0,A=(e-t)/i;for(let I=0;I<=r;I++){let b=[],M=I/r,P=M*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,X=z*l+a,Z=Math.sin(X),q=Math.cos(X);C.x=P*Z,C.y=-M*i+m,C.z=P*q,f.push(C.x,C.y,C.z),_.set(Z,A,q).normalize(),u.push(_.x,_.y,_.z),p.push(z,1-M),b.push(g++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let M=x[b][I],P=x[b+1][I],k=x[b+1][I+1],z=x[b][I+1];(t>0||b!==0)&&(h.push(M,P,z),T+=3),(e>0||b!==r-1)&&(h.push(P,k,z),T+=3)}c.addGroup(d,T,0),d+=T}function v(_){let C=g,T=new Rt,A=new R,I=0,b=_===!0?t:e,M=_===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;let P=g;for(let k=0;k<=s;k++){let X=k/s*l+a,Z=Math.cos(X),q=Math.sin(X);A.x=b*q,A.y=m*M,A.z=b*Z,f.push(A.x,A.y,A.z),u.push(0,M,0),T.x=Z*.5+.5,T.y=q*.5*M+.5,p.push(T.x,T.y),g++}for(let k=0;k<s;k++){let z=C+k,X=P+k;_===!0?h.push(X,X+1,z):h.push(X+1,X,z),I+=3}c.addGroup(d,I,_===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ra=class n extends Kr{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uh=class n extends ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let v=new R,_=new R,C=new R;for(let T=0;T<e.length;T+=3)p(e[T+0],v),p(e[T+1],_),p(e[T+2],C),l(v,_,C,w)}function l(w,v,_,C){let T=C+1,A=[];for(let I=0;I<=T;I++){A[I]=[];let b=w.clone().lerp(_,I/T),M=v.clone().lerp(_,I/T),P=T-I;for(let k=0;k<=P;k++)k===0&&I===T?A[I][k]=b:A[I][k]=b.clone().lerp(M,k/P)}for(let I=0;I<T;I++)for(let b=0;b<2*(T-I)-1;b++){let M=Math.floor(b/2);b%2===0?(u(A[I][M+1]),u(A[I+1][M]),u(A[I][M])):(u(A[I][M+1]),u(A[I+1][M+1]),u(A[I+1][M]))}}function c(w){let v=new R;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(w),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let w=new R;for(let v=0;v<r.length;v+=3){w.x=r[v+0],w.y=r[v+1],w.z=r[v+2];let _=m(w)/2/Math.PI+.5,C=d(w)/Math.PI+.5;o.push(_,1-C)}g(),f()}function f(){for(let w=0;w<o.length;w+=6){let v=o[w+0],_=o[w+2],C=o[w+4],T=Math.max(v,_,C),A=Math.min(v,_,C);T>.9&&A<.1&&(v<.2&&(o[w+0]+=1),_<.2&&(o[w+2]+=1),C<.2&&(o[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function p(w,v){let _=w*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let w=new R,v=new R,_=new R,C=new R,T=new Rt,A=new Rt,I=new Rt;for(let b=0,M=0;b<r.length;b+=9,M+=6){w.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),C.copy(w).add(v).add(_).divideScalar(3);let P=m(C);x(T,M+0,w,P),x(A,M+2,v,P),x(I,M+4,_,P)}}function x(w,v,_,C){C<0&&w.x===1&&(o[v]=w.x-1),_.x===0&&_.z===0&&(o[v]=C/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ta=new R,ea=new R,rc=new R,na=new Zi,Pa=class extends ke{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(er*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:d}=na;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),na.getNormal(rc),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let w=0;w<3;w++){let v=(w+1)%3,_=f[w],C=f[v],T=na[h[w]],A=na[h[v]],I=`${_}_${C}`,b=`${C}_${_}`;b in u&&u[b]?(rc.dot(u[b].normal)<=r&&(p.push(T.x,T.y,T.z),p.push(A.x,A.y,A.z)),u[b]=null):I in u||(u[I]={index0:c[w],index1:c[v],normal:rc.clone()})}}for(let g in u)if(u[g]){let{index0:x,index1:m}=u[g];ta.fromBufferAttribute(a,x),ea.fromBufferAttribute(a,m),p.push(ta.x,ta.y,ta.z),p.push(ea.x,ea.y,ea.z)}this.setAttribute("position",new Qt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var M1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Sd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,p;if(i&&(r=T1(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)f=n[g],u=n[g+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return jr(r,o,e,a,l,p,0),o}};function Sd(n,t,e,i,s){let r,o;if(s===F1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Zf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Zf(r,n[r],n[r+1],o);return o&&Xa(o,o.next)&&(to(o),o=o.next),o}function Ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Xa(e,e.next)||Te(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function jr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&I1(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?S1(n,i,s,r):b1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),to(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=w1(Ss(n),t,e),jr(n,t,e,i,s,r,2)):o===2&&E1(n,t,e,i,s,r):jr(Ss(n),t,e,i,s,r,1);break}}}function b1(n){let t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&js(s,a,r,l,o,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function S1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Te(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,d=fh(p,g,t,e,i),w=fh(x,m,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=d&&_&&_.z<=w;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&js(a,h,l,f,c,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&js(a,h,l,f,c,u,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&js(a,h,l,f,c,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=w;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&js(a,h,l,f,c,u,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function w1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Xa(s,r)&&wd(s,i,i.next,r)&&Qr(s,r)&&Qr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),to(i),to(i.next),i=n=r),i=i.next}while(i!==n);return Ss(i)}function E1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&U1(o,a)){let l=Ed(o,a);o=Ss(o,o.next),l=Ss(l,l.next),jr(o,t,e,i,s,r,0),jr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function T1(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Sd(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(D1(c));for(s.sort(A1),r=0;r<s.length;r++)e=C1(s[r],e);return e}function A1(n,t){return n.x-t.x}function C1(n,t){let e=R1(n,t);if(!e)return t;let i=Ed(e,n);return Ss(i,i.next),Ss(e,e.next)}function R1(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&js(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Qr(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&P1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function P1(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function I1(n,t,e,i){let s=n;do s.z===0&&(s.z=fh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,L1(s)}function L1(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function fh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function D1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function js(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function U1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!N1(n,t)&&(Qr(n,t)&&Qr(t,n)&&O1(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||Xa(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Xa(n,t){return n.x===t.x&&n.y===t.y}function wd(n,t,e,i){let s=sa(Te(n,t,e)),r=sa(Te(n,t,i)),o=sa(Te(e,i,n)),a=sa(Te(e,i,t));return!!(s!==r&&o!==a||s===0&&ia(n,e,t)||r===0&&ia(n,i,t)||o===0&&ia(e,n,i)||a===0&&ia(e,t,i))}function ia(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sa(n){return n>0?1:n<0?-1:0}function N1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Qr(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function O1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ed(n,t){let e=new dh(n.i,n.x,n.y),i=new dh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Zf(n,t,e,i){let s=new dh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function to(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function F1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ia=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];$f(t),Jf(i,t);let o=t.length;e.forEach($f);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Jf(i,e[l]);let a=M1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function $f(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Jf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var La=class n extends uh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Da=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new R,u=new R,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let w=[],v=d/i,_=0;d===0&&o===0?_=.5/e:d===i&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let T=C/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(T+_,1-v),w.push(c++)}h.push(w)}for(let d=0;d<i;d++)for(let w=0;w<e;w++){let v=h[d][w+1],_=h[d][w],C=h[d+1][w],T=h[d+1][w+1];(d!==0||o>0)&&p.push(v,_,T),(d!==i-1||l<Math.PI)&&p.push(_,C,T)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ua=class n extends ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new R,f=new R,u=new R;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,w=(s+1)*p+g;o.push(x,m,w),o.push(m,d,w)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var In=class extends Ki{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dd,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ra(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function z1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ph=class extends ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:r=t,a=2*e-i;break;case qu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:o=t,l=2*i-e;break;case qu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,w=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+w*o[c+C]+v*o[l+C]+_*o[f+C];return r}},mh=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},gh=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ph(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case qc:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&z1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=qc;var ws=class extends Yn{constructor(t,e,i){super(t,e,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=ua;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends Yn{};_h.prototype.ValueTypeName="color";var xh=class extends Yn{};xh.prototype.ValueTypeName="number";var yh=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Na=class extends Yn{InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Yn{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=ua;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends Yn{};vh.prototype.ValueTypeName="vector";var Mh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},B1=new Mh,bh=class{constructor(t){this.manager=t!==void 0?t:B1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},no=class extends eo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oc=new Kt,Kf=new R,jf=new R,Oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kf),jf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jf),e.updateMatrixWorld(),oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qf=new Kt,zr=new R,ac=new R,Sh=class extends Oa{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),zr.setFromMatrixPosition(t.matrixWorld),i.position.copy(zr),ac.copy(i.position),ac.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ac),i.updateMatrixWorld(),s.makeTranslation(-zr.x,-zr.y,-zr.z),Qf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qf)}},Fa=class extends eo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},wh=class extends Oa{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new wh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zh="\\[\\]\\.:\\/",k1=new RegExp("["+zh+"]","g"),Bh="[^"+zh+"]",H1="[^"+zh.replace("\\.","")+"]",V1=/((?:WC+[\/:])*)/.source.replace("WC",Bh),G1=/(WCOD+)?/.source.replace("WCOD",H1),W1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),X1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),q1=new RegExp("^"+V1+G1+W1+X1+"$"),Y1=["material","materials","bones","map"],Eh=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k1,"")}static parseTrackName(t){let e=q1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Y1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Eh;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);var td=new Kt,za=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return td.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(td),this}intersectObject(t,e=!0,i=[]){return Th(t,this,i,e),i.sort(ed),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Th(t[s],this,i,e);return i.sort(ed),i}};function ed(n,t){return n.distance-t.distance}function Th(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Th(r[o],t,e,!0)}}var so=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ke(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ba=class extends Jr{constructor(t=10,e=10,i=4473924,s=8947848){i=new Bt(i),s=new Bt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,p=0,g=-a;u<=e;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=u===r?i:s;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let h=new ke;h.setAttribute("position",new Qt(l,3)),h.setAttribute("color",new Qt(c,3));let f=new hr({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var ka=class extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Td={type:"change"},Hh={type:"start"},Cd={type:"end"},Ya=new Ms,Ad=new yn,Z1=Math.cos(70*Ga.DEG2RAD),Fe=new R,dn=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kh=1e-6,Za=class extends ka{constructor(t,e=null){super(t,e),this.state=de.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ln.ROTATE,MIDDLE:Ln.DOLLY,RIGHT:Ln.PAN},this.touches={ONE:Zn.ROTATE,TWO:Zn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Sn,this._lastTargetPosition=new R,this._quat=new Sn().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new so,this._sphericalDelta=new so,this._scale=1,this._panOffset=new R,this._rotateStart=new Rt,this._rotateEnd=new Rt,this._rotateDelta=new Rt,this._panStart=new Rt,this._panEnd=new Rt,this._panDelta=new Rt,this._dollyStart=new Rt,this._dollyEnd=new Rt,this._dollyDelta=new Rt,this._dollyDirection=new R,this._mouse=new Rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=J1.bind(this),this._onPointerDown=$1.bind(this),this._onPointerUp=K1.bind(this),this._onContextMenu=sy.bind(this),this._onMouseWheel=ty.bind(this),this._onKeyDown=ey.bind(this),this._onTouchStart=ny.bind(this),this._onTouchMove=iy.bind(this),this._onMouseDown=j1.bind(this),this._onMouseMove=Q1.bind(this),this._interceptControlDown=ry.bind(this),this._interceptControlUp=oy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Td),this.update(),this.state=de.NONE}update(t=null){let e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=dn:i>Math.PI&&(i-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Fe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ya.origin.copy(this.object.position),Ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ya.direction))<Z1?this.object.lookAt(this.target):(Ad.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ya.intersectPlane(Ad,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kh||this._lastTargetPosition.distanceToSquared(this.target)>kh?(this.dispatchEvent(Td),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fe.copy(s).sub(this.target);let r=Fe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function $1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function J1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function K1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cd),this.state=de.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function j1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ln.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=de.DOLLY;break;case Ln.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}break;case Ln.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Hh)}function Q1(n){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ty(n){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(n.preventDefault(),this.dispatchEvent(Hh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Cd))}function ey(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function ny(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=de.TOUCH_ROTATE;break;case Zn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Zn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=de.TOUCH_DOLLY_PAN;break;case Zn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Hh)}function iy(n){switch(this._trackPointer(n),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=de.NONE}}function sy(n){this.enabled!==!1&&n.preventDefault()}function ry(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var oo=new R;function Dn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;oo.copy(t),oo[i]=0,oo.normalize();let c=.5*o/(o+a),h=1-oo.angleTo(n)/l;return Math.sign(oo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ts=class extends qn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new R,l=new R,c=new R(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,g=new R,x=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),u[d+0]=Dn(g,l,"z","y",r,i),u[d+1]=1-Dn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),u[d+0]=1-Dn(g,l,"z","y",r,i),u[d+1]=1-Dn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),u[d+0]=1-Dn(g,l,"x","z",r,t),u[d+1]=Dn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),u[d+0]=1-Dn(g,l,"x","z",r,t),u[d+1]=1-Dn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),u[d+0]=1-Dn(g,l,"x","y",r,t),u[d+1]=1-Dn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),u[d+0]=Dn(g,l,"x","y",r,t),u[d+1]=1-Dn(g,l,"y","x",r,e);break}}};var Rd={"undo-2":'<path d="M9 14 4 9l5-5" /> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />',"redo-2":'<path d="m15 14 5-5-5-5" /> <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13" />',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',trees:'<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0" /> <path d="M7 16v6" /> <path d="M13 19v3" /> <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />',"door-open":'<path d="M10 21H2" /> <path d="M10 3H7a2 2 0 0 0-2 2v16" /> <path d="M14 12h.01" /> <path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" /> <path d="M22 21h-3" />',"paint-roller":'<rect width="16" height="6" x="2" y="2" rx="2" /> <path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /> <rect width="4" height="6" x="8" y="16" rx="1" />',"grid-3x3":'<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M3 9h18" /> <path d="M3 15h18" /> <path d="M9 3v18" /> <path d="M15 3v18" />',sofa:'<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" /> <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /> <path d="M4 18v2" /> <path d="M20 18v2" /> <path d="M12 4v9" />',"brick-wall":'<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M12 9v6" /> <path d="M16 15v6" /> <path d="M16 3v6" /> <path d="M3 15h18" /> <path d="M3 9h18" /> <path d="M8 15v6" /> <path d="M8 3v6" />',tent:'<path d="M3.5 21 14 3" /> <path d="M20.5 21 10 3" /> <path d="M15.5 21 12 15l-3.5 6" /> <path d="M2 21h20" />',sun:'<circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" />',sunset:'<path d="M12 9V3" /> <path d="m15 6-3 3-3-3" /> <path d="M16 17a4 4 0 0 0-8 0" /> <path d="m19.07 9.93-1.41 1.41" /> <path d="M2 17h2" /> <path d="M20 17h2" /> <path d="M22 21H2" /> <path d="m4.93 9.93 1.41 1.41" />',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" />',footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" /> <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" /> <path d="M16 17h4" /> <path d="M4 13h4" />',"trash-2":'<path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',"rotate-cw":'<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" />',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" />',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',check:'<path d="M20 6 9 17l-5-5" />',"chevron-up":'<path d="m18 15-6-6-6 6" />',"chevron-down":'<path d="m6 9 6 6 6-6" />',x:'<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',plus:'<path d="M5 12h14" /> <path d="M12 5v14" />',menu:'<path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" />',eraser:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" /> <path d="m5.082 11.09 8.828 8.828" />',"square-dashed":'<path d="M5 3a2 2 0 0 0-2 2" /> <path d="M19 3a2 2 0 0 1 2 2" /> <path d="M21 19a2 2 0 0 1-2 2" /> <path d="M5 21a2 2 0 0 1-2-2" /> <path d="M9 3h1" /> <path d="M9 21h1" /> <path d="M14 3h1" /> <path d="M14 21h1" /> <path d="M3 9v1" /> <path d="M21 9v1" /> <path d="M3 14v1" /> <path d="M21 14v1" />',fence:'<path d="M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" /> <path d="M6 8h4" /> <path d="M6 18h4" /> <path d="m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" /> <path d="M14 8h4" /> <path d="M14 18h4" /> <path d="m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',download:'<path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" />',upload:'<path d="M12 3v12" /> <path d="m17 8-5-5-5 5" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',warehouse:'<path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /> <path d="M6 13h12" /> <path d="M6 17h12" />',"arrow-up":'<path d="m5 12 7-7 7 7" /> <path d="M12 19V5" />',"arrow-down":'<path d="M12 5v14" /> <path d="m19 12-7 7-7-7" />',"folder-open":'<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />',minus:'<path d="M5 12h14" />',triangle:'<path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />'};var $a=new Kt,Vh=new Sn,ay=new Pn,Ci=new R,Gh=new R,Pd=new kt,Ja=new Bt;function Ka(n,t){let e=new Bt(n);return t<0?e.multiplyScalar(1+t):e.lerp(new Bt("#ffffff"),t),"#"+e.getHexString()}var pn=class{constructor(t="#ffffff"){this.main=t,this.base=null,this.layers={}}color(t){return t==="C"?this.main:t==="D"?Ka(this.main,-.28):t==="L"?Ka(this.main,.45):t}add(t,e,i,s,r,o,a){let l="solid",c=r.indexOf(":");c>0&&(l=r.slice(0,c),r=r.slice(c+1));let h=this.layers[l]||(this.layers[l]={p:[],n:[],c:[]});o?Vh.setFromEuler(ay.set(o[0],o[1],o[2])):Vh.identity(),a?Gh.set(a[0],a[1],a[2]):Gh.set(1,1,1),$a.compose(Ci.set(e,i,s),Vh,Gh),this.base&&$a.premultiply(this.base),Pd.getNormalMatrix($a);let f=t.index?t.toNonIndexed():t,u=f.attributes.position,p=f.attributes.normal;Ja.set(this.color(r));for(let g=0;g<u.count;g++)Ci.fromBufferAttribute(u,g).applyMatrix4($a),h.p.push(Ci.x,Ci.y,Ci.z),Ci.fromBufferAttribute(p,g).applyMatrix3(Pd).normalize(),h.n.push(Ci.x,Ci.y,Ci.z),h.c.push(Ja.r,Ja.g,Ja.b);return this}box(t,e,i,s,r,o,a,l=.03,c){l=Math.min(l,t/2.1,e/2.1,i/2.1);let h=l>.008?new Ts(t,e,i,2,l):new qn(t,e,i);return this.add(h,s,r+e/2,o,a,c)}cyl(t,e,i,s,r,o,a,l,c=18){return this.add(new Kr(t,e,i,c),s,r+i/2,o,a,l)}sph(t,e,i,s,r,o,a){return this.add(new Da(t,16,12),e,i,s,r,a,o)}blob(t,e,i,s,r,o){return this.add(new La(t,2),e,i,s,r,null,o)}tor(t,e,i,s,r,o,a,l=Math.PI*2){return this.add(new Ua(t,e,8,24,l),i,s,r,o,a)}legs(t,e,i,s,r=.05,o=.06){for(let a of[-1,1])for(let l of[-1,1])this.cyl(r/2,r/2.6,i,a*(t/2-o),0,l*(e/2-o),s,null,10);return this}geometries(){let t={};for(let e in this.layers){let i=this.layers[e],s=new ke;s.setAttribute("position",new Qt(i.p,3)),s.setAttribute("normal",new Qt(i.n,3)),s.setAttribute("color",new Qt(i.c,3)),t[e]=s}return t}},mr={solid:new In({vertexColors:!0}),glass:new In({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1,side:vn}),glow:new In({vertexColors:!0,emissive:"#ffdf9e",emissiveIntensity:.12})};function $n(n,t,e=!0){let i=n.geometries();for(let s in i){let r=new Re(i[s],mr[s]);e&&s!=="glass"&&(r.castShadow=!0),r.receiveShadow=s==="solid",t.add(r)}return t}var Zh=["#f7f3ec","#e6d8c3","#cdb59a","#b98f68","#7d5e48","#a9bba0","#6f8a72","#a9c0cb","#5f7688","#e3bdb8","#c98f8a","#ebd59b","#cfa85a","#bdb2cb","#b9b7b2","#55534f"],St=256,Yh=7,Pe=()=>(Yh=Yh*16807%2147483647)/2147483647,It=(n,t=1)=>`rgba(${n},${n},${n},${t})`,Ve=(n,t,e,i,s,r=2,o=It(120,.45))=>{n.strokeStyle=o,n.lineWidth=r,n.beginPath(),n.moveTo(t,e),n.lineTo(i,s),n.stroke()},ja=(n,t,e,i,s=1.5)=>{for(let r=0;r<t;r++)n.fillStyle=It(e+Pe()*(i-e)|0,.35),n.fillRect(Pe()*St,Pe()*St,s,s)},Id=(n,t,e)=>{let i=St/t;for(let s=0;s<t;s++){n.fillStyle=It(228+Pe()*27|0),e?n.fillRect(s*i,0,i,St):n.fillRect(0,s*i,St,i);for(let r=0;r<3;r++){let o=s*i+Pe()*i;e?Ve(n,o,0,o,St,1,It(170,.25)):Ve(n,0,o,St,o,1,It(170,.25))}e?Ve(n,s*i,0,s*i,St):Ve(n,0,s*i,St,s*i)}},ao={paint:{n:"素色",size:2,d(){}},stripe:{n:"直條",size:1,d(n){n.fillStyle=It(226);for(let t=0;t<4;t++)n.fillRect(t*64,0,32,St)}},dots:{n:"點點",size:1,d(n){n.fillStyle=It(214);for(let t=0;t<4;t++)for(let e=0;e<4;e++)n.beginPath(),n.arc(t*64+(e%2?48:16),e*64+32,8,0,7),n.fill()}},flower:{n:"小花",size:1,d(n){for(let t=0;t<3;t++)for(let e=0;e<4;e++){let i=t*St/3+(e%2?64:21),s=e*64+32;n.fillStyle=It(205);for(let r=0;r<5;r++)n.beginPath(),n.arc(i+Math.cos(r*1.257)*8,s+Math.sin(r*1.257)*8,6,0,7),n.fill();n.fillStyle=It(245),n.beginPath(),n.arc(i,s,5,0,7),n.fill()}}},check:{n:"格紋",size:1,d(n){n.fillStyle=It(150,.22);for(let t=0;t<4;t++)n.fillRect(t*64,0,28,St),n.fillRect(0,t*64,St,28)}},panel:{n:"線板",size:1,d(n){for(let[t,e,i,s]of[[24,20,208,130],[24,170,208,66]])n.strokeStyle=It(185),n.lineWidth=5,n.strokeRect(t,e,i,s),n.strokeStyle=It(225),n.lineWidth=3,n.strokeRect(t+9,e+9,i-18,s-18)}},slat:{n:"木格柵",size:1,d(n){for(let t=0;t<8;t++)n.fillStyle=It(150),n.fillRect(t*32+24,0,8,St),n.fillStyle=It(235),n.fillRect(t*32,0,6,St)}},siding:{n:"橫木板",size:1,d(n){for(let t=0;t<6;t++){let e=St/6;n.fillStyle=It(240+t%2*10),n.fillRect(0,t*e,St,e),n.fillStyle=It(198),n.fillRect(0,(t+1)*e-5,St,5)}}},brick:{n:"磚牆",size:1,d(n){n.fillStyle=It(250),n.fillRect(0,0,St,St);for(let t=0;t<8;t++)for(let e=-1;e<4;e++){let i=196+((e+4)*7+t*13)%34;n.fillStyle=It(i),n.fillRect(e*64+(t%2?34:2),t*32+2,60,28),e===3&&t%2&&(n.fillStyle=It(196+(21+t*13)%34))}}},tile:{n:"方磚",size:1,d(n){for(let t=0;t<5;t++)Ve(n,t*64,0,t*64,St,4,It(195)),Ve(n,0,t*64,St,t*64,4,It(195))}},subway:{n:"地鐵磚",size:1,d(n){for(let t=0;t<8;t++){Ve(n,0,t*32,St,t*32,3,It(200));for(let e=0;e<3;e++)Ve(n,e*128+(t%2?64:0),t*32,e*128+(t%2?64:0),t*32+32,3,It(200))}}},stone:{n:"石牆",size:1.5,d(n){n.fillStyle=It(180),n.fillRect(0,0,St,St);for(let t=0;t<5;t++)for(let e=0;e<4;e++)n.fillStyle=It(215+Pe()*38|0),n.beginPath(),n.roundRect(e*64+3+t%2*5,t*51.2+3,54,45,14),n.fill()}},concrete:{n:"清水模",size:2,d(n){ja(n,1500,170,240,3),Ve(n,0,1,St,1,3,It(190)),Ve(n,1,0,1,St,3,It(190)),n.fillStyle=It(185);for(let t of[64,192])for(let e of[64,192])n.beginPath(),n.arc(t,e,4,0,7),n.fill()}}},Jn={plank:{n:"木地板",size:1.2,c:"#cda780",d(n){Id(n,6);for(let t=0;t<6;t++)Ve(n,t*97%St,t*St/6,t*97%St,(t+1)*St/6)}},herring:{n:"人字拼",size:1,c:"#c39a72",d(n){for(let t=-1;t<9;t++)for(let e=0;e<4;e++){let i=e*64,s=t*32,r=e%2?1:-1;n.fillStyle=It(218+((t+9)%8*11+e*9)%36),n.beginPath();let o=r>0?0:64,a=r>0?64:0;n.moveTo(i,s+o),n.lineTo(i+64,s+a),n.lineTo(i+64,s+a+32),n.lineTo(i,s+o+32),n.closePath(),n.fill(),n.strokeStyle=It(130,.4),n.lineWidth=1.5,n.stroke()}}},tile:{n:"磁磚",size:1,c:"#ece7de",d(n){for(let t=0;t<3;t++)Ve(n,t*128,0,t*128,St,4,It(195)),Ve(n,0,t*128,St,t*128,4,It(195))}},checker:{n:"棋盤格",size:1,c:"#dbe2d8",d(n){n.fillStyle=It(185),n.fillRect(0,0,128,128),n.fillRect(128,128,128,128)}},terrazzo:{n:"磨石子",size:1.5,c:"#ece6dc",d(n){for(let t=0;t<190;t++)n.fillStyle=["#c9a79b","#9fae9a","#b8b2a6","#d8c08d"][t%4],n.beginPath(),n.ellipse(Pe()*St,Pe()*St,2+Pe()*5,2+Pe()*3,Pe()*3,0,7),n.fill()}},carpet:{n:"地毯",size:1,c:"#cdc6d2",d(n){ja(n,5e3,190,255,2)}},tatami:{n:"榻榻米",size:2,c:"#cfd0a2",d(n){for(let t=0;t<64;t++)Ve(n,0,t*4,St,t*4,1,It(170,.4));n.fillStyle="#7d8a68";for(let t of[0,124])n.fillRect(0,t,St,7);n.fillRect(0,0,4,St)}},concrete:{n:"水泥",size:2,c:"#c9c6c0",d(n){ja(n,2500,170,245,3)}},deck:{n:"戶外木板",size:1,c:"#b99878",out:1,d(n){Id(n,8);for(let t=0;t<8;t++)Ve(n,0,t*32,St,t*32,4,It(90,.6))}},paving:{n:"石板路",size:1,c:"#cfcac0",out:1,d(n){n.fillStyle=It(195),n.fillRect(0,0,St,St);for(let[t,e,i,s]of[[4,4,120,88],[132,4,120,120],[4,100,120,152],[132,132,120,120]])n.fillStyle=It(228+Pe()*26|0),n.beginPath(),n.roundRect(t,e,i,s,12),n.fill()}},redbrick:{n:"紅磚道",size:1,c:"#c99a86",out:1,d(n){ao.brick.d(n)}},gravel:{n:"碎石",size:1,c:"#d3cec4",out:1,d(n){for(let t=0;t<700;t++)n.fillStyle=It(185+Pe()*70|0),n.beginPath(),n.arc(Pe()*St,Pe()*St,3+Pe()*4,0,7),n.fill()}},soil:{n:"泥土",size:1,c:"#a5866c",out:1,d(n){ja(n,1600,150,250,5)}},water:{n:"水池",size:2,c:"#9cc4cc",out:1,d(n){for(let t=0;t<16;t++){n.strokeStyle=It(255,.8),n.lineWidth=3,n.beginPath();let e=Pe()*200,i=Pe()*St;n.moveTo(e,i),n.quadraticCurveTo(e+22,i-8,e+44,i),n.stroke()}n.fillStyle=It(120,.12),n.fillRect(0,0,St,St)}}},tl={shingle:{n:"魚鱗瓦",size:1.9,d(n){for(let t=7;t>=0;t--)for(let e=-1;e<5;e++)n.fillStyle=It(205+((e+2)*17+t*11)%45),n.strokeStyle=It(150,.7),n.lineWidth=2,n.beginPath(),n.arc(e*64+(t%2?64:32),t*32+8,32,0,Math.PI),n.fill(),n.stroke()}},clay:{n:"日式瓦",size:1,d(n){for(let t=0;t<6;t++){let e=St/6,i=n.createLinearGradient(t*e,0,(t+1)*e,0);i.addColorStop(0,It(170)),i.addColorStop(.5,It(255)),i.addColorStop(1,It(170)),n.fillStyle=i,n.fillRect(t*e,0,e,St)}for(let t=0;t<4;t++)Ve(n,0,t*64,St,t*64,4,It(120,.5))}},metal:{n:"鐵皮",size:1,d(n){for(let t=0;t<4;t++)n.fillStyle=It(180),n.fillRect(t*64,0,5,St),n.fillStyle=It(255),n.fillRect(t*64+5,0,4,St)}},thatch:{n:"茅草",size:1,d(n){for(let t=0;t<1100;t++){let e=Pe()*St,i=Pe()*St;Ve(n,e,i,e+Pe()*6-3,i+26,2,It(170+Pe()*80|0,.6))}}},slab:{n:"平滑",size:2,d(){}}},gr={grass:{n:"草地",c:"#b9c9a4",side:"#a58f78"},meadow:{n:"春天",c:"#c9d3a0",side:"#a58f78"},autumn:{n:"秋天",c:"#d6bd8c",side:"#97795f"},snow:{n:"雪地",c:"#f1f3f3",side:"#b9bfc2"},sand:{n:"沙灘",c:"#eadcb9",side:"#cdb68c"}},Qa={w:ao,f:Jn,r:tl},Wh={},Xh={},qh={};function Ld(n,t){let e=n+t;if(Wh[e])return Wh[e];let i=document.createElement("canvas");i.width=i.height=St;let s=i.getContext("2d");return s.fillStyle="#fff",s.fillRect(0,0,St,St),Yh=7,Qa[n][t].d(s),Wh[e]=i}function _r(n,t){let e=n+t;if(qh[e])return qh[e];let[i,s]=t.split("|");Qa[n][i]||(i=Object.keys(Qa[n])[0]);let r=n+i;if(!Xh[r]){let o=new Ca(Ld(n,i));o.wrapS=o.wrapT=Gr,o.colorSpace=hn,o.anisotropy=4,o.repeat.setScalar(1/Qa[n][i].size),Xh[r]=o}return qh[e]=new In({map:Xh[r],color:s,side:n==="r"?vn:oi})}function $h(n,t,e){let i=document.createElement("canvas");i.width=i.height=112;let s=i.getContext("2d");return s.drawImage(Ld(n,t),0,0,St,St,0,0,112,112),s.globalCompositeOperation="multiply",s.fillStyle=e,s.fillRect(0,0,112,112),i}var Ri=n=>!!(n&&Jn[n.split("|")[0]]?.out);var Ot="#c9a57f",me="#8f6d52",At="#f8f5ef",be="#b8b8b4",oe="#5a5752",Ge="#8fa983",ji="#a9bd93",ly="#d9b59c",Jh=n=>t=>{t.box(n,.26,.85,0,.12,0,"D",.06).box(n,.5,.22,0,.32,-.33,"C",.09);for(let s of[-1,1])t.box(.2,.42,.85,s*(n/2-.1),.18,0,"C",.08);let e=Math.max(1,Math.round((n-.4)/.65)),i=(n-.4)/e;for(let s=0;s<e;s++)t.box(i-.02,.16,.6,-n/2+.2+i*(s+.5),.34,.1,"L",.06);t.box(.32,.3,.12,-n/2+.38,.5,-.12,"#ebd9b4",.05,[-.25,.2,.1]),t.legs(n,.85,.12,me)},Kh=(n,t)=>e=>{e.box(n,.24,2,0,.1,0,Ot,.04).box(n,.9,.1,0,.1,-.98,Ot,.06),e.box(n-.06,.2,1.9,0,.32,.03,At,.08).box(n,.16,1.25,0,.4,.38,"C",.07).box(n,.06,.28,0,.53,-.2,"L",.03);for(let i of t?[-n/4,n/4]:[0])e.box(.56,.14,.36,i,.5,-.66,At,.07);e.legs(n,2,.1,me)},As=(n,t,e,i,s,r,o,a=.05)=>{n.box(t,e-a,i,0,a,0,s,.025);let l=t/r,c=(e-a)/o;for(let h=0;h<r;h++)for(let f=0;f<o;f++){let u=-t/2+l*(h+.5),p=a+c*f;n.box(l-.05,c-.05,.03,u,p+.025,i/2,"L",.012).sph(.018,u+(r>1?(h%2?-1:1)*(l/2-.08):0),p+c*.55,i/2+.03,me)}},jh=n=>{As(n,1,.84,.6,"C",2,1),n.box(1,.05,.64,0,.84,.01,At,.012)},el=(n,t,e,i=ly)=>n.cyl(t,t*.75,e,0,0,0,i).cyl(t*.9,t*.9,.01,0,e,0,"#86705c"),lo=(n,t,e,i,s=7)=>{let r=["#c98f8a","#a9bba0","#ebd59b","#a9c0cb","#e6d8c3","#bdb2cb"];for(let o=0;o<s;o++)n.box(t/s*.8,.17+o*7%5*.018,.16,-t/2+t/s*(o+.5),e,i,r[o%6],.006)},cy=n=>{n.legs(.44,.44,.43,Ot,.045,.04).box(.46,.07,.46,0,.42,0,"C",.03).box(.44,.26,.05,0,.66,-.2,Ot,.025);for(let t of[-1,1])n.box(.04,.45,.04,t*.19,.44,-.2,Ot,.012)},hy=(n,t,e=.74)=>i=>{i.box(n,.06,t,0,e-.06,0,"C",.028).box(n-.2,.06,t-.2,0,e-.12,0,"D",.01).legs(n,t,e-.06,"D",.07,.1)},Dd=(n,t,e,i,s,r=.05)=>{n.cyl(.008,.008,i,t,0,e,Ge,null,6);for(let o=0;o<5;o++)n.sph(r*.6,t+Math.cos(o*1.257)*r*.7,i,e+Math.sin(o*1.257)*r*.7,s,[1,.6,1]);n.sph(r*.45,t,i+r*.2,e,"#ebd08a")},Qh=(n,t)=>e=>{if(e.cyl(.09,.14,1.2,0,0,0,"#93735a"),[[0,1.9,0,.72],[.5,1.55,.2,.5],[-.48,1.6,.12,.52],[.05,1.5,-.45,.5],[.1,2.4,.05,.48]].forEach(([s,r,o,a],l)=>e.blob(a,s,r,o,n||(l%2,"C"))),t)for(let s=0;s<16;s++){let r=s*2.4,o=.72*Math.sqrt(1-(s/16-.4)**2);e.sph(.06,Math.cos(r)*o,1.5+s/16,Math.sin(r)*o,t)}},uy=n=>{n.sph(.14,0,.14,0,"C",[.95,1,1.25]).sph(.105,0,.32,.13,"C").sph(.05,0,.29,.21,"L",[1,.7,.8]);for(let t of[-1,1])n.cyl(.001,.04,.08,t*.06,.39,.12,"D",[0,0,-t*.2],4).sph(.013,t*.042,.34,.222,oe).cyl(.03,.03,.12,t*.06,0,.15,"L",null,8);n.tor(.12,.024,.1,.12,-.16,"D",[0,.6,0],3.4)},te={sofa1:{n:"單人沙發",g:"living",w:.95,d:.85,c:"#a9bba0",b:Jh(.95)},sofa2:{n:"雙人沙發",g:"living",w:1.7,d:.85,c:"#a9c0cb",b:Jh(1.7)},sofa3:{n:"三人沙發",g:"living",w:2.35,d:.85,c:"#e3bdb8",b:Jh(2.35)},sofaL:{n:"L 型沙發",g:"living",w:2.4,d:1.7,c:"#cdb59a",b(n){n.box(2.4,.3,.85,0,.1,-.42,"D",.06).box(.9,.3,.9,.75,.1,.4,"D",.06).box(2.4,.5,.2,0,.32,-.75,"C",.09).box(.2,.4,.85,-1.1,.2,-.42,"C",.08),n.box(.72,.16,.6,-.62,.36,-.34,"L",.06).box(.72,.16,.6,.12,.36,-.34,"L",.06).box(.76,.16,1.4,.8,.36,.06,"L",.06).box(.34,.3,.12,.85,.5,-.55,"#c98f8a",.05,[-.2,0,.1])}},egg:{n:"蛋殼椅",g:"living",w:.8,d:.8,c:"#ebd59b",b(n){n.cyl(.05,.28,.2,0,0,0,At).sph(.4,0,.58,-.05,"C",[1,1,.9]).sph(.33,0,.6,.13,"L",[1,.95,.85]).box(.5,.1,.45,0,.33,.14,"C",.05)}},pouf:{n:"懶骨頭",g:"living",w:.7,d:.7,c:"#bdb2cb",b(n){n.sph(.37,0,.22,.03,"C",[1,.62,1]).sph(.24,0,.42,-.14,"C",[1.15,.8,.7])}},coffee:{n:"圓茶几",g:"living",w:.9,d:.9,c:"#cda780",top:.4,b(n){n.cyl(.45,.45,.05,0,.35,0,"C",null,32).legs(.72,.72,.35,"D",.05)}},coffee2:{n:"長茶几",g:"living",w:1.2,d:.6,c:"#b98f68",top:.4,b(n){n.box(1.2,.05,.6,0,.35,0,"C",.02).box(1.06,.03,.48,0,.14,0,"D",.01).legs(1.2,.6,.35,"D")}},tv:{n:"電視櫃",g:"living",w:1.8,d:.42,c:"#cda780",b(n){As(n,1.8,.45,.42,"C",3,1,.1),n.legs(1.8,.42,.1,me).box(.4,.03,.2,0,.45,0,oe,.01).box(1.3,.75,.05,0,.52,0,oe,.02).box(1.23,.67,.01,0,.56,.026,"#87989c",0)}},shelf:{n:"書櫃",g:"living",w:1,d:.32,c:"#cda780",b(n){n.box(1,1.9,.03,0,0,-.14,"D",.005);for(let t of[-1,1])n.box(.04,1.9,.32,t*.48,0,0,"C",.01);for(let t=0;t<6;t++)n.box(.94,.035,.3,0,t*.373,0,"C",.008);lo(n,.85,.42,.02,9),lo(n,.5,.79,.02,6),lo(n,.8,1.16,.02,8),n.sph(.09,.3,.88,.02,"#e3bdb8").cyl(.06,.045,.1,-.2,1.53,.02,At).blob(.1,-.2,1.7,.02,Ge)}},fire:{n:"壁爐",g:"living",w:1.4,d:.45,c:"#f7f3ec",top:1.12,light:.5,b(n){for(let t of[-1,1])n.box(.3,1.05,.42,t*.5,0,0,"C",.02);n.box(1.3,.35,.42,0,.7,0,"C",.02).box(1.45,.07,.48,0,1.05,0,Ot,.02).box(.75,.75,.04,0,0,-.17,"#6b625a",0).cyl(.05,.05,.5,0,.07,.02,me,[0,0,1.57]).cyl(.001,.13,.36,0,.12,0,"glow:#efb36b").cyl(.001,.08,.25,.13,.12,.03,"glow:#f2cf85")}},piano:{n:"鋼琴",g:"living",w:1.45,d:.65,c:"#7d5e48",top:1.15,b(n){n.box(1.45,1.1,.36,0,.03,-.14,"C",.03).box(1.5,.05,.4,0,1.1,-.14,"D",.015).box(1.45,.12,.32,0,.6,.17,"C",.02).box(1.32,.03,.2,0,.71,.2,At,.005);for(let t=0;t<16;t++)t%7!==2&&t%7!==6&&n.box(.035,.025,.11,-.6+t*.08,.735,.16,oe,0);for(let t of[-1,1])n.box(.07,.6,.07,t*.66,0,.27,"D",.01)}},rug:{n:"方地毯",g:"living",w:2.4,d:1.6,c:"#e6d8c3",flat:1,b(n){n.box(2.4,.025,1.6,0,0,0,"C",.012).box(2.2,.006,1.4,0,.024,0,"D",0).box(2.12,.007,1.32,0,.0245,0,"L",0)}},rug2:{n:"圓地毯",g:"living",w:2,d:2,c:"#e3bdb8",flat:1,b(n){n.cyl(1,1,.024,0,0,0,"C",null,48).cyl(.82,.82,.004,0,.024,0,"L",null,48).cyl(.55,.55,.004,0,.027,0,"C",null,48)}},bed1:{n:"單人床",g:"bed",w:1.1,d:2.05,c:"#a9c0cb",b:Kh(1.1)},bed2:{n:"雙人床",g:"bed",w:1.7,d:2.05,c:"#a9bba0",b:Kh(1.7,1)},canopy:{n:"紗帳床",g:"bed",w:1.7,d:2.05,c:"#e3bdb8",b(n){Kh(1.7,1)(n);for(let t of[-.83,.83])for(let e of[-.98,.98])n.cyl(.025,.025,2.1,t,0,e,At).box(.14,1.85,.14,t*.95,.2,e*.95,"glass:#ffffff",.05);for(let t of[-.98,.98])n.box(1.7,.04,.04,0,2.08,t,At,.01);for(let t of[-.83,.83])n.box(.04,.04,2,t,2.08,0,At,.01);n.box(1.7,.03,2,0,2.12,0,"glass:#ffffff",0)}},bunk:{n:"上下舖",g:"bed",w:1.1,d:2.05,c:"#ebd59b",b(n){for(let t of[.25,1.25])n.box(1.1,.12,2,0,t,0,Ot,.02).box(1,.14,1.9,0,t+.1,0,At,.05).box(1.02,.1,1.2,0,t+.18,.3,"C",.05).box(.5,.1,.3,0,t+.24,-.72,At,.05);for(let t of[-.52,.52])for(let e of[-.97,.97])n.box(.07,1.75,.07,t,0,e,Ot,.015);n.box(.04,.05,1.9,-.52,1.65,0,Ot,.01).box(.04,.05,1.2,.52,1.65,-.35,Ot,.01);for(let t=0;t<4;t++)n.box(.04,.04,.4,.56,.3+t*.28,.7,Ot,.01)}},night:{n:"床頭櫃",g:"bed",w:.48,d:.42,c:"#cda780",top:.5,b(n){As(n,.48,.5,.4,"C",1,2,.1),n.legs(.48,.4,.1,me)}},ward:{n:"衣櫃",g:"bed",w:1.4,d:.6,c:"#e6d8c3",b(n){As(n,1.4,2.05,.58,"C",3,1,.08),n.legs(1.4,.58,.08,me)}},dresser:{n:"梳妝台",g:"bed",w:1,d:.45,c:"#f7f3ec",top:.74,b(n){n.box(1,.16,.45,0,.58,0,"C",.02).legs(1,.45,.58,Ot).cyl(.34,.34,.03,0,.8,-.2,Ot,[1.57,0,0],32),n.cyl(.3,.3,.03,0,.8,-.185,"#dbe7e8",[1.57,0,0],32).cyl(.18,.18,.07,0,.38,.5,"#e3bdb8").cyl(.03,.06,.38,0,0,.5,Ot)}},drawer:{n:"斗櫃",g:"bed",w:1,d:.45,c:"#a9c0cb",top:.92,b(n){As(n,1,.92,.45,"C",2,3,.1),n.legs(1,.45,.1,me)}},crib:{n:"嬰兒床",g:"bed",w:.75,d:1.25,c:"#ebd59b",b(n){n.box(.72,.06,1.2,0,.3,0,At,.02).box(.64,.1,1.1,0,.35,0,"C",.04);for(let t of[-.35,.35]){n.box(.04,.04,1.2,t,.86,0,At,.01);for(let e=0;e<9;e++)n.cyl(.012,.012,.55,t,.32,-.52+e*.13,At,null,6)}for(let t of[-.6,.6])n.box(.74,.95,.04,0,0,t,At,.02)}},counter:{n:"流理台",g:"kitchen",w:1,d:.62,c:"#a9bba0",top:.89,b:jh},sink:{n:"水槽",g:"kitchen",w:1,d:.62,c:"#a9bba0",b(n){jh(n),n.box(.6,.012,.38,0,.885,.03,"#a7aeae",0).cyl(.018,.018,.26,0,.89,-.2,be).cyl(.015,.015,.2,0,1.03,-.11,be,[1.57,0,0])}},stove:{n:"瓦斯爐",g:"kitchen",w:1,d:.62,c:"#a9bba0",b(n){jh(n),n.box(.75,.025,.45,0,.89,.02,oe,.01);for(let t of[-1,1])n.tor(.09,.012,t*.19,.925,.02,be,[1.57,0,0]);n.cyl(.13,.12,.13,.19,.93,.02,"#c98f8a").cyl(.135,.135,.02,.19,1.06,.02,"#e3bdb8").sph(.022,.19,1.1,.02,me)}},oven:{n:"烤箱",g:"kitchen",w:.7,d:.62,c:"#f7f3ec",top:.9,b(n){n.box(.7,.9,.6,0,0,0,"C",.03).box(.54,.4,.02,0,.18,.3,"#6b6964",.01).box(.5,.03,.04,0,.62,.33,be,.01);for(let t=0;t<4;t++)n.cyl(.03,.03,.03,-.21+t*.14,.75,.31,"D",[1.57,0,0])}},fridge:{n:"冰箱",g:"kitchen",w:.75,d:.68,c:"#a9c0cb",b(n){n.box(.75,.62,.64,0,.04,0,"C",.07).box(.75,1.1,.64,0,.68,0,"C",.07),n.box(.03,.2,.05,-.28,.42,.34,At,.012).box(.03,.34,.05,-.28,.85,.34,At,.012).box(.1,.12,.01,.12,1.35,.322,"#ebd59b",0).box(.08,.08,.01,.2,1.2,.322,"#e3bdb8",0)}},island:{n:"中島",g:"kitchen",w:1.8,d:.85,c:"#e6d8c3",top:.95,b(n){As(n,1.7,.9,.7,"C",4,1),n.box(1.8,.05,.85,0,.9,0,At,.015)}},dine:{n:"長餐桌",g:"kitchen",w:1.7,d:.85,c:"#cda780",top:.74,b:hy(1.7,.85)},round:{n:"圓餐桌",g:"kitchen",w:1.15,d:1.15,c:"#f7f3ec",top:.74,b(n){n.cyl(.57,.57,.05,0,.69,0,"C",null,36).cyl(.05,.07,.68,0,.02,0,"D").cyl(.1,.32,.05,0,0,0,"D")}},chair:{n:"餐椅",g:"kitchen",w:.48,d:.48,c:"#ebd59b",b:cy},stool:{n:"吧台椅",g:"kitchen",w:.4,d:.4,c:"#c98f8a",b(n){n.legs(.4,.4,.66,Ot,.045,.05).cyl(.2,.18,.08,0,.65,0,"C").tor(.15,.012,0,.25,0,Ot,[1.57,0,0])}},cup:{n:"吊櫃",g:"kitchen",w:1,d:.35,c:"#a9bba0",wall:1.5,b(n){n.box(1,.65,.34,0,0,.17,"C",.02);for(let t of[-1,1])n.box(.45,.58,.03,t*.24,.035,.34,"L",.012).sph(.018,t*.06,.12,.37,me)}},hood:{n:"抽油煙機",g:"kitchen",w:.8,d:.45,c:"#f7f3ec",wall:1.55,b(n){n.box(.8,.12,.45,0,0,.225,"C",.02).box(.28,.85,.26,0,.1,.13,"C",.02)}},tub:{n:"浴缸",g:"bath",w:1.7,d:.8,c:"#f7f3ec",b(n){n.box(1.7,.5,.8,0,.08,0,"C",.2).box(1.45,.02,.56,0,.57,0,"#bcd6da",.009).cyl(.02,.02,.3,-.72,.55,0,be);for(let t=0;t<9;t++)n.sph(.05+t%3*.02,.2+t*.13%.45,.6,-.18+t*.17%.36,"#ffffff");n.legs(1.5,.7,.12,be,.07)}},shower:{n:"淋浴間",g:"bath",w:1,d:1,c:"#e6d8c3",b(n){n.box(1,.08,1,0,0,0,"C",.02).box(1,2,.03,0,.08,.48,"glass:#cfe3e4",0).box(.03,2,1,.48,.08,0,"glass:#cfe3e4",0).cyl(.015,.015,1.9,-.35,.1,-.44,be).cyl(.02,.11,.05,-.35,1.95,-.28,be).cyl(.012,.012,.2,-.35,1.9,-.35,be,[1.57,0,0])}},toilet:{n:"馬桶",g:"bath",w:.42,d:.7,c:"#f7f3ec",b(n){n.box(.42,.42,.2,0,.36,-.25,"C",.05).cyl(.2,.14,.38,0,0,.08,"C").cyl(.21,.21,.05,0,.38,.1,"D",null,24).cyl(.2,.2,.03,0,.43,.1,"C",null,24).sph(.025,0,.79,-.25,be)}},basin:{n:"洗手台",g:"bath",w:.8,d:.5,c:"#cda780",b(n){As(n,.8,.72,.48,"C",2,1,.1),n.box(.82,.05,.5,0,.72,0,At,.015).cyl(.22,.16,.12,0,.77,.03,At,null,28).cyl(.18,.18,.005,0,.888,.03,"#c3dadd",null,28).cyl(.014,.014,.25,0,.77,-.2,be).cyl(.012,.012,.14,0,.94,-.14,be,[1.57,0,0])}},wash:{n:"洗衣機",g:"bath",w:.62,d:.6,c:"#f7f3ec",top:.86,b(n){n.box(.62,.86,.6,0,0,0,"C",.04).tor(.19,.03,0,.4,.3,be).cyl(.18,.18,.02,0,.39,.295,"#a4bcc4",[1.57,0,0],28).box(.5,.08,.01,0,.72,.3,"D",0).sph(.03,.18,.76,.31,At)}},towel:{n:"毛巾架",g:"bath",w:.7,d:.12,c:"#e3bdb8",wall:1.1,b(n){n.cyl(.012,.012,.7,0,.1,.08,be,[0,0,1.57]).box(.34,.5,.05,-.08,-.02,.08,"C",.02).box(.34,.05,.054,-.08,.06,.08,"L",.01)}},desk:{n:"書桌",g:"study",w:1.3,d:.6,c:"#cda780",top:.74,b(n){n.box(1.3,.05,.6,0,.69,0,"C",.02).legs(1.3,.6,.69,"D").box(.4,.3,.5,.4,.38,0,"L",.02).sph(.02,.4,.54,.26,me)}},pc:{n:"電腦桌",g:"study",w:1.4,d:.65,c:"#f7f3ec",b(n){n.box(1.4,.05,.65,0,.69,0,"C",.02).legs(1.4,.65,.69,Ot).box(.2,.02,.15,0,.74,-.12,be,.008).cyl(.02,.02,.15,0,.75,-.15,be).box(.72,.42,.03,0,.86,-.13,oe,.015).box(.67,.37,.006,0,.885,-.112,"glow:#c7d8da",0).box(.44,.02,.14,0,.74,.12,At,.008).box(.07,.025,.1,.32,.74,.12,"#e3bdb8",.012).box(.2,.42,.42,.55,.1,0,"L",.02)}},ochair:{n:"辦公椅",g:"study",w:.6,d:.6,c:"#6f8a72",b(n){for(let t=0;t<5;t++){let e=t*1.257;n.box(.28,.03,.05,Math.cos(e)*.14,.05,Math.sin(e)*.14,oe,.01,[0,-e,0]).sph(.03,Math.cos(e)*.27,.03,Math.sin(e)*.27,oe)}n.cyl(.025,.025,.36,0,.06,0,be).box(.5,.1,.48,0,.42,0,"C",.05).box(.46,.52,.08,0,.6,-.22,"C",.04)}},lowshelf:{n:"矮書櫃",g:"study",w:1.2,d:.34,c:"#cda780",top:.82,b(n){n.box(1.2,.8,.03,0,0,-.15,"D",.005);for(let t of[-.58,0,.58])n.box(.035,.8,.33,t,0,0,"C",.01);for(let t of[0,.39,.785])n.box(1.2,.035,.34,0,t,0,"C",.01);lo(n,1.05,.425,.02,14),lo(n,1.05,.035,.02,12)}},easel:{n:"畫架",g:"study",w:.7,d:.6,c:"#a9c0cb",b(n){for(let t of[-1,1])n.box(.04,1.5,.04,t*.22,0,.05,Ot,.01,[-.12,0,-t*.12]);n.box(.04,1.4,.04,0,0,-.25,Ot,.01,[.2,0,0]).box(.62,.04,.08,0,.58,.1,Ot,.01).box(.62,.5,.03,0,.62,.05,At,.005,[-.12,0,0]).sph(.12,-.08,.88,.075,"C",[1,1,.05]).sph(.08,.13,.8,.085,"#ebd59b",[1,1,.05])}},globe:{n:"地球儀",g:"study",w:.25,d:.25,c:"#a9c0cb",small:1,b(n){n.cyl(.03,.09,.04,0,0,0,Ot).sph(.12,0,.2,0,"C").blob(.07,.06,.24,.06,ji).blob(.06,-.07,.17,.06,ji).tor(.135,.008,0,.2,0,me,[0,0,.4])}},laptop:{n:"筆電",g:"study",w:.36,d:.28,c:"#b9b7b2",small:1,b(n){n.box(.36,.018,.24,0,0,.02,"C",.008).box(.31,.004,.11,0,.018,0,"D",0).box(.36,.24,.014,0,.01,-.13,"C",.006,[-.25,0,0]).box(.32,.2,.004,0,.03,-.12,"glow:#dbe3dd",0,[-.25,0,0])}},books:{n:"一疊書",g:"study",w:.28,d:.22,c:"#c98f8a",small:1,b(n){n.box(.27,.045,.2,0,0,0,"C",.008).box(.25,.04,.18,.01,.045,0,"#ebd59b",.008,[0,.15,0]).box(.23,.04,.17,0,.085,0,"#a9bba0",.008,[0,-.2,0])}},cat:{n:"貓咪",g:"kids",w:.35,d:.5,c:"#e6d8c3",small:1,b:uy},dog:{n:"小狗",g:"kids",w:.35,d:.6,c:"#cda780",b(n){n.sph(.16,0,.27,-.04,"C",[.9,.9,1.35]).sph(.13,0,.45,.2,"C").sph(.065,0,.42,.32,"L").sph(.022,0,.445,.38,oe);for(let t of[-1,1]){n.sph(.06,t*.13,.45,.19,"D",[.45,1.4,.8]).sph(.015,t*.05,.49,.31,oe);for(let e of[-.18,.1])n.cyl(.035,.035,.2,t*.08,0,e,"L",null,10)}n.cyl(.015,.03,.2,0,.36,-.28,"D",[-.7,0,0]).tor(.095,.018,0,.36,.14,"#c98f8a",[1.2,0,0])}},bunny:{n:"兔子",g:"kids",w:.28,d:.36,c:"#f7f3ec",small:1,b(n){n.sph(.12,0,.12,-.03,"C",[.95,1,1.2]).sph(.085,0,.25,.1,"C").sph(.04,0,.12,-.18,"L");for(let t of[-1,1])n.sph(.03,t*.035,.39,.08,"C",[.8,3,.6]).sph(.018,t*.035,.39,.096,"#e3bdb8",[.7,3.2,.4]).sph(.011,t*.04,.27,.175,oe)}},cattree:{n:"貓跳台",g:"kids",w:.7,d:.55,c:"#cdb59a",b(n){n.box(.7,.06,.55,0,0,0,"C",.02).cyl(.05,.05,1.35,-.18,.05,0,"#e6d8c3").cyl(.05,.05,.75,.2,.05,0,"#e6d8c3").box(.36,.3,.36,.16,.75,0,"C",.05).cyl(.09,.09,.02,.16,.8,.18,oe,[1.57,0,0]).cyl(.23,.2,.1,-.18,1.38,0,"C").cyl(.003,.003,.2,-.32,1.18,.1,me).sph(.035,-.32,1.17,.1,"#c98f8a")}},petbed:{n:"寵物窩",g:"kids",w:.7,d:.7,c:"#a9c0cb",b(n){n.cyl(.28,.28,.08,0,0,0,"L").tor(.27,.08,0,.09,0,"C",[1.57,0,0])}},teddy:{n:"大熊",g:"kids",w:.6,d:.6,c:"#cda780",b(n){n.sph(.24,0,.25,0,"C").sph(.15,0,.24,.12,"L").sph(.2,0,.6,.02,"C").sph(.08,0,.56,.18,"L").sph(.022,0,.59,.25,oe);for(let t of[-1,1])n.sph(.07,t*.15,.76,0,"C").sph(.018,t*.075,.65,.2,oe).sph(.09,t*.24,.35,.08,"C",[.8,1.4,.8]).sph(.1,t*.15,.09,.24,"C",[.9,.9,1.3])}},teepee:{n:"小帳篷",g:"kids",w:1.2,d:1.2,c:"#f7f3ec",b(n){n.cyl(.04,.72,1.45,0,.02,0,"C",[0,.785,0],4).cyl(.02,.36,.95,0,.02,.27,"#cdb59a",[-.33,.785,0],3);for(let[t,e]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cyl(.015,.015,.35,t*.06,1.38,e*.06,Ot,[e*.35,0,-t*.35],6);n.sph(.05,.35,.72,.38,"#c98f8a").sph(.05,-.35,.72,.38,"#a9bba0")}},blocks:{n:"積木",g:"kids",w:.5,d:.4,c:"#ebd59b",b(n){n.box(.15,.15,.15,-.12,0,0,"C",.015).box(.15,.15,.15,.07,0,.03,"#a9c0cb",.015,[0,.3,0]).box(.15,.15,.15,-.03,.15,0,"#c98f8a",.015,[0,.15,0]).cyl(.001,.09,.12,-.03,.3,0,"#a9bba0",null,4).sph(.07,.24,.07,-.08,"#bdb2cb")}},horse:{n:"搖搖馬",g:"kids",w:.4,d:.9,c:"#e3bdb8",b(n){for(let t of[-1,1])n.tor(.75,.025,t*.14,.77,0,Ot,[0,1.57,0],.01).box(.05,.05,.85,t*.14,.02,0,Ot,.02).box(.05,.36,.05,t*.12,.06,.2,Ot,.01).box(.05,.36,.05,t*.12,.06,-.2,Ot,.01);n.sph(.18,0,.5,0,"C",[.8,.85,1.6]).box(.13,.4,.17,0,.55,.27,"C",.06,[.35,0,0]).box(.13,.15,.3,0,.84,.42,"C",.06,[.3,0,0]).box(.05,.4,.09,0,.62,.2,At,.02,[.35,0,0]).box(.2,.05,.26,0,.64,-.02,"#a9bba0",.02)}},lamp:{n:"落地燈",g:"deco",w:.42,d:.42,c:"#f7f3ec",light:1.45,b(n){n.cyl(.14,.16,.03,0,0,0,me).cyl(.012,.012,1.35,0,.02,0,me).cyl(.13,.21,.28,0,1.3,0,"glow:#f7ead0").cyl(.135,.135,.015,0,1.58,0,"C").cyl(.213,.213,.015,0,1.295,0,"C")}},tlamp:{n:"桌燈",g:"deco",w:.26,d:.26,c:"#a9bba0",small:1,light:.35,b(n){n.sph(.08,0,.08,0,"C").cyl(.012,.012,.1,0,.14,0,me).cyl(.08,.13,.17,0,.21,0,"glow:#f7ead0")}},pend:{n:"吊燈",g:"deco",w:.45,d:.45,c:"#cfa85a",hang:1.75,light:0,b(n){n.cyl(.006,.006,.62,0,.23,0,oe).sph(.23,0,0,0,"C",[1,.75,1]).sph(.2,0,-.05,0,"glow:#f9ecd0",[1,.7,1])}},pend2:{n:"紙燈籠",g:"deco",w:.55,d:.55,c:"#f7f3ec",hang:1.75,light:0,b(n){n.cyl(.006,.006,.6,0,.25,0,oe).sph(.28,0,0,0,"glow:#f9f0dd");for(let t=-2;t<3;t++)n.tor(.28*Math.sqrt(1-(t/3.2)**2),.004,0,t*.087,0,"D",[1.57,0,0])}},plant:{n:"龜背芋",g:"deco",w:.7,d:.7,c:"#f7f3ec",b(n){el(n,.2,.32,"C");for(let t=0;t<9;t++){let e=t*2.4,i=.14+t*.018,s=1.15-t*.075;n.cyl(.01,.01,s-.3,Math.cos(e)*i*.5,.3,Math.sin(e)*i*.5,Ge,[Math.sin(e)*.25,0,-Math.cos(e)*.25],6).sph(.15,Math.cos(e)*i*1.5,s,Math.sin(e)*i*1.5,t%2?Ge:"#7d9a76",[1,.12,.8],[Math.sin(e)*.5,-e,-Math.cos(e)*.5])}}},fig:{n:"小樹盆栽",g:"deco",w:.6,d:.6,c:"#d9b59c",b(n){el(n,.18,.28,"C"),n.cyl(.02,.03,.85,0,.25,0,me).blob(.26,0,1.25,0,Ge).blob(.18,.17,1.08,.06,ji).blob(.18,-.15,1.05,-.05,Ge)}},cactus:{n:"仙人掌",g:"deco",w:.2,d:.2,c:"#d9b59c",small:1,b(n){el(n,.075,.1,"C"),n.sph(.055,0,.18,0,Ge,[1,1.7,1]).sph(.03,.06,.19,0,ji,[1,1.5,1]).sph(.02,0,.275,0,"#e3bdb8")}},vase:{n:"花瓶",g:"deco",w:.25,d:.25,c:"#a9c0cb",small:1,b(n){[[0,0,.38,"#e3bdb8"],[.07,.03,.33,"#ebd59b"],[-.07,.03,.34,"#f7f3ec"],[.02,-.06,.32,"#c98f8a"]].forEach(t=>Dd(n,...t,.055)),n.sph(.075,0,.075,0,"C").cyl(.035,.05,.1,0,.1,0,"C")}},candle:{n:"蠟燭",g:"deco",w:.2,d:.2,c:"#f7f3ec",small:1,light:.2,b(n){n.cyl(.09,.08,.015,0,0,0,Ot).cyl(.03,.03,.12,0,.015,0,"C").cyl(.001,.011,.04,0,.14,0,"glow:#f2cf85")}},tea:{n:"茶具",g:"deco",w:.4,d:.3,c:"#a9bba0",small:1,b(n){n.box(.4,.02,.27,0,0,0,Ot,.009).sph(.07,-.08,.08,0,"C").cyl(.02,.012,.09,.005,.07,0,"C",[0,0,-.9]).sph(.014,-.08,.155,0,me).cyl(.035,.025,.05,.11,.02,.05,At).cyl(.035,.025,.05,.11,.02,-.06,At)}},cake:{n:"草莓蛋糕",g:"deco",w:.3,d:.3,c:"#f7f3ec",small:1,b(n){n.cyl(.15,.15,.015,0,.05,0,"C").cyl(.03,.07,.05,0,0,0,"C").cyl(.11,.11,.09,0,.065,0,"#f6e8d5").cyl(.113,.113,.03,0,.14,0,At);for(let t=0;t<6;t++)n.sph(.022,Math.cos(t*1.047)*.075,.185,Math.sin(t*1.047)*.075,"#c9736f",[1,1.2,1])}},fruit:{n:"水果盤",g:"deco",w:.32,d:.32,c:"#cda780",small:1,b(n){n.cyl(.15,.08,.06,0,0,0,"C"),[["#c98f8a",-.05,.03],["#e2b06f",.06,.02],["#a9bba0",0,-.06],["#ebd59b",0,.01]].forEach(([t,e,i],s)=>n.sph(.05,e,.085+(s===3?.06:0),i,t))}},record:{n:"唱盤",g:"deco",w:.42,d:.34,c:"#b98f68",small:1,b(n){n.box(.42,.09,.34,0,0,0,"C",.02).cyl(.14,.14,.01,-.04,.09,0,oe,null,32).cyl(.045,.045,.012,-.04,.09,0,"#e3bdb8").box(.012,.012,.18,.13,.11,0,be,0,[0,.4,0])}},paint1:{n:"風景畫",g:"wallart",w:.8,d:.05,c:"#cda780",wall:1.15,b(n){n.box(.8,.6,.04,0,0,.02,"C",.012).box(.7,.5,.01,0,.05,.04,"#dfe8e6",0).box(.7,.16,.012,0,.05,.041,"#a9bba0",0).sph(.09,.16,.37,.042,"#ebd59b",[1,1,.08]).cyl(.001,.2,.22,-.13,.2,.046,"#8aa28c",[0,0,0],3)}},paint2:{n:"三連畫",g:"wallart",w:1.3,d:.05,c:"#f7f3ec",wall:1.2,b(n){["#e3bdb8","#a9c0cb","#ebd59b"].forEach((t,e)=>{let i=(e-1)*.45;n.box(.38,.52,.035,i,0,.018,"C",.01).sph(.1,i,.29-e%2*.05,.036,t,[1,1,.06]).box(.02,.18,.006,i,.08,.036,Ge,0)})}},photo:{n:"照片牆",g:"wallart",w:1,d:.05,c:"#b98f68",wall:1.1,b(n){[[-.33,.35,.28,.34],[0,.42,.26,.26],[.32,.3,.3,.38],[-.28,0,.36,.28],[.1,.05,.28,.3]].forEach(([t,e,i,s],r)=>n.box(i,s,.03,t,e,.015,r%2?At:"C",.008).box(i-.08,s-.08,.006,t,e+.04,.03,["#e3bdb8","#a9c0cb","#a9bba0","#ebd59b","#bdb2cb"][r],0))}},mirror:{n:"圓鏡",g:"wallart",w:.7,d:.05,c:"#cda780",wall:1.15,b(n){n.cyl(.35,.35,.03,0,.33,.02,"C",[1.57,0,0],40).cyl(.31,.31,.03,0,.33,.028,"#dce8e9",[1.57,0,0],40)}},clock:{n:"時鐘",g:"wallart",w:.4,d:.05,c:"#6f8a72",wall:1.65,b(n){n.cyl(.2,.2,.04,0,.18,.02,"C",[1.57,0,0],32).cyl(.17,.17,.04,0,.18,.026,At,[1.57,0,0],32).box(.014,.12,.006,0,.2,.048,oe,0).box(.085,.014,.006,.04,.193,.048,oe,0)}},wshelf:{n:"層板",g:"wallart",w:1,d:.25,c:"#cda780",wall:1.35,b(n){n.box(1,.04,.24,0,0,.12,"C",.01);for(let t of[-1,1])n.box(.03,.12,.16,t*.38,-.12,.08,"D",.005);n.cyl(.05,.04,.09,-.35,.04,.12,At).blob(.08,-.35,.19,.12,Ge).sph(.06,.38,.1,.12,"#e3bdb8"),["#c98f8a","#a9c0cb","#ebd59b","#a9bba0"].forEach((t,e)=>n.box(.045,.2+e%2*.03,.15,.02+e*.055,.04,.12,t,.005))}},curtain:{n:"窗簾",g:"wallart",w:1.5,d:.15,c:"#e3bdb8",wall:.12,b(n){n.cyl(.018,.018,1.6,0,1.4,.1,Ot,[0,0,1.57]);for(let t of[-1,1]){n.sph(.035,t*.8,2.2,.1,Ot);for(let e=0;e<4;e++)n.cyl(.05,.06,2.15,t*(.72-e*.085),.03,.09+e%2*.02,e%2?"C":"L",null,10)}}},wlamp:{n:"壁燈",g:"wallart",w:.2,d:.25,c:"#cfa85a",wall:1.55,light:.1,b(n){n.cyl(.05,.05,.03,0,0,.015,"C",[1.57,0,0]).cyl(.01,.01,.12,0,-.02,.07,"C",[1.57,0,0]).sph(.085,0,.1,.14,"glow:#f9ecd0")}},ac:{n:"冷氣",g:"wallart",w:.9,d:.25,c:"#f7f3ec",wall:2.05,b(n){n.box(.9,.29,.22,0,0,.11,"C",.05).box(.8,.03,.02,0,.04,.215,"D",.005)}},garland:{n:"小旗串",g:"wallart",w:1.8,d:.05,c:"#ebd59b",wall:1.7,b(n){["C","#a9c0cb","#e3bdb8","#a9bba0","C","#a9c0cb","#e3bdb8"].forEach((t,e)=>{let i=(e-3)*.26,s=.2+i*i*.3;n.cyl(.11,.001,.2,i,s,.02,t,[0,0,0],3)});for(let t=0;t<6;t++){let e=(t-3)*.26,i=e+.26,s=e*e*.3,r=i*i*.3;n.cyl(.005,.005,Math.hypot(.26,r-s),(e+i)/2,.4+(s+r)/2-Math.hypot(.26,r-s)/2,.02,me,[0,0,Math.atan2(r-s,.26)-1.57],5)}}},xmas:{n:"聖誕樹",g:"fest",w:1.1,d:1.1,c:"#6f8a72",light:1,b(n){n.cyl(.07,.09,.25,0,0,0,me),[[.55,.7,.2],[.44,.62,.62],[.31,.55,1.02]].forEach(([t,e,i])=>n.cyl(.02,t,e,0,i,0,"C",null,14));for(let t=0;t<20;t++){let e=t/20,i=t*2.4,s=.5*(1-e)+.05;n.sph(.04,Math.cos(i)*s,.32+e*1.15,Math.sin(i)*s,t%3?["#c98f8a","#ebd59b","#f7f3ec"][t%3]:"glow:#f7dc9a")}n.sph(.09,0,1.6,0,"glow:#f2cf85",[1,1,.4])}},gift:{n:"禮物",g:"fest",w:.6,d:.45,c:"#c98f8a",b(n){n.box(.32,.26,.32,-.1,0,0,"C",.015).box(.05,.265,.325,-.1,0,0,At,0).box(.325,.265,.05,-.1,0,0,At,0).sph(.05,-.15,.3,0,At,[1.2,.7,.7]).sph(.05,-.05,.3,0,At,[1.2,.7,.7]).box(.2,.18,.2,.19,0,.1,"#a9bba0",.012,[0,.4,0]).box(.035,.185,.205,.19,0,.1,"#ebd59b",0,[0,.4,0])}},wreath:{n:"花圈",g:"fest",w:.5,d:.1,c:"#6f8a72",wall:1.35,b(n){n.tor(.18,.055,0,.22,.05,"C");for(let t=0;t<8;t++)n.sph(.025,Math.cos(t*.785)*.18,.22+Math.sin(t*.785)*.18,.1,t%2?"#c98f8a":"#ebd59b");n.sph(.045,-.05,.04,.09,"#c98f8a",[1.3,.8,.5]).sph(.045,.05,.04,.09,"#c98f8a",[1.3,.8,.5])}},snowman:{n:"雪人",g:"fest",w:.7,d:.7,c:"#c98f8a",b(n){n.sph(.34,0,.3,0,"#fbfbf9").sph(.24,0,.78,0,"#fbfbf9").cyl(.001,.03,.16,0,.71,.29,"#e0a36c",[1.57,0,0]).tor(.2,.05,0,.6,0,"C",[1.57,0,0]).box(.09,.26,.05,.1,.36,.27,"C",.02,[-.3,0,0]).cyl(.22,.22,.03,0,.96,0,oe).cyl(.14,.14,.2,0,.98,0,oe);for(let t of[-1,1])n.sph(.022,t*.08,.84,.215,oe).cyl(.012,.012,.4,t*.42,.45,0,me,[0,0,-t*1],6)}},pumpkin:{n:"南瓜燈",g:"fest",w:.4,d:.4,c:"#dba36c",small:1,light:.2,b(n){for(let t=0;t<7;t++)n.sph(.12,Math.cos(t*.898)*.08,.13,Math.sin(t*.898)*.08,"C",[.9,1.05,.9]);n.cyl(.015,.025,.09,0,.23,0,Ge,[.2,0,0]);for(let t of[-1,1])n.cyl(.001,.03,.045,t*.06,.14,.18,"glow:#f7dc9a",[0,0,0],3);n.box(.1,.025,.03,0,.08,.175,"glow:#f7dc9a",.01)}},tree:{n:"大樹",g:"green",w:1.5,d:1.5,c:"#a3b88c",b:Qh()},cherry:{n:"櫻花樹",g:"green",w:1.5,d:1.5,c:"#ecc9c8",b:Qh(null,"#f8e6e4")},apple:{n:"蘋果樹",g:"green",w:1.5,d:1.5,c:"#8fa983",b:Qh(null,"#c9736f")},pine:{n:"松樹",g:"green",w:1.3,d:1.3,c:"#7f9a83",b(n){n.cyl(.09,.12,.6,0,0,0,"#93735a"),[[.68,1,.45],[.54,.9,1.05],[.38,.85,1.6]].forEach(([t,e,i])=>n.cyl(.02,t,e,0,i,0,"C",null,12))}},palm:{n:"椰子樹",g:"green",w:1.4,d:1.4,c:"#9db382",b(n){for(let t=0;t<7;t++)n.cyl(.075,.1,.36,t*t*.008,t*.34,0,t%2?"#b0937a":"#a5876d");for(let t=0;t<8;t++){let e=t*.785;n.sph(.45,.33+Math.cos(e)*.42,2.42,Math.sin(e)*.42,t%2?"C":"D",[1,.07,.25],[0,-e,-.35])}n.sph(.08,.4,2.3,.08,me).sph(.08,.25,2.3,.06,me)}},bush:{n:"灌木",g:"green",w:.9,d:.7,c:"#9db38a",b(n){n.blob(.32,0,.27,0,"C").blob(.24,.27,.2,.06,"C").blob(.24,-.27,.2,.03,"C")}},topiary:{n:"圓球樹",g:"green",w:.55,d:.55,c:"#8fa983",b(n){el(n,.2,.3),n.cyl(.025,.03,.5,0,.28,0,me).blob(.27,0,.95,0,"C").blob(.17,0,1.3,0,"C")}},tulip:{n:"鬱金香",g:"green",w:.9,d:.5,c:"#e3aeb0",b(n){for(let t=0;t<14;t++){let e=-.38+t%7*.126,i=(t>6?.12:-.12)+t%2*.05,s=.26+t*5%4*.025;n.cyl(.008,.008,s,e,0,i,Ge,null,6).sph(.045,e,s+.03,i,t%3?"C":"L",[.85,1.3,.85]).sph(.06,e+.03,.09,i,ji,[.25,1.5,.5])}}},daisy:{n:"小雛菊",g:"green",w:.8,d:.6,c:"#fbf9f3",b(n){for(let t=0;t<12;t++)Dd(n,Math.cos(t*2.4)*.1*Math.sqrt(t),Math.sin(t*2.4)*.075*Math.sqrt(t),.13+t%4*.03,"C",.06)}},sunf:{n:"向日葵",g:"green",w:.9,d:.4,c:"#ebc868",b(n){for(let t=0;t<4;t++){let e=-.33+t*.22,i=.95+t%2*.2;n.cyl(.015,.018,i,e,0,0,Ge,null,6).cyl(.13,.13,.025,e,i-.02,.04,"C",[1.3,0,0],12).cyl(.07,.07,.035,e,i-.02,.05,me,[1.3,0,0]).sph(.09,e+.07,i*.5,0,ji,[1,.2,.6],[0,0,.4])}}},lav:{n:"薰衣草",g:"green",w:.9,d:.5,c:"#b3a5c9",b(n){for(let t=0;t<26;t++){let e=-.4+t%9*.1,i=-.15+Math.floor(t/9)*.15,s=.25+t*7%5*.03;n.cyl(.006,.008,s,e,0,i,Ge,null,5).sph(.028,e,s+.05,i,t%2?"C":"D",[.9,2.4,.9])}}},bedf:{n:"花圃",g:"green",w:1.4,d:.5,c:"#b98f68",b(n){n.box(1.4,.22,.5,0,0,0,"C",.02).box(1.3,.02,.4,0,.21,0,"#86705c",0);let t=["#e3bdb8","#ebd59b","#f7f3ec","#bdb2cb","#c98f8a"];for(let e=0;e<14;e++){let i=-.58+e%7*.19,s=e>6?.1:-.1;n.sph(.085,i,.27,s,Ge).sph(.055,i,.36+e%3*.02,s,t[e%5])}}},veg:{n:"菜園",g:"green",w:1.4,d:.9,c:"#b98f68",b(n){n.box(1.4,.16,.9,0,0,0,"C",.02).box(1.3,.02,.8,0,.15,0,"#86705c",0);for(let t=0;t<5;t++){let e=-.5+t*.25;n.blob(.1,e,.23,-.24,ji).cyl(.03,.01,.06,e,.16,.02,"#dba36c").sph(.05,e,.28,.02,Ge,[.7,1.4,.7]).sph(.045,e,.26,.27,"#c9736f").sph(.06,e+.04,.2,.3,Ge)}}},rock:{n:"石頭",g:"green",w:.8,d:.6,c:"#c2beb6",b(n){n.sph(.27,-.08,.13,0,"C",[1.1,.7,.9]).sph(.16,.24,.08,.1,"L",[1,.7,1]).sph(.1,.05,.05,.27,"D",[1,.7,1])}},bench:{n:"長椅",g:"yard",w:1.4,d:.55,c:"#b98f68",b(n){for(let t=0;t<3;t++)n.box(1.4,.04,.13,0,.42,-.1+t*.15,"C",.012);for(let t=0;t<2;t++)n.box(1.4,.13,.035,0,.56+t*.17,-.22,"C",.012,[-.12,0,0]);for(let t of[-1,1])n.box(.05,.42,.42,t*.58,0,.02,oe,.012).box(.04,.5,.04,t*.58,.4,-.24,oe,.01,[-.12,0,0])}},parasol:{n:"陽傘桌椅",g:"yard",w:1.9,d:1.9,c:"#e3bdb8",b(n){n.cyl(.45,.45,.04,0,.68,0,At,null,32).cyl(.03,.03,2.2,0,0,0,Ot).cyl(.2,.24,.06,0,0,0,be);for(let t=0;t<8;t++){let e=t*.785;n.sph(.5,Math.cos(e)*.42,2.02,Math.sin(e)*.42,t%2?"C":At,[1.05,.08,.72],[0,-e,-.32])}for(let[t,e]of[[-.72,0],[.72,0],[0,.72]])n.cyl(.2,.17,.07,t,.4,e,"C").cyl(.03,.05,.4,t,0,e,Ot)}},lounge:{n:"躺椅",g:"yard",w:.7,d:1.8,c:"#a9c0cb",b(n){n.box(.7,.06,1.2,0,.28,.28,Ot,.02).box(.62,.09,1.15,0,.33,.28,"C",.04).box(.7,.06,.75,0,.45,-.58,Ot,.02,[.65,0,0]).box(.62,.09,.72,0,.51,-.55,"C",.04,[.65,0,0]).box(.4,.09,.18,0,.75,-.72,At,.04,[.65,0,0]),n.legs(.7,1.3,.3,Ot)}},swing:{n:"鞦韆",g:"yard",w:1.9,d:1.1,c:"#cda780",b(n){for(let t of[-1,1])for(let e of[-1,1])n.cyl(.035,.04,2.1,t*.85,0,e*.22,"C",[-e*.21,0,0]);n.cyl(.035,.035,1.85,0,1.12,0,"C",[0,0,1.57]);for(let t of[-1,1])n.cyl(.008,.008,1.6,t*.3,.45,0,At,null,6);n.box(.7,.05,.28,0,.42,0,"#e3bdb8",.02)}},slide:{n:"溜滑梯",g:"yard",w:.75,d:2.3,c:"#ebd59b",b(n){n.box(.6,.05,1.75,0,.62,.32,"C",.02,[.68,0,0]);for(let t of[-1,1])n.box(.05,.16,1.75,t*.3,.6,.34,"#a9c0cb",.02,[.68,0,0]).box(.05,1.7,.05,t*.3,0,-.62,Ot,.015).box(.05,1.7,.05,t*.3,0,-.98,Ot,.015);n.box(.62,.05,.42,0,1.16,-.8,Ot,.015).box(.62,.05,.04,0,1.6,-.8,Ot,.01);for(let t=0;t<4;t++)n.box(.55,.04,.05,0,.2+t*.25,-1,Ot,.01)}},slamp:{n:"庭園燈",g:"yard",w:.35,d:.35,c:"#6f8a72",light:1.9,b(n){n.cyl(.1,.13,.12,0,0,0,"C").cyl(.03,.04,1.7,0,.1,0,"C").cyl(.12,.09,.26,0,1.8,0,"glow:#f9ecd0",null,6).cyl(.02,.17,.12,0,2.06,0,"C",null,6)}},pathl:{n:"小地燈",g:"yard",w:.2,d:.2,c:"#55534f",light:.35,b(n){n.cyl(.02,.02,.28,0,0,0,"C").cyl(.06,.06,.09,0,.26,0,"glow:#f9ecd0").cyl(.03,.09,.04,0,.35,0,"C")}},mail:{n:"信箱",g:"yard",w:.3,d:.45,c:"#c98f8a",b(n){n.box(.07,.9,.07,0,0,0,Ot,.012).box(.26,.18,.42,0,.88,0,"C",.02).cyl(.13,.13,.42,0,.85,0,"C",[1.57,0,0]).box(.02,.16,.06,.145,1.06,0,"#ebd59b",.005).box(.16,.02,.01,0,1,.215,oe,0)}},fount:{n:"噴水池",g:"yard",w:1.8,d:1.8,c:"#d8d4cb",b(n){n.cyl(.9,.95,.35,0,0,0,"C",null,36).cyl(.78,.78,.01,0,.35,0,"#a9cfd6",null,36).cyl(.09,.14,.75,0,.3,0,"C").cyl(.42,.2,.14,0,.95,0,"C",null,28).cyl(.36,.36,.01,0,1.09,0,"#a9cfd6",null,28).cyl(.02,.05,.4,0,1.08,0,"glass:#d5ecf0").sph(.09,0,1.5,0,"glass:#e5f4f6")}},pool:{n:"泳池",g:"yard",w:3.6,d:2.2,c:"#f7f3ec",b(n){n.box(3.6,.12,2.2,0,0,0,"C",.05).box(3.2,.01,1.8,0,.115,0,"#a5d0d8",0);for(let t=0;t<5;t++)n.box(.4,.004,.025,-1.1+t*.55,.124,-.5+t*.37%1,"#e0f1f3",0);n.tor(.22,.07,.8,.17,.3,"#e3bdb8",[1.57,0,0]);for(let t of[-1,1])n.tor(.18,.02,-1.72,.3,t*.18,be,[0,0,0],3.14)}},bbq:{n:"烤肉架",g:"yard",w:.8,d:.55,c:"#c98f8a",b(n){n.legs(.6,.45,.62,oe).box(.65,.2,.45,0,.58,0,"C",.07).box(.6,.015,.4,0,.78,0,be,0).cyl(.03,.03,.14,-.1,.74,.02,"#a5674e",[1.57,0,0]).cyl(.03,.03,.14,0,.74,.02,"#a5674e",[1.57,0,0]).cyl(.035,.035,.03,.14,.8,0,"#ebd59b").box(.2,.03,.4,.42,.72,0,Ot,.01)}},camp:{n:"營火",g:"yard",w:.8,d:.8,c:"#c2beb6",light:.5,b(n){for(let t=0;t<9;t++)n.sph(.1,Math.cos(t*.698)*.34,.06,Math.sin(t*.698)*.34,"C",[1,.75,1]);for(let t=0;t<3;t++)n.cyl(.04,.04,.5,0,-.15,0,me,[1.35,0,t*2.09]);n.cyl(.001,.15,.48,0,.08,0,"glow:#efb36b",null,8).cyl(.001,.08,.3,.07,.08,.07,"glow:#f7dc9a",null,8)}},doghouse:{n:"狗屋",g:"yard",w:.9,d:1,c:"#c98f8a",b(n){n.box(.75,.55,.85,0,0,0,At,.02);for(let t of[-1,1])n.box(.62,.05,1,t*.23,.69,0,"C",.015,[0,0,-t*.72]);n.cyl(.001,.4,.34,0,.54,.41,At,[0,0,0],3),n.box(.32,.26,.02,0,.02,.42,oe,0).cyl(.16,.16,.02,0,.27,.42,oe,[1.57,0,0])}},car:{n:"小車",g:"yard",w:1.7,d:3.3,c:"#a9c0cb",b(n){n.box(1.6,.55,3.2,0,.28,0,"C",.22).box(1.4,.62,1.7,0,.75,-.2,"L",.22).box(1.24,.36,1.74,0,.88,-.2,"#8fa5ab",.1).box(1.44,.36,1.35,0,.88,-.2,"#8fa5ab",.1);for(let t of[-.75,.75])for(let e of[-1,1])n.cyl(.3,.3,.2,t,.2,e,oe,[0,0,1.57],24).cyl(.15,.15,.22,t,.19,e,At,[0,0,1.57]);for(let t of[-1,1])n.sph(.13,t*.52,.6,1.55,"glow:#fbf3df",[1,1,.5]).sph(.09,t*.58,.6,-1.57,"#c9736f",[1,1,.5]);n.box(1.5,.12,.1,0,.3,1.58,At,.04).box(1.5,.12,.1,0,.3,-1.58,At,.04)}},bike:{n:"腳踏車",g:"yard",w:.5,d:1.6,c:"#a9bba0",b(n){for(let e of[-.5,.5])n.tor(.3,.022,0,.32,e,oe,[0,1.57,0]).sph(.04,0,.32,e,be);let t=(e,i,s,r)=>{let o=Math.hypot(s-e,r-i);n.cyl(.02,.02,o,0,(e+s)/2-o/2,(i+r)/2,"C",[Math.atan2(r-i,s-e),0,0],8)};t(.32,-.5,.35,0),t(.35,0,.75,.36),t(.35,0,.8,-.18),t(.72,-.15,.75,.36),t(.32,-.5,.72,-.15),t(.32,.5,.92,.32),n.box(.14,.05,.24,0,.8,-.2,me,.02).cyl(.014,.014,.46,0,.69,.32,be,[0,0,1.57]).box(.3,.2,.22,0,.66,.52,Ot,.02)}},laundry:{n:"曬衣架",g:"yard",w:1.7,d:.5,c:"#e3bdb8",b(n){for(let t of[-1,1])n.box(.05,1.5,.05,t*.82,0,0,Ot,.012).box(.05,.05,.5,t*.82,0,0,Ot,.012);n.cyl(.012,.012,1.65,0,.63,0,be,[0,0,1.57]),n.box(.42,.55,.03,-.45,.9,0,"C",.012).box(.38,.7,.03,.05,.75,0,"#a9c0cb",.012).box(.34,.45,.03,.5,1,0,At,.012)}},gtent:{n:"露營帳",g:"yard",w:2,d:2,c:"#cfc39a",light:.6,b(n){n.cyl(.03,1.25,1.5,0,0,0,"C",[0,.785,0],4).cyl(.02,.5,1,0,.01,.52,"glow:#f4e3bd",[-.36,0,0],3).sph(.05,0,1.52,0,At)}},arch:{n:"花拱門",g:"yard",w:1.4,d:.5,c:"#e3bdb8",b(n){for(let t of[-1,1])for(let e of[-.18,.18])n.box(.05,1.6,.05,t*.6,0,e,At,.012);for(let t of[-.18,.18])n.tor(.6,.03,0,1.6,t,At,[0,0,0],3.1416);for(let t=0;t<22;t++){let e=t/21,i=e*3.1416,s=Math.cos(i)*.62,r=1.6+Math.sin(i)*.62;n.blob(.11,s,r,(t%3-1)*.12,ji).sph(.05,s*1.12,r+.05,(t%2?1:-1)*.18,t%3?"C":At)}for(let t of[-1,1])for(let e=0;e<6;e++)n.blob(.11,t*.62,.15+e*.27,(e%3-1)*.12,Ge).sph(.045,t*.7,.2+e*.27,(e%2?1:-1)*.16,"C")}},awning:{n:"遮陽棚",g:"yard",w:1.6,d:.8,c:"#a9bba0",wall:2.05,b(n){for(let t=0;t<8;t++)n.box(.2,.03,.85,-.7+t*.2,.1,.38,t%2?At:"C",0,[.42,0,0]).box(.2,.14,.02,-.7+t*.2,-.18,.76,t%2?At:"C",.008)}},plate:{n:"木招牌",g:"yard",w:.8,d:.08,c:"#b98f68",wall:1.75,b(n){n.box(.8,.3,.05,0,0,.03,"C",.03).box(.1,.09,.02,-.22,.09,.055,At,.005).cyl(.001,.09,.07,-.22,.17,.055,At,null,4);for(let t=0;t<2;t++)n.box(.32,.03,.01,.12,.1+t*.09,.057,At,.003)}},stair:{n:"樓梯",g:"struct",w:1,d:3,c:"#cda780",stair:1,b(n){for(let s=0;s<12;s++){let r=.21666666666666667*(s+1),o=1.5-(s+.5)*3/12;n.box(.9,.05,.28,0,r-.05,o,"C",.01).box(.86,.21666666666666667,.02,0,r-.21666666666666667,o+.115,At,0)}let e=Math.hypot(3,2.6),i=Math.atan2(2.6,3);for(let s of[-1,1]){n.box(.05,.22,e,s*.46,1.1,.02,At,.01,[i,0,0]).box(.05,.05,e,s*.46,2.12,0,"D",.02,[i,0,0]);for(let r=0;r<7;r++){let o=(r+.5)/7;n.box(.03,.85,.03,s*.46,o*2.6,1.5-o*3,At,.006)}}}},pillar:{n:"柱子",g:"struct",w:.35,d:.35,c:"#f7f3ec",b(n){n.box(.34,.1,.34,0,0,0,"C",.02).cyl(.11,.13,2.4,0,.1,0,"C").box(.34,.1,.34,0,2.5,0,"C",.02)}}},nl={indoor:[["living","客廳"],["bed","臥室"],["kitchen","餐廚"],["bath","衛浴"],["study","書房"],["kids","童趣寵物"],["deco","燈與小物"],["wallart","牆飾"],["fest","節慶"]],garden:[["green","植栽"],["yard","設施"]]};var ho="glass:#cfe4e8",fy="#cfa85a",We=(n,t,e,i,s,r,o=.05,a=.16,l=!0)=>{n.box(o,s-i,a,t+o/2,i,0,r,.008).box(o,s-i,a,e-o/2,i,0,r,.008).box(e-t,o,a,(t+e)/2,s-o,0,r,.008),l&&n.box(e-t,o,a,(t+e)/2,i,0,r,.008)},ci=(n,t,e,i,s,r=0)=>n.box(e-t,s-i,.02,(t+e)/2,i,r,ho,0),Qi=(n,t,e,i,s)=>t.forEach(r=>n.box(.025,i-e,.05,r,e,0,s,0)),Cs=(n,t,e,i,s)=>t.forEach(r=>n.box(i-e,.025,.05,(e+i)/2,r-.012,0,s,0)),co=(n,t,e,i,s)=>n.box(e-t+.1,.035,.12,(t+e)/2,i-.03,s*.1,"#f7f3ec",.01),xr=(n,t,e=.95)=>{for(let i of[-1,1])n.sph(.03,t,e,i*.06,fy)},tu=(n,t,e,i,s,r,o=.16)=>{let a=(e-t)/2,l=s-a;n.box(.05,l-i,o,t+.025,i,0,r,.008).box(.05,l-i,o,e-.025,i,0,r,.008).tor(a-.02,.035,(t+e)/2,l,0,r,[0,0,0],Math.PI)},il=(n,t,e,i,s)=>n.box(e-t,i,.05,(t+e)/2,.02,0,s,.012),Xe={door:{n:"木門",g:"door",len:1,r:[.08,.92,0,2.08],c:"#b98f68",b(n){We(n,.08,.92,0,2.08,"#f7f3ec",.05,.16,!1),il(n,.13,.87,2,"C");for(let[t,e]of[[.2,.7],[1.1,.75]])n.box(.5,e,.064,.5,t,0,"L",.01);xr(n,.8)}},doorg:{n:"玻璃門",g:"door",len:1,r:[.08,.92,0,2.08],c:"#6f8a72",b(n){We(n,.08,.92,0,2.08,"C",.05,.16,!1),We(n,.13,.87,.02,2.03,"C",.09,.05),ci(n,.2,.8,.1,1.95),Cs(n,[.7,1.32],.2,.8,"C"),xr(n,.82)}},doorw:{n:"圓窗門",g:"door",len:1,r:[.08,.92,0,2.08],c:"#a9c0cb",b(n){We(n,.08,.92,0,2.08,"#f7f3ec",.05,.16,!1),il(n,.13,.87,2,"C"),n.cyl(.17,.17,.06,.5,1.47,0,"#dce9ea",[1.57,0,0],28).tor(.17,.02,.5,1.5,0,"#f7f3ec"),xr(n,.8)}},doora:{n:"拱形門",g:"door",len:1,r:[.08,.92,0,2.2],shape:"arch",c:"#c98f8a",b(n){tu(n,.08,.92,0,2.2,"#f7f3ec"),il(n,.12,.88,1.78,"C"),n.cyl(.38,.38,.05,.5,1.755,0,"C",[1.57,0,0],32);for(let t of[.31,.5,.69])n.box(.012,2,.054,t,.05,0,"D",0);xr(n,.8)}},shoji:{n:"和室拉門",g:"door",len:2,r:[.08,1.92,0,2.08],c:"#b98f68",b(n){We(n,.08,1.92,0,2.08,"C",.05,.16,!1),[[.13,1.02,-.025],[.98,1.87,.025]].forEach(([t,e,i])=>{n.box(e-t,2,.02,(t+e)/2,.02,i,"#fbf8ef",0);for(let s=0;s<4;s++)n.box(.025,2,.035,t+(e-t)*s/3+(s===0?.012:s===3?-.012:0),.02,i,"C",0);for(let s=0;s<6;s++)n.box(e-t,.025,.035,(t+e)/2,.02+s*.394,i,"C",0)})}},double:{n:"雙開門",g:"door",len:2,r:[.2,1.8,0,2.15],c:"#7d5e48",b(n){We(n,.2,1.8,0,2.15,"#f7f3ec",.05,.16,!1);for(let t of[0,1]){let e=t?1.015:.25;il(n,e,e+.735,2.07,"C"),n.box(.5,.65,.064,e+.367,.18,0,"L",.01).box(.46,.85,.056,e+.367,1.05,0,"#dce9ea",0).box(.02,.85,.064,e+.367,1.05,0,"C",0).box(.46,.02,.064,e+.367,1.46,0,"C",0)}xr(n,.92),xr(n,1.08)}},slide:{n:"落地拉門",g:"door",len:2,r:[.06,1.94,0,2.2],c:"#f7f3ec",b(n){We(n,.06,1.94,0,2.2,"C",.05,.16,!1);for(let[t,e]of[[.11,1.02],[.98,1.89]])We(n,t,e,.02,2.15,"C",.045,.045);ci(n,.15,1.85,.06,2.1)}},pass:{n:"方門洞",g:"door",len:1,r:[.08,.92,0,2.15],c:"#f7f3ec",b(n){We(n,.08,.92,0,2.15,"C",.05,.16,!1)}},passa:{n:"拱門洞",g:"door",len:2,r:[.25,1.75,0,2.35],shape:"arch",c:"#f7f3ec",b(n){tu(n,.25,1.75,0,2.35,"C")}},garage:{n:"車庫門",g:"door",len:2,r:[.06,1.94,0,2.2],c:"#e6d8c3",b(n){We(n,.06,1.94,0,2.2,"C",.05,.16,!1);for(let t=0;t<5;t++)n.box(1.78,.42,.05,1,.02+t*.426,0,t%2?"C":"L",.012)}},win:{n:"方窗",g:"win",len:1,r:[.14,.86,.85,1.95],c:"#f7f3ec",b(n,t){We(n,.14,.86,.85,1.95,"C"),ci(n,.18,.82,.9,1.9),Qi(n,[.5],.9,1.9,"C"),co(n,.14,.86,.85,t)}},grid:{n:"格子窗",g:"win",len:1,r:[.12,.88,.8,2.05],c:"#6f8a72",b(n,t){We(n,.12,.88,.8,2.05,"C"),ci(n,.16,.84,.85,2),Qi(n,[.375,.625],.85,2,"C"),Cs(n,[1.23,1.62],.16,.84,"C"),co(n,.12,.88,.8,t)}},arch:{n:"拱窗",g:"win",len:1,r:[.14,.86,.75,2.1],shape:"arch",c:"#f7f3ec",b(n,t){tu(n,.14,.86,.75,2.1,"C"),n.box(.72,.05,.16,.5,.75,0,"C",.008),ci(n,.17,.83,.8,1.74),n.cyl(.34,.34,.02,.5,1.73,0,ho,[1.57,0,0],28),Qi(n,[.5],.8,2.07,"C"),Cs(n,[1.27,1.74],.17,.83,"C"),co(n,.14,.86,.75,t)}},round:{n:"圓窗",g:"win",len:1,r:[.15,.85,1.05,1.75],shape:"round",c:"#b98f68",b(n){n.tor(.34,.045,.5,1.4,0,"C"),n.cyl(.33,.33,.02,.5,1.39,0,ho,[1.57,0,0],28),Qi(n,[.5],1.07,1.73,"C"),Cs(n,[1.4],.17,.83,"C")}},shut:{n:"百葉窗",g:"win",len:1,r:[.22,.78,.85,1.95],c:"#a9c0cb",b(n,t){We(n,.22,.78,.85,1.95,"#f7f3ec"),ci(n,.26,.74,.9,1.9),Qi(n,[.5],.9,1.9,"#f7f3ec"),Cs(n,[1.4],.26,.74,"#f7f3ec");for(let e of[.1,.9]){n.box(.2,1.14,.03,e,.83,t*.08,"C",.008);for(let i=0;i<8;i++)n.box(.15,.03,.02,e,.92+i*.13,t*.1,"D",0)}co(n,.22,.78,.85,t)}},fbox:{n:"花台窗",g:"win",len:1,r:[.14,.86,.9,1.95],c:"#b98f68",b(n,t){We(n,.14,.86,.9,1.95,"#f7f3ec"),ci(n,.18,.82,.95,1.9),Qi(n,[.5],.95,1.9,"#f7f3ec"),Cs(n,[1.45],.18,.82,"#f7f3ec"),n.box(.8,.17,.2,.5,.68,t*.17,"C",.012);for(let e=0;e<7;e++)n.sph(.065,.17+e*.11,.88,t*.17,"#8fa983").sph(.045,.17+e*.11,.95,t*(.17+e%2*.05),["#e3bdb8","#f7f3ec","#ebd59b"][e%3])}},wide:{n:"寬景窗",g:"win",len:2,r:[.14,1.86,.75,2.05],c:"#f7f3ec",b(n,t){We(n,.14,1.86,.75,2.05,"C"),ci(n,.18,1.82,.8,2),Qi(n,[.6,1.4],.8,2,"C"),co(n,.14,1.86,.75,t)}},bay:{n:"凸窗",g:"win",len:2,r:[.2,1.8,.6,2.1],c:"#f7f3ec",b(n,t){let e=t*.42;n.box(1.7,.08,.5,1,.55,t*.25,"C",.012).box(1.76,.1,.54,1,2.08,t*.25,"D",.02);for(let i of[.2,.73,1.27,1.8])n.box(.05,1.46,.05,i,.63,e,"C",.008);n.box(1.6,1.44,.02,1,.63,e,ho,0);for(let i of[.2,1.8])n.box(.02,1.44,.36,i,.63,t*.24,ho,0);n.box(1.64,.04,.04,1,1.35,e,"C",0)}},tall:{n:"落地窗",g:"win",len:1,r:[.06,.94,.08,2.2],c:"#55534f",b(n){We(n,.06,.94,.08,2.2,"C",.04),ci(n,.1,.9,.12,2.16),Cs(n,[1.6],.1,.9,"C")}},strip:{n:"高窗",g:"win",len:2,r:[.12,1.88,1.65,2.15],c:"#55534f",b(n){We(n,.12,1.88,1.65,2.15,"C",.04),ci(n,.15,1.85,1.69,2.11),Qi(n,[.7,1.3],1.69,2.11,"C")}}};function Ud(n){let[t,e,i,s]=n.r,r=[];if(n.shape==="round"){let o=(e-t)/2;for(let a=0;a<28;a++)r.push([(t+e)/2+Math.cos(a/28*6.2832)*o,(i+s)/2+Math.sin(a/28*6.2832)*o]);return r}if(r.push([t,i],[e,i]),n.shape==="arch"){let o=(e-t)/2;for(let a=0;a<=16;a++)r.push([(t+e)/2+Math.cos(a/16*Math.PI)*o,s-o+Math.sin(a/16*Math.PI)*o])}else r.push([e,s],[t,s]);return r}var su={};vp(su,{H:()=>Ii,IN0:()=>Li,MAXF:()=>sl,N:()=>qe,OUT0:()=>Nd,RAILS:()=>uo,T:()=>sn,addWalls:()=>br,attach:()=>is,balcony:()=>Mr,cleanup:()=>Is,clearOpening:()=>es,defaultFloor:()=>my,edgeOk:()=>po,ek:()=>Se,enclosed:()=>Qe,footprint:()=>Sr,inLot:()=>fo,itemY:()=>iu,mainEdge:()=>Ui,newFloor:()=>Rs,newHouse:()=>ns,nextEdge:()=>Pi,nid:()=>Di,paint:()=>hi,pe:()=>we,perimeter:()=>rl,rectOf:()=>go,region:()=>Ps,removeEdge:()=>vr,riders:()=>ol,room:()=>Kn,sameTiles:()=>eu,sanitize:()=>al,setEdge:()=>yr,setOpening:()=>mo,stairHoles:()=>_o,tileTop:()=>Fd,wallLine:()=>nu});var qe=20,Ii=2.6,sn=.12,sl=3,Li="paint|#f7f3ec",Nd="siding|#f7f3ec",uo={wall:{n:"牆"},half:{n:"矮牆"},rail:{n:"木欄杆"},iron:{n:"鐵欄杆"},glass:{n:"玻璃欄杆"},fence:{n:"木柵欄"},hedge:{n:"樹籬"}},dy={rail:"#f7f3ec",iron:"#55534f",glass:"#cdb59a",fence:"#f7f3ec",hedge:"#8fa983",half:"#f7f3ec"},Rs=()=>({t:{},w:{},i:[]}),ns=n=>({v:1,name:n,floors:[Rs()],roof:{s:"hip",p:"shingle",c:"#c98f8a",ch:0},ground:"grass"}),py=Date.now()%1e7,Di=()=>(++py).toString(36),Se=(n,t,e)=>`${n},${t},${e}`,we=n=>{let[t,e,i]=n.split(",");return{o:t,x:+e,z:+i}},fo=(n,t)=>n>=0&&t>=0&&n<qe&&t<qe,po=(n,t,e)=>n==="h"?t>=0&&t<qe&&e>=0&&e<=qe:e>=0&&e<qe&&t>=0&&t<=qe,Pi=(n,t=1)=>{let e=we(n);return e.o==="h"?Se("h",e.x+t,e.z):Se("v",e.x,e.z+t)},Ui=(n,t)=>n.w[t]?.p?Pi(t,-1):t,ts=(n,t,e,i)=>n.w[Se(t,e,i)]?.k==="wall";function Ps(n,t,e){let i=new Set([t+","+e]),s=[[t,e]],r=!1;for(;s.length;){let[o,a]=s.pop();fo(o,a)||(r=!0);let l=(c,h,f)=>{if(f||c<-1||h<-1||c>qe||h>qe)return;let u=c+","+h;i.has(u)||(i.add(u),s.push([c,h]))};l(o+1,a,ts(n,"v",o+1,a)),l(o-1,a,ts(n,"v",o,a)),l(o,a+1,ts(n,"h",o,a+1)),l(o,a-1,ts(n,"h",o,a))}return{cells:i,out:r}}function eu(n,t){let e=n.t[t],i=new Set([t]),s=[t];if(!e)return i;let r=(o,a,l)=>{let c=o+","+a;!l&&n.t[c]===e&&!i.has(c)&&(i.add(c),s.push(c))};for(;s.length;){let[o,a]=s.pop().split(",").map(Number);r(o+1,a,ts(n,"v",o+1,a)),r(o-1,a,ts(n,"v",o,a)),r(o,a+1,ts(n,"h",o,a+1)),r(o,a-1,ts(n,"h",o,a))}return i}function Qe(n){let t=Ps(n,-1,-1).cells,e=new Set;for(let i=0;i<qe;i++)for(let s=0;s<qe;s++)t.has(i+","+s)||e.add(i+","+s);return e}function Od(n){let t={},e=Nd,i=0;for(let s in n.w){let r=n.w[s];if(r.k==="wall")for(let o of[r.a,r.b])o.startsWith("paint")||(t[o]=(t[o]||0)+1,t[o]>i&&(i=t[o],e=o))}return e}function yr(n,t,e,i,s){let r=we(t);if(!po(r.o,r.x,r.z))return;let o=n.w[t];if(o&&o.k===e)return;o&&es(n,t);let a="paint|"+(dy[e]||"#f7f3ec");n.w[t]={k:e,a:i||(e==="wall"?Li:a),b:s||(e==="wall"?Li:a)}}function vr(n,t){n.w[t]&&(es(n,t),delete n.w[t])}function es(n,t){t=Ui(n,t);let e=n.w[t];if(!e)return;let i=Pi(t);n.w[i]?.p&&delete n.w[i].p,delete e.o,delete e.oc}function mo(n,t,e,i,s){if(n.w[t]?.k!=="wall")return null;t=Ui(n,t);let r=t;if(i===2){let o=a=>n.w[a]?.k==="wall"&&!(n.w[a].o&&a!==t)&&!(n.w[a].p&&Pi(a,-1)!==t);if(!o(Pi(t))&&(r=Pi(t,-1),!o(r)))return null}return es(n,t),es(n,r),n.w[r].o=e,n.w[r].oc=s,i===2&&(n.w[Pi(r)].p=1),r}var go=(n,t)=>({x0:Math.min(n.x,t.x),z0:Math.min(n.z,t.z),x1:Math.max(n.x,t.x),z1:Math.max(n.z,t.z)});function rl(n){let t=[];for(let e=n.x0;e<n.x1;e++)t.push([Se("h",e,n.z0),"a"]),t.push([Se("h",e,n.z1),"b"]);for(let e=n.z0;e<n.z1;e++)t.push([Se("v",n.x0,e),"a"]),t.push([Se("v",n.x1,e),"b"]);return t}function Kn(n,t,e="plank|#cda780",i=Li){let s=Od(n),r=Qe(n);for(let[o,a]of rl(t)){let l=we(o),c=a==="a"?l.o==="h"?[l.x,l.z-1]:[l.x-1,l.z]:[l.x,l.z],h=r.has(c.join(","))?Li:s;n.w[o]?n.w[o].k!=="wall"?yr(n,o,"wall",a==="a"?h:i,a==="b"?h:i):n.w[o][a==="a"?"b":"a"]=i:yr(n,o,"wall",a==="a"?h:i,a==="b"?h:i)}for(let o=t.x0;o<t.x1;o++)for(let a=t.z0;a<t.z1;a++){let l=o+","+a;(!n.t[l]||Ri(n.t[l]))&&(n.t[l]=e)}}function Mr(n,t,e="rail",i="deck|#b99878"){let s=Qe(n);for(let r=t.x0;r<t.x1;r++)for(let o=t.z0;o<t.z1;o++){let a=r+","+o;!s.has(a)&&!(n.t[a]&&!Ri(n.t[a]))&&(n.t[a]=i)}for(let r=t.x0;r<t.x1;r++)for(let o=t.z0;o<t.z1;o++)if(!s.has(r+","+o))for(let[a,l,c]of[[Se("h",r,o),r,o-1],[Se("h",r,o+1),r,o+1],[Se("v",r,o),r-1,o],[Se("v",r+1,o),r+1,o]])n.t[l+","+c]||s.has(l+","+c)?n.w[a]&&n.w[a].k!=="wall"&&!s.has(l+","+c)&&vr(n,a):n.w[a]||yr(n,a,e)}function nu(n,t){let e=[];if(Math.abs(t.x-n.x)>=Math.abs(t.z-n.z))for(let i=Math.min(n.x,t.x);i<Math.max(n.x,t.x);i++)e.push(Se("h",i,n.z));else for(let i=Math.min(n.z,t.z);i<Math.max(n.z,t.z);i++)e.push(Se("v",n.x,i));return e}function br(n,t,e){let i=Qe(n),s=Od(n);for(let r of t){let o=we(r),a=(l,c)=>i.has(l+","+c)||n.t[l+","+c]&&!Ri(n.t[l+","+c])?Li:s;e==="wall"?yr(n,r,e,o.o==="h"?a(o.x,o.z-1):a(o.x-1,o.z),a(o.x,o.z)):yr(n,r,e)}}function hi(n,t,e,i,s){t=Ui(n,t);let r=n.w[t];if(!r)return;if(r.k!=="wall"){if(!s){r.a=r.b=i;return}for(let c in n.w)n.w[c].k===r.k&&(n.w[c].a=n.w[c].b=i);return}let o=(c,h)=>{n.w[c]?.k==="wall"&&(n.w[c][h]=i)};if(o(t,e),r.o&&n.w[Pi(t)]?.p&&o(Pi(t),e),!s)return;let a=we(t),l=e==="b"?[a.x,a.z]:a.o==="h"?[a.x,a.z-1]:[a.x-1,a.z];for(let c of Ps(n,l[0],l[1]).cells){let[h,f]=c.split(",").map(Number);o(Se("h",h,f),"b"),o(Se("h",h,f+1),"a"),o(Se("v",h,f),"b"),o(Se("v",h+1,f),"a")}}function Sr(n,t=0){let e=te[n.t],i=n.r*Math.PI/4;return(s,r)=>{let o=s-n.x,a=r-n.z,l=Math.cos(i),c=Math.sin(i);return Math.abs(o*l-a*c)<=e.w/2+t&&Math.abs(o*c+a*l)<=e.d/2+t}}function _o(n,t){let e=new Set;if(t>0){for(let i of n.floors[t-1].i)if(te[i.t]?.stair){let s=Sr(i);for(let r=0;r<qe;r++)for(let o=0;o<qe;o++)s(r+.5,o+.5)&&e.add(r+","+o)}}return e}var Fd=(n,t,e,i)=>{let s=n.floors[t].t[Math.floor(e)+","+Math.floor(i)];return s?Ri(s)&&t===0?.03:.08:t?.08:0};function iu(n,t,e){let i=te[e.t];if(i.wall!=null)return t*Ii+i.wall+(e.y||0);if(i.hang)return t*Ii+i.hang+(e.y||0);let s=0;if(i.small)for(let r of n.floors[t].i){let o=te[r.t];r!==e&&o?.top&&o.top>s&&Sr(r)(e.x,e.z)&&(s=o.top)}return t*Ii+Fd(n,t,e.x,e.z)+s+(i.flat?.002:0)}function ol(n,t){if(!te[t.t].top)return[];let e=Sr(t);return n.i.filter(i=>i!==t&&te[i.t]?.small&&e(i.x,i.z))}function is(n,t,e,i){let s=we(t),r=e==="b"?1:-1,o=r*(sn/2+.004);s.o==="h"?(n.x=i,n.z=s.z+o,n.r=r>0?0:4):(n.z=i,n.x=s.x+o,n.r=r>0?2:6),n.e=t,n.s=e}function Is(n){for(let t of n.floors)t.i=t.i.filter(e=>te[e.t]&&(te[e.t].wall==null||t.w[e.e]?.k==="wall"))}var my=n=>n+"|"+Jn[n].c;function al(n){if(!n||!Array.isArray(n.floors)||!n.floors.length)return null;let t=ns(String(n.name||"我的房子").slice(0,20)),e=s=>typeof s=="string"&&/^\w+\|#[0-9a-f]{6}$/i.test(s),i=s=>/^#[0-9a-f]{6}$/i.test(s);return t.floors=n.floors.slice(0,sl).map(s=>{let r=Rs();for(let o in s.t||{}){let[a,l]=o.split(",").map(Number);fo(a,l)&&e(s.t[o])&&(r.t[a+","+l]=s.t[o])}for(let o in s.w||{}){let a=we(o),l=s.w[o];(a.o==="h"||a.o==="v")&&po(a.o,a.x,a.z)&&uo[l.k]&&e(l.a)&&e(l.b)&&(r.w[Se(a.o,a.x,a.z)]={k:l.k,a:l.a,b:l.b,...l.o?{o:String(l.o),oc:i(l.oc)?l.oc:"#f7f3ec"}:{},...l.p?{p:1}:{}})}return r.i=(s.i||[]).filter(o=>te[o.t]&&isFinite(o.x)&&isFinite(o.z)).map(o=>({id:Di(),t:o.t,x:+o.x,z:+o.z,r:(o.r|0)&7,c:i(o.c)?o.c:te[o.t].c,...o.y?{y:+o.y}:{},...o.e?{e:String(o.e),s:o.s==="a"?"a":"b"}:{}})),r}),Object.assign(t.roof,{s:n.roof?.s||"hip",p:n.roof?.p||"shingle",c:i(n.roof?.c)?n.roof.c:"#c98f8a",ch:n.roof?.ch?1:0}),t.ground=n.ground||"grass",Is(t),t}var ll=.32,cl="#e9e1d4",ss="#f7f3ec",Ee=(n,t,e)=>new R(n,t,e),wr=class{constructor(){this.m=new Map}tri(t,e,i,s,r,o,a,l){let c=this.m.get(t);c||this.m.set(t,c={p:[],n:[],u:[]}),Ee().subVectors(i,e).cross(Ee().subVectors(s,e)).dot(r)<0&&([i,s]=[s,i],[a,l]=[l,a]);for(let f of[e,i,s])c.p.push(f.x,f.y,f.z),c.n.push(r.x,r.y,r.z);c.u.push(...o,...a,...l)}quad(t,e,i,s,r,o,a,l,c,h){this.tri(t,e,i,s,o,a,l,c),this.tri(t,e,s,r,o,a,c,h)}into(t){for(let[e,i]of this.m){let s=new ke;s.setAttribute("position",new Qt(i.p,3)),s.setAttribute("normal",new Qt(i.n,3)),s.setAttribute("uv",new Qt(i.u,2));let r=new Re(s,e);r.castShadow=r.receiveShadow=!0,t.add(r)}}};function gy(n,t){let e=new Kt;return n.o==="v"&&e.makeRotationY(-Math.PI/2),e.setPosition(n.x,t,n.z)}function ru(n,t,e,i,s,r,o,a,l,c){let h=Ee(0,0,1).transformDirection(e),f=h.clone().negate(),u=i.o==="h"?i.x:i.z,p=l[0]?-sn/2:0,g=s+(l[1]?sn/2:0),x,m=[];o&&a?x=[[p,0],o[0],...o.slice(1).reverse(),[g,0],[g,c],[p,c]]:(x=[[p,0],[g,0],[g,c],[p,c]],o&&(m=[o]));let d=A=>A.map(I=>new Rt(I[0],I[1])),w=[...x,...m.flat()],v=Ia.triangulateShape(d(x),m.map(d)),[_,C]=i.o==="h"?[r.b,r.a]:[r.a,r.b];for(let[A,I,b]of[[_,sn/2,h],[C,-sn/2,f]]){let M=_r("w",A),P=w.map(z=>Ee(z[0],z[1],I).applyMatrix4(e)),k=w.map(z=>[z[0]+u,z[1]]);for(let[z,X,Z]of v)n.tri(M,P[z],P[X],P[Z],b,k[z],k[X],k[Z])}t.base=e,t.box(g-p,.004,sn,(p+g)/2,c-.002,0,cl,0);let T=.003;if(t.box(.004,c,sn-T,p+T+.002,0,0,cl,0).box(.004,c,sn-T,g-T-.002,0,0,cl,0),o)for(let A=0;A<o.length;A++){if(a&&A===0)continue;let I=o[A],b=o[(A+1)%o.length],M=Math.hypot(b[0]-I[0],b[1]-I[1]);t.box(M,.006,sn,(I[0]+b[0])/2,(I[1]+b[1])/2-.003,0,cl,0,[0,0,Math.atan2(b[1]-I[1],b[0]-I[0])])}}function ou(n,t,e,i=0,s=0){if(n.main=e,t==="half")return n.box(1+sn,.95,sn,.5,0,0,"C",0).box(1+sn+.03,.05,sn+.05,.5,.95,0,ss,.01);if(t==="hedge"){n.box(1.04,.85,.36,.5,0,0,"C",.12);for(let o=0;o<5;o++)n.blob(.14,.1+o*.2,.8,(o%2-.5)*.1,o%2?"C":"L",[1,.7,1]);return n}if(t==="fence"){for(let o of[.25,.62])n.box(1,.06,.03,.5,o,-.02,"C",0);for(let o=0;o<5;o++)n.box(.12,.78,.03,.1+o*.2,.04,.01,"C",.008).cyl(.001,.084,.1,.1+o*.2,.81,.01,"C",[0,.785,0],4);return n}for(let o of[0,1])n.box(.07,1.02,.07,o,.04,0,"C",.012);if(n.box(1,.05,.08,.5,.97,0,"C",.012),t==="glass")return n.box(.9,.78,.02,.5,.15,0,"glass:#d3e6e8",0);n.box(1,.035,.04,.5,.14,0,"C",0);let r=t==="iron"?7:5;for(let o=1;o<r;o++)t==="iron"?n.cyl(.01,.01,.82,o/r,.16,0,"C",null,6):n.box(.045,.82,.03,o/r,.16,0,"C",0);return n}function zd(n,t){let e=n.floors[t],i=t*Ii,s=Qe(e),r=new Le,o=new Map,a={},l=_o(n,t),c=(v,_)=>{let C=v+","+_;return s.has(C)||e.t[C]&&!Ri(e.t[C])},h=new wr,f=new pn,u=t?Qe(n.floors[t-1]):null;for(let v in e.t){if(l.has(v))continue;let[_,C]=v.split(",").map(Number),T=Ri(e.t[v]),A=T&&!t?.03:.08,I=e.t[v].startsWith("water"),b=i+A;h.quad(_r("f",e.t[v]),Ee(_,b,C),Ee(_+1,b,C),Ee(_+1,b,C+1),Ee(_,b,C+1),Ee(0,1,0),[_,C],[_+1,C],[_+1,C+1],[_,C+1]);let M=t?i-.08:-.02,P=I?"#d8d4cb":t?ss:"#d8d0c3";t&&f.box(1,.01,1,_+.5,M,C+.5,ss,0);for(let[k,z]of[[1,0],[-1,0],[0,1],[0,-1]]){let X=_+k+","+(C+z);e.t[X]&&!l.has(X)||f.box(k?.02:1,b-M-.001,z?.02:1,_+.5+k*.49,M,C+.5+z*.49,P,0)}}if(t===1)for(let v=0;v<=qe;v++)for(let _=0;_<=qe;_++){let C=[[v-1,_-1],[v,_-1],[v-1,_],[v,_]].map(A=>A.join(",")),T=C.filter(A=>e.t[A]);if(T.length===1&&Ri(e.t[T[0]])&&!C.some(A=>u.has(A))){let[A,I]=T[0].split(",").map(Number);f.box(.14,Ii-.08,.14,v+(A<v?-.1:.1),0,_+(I<_?-.1:.1),ss,.015)}}let p=new Le;h.into(p),$n(f,p),r.add(p);let g=new pn,x=(v,_,C)=>{let T=v+_+C;return o.has(T)||o.set(T,{o:v,nf:_,pf:C,ff:new wr,fb:new pn,lf:new wr,lb:new pn}),o.get(T)},m=(v,_,C)=>e.w[Se(v,_,C)]?.k==="wall";for(let v in e.w){let _=e.w[v],C=we(v),T=gy(C,i);if(_.k!=="wall"){g.base=T,ou(g,_.k,_.b.split("|")[1]);continue}if(_.p)continue;let A=_.o&&Xe[_.o],I=A?A.len:1,b=c(...C.o==="h"?[C.x,C.z-1]:[C.x-1,C.z])?1:0,M=c(C.x,C.z)?1:0,P=x(C.o,b,M),k=(Z,q)=>{let[tt,W]=C.o==="h"?[C.x+Z,C.z]:[C.x,C.z+Z],ot=C.o==="h"?m("h",q<0?tt-1:tt,W):m("v",tt,q<0?W-1:W),lt=C.o==="h"?m("v",tt,W)||m("v",tt,W-1):m("h",tt,W)||m("h",tt-1,W);return!ot&&lt},z=[k(0,-1),k(I,1)],X=A&&A.r[2]===0;if(ru(P.ff,P.fb,T,C,I,_,A&&Ud(A),X,z,Ii),X){let[Z,q]=A.r,tt=[[Z,0],[q,0],[q,ll],[Z,ll]];for(let[W,ot,lt]of[[0,Z,[z[0],0]],[q,I,[0,z[1]]]]){let wt=T.clone().multiply(new Kt().makeTranslation(W,0,0));ru(P.lf,P.lb,wt,{...C,[C.o==="h"?"x":"z"]:(C.o==="h"?C.x:C.z)+W},ot-W,_,null,!1,lt,ll)}}else ru(P.lf,P.lb,T,C,I,_,null,!1,z,ll);if(A){let Z=C.o==="h"?M:b;P.fb.base=T,P.fb.main=_.oc||A.c,A.b(P.fb,Z?-1:1)}}let d=[];for(let v of o.values()){let _=new Le,C=new Le;v.ff.into(_),$n(v.fb,_),v.lf.into(C),$n(v.lb,C),C.visible=!1,_.userData.wall=C.userData.wall=!0,r.add(_,C),d.push({o:v.o,nf:v.nf,pf:v.pf,full:_,low:C})}let w=new Le;return $n(g,w),w.userData.wall=!0,r.add(w),p.userData.slab=!0,{root:r,classes:d,inside:c}}function au(n,t,e=!0){let{s:i,p:s,c:r}=n.roof,o=n.roof.ch&&e,a=new Le,l=Qe(n.floors[t]);if(i==="none"||!l.size)return a;let c=n.floors[t+1],h=c?Qe(c):new Set,f=(t+1)*Ii,u=2*(qe+2),p=new Uint8Array(u*u),g=new Uint8Array(u*u),x=new Uint8Array(u*u),m=new Uint8Array(u*u),d=(N,H,Q)=>H<0||Q<0||H>=u||Q>=u?0:N[H*u+Q],w=!1,v=!1,_=(N,H)=>{let[Q,J]=H.split(",").map(Number);for(let st of[0,1])for(let yt of[0,1])N[((Q+1)*2+st)*u+(J+1)*2+yt]=1};if(c)for(let N in c.t)_(m,N);for(let N of h)_(g,N),v=!0;for(let N of l)!(c&&c.t[N])&&!h.has(N)&&(_(p,N),w=!0);if(!w)return a;let C=i==="flat";for(let N=0;N<u;N++)for(let H=0;H<u;H++){if(d(g,N,H)||d(m,N,H))continue;let Q=d(p,N,H);if(!Q&&!C)for(let J=-1;J<2;J++)for(let st=-1;st<2;st++)d(p,N+J,H+st)&&(Q=1);x[N*u+H]=Q}let T=new wr,A=new pn(Ka(r,-.12)),I=_r("r",s+"|"+r),b=N=>N/2-1,M=(()=>{for(let N in n.floors[t].w){let H=n.floors[t].w[N],Q=we(N);if(H.k!=="wall")continue;let J=l.has(Q.x+","+Q.z),st=l.has(Q.o==="h"?Q.x+","+(Q.z-1):Q.x-1+","+Q.z);if(J&&!st)return H.a;if(st&&!J)return H.b}return"paint|#f7f3ec"})(),P=_r("w",M),k=new pn,z={h:-1},X=i==="steep"?1.15:.62,Z=f-X*.5+.05,q=v?1.9:4.2,tt=(N,H)=>d(x,N,H)||v&&d(g,N,H),W=(N,H,Q)=>{let J=0;for(;;J++){for(let st=N-J-(Q?0:1);st<=N+J;st++)for(let yt=H-J-(Q?0:1);yt<=H+J;yt++)if((st===N+J||yt===H+J||st===N-J-(Q?0:1)||yt===H-J-(Q?0:1))&&!tt(st,yt))return Q?(J-.5)/2:J/2;if(J>40)return 20}},ot=new Map,lt=(N,H)=>{let Q=N*999+H;return ot.has(Q)||ot.set(Q,Z+Math.min(q,X*W(N,H))),ot.get(Q)},wt=(N,H,Q)=>{let J=0,st=0;if(Q==="x"){for(;tt(N,H-J-1);)J++;for(;tt(N,H+st+1);)st++}else{for(;tt(N-J-1,H);)J++;for(;tt(N+st+1,H);)st++}return[J,st+1]},qt=(N,H)=>{if(C)return[f+.12,f+.12,f+.12,f+.12];if(i==="gx"||i==="gz"){let[Q,J]=wt(N,H,i==="gx"?"x":"z"),st=(ce,Pt)=>Z+Math.min(q,X*Math.min(ce,Pt)/2),yt=st(Q,J),Ut=st(Q+1,J-1);return i==="gx"?[yt,yt,Ut,Ut]:[yt,Ut,Ut,yt]}return[lt(N,H),lt(N+1,H),lt(N+1,H+1),lt(N,H+1)]},ae=Math.sqrt(1+1/X**2);for(let N=0;N<u;N++)for(let H=0;H<u;H++){if(!d(x,N,H))continue;let Q=b(N),J=b(H),st=qt(N,H),yt=[Ee(Q,st[0],J),Ee(Q+.5,st[1],J),Ee(Q+.5,st[2],J+.5),Ee(Q,st[3],J+.5)],Ut=!0;if(!C&&i!=="gx"&&i!=="gz"){let Pt=Z+Math.min(q,X*W(N,H,!0));Ut=Math.abs((st[0]+st[2])/2-Pt)<=Math.abs((st[1]+st[3])/2-Pt)}for(let Pt of Ut?[[0,1,2],[0,2,3]]:[[0,1,3],[1,2,3]]){let[Jt,U,Ue]=Pt.map(rt=>yt[rt]),Ft=Ee().subVectors(U,Jt).cross(Ee().subVectors(Ue,Jt)).normalize();Ft.y<0&&Ft.negate();let xt=rt=>Ft.y>.99?[rt.x,rt.z]:[Math.abs(Ft.x)>Math.abs(Ft.z)?rt.z:rt.x,rt.y*ae];T.tri(I,Jt,U,Ue,Ft,xt(Jt),xt(U),xt(Ue))}let ce=Math.max(...st);d(p,N,H)&&ce>z.h&&(z={h:ce,x:Q,z:J}),[[0,-1,0,1,0,3,2],[1,0,1,2,1,0,3],[0,1,3,2,3,0,1],[-1,0,0,3,0,1,2]].forEach(([Pt,Jt,U,Ue])=>{let Ft=Ee(Pt,0,Jt),xt=yt[U],rt=yt[Ue],he=(E,y,B,K=1)=>T.quad(B,Ee(xt.x,xt.y,xt.z),Ee(rt.x,rt.y,rt.z),Ee(rt.x,y,rt.z),Ee(xt.x,E,xt.z),Ft,[xt.x+xt.z,xt.y],[rt.x+rt.z,rt.y],[rt.x+rt.z,y],[xt.x+xt.z,E]);if(tt(N+Pt,H+Jt)){if(d(x,N+Pt,H+Jt)&&(i==="gx"||i==="gz")){let E=qt(N+Pt,H+Jt),y={0:{0:3,1:2},1:{1:0,2:3},2:{3:0,2:1},3:{0:1,3:2}}[Jt<0?0:Pt>0?1:Jt>0?2:3],B=E[y[U]],K=E[y[Ue]];(xt.y-B>.02||rt.y-K>.02)&&he(Math.min(B,xt.y),Math.min(K,rt.y),P)}}else{let E=C?.2:.1;he(xt.y-E,rt.y-E,_r("w","paint|"+(C?"#f7f3ec":ss))),C&&A.box(Pt?.1:.6,.3,Jt?.1:.6,Q+.25+Pt*.25,f+.05,J+.25+Jt*.25,ss,0)}if(!C&&d(p,N,H)&&!d(p,N+Pt,H+Jt)&&!d(g,N+Pt,H+Jt)&&(xt.y>f+.03||rt.y>f+.03)){let E=xt.y-.02,y=rt.y-.02;T.quad(P,Ee(xt.x,E,xt.z),Ee(rt.x,y,rt.z),Ee(rt.x,f-.02,rt.z),Ee(xt.x,f-.02,xt.z),Ft,[xt.x+xt.z,E],[rt.x+rt.z,y],[rt.x+rt.z,f],[xt.x+xt.z,f])}}),d(p,N,H)&&k.box(.5,.02,.5,Q+.25,f-.03,J+.25,ss,0)}if(o&&z.h>0){let N=z.x+.25,H=z.z+.25,Q=Math.max(f,z.h-.8);A.box(.5,z.h-Q+.65,.5,N,Q,H,"#c9a292",.02).box(.6,.1,.6,N,z.h+.62,H,ss,.02).cyl(.1,.12,.2,N,z.h+.7,H,"#b98f7c")}return T.into(a),$n(A,a),$n(k,a,!1),a.userData.roof=!0,a}var fi=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),lu=n=>({put:(t,e,i,s=0,r)=>n.i.push({id:Di(),t,x:e,z:i,r:s,c:r||te[t].c}),hang:(t,e,i,s,r)=>{let o={id:Di(),t,x:0,z:0,r:0,c:r||te[t].c};is(o,e,i,s),n.i.push(o)},open:(t,e,i)=>mo(n,t,e,Xe[e].len,i||Xe[e].c),tiles:(t,e)=>{for(let i=t.x0;i<t.x1;i++)for(let s=t.z0;s<t.z1;s++)n.t[i+","+s]=e},line:(t,e)=>br(n,t,e)}),ui=(n,t,e)=>Array.from({length:t-n},(i,s)=>`h,${n+s},${e}`),Ni=(n,t,e)=>Array.from({length:t-n},(i,s)=>`v,${e},${n+s}`);function _y(){let n=ns("陽台小屋");n.floors.push(Rs()),n.roof.ch=1;let t=n.floors[0],e=lu(t),i=n.floors[1],s=lu(i);Kn(t,fi(6,5,11,11)),Kn(t,fi(11,5,14,8),"checker|#dbe2d8"),Kn(t,fi(11,8,14,11),"tile|#a9c0cb");for(let[r,o]of[...ui(6,11,5).map(a=>[a,"b"]),...ui(6,14,11).map(a=>[a,"b"]),...Ni(5,11,6).map(a=>[a,"a"]),...Ni(5,11,14).map(a=>[a,"b"]),...ui(6,14,5).map(a=>[a,"a"])])t.w[r][o]="siding|#f7f3ec";hi(t,"h,8,5","b","panel|#dde3d5",!0),hi(t,"h,12,5","b","subway|#f7f3ec",!0),hi(t,"h,12,8","b","tile|#dfe8ea",!0),e.open("h,7,11","doora"),e.open("h,9,11","wide"),e.open("h,12,11","round"),e.open("v,6,9","grid"),e.open("v,14,6","fbox"),e.open("v,14,9","win"),e.open("h,7,5","grid"),e.open("v,11,6","passa"),e.open("v,11,9","doorw"),e.put("stair",6.5,7.5),e.put("rug",9.2,6.7),e.put("sofa2",9.2,5.55),e.put("coffee",9.2,6.8),e.put("tea",9.2,6.8),e.put("egg",10.45,8.1,6),e.put("plant",10.6,5.45),e.put("lamp",7.85,5.4),e.put("cat",8.3,7.3,1),e.hang("paint2","h,9,5","b",9.2),e.put("round",8.9,9.5),e.put("vase",8.9,9.5),e.put("pend",8.9,9.5),e.put("chair",8.9,8.8),e.put("chair",8.9,10.2,4),e.put("chair",8.2,9.5,2),e.put("chair",9.6,9.5,6),e.put("fridge",11.5,5.42),e.put("sink",12.4,5.39),e.put("stove",13.4,5.39),e.hang("cup","h,12,5","b",12.4),e.hang("hood","h,13,5","b",13.4),e.put("island",12.7,6.9),e.put("fruit",12.4,6.9),e.put("stool",12.3,7.6,4),e.put("stool",13.1,7.6,4),e.put("tub",13.5,9.85,2),e.put("toilet",11.55,8.45),e.put("basin",12.4,8.35),e.hang("mirror","h,12,8","b",12.4),e.put("rug2",12.3,9.8,0,"#f7f3ec"),t.i.pop(),Kn(i,fi(6,5,11,9),"herring|#c39a72"),Kn(i,fi(11,5,14,9),"plank|#e6d8c3");for(let[r,o]of[...ui(6,14,5).map(a=>[a,"a"]),...ui(6,14,9).map(a=>[a,"b"]),...Ni(5,9,6).map(a=>[a,"a"]),...Ni(5,9,14).map(a=>[a,"b"])])i.w[r][o]="siding|#f7f3ec";return hi(i,"h,8,5","b","flower|#ecd6d2",!0),hi(i,"h,12,5","b","paint|#d5dfe2",!0),Mr(i,fi(6,9,14,11)),s.open("h,8,9","slide"),s.open("h,12,9","doorg"),s.open("v,11,7","door"),s.open("v,6,5","win"),s.open("h,9,5","wide"),s.open("v,14,6","arch"),s.open("h,12,5","arch"),s.line(Ni(6,9,7),"rail"),s.put("bed2",9.25,6.1),s.put("night",8.1,5.35),s.put("tlamp",8.1,5.35),s.put("night",10.4,5.35),s.put("books",10.4,5.35),s.put("rug2",9.2,7.6),s.put("pouf",10.4,8.3,5),s.put("desk",12.5,5.5),s.put("laptop",12.4,5.5,4),s.put("ochair",12.5,6.2,4),s.put("shelf",11.25,6,2),s.put("cattree",13.5,8.4,6),s.put("dog",12.5,7.6,1),s.put("lounge",12.9,10.1,6),s.put("topiary",6.5,10.5),s.put("bench",9.6,9.5+.1),s.put("bedf",9.6,10.65),e.tiles(fi(7,11,8,18),"paving|#cfcac0"),e.line([...ui(2,7,18),...ui(8,18,18),...Ni(3,18,2),...ui(2,18,3)],"fence"),e.line(Ni(3,18,18),"hedge"),e.put("cherry",4,14.5),e.put("tree",16.2,5),e.put("pine",4,4.8),e.put("bush",5.2,11.7),e.put("bush",11.3,11.7),e.put("lav",9.3,11.55),e.put("tulip",10.2,11.5),e.put("tulip",5.9,17.3),e.put("daisy",9.3,17.2),e.put("parasol",13.6,14.6),e.put("mail",8.5,17.4),e.put("slamp",6.5,13.6),e.put("swing",4.3,9,2),e.put("veg",16.2,9.5,2),e.put("fount",10.6,14.6),e.put("doghouse",16.5,16.5,7),Is(n),n}function xy(){let n=ns("森林平房");n.roof={s:"gz",p:"clay",c:"#6f8a72",ch:1},n.ground="autumn";let t=n.floors[0],e=lu(t);Kn(t,fi(7,6,13,12),"plank|#b98f68");for(let i of ui(7,13,6))t.w[i].a="brick|#cdb59a";for(let i of ui(7,13,12))t.w[i].b="brick|#cdb59a";for(let i of Ni(6,12,7))t.w[i].a="brick|#cdb59a";for(let i of Ni(6,12,13))t.w[i].b="brick|#cdb59a";return hi(t,"h,8,6","b","check|#e6d8c3",!0),e.open("h,9,12","double"),e.open("h,7,12","shut"),e.open("h,12,12","shut"),e.open("v,13,8","bay"),e.open("v,7,9","arch"),e.open("h,8,6","win"),e.put("fire",10.6,6.3),e.put("rug2",10.6,8),e.put("sofa1",9.1,8,2),e.put("sofa1",12.1,8,6),e.put("bed1",7.75,7.2),e.put("shelf",12.5,6.3),e.put("dine",9.9,10.2),e.put("chair",9.5,9.6),e.put("chair",10.3,9.6),e.put("chair",9.5,10.8,4),e.put("chair",10.3,10.8,4),e.put("candle",9.6,10.2),e.put("cake",10.2,10.2),e.put("pend2",9.9,10.2),e.put("plant",7.5,11.4),e.tiles(fi(8,12,12,14),"deck|#b99878"),e.tiles(fi(9,14,11,20),"gravel|#d3cec4"),e.put("camp",5.2,15.5),e.put("gtent",3.6,12.4,1),e.put("pine",4,5),e.put("pine",15.8,5.5),e.put("pine",16.8,9),e.put("apple",15.5,14.8),e.put("sunf",13.7,12.6),e.put("bike",14.2,13.5,1),e.put("slamp",8.5,15),e.put("rock",12.2,16.2),Is(n),n}var cu=[{n:"陽台小屋",d:"兩層樓、庭院",f:_y},{n:"森林平房",d:"一層樓、壁爐",f:xy},{n:"空地",d:"從第一面牆開始",f:()=>ns("我的房子")}];var{N:Xt,H:rn,T:Tv}=su,$t=n=>document.querySelector(n),ze=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${Rd[n]||""}</svg>`,Ht=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},Ae=(n,t,e)=>Math.min(e,Math.max(t,n)),Mu=matchMedia("(prefers-reduced-motion:reduce)").matches,Ml="house-decor.v1",ve={cur:null,list:{}};try{let n=JSON.parse(localStorage.getItem(Ml));n&&n.list&&(ve=n)}catch{}var dt,Fn=[],pi=-1,hu=!1,L={view:"out",f:0,tab:null,tool:null,time:"day",cut:!0,sel:null,walk:!1,grp:{build:"",open:"door",floor:"in",indoor:"living",garden:"green",roof:"s"},wall:"paint",wallC:"#a9bba0",whole:!0,floor:"plank",floorC:null,openC:null,railC:null};try{let n=JSON.parse(localStorage.getItem(Ml+".ui"));n&&(L.view=n.view==="in"?"in":"out",L.f=n.f|0,L.time=["day","dusk","night"].includes(n.time)?n.time:"day",L.cut=n.cut!==!1)}catch{}function Eo(){ve.list[ve.cur]={...ve.list[ve.cur],s:dt,at:Date.now()};try{localStorage.setItem(Ml,JSON.stringify(ve)),hu=!1}catch{hu||tn("儲存空間已滿，請先匯出並刪除不用的房子"),hu=!0}}var bl=()=>{try{localStorage.setItem(Ml+".ui",JSON.stringify({view:L.view,f:L.f,time:L.time,cut:L.cut}))}catch{}},Bn=$t("#c"),zi;try{zi=new Zr({canvas:Bn,antialias:!0})}catch{throw document.body.innerHTML='<p style="padding:40px">這個瀏覽器無法顯示 3D，請改用新版 Chrome 或 Samsung Internet。</p>',new Error("no webgl")}zi.setPixelRatio(Math.min(devicePixelRatio,2));zi.shadowMap.enabled=!0;zi.shadowMap.type=Ah;zi.shadowMap.autoUpdate=!1;var ei=new $r;ei.background=new Bt("#dbe7e3");var Dt=new He(32,1,.5,200),pe=new Za(Dt,Bn.parentNode?Bn:void 0),pu=new no("#ffffff","#d9d2c4",2),ti=new io("#fff4e2",2);ti.castShadow=!0;ti.shadow.mapSize.set(2048,2048);ti.shadow.bias=-6e-4;ti.shadow.normalBias=.03;Object.assign(ti.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:70});ti.position.set(Xt/2+9,24,Xt/2+14);ti.target.position.set(Xt/2,0,Xt/2);ei.add(pu,ti,ti.target);var yy=Array.from({length:6},()=>{let n=new Fa("#ffd59a",0,6,1.6);return ei.add(n),n}),vo=new Le;ei.add(vo);var jn=new Le;ei.add(jn);var Fi=new Ba(Xt,Xt,"#ffffff","#ffffff");Fi.material.transparent=!0;Fi.material.opacity=.55;Fi.position.set(Xt/2,0,Xt/2);Fi.visible=!1;ei.add(Fi);var fl=new Le;ei.add(fl);var vy=new bs({color:"#7d9a83",transparent:!0,opacity:.55,depthTest:!1}),My=new bs({color:"#cf7f79",transparent:!0,opacity:.6,depthTest:!1}),Yd=new qn(1,1,1),mn=new Jr(new Pa(Yd),new hr({color:"#c26f69",depthTest:!1,transparent:!0}));mn.visible=!1;mn.renderOrder=9;ei.add(mn);var Ls=!0,Zd=0,os=()=>{Ls=!0},Sl=()=>{zi.shadowMap.needsUpdate=!0,Ls=!0},dl=n=>n.traverse(t=>{t.isMesh&&!t.userData.shared&&t.geometry.dispose()});function bu(){dl(vo),vo.clear();let n=gr[dt.ground]||gr.grass,t=new Re(new Ts(Xt+2.4,.5,Xt+2.4,4,.24),new In({color:n.c}));t.position.set(Xt/2,-.251,Xt/2),t.receiveShadow=!0;let e=new Re(new Ts(Xt+1.9,1.1,Xt+1.9,4,.5),new In({color:n.side}));e.position.set(Xt/2,-.8,Xt/2),vo.add(t,e);let i=new Ea(new Ra(.045,.05,5),new In({color:new Bt(n.c).multiplyScalar(.86)}),260),s=new Kt,r=5,o=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<260;a++)i.setMatrixAt(a,s.makeTranslation(o()*Xt,.018,o()*Xt));vo.add(i)}var So=[],bo=[],zn=new Map,uu=new Map;function $d(n,t){let e=n+t;if(!uu.has(e)){let r=new pn(t);te[n].b(r),uu.set(e,r.geometries())}let i=new Le,s=uu.get(e);for(let r in s){let o=new Re(s[r],mr[r]);o.userData.shared=1,o.castShadow=r!=="glass"&&!te[n].flat,o.receiveShadow=r==="solid",i.add(o)}return i}function on(){Is(dt);for(let n of So)dl(n.root),jn.remove(n.root);for(let n of bo)dl(n),jn.remove(n);So=dt.floors.map((n,t)=>{let e=zd(dt,t);return e.root.userData.f=t,jn.add(e.root),e}),Jd(),by(),ln()}function Jd(){for(let t of bo)dl(t),jn.remove(t);bo=[];let n=!0;for(let t=dt.floors.length-1;t>=0;t--){let e=au(dt,t,n);e.children.length&&(n=!1),jn.add(e),bo[t]=e}}function mu(n,t,e){n.position.set(e.x,iu(dt,t,e),e.z),n.rotation.y=e.r*Math.PI/4}function by(){let n=new Set;dt.floors.forEach((t,e)=>t.i.forEach(i=>{n.add(i.id);let s=zn.get(i.id);s&&s.userData.k!==i.t+i.c&&(jn.remove(s),s=null),s||(s=$d(i.t,i.c),s.userData.k=i.t+i.c,zn.set(i.id,s),jn.add(s)),s.userData.item=i,s.userData.f=e,mu(s,e,i)}));for(let[t,e]of zn)n.has(t)||(jn.remove(e),zn.delete(t))}var Kd="";function ln(){let n=L.view==="in"&&!L.walk,t=Dt.position.x-pe.target.x,e=Dt.position.z-pe.target.z;Kd=(t>0?1:0)+","+(e>0?1:0),So.forEach((i,s)=>{i.root.visible=!n||s<=L.f;for(let r of i.classes){let o=n&&L.cut&&s===L.f&&((r.o==="h"?e:t)>0?r.nf:r.pf);r.full.visible=!o,r.low.visible=!!o,r.isLow=!!o}}),bo.forEach(i=>{i.visible=!n});for(let i of zn.values()){let s=i.userData.item,r=i.userData.f,o=!n||r<=L.f;if(o&&n&&L.cut&&r===L.f&&s.e){let a=we(s.e),l=So[r],c=l.inside(...a.o==="h"?[a.x,a.z-1]:[a.x-1,a.z])?1:0,h=l.inside(a.x,a.z)?1:0;((a.o==="h"?e:t)>0?c:h)&&(o=!1)}L.sel?.id===s.id&&(o=!0),i.visible=o}Fi.position.y=L.f*rn+.1,Fi.visible=!L.walk&&!!L.tool&&El.has(L.tool.k),Su(),ip(),Sl()}var gu={day:{bg:"#dbe7e3",h:2.45,hc:"#ffffff",s:1.9,sc:"#fff3df",glow:.1,n:"白天",i:"sun"},dusk:{bg:"#ecd6cc",h:1.55,hc:"#ffe9dc",s:1.5,sc:"#ffc49a",glow:.55,n:"黃昏",i:"sunset"},night:{bg:"#435064",h:.75,hc:"#aebfdc",s:.4,sc:"#b9c9ea",glow:1,n:"夜晚",i:"moon"}};function Su(){let n=gu[L.time];ei.background.set(n.bg),pu.intensity=n.h,pu.color.set(n.hc),ti.intensity=n.s,ti.color.set(n.sc),mr.glow.emissiveIntensity=n.glow,mr.glass.emissive.set("#ffd48c"),mr.glass.emissiveIntensity=L.time==="night"&&L.view==="out"?.75:L.time==="dusk"?.2:0,Fi.material.opacity=L.time==="night"?.25:.55,document.querySelector("meta[name=theme-color]").content=n.bg;let t=L.walk?Dt.position:pe.target,e=[];if(L.time!=="day")for(let i of zn.values()){let s=te[i.userData.item.t].light;s!=null&&i.visible&&e.push([i.position.x,i.position.y+s,i.position.z])}e.sort((i,s)=>Math.hypot(i[0]-t.x,i[1]-t.y,i[2]-t.z)-Math.hypot(s[0]-t.x,s[1]-t.y,s[2]-t.z)),yy.forEach((i,s)=>{e[s]?(i.position.set(...e[s]),i.intensity=L.time==="night"?7:3):i.intensity=0})}function an(){Fn=Fn.slice(0,pi+1),Fn.push(JSON.stringify(dt)),Fn.length>80&&Fn.shift(),pi=Fn.length-1,Eo(),as()}var On=n=>{n(dt.floors[L.f]),on(),an()};function pl(n){if(!Fn[pi+n])return;pi+=n;let t=dt.ground,e=dt.floors.length;dt=JSON.parse(Fn[pi]),L.f=Math.min(L.f,dt.floors.length-1),dt.floors.length>e&&(L.f=dt.floors.length-1),L.sel&&Oi(null),t!==dt.ground&&bu(),on(),Eo(),as(),Ie()}function ml(n){ve.cur=n,dt=ve.list[n].s,L.f=Ae(L.f,0,dt.floors.length-1),L.sel=null,L.tool=null,Fn=[JSON.stringify(dt)],pi=0,bu(),on(),Eo(),as(),Ie(),Eu(!1)}function wu(n){let t=Di();ve.list[t]={s:n,at:Date.now()},L.f=0,ml(t)}var gl=0,Tn=null,Sy=210,wl=()=>innerWidth>=900;function To(){let n=innerWidth,t=innerHeight;zi.setSize(n,t,!1),Dt.aspect=n/t,gl=L.walk?0:$t("#dock").offsetHeight,document.documentElement.style.setProperty("--dock",gl+"px"),L.walk?Dt.clearViewOffset():wl()?Dt.setViewOffset(n,t,-180,0,n,t):Dt.setViewOffset(n,t,n<600?26:0,Sy/2-20,n,t),Dt.updateProjectionMatrix(),os()}function wy(){let n=new wn;return(L.view==="in"?[dt.floors[L.f]]:dt.floors).forEach(e=>{for(let i in e.t){let[s,r]=i.split(",").map(Number);n.expandByPoint(new R(s,0,r)),n.expandByPoint(new R(s+1,0,r+1))}for(let i in e.w)if(e.w[i].k==="wall"){let s=we(i);n.expandByPoint(new R(s.x,0,s.z))}}),(n.isEmpty()||n.max.x-n.min.x<3)&&n.set(new R(5,0,5),new R(15,0,15)),n}function Eu(n=!0){let t=L.view==="in",e=wy(),i=e.getCenter(new R),s=Math.max(e.max.x-e.min.x,e.max.z-e.min.z);if(t){let f=Qe(dt.floors[L.f]);if(f.size){let u=new wn;f.forEach(p=>{let[g,x]=p.split(",").map(Number);u.expandByPoint(new R(g,0,x)),u.expandByPoint(new R(g+1,0,x+1))}),u.getCenter(i),s=Math.max(u.max.x-u.min.x,u.max.z-u.min.z)+1}}else s=Math.max(s,15),i.set(Xt/2,0,Xt/2);let r=wl()?Math.min((innerWidth-420)/innerHeight,1.1):Math.min(1,innerWidth/innerHeight*.95),o=s*(t?1.15:1.05)/(2*Math.tan(Ga.degToRad(16))*Math.min(1,r))*1.12,a=new R().subVectors(Dt.position,pe.target),l=Math.atan2(a.x,a.z);n||(l=.6);let c=t?.95:.5;i.y=L.view==="in"?L.f*rn:dt.floors.length*rn*.4;let h=new R(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)).multiplyScalar(Ae(o,8,72)).add(i);!n||Mu?(pe.target.copy(i),Dt.position.copy(h),pe.update(),ln()):Tn={t:performance.now(),a:Dt.position.clone(),b:h,c:pe.target.clone(),d:i}}Object.assign(pe,{enableDamping:!0,dampingFactor:.12,minDistance:4,maxDistance:80,maxPolarAngle:1.5,screenSpacePanning:!1});pe.addEventListener("change",()=>{os();let n=pe.target;n.x=Ae(n.x,0,Xt),n.z=Ae(n.z,0,Xt)});function Cr(n){pe.touches={ONE:n?-1:Zn.ROTATE,TWO:n?Zn.DOLLY_ROTATE:Zn.DOLLY_PAN},pe.mouseButtons={LEFT:n?-1:Ln.ROTATE,MIDDLE:Ln.PAN,RIGHT:n?Ln.ROTATE:Ln.PAN}}var Tu=new za,Bd=new Rt,kd=new yn(new R(0,1,0),0);function jd(n){Bd.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Dt.updateMatrixWorld(),Tu.setFromCamera(Bd,Dt)}function Tr(n,t){return jd(n),kd.constant=-t,Tu.ray.intersectPlane(kd,new R)}function Ao(n,t){jd(n);let e=[];jn.traverseVisible(s=>{s.isMesh&&e.push(s)});for(let s of Tu.intersectObjects(e,!1)){let r=s.object,o=!1,a=!1;for(;r&&r!==jn;r=r.parent){if(r.userData.item){if(t==="item"||r.userData.item.id===t)break;return{kind:"item",f:r.userData.f,it:r.userData.item,p:s.point}}if(r.userData.roof)return{kind:"roof",p:s.point};if(r.userData.wall&&(o=!0),r.userData.slab&&(a=!0),r.userData.f!=null&&!r.userData.item){let l=r.userData.f;if(a)return{kind:"floor",f:l,p:s.point};if(o){let c=_l(dt.floors[l],s.point.x,s.point.z,.6,!0);if(!c)break;let h=we(c),f=s.face.normal,u=h.o==="h"?f.z:f.x,p=h.o==="h"?Dt.position.z-h.z:Dt.position.x-h.x;return{kind:"wall",f:l,k:c,side:(Math.abs(u)>.5?u:p)>0?"b":"a",p:s.point}}}}}let i=Tr(n,0);return i?{kind:"ground",f:0,p:i}:null}function _l(n,t,e,i=.45,s=!1){let r=null,o=i,a=Math.floor(t),l=Math.floor(e);for(let c=a-1;c<=a+1;c++)for(let h=l-1;h<=l+1;h++)for(let f of["h","v"]){if(!po(f,c,h)||s&&!n.w[Se(f,c,h)])continue;let u=f==="h"?Math.hypot(Math.max(c-t,0,t-c-1),e-h):Math.hypot(Math.max(h-e,0,e-h-1),t-c);u<o&&(o=u,r=Se(f,c,h))}return r}var El=new Set(["room","balcony","edge","demo","floor","unfloor"]);function rs(n){L.tool=n,L.sel&&(L.sel=null),Cr(n&&El.has(n.k)),ln(),Ie(),An(),n&&Ey(n)}var xl={};function Ey(n){let t={room:"在地上拖曳，拉出房間大小",balcony:"沿著外牆拖曳，拉出陽台",edge:"沿格線拖曳；點一下放一格",demo:"點牆、門窗或家具拆除；拖曳可拆一整排",open:"點牆面裝上",paint:L.whole?"點牆面，整間一起換":"點牆面，只換一格",floor:"點房間鋪滿，拖曳鋪範圍",unfloor:"拖曳移除地板"}[n.k];t&&!xl[n.k]&&(xl[n.k]=1,tn(t+(El.has(n.k)?matchMedia("(pointer:coarse)").matches?"（雙指轉視角）":"（右鍵轉視角）":"")))}var Qd=()=>["rail","iron","glass"].includes(L.lastRail)?L.lastRail:"rail",tp=()=>L.floor+"|"+(L.floorC||Jn[L.floor].c),Ty=()=>L.wall+"|"+L.wallC,Wt=null,_u=new Map;Bn.addEventListener("pointerdown",n=>{if(n.pointerType!=="mouse"&&_u.set(n.pointerId,1),Tn=null,L.walk){Wt={m:"look",x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,t:n.timeStamp},Bn.setPointerCapture(n.pointerId);return}if(_u.size>1){Ay();return}if(n.button!==0)return;Wt={m:"tap",id:n.pointerId,sx:n.clientX,sy:n.clientY,t:n.timeStamp};let t=L.tool;if(t&&El.has(t.k)){let e=Tr(n,L.f*rn+.08);e&&(Wt.m="draw",Wt.a=e,Wt.b=e);return}if(Cr(!1),!t&&L.sel?.id){let e=Ao(n);if(e?.kind==="item"&&e.it.id===L.sel.id){let i=e.it,s=te[i.t].wall!=null?null:zn.get(i.id).position.y,r=s!=null&&Tr(n,s);Wt.m="move",Wt.it=i,Wt.y=s,Wt.off=r?{x:i.x-r.x,z:i.z-r.z}:{x:0,z:0},Wt.ride=ol(dt.floors[e.f],i).map(o=>({o,x:o.x-i.x,z:o.z-i.z})),pe.touches.ONE=-1,pe.mouseButtons.LEFT=-1}}},!0);Bn.addEventListener("pointermove",n=>{if(!Wt)return;if(Math.hypot(n.clientX-Wt.sx,n.clientY-Wt.sy)>7&&(Wt.far=!0),Wt.m==="look"){Ye.yaw+=(n.clientX-Wt.x)*.0042,Ye.pitch=Ae(Ye.pitch+(n.clientY-Wt.y)*.0042,-1.1,1.1),Wt.x=n.clientX,Wt.y=n.clientY,os();return}if(n.pointerId===Wt.id){if(Wt.m==="draw"&&Wt.far){let e=Tr(n,L.f*rn+.08);e&&(Wt.b=e,Cy(n))}Wt.m==="move"&&Wt.far&&Ly(n)}});var ep=n=>{_u.delete(n.pointerId);let t=Wt;if(!t||t.id!=null&&t.id!==n.pointerId)return;if(Wt=null,np(),n.type==="pointercancel"){t.m==="move"&&(dt=JSON.parse(Fn[pi]),on());return}let e=!t.far&&n.timeStamp-t.t<600;if(t.m==="look"){e&&Gy(n);return}if(t.m==="draw"){t.far?Ry(t):Py(n,t);return}if(t.m==="move"){Cr(!1),t.far&&(Sl(),Su(),an());return}e&&Iy(n)};Bn.addEventListener("pointerup",ep);Bn.addEventListener("pointercancel",ep);Bn.addEventListener("contextmenu",n=>n.preventDefault());function Ay(){Wt?.m==="move"&&Wt.far&&(dt=JSON.parse(Fn[pi]),on()),Wt=null,np()}function np(){fl.clear(),$t("#size").style.display="none",os()}var Ar=n=>({x:Ae(Math.round(n.x),0,Xt),z:Ae(Math.round(n.z),0,Xt)}),Hd=n=>({x:Ae(Math.floor(n.x),0,Xt-1),z:Ae(Math.floor(n.z),0,Xt-1)}),yl=(n,t)=>{let e=go(Hd(n),Hd(t));return e.x1++,e.z1++,e};function xu(n){return nu(Ar(n.a),Ar(n.b))}function Cy(n){fl.clear();let t=L.tool,e=L.f*rn+.09,i=t.k==="demo"||t.k==="unfloor"?My:vy,s=(l,c,h,f,u)=>{let p=new Re(Yd,i);p.scale.set(h,u,f),p.position.set(l,e+u/2,c),p.renderOrder=8,fl.add(p)},r=(l,c)=>{let h=we(l);h.o==="h"?s(h.x+.5,h.z,1,.14,c):s(h.x,h.z+.5,.14,1,c)},o="";if(t.k==="room"){let l=go(Ar(Wt.a),Ar(Wt.b));rl(l).forEach(([c])=>r(c,.9)),o=`${l.x1-l.x0} × ${l.z1-l.z0}`}else if(t.k==="edge"||t.k==="demo"){let l=xu(Wt);l.forEach(c=>r(c,.9)),o=l.length+" 格"}else{let l=yl(Wt.a,Wt.b);s((l.x0+l.x1)/2,(l.z0+l.z1)/2,l.x1-l.x0,l.z1-l.z0,.05),o=`${l.x1-l.x0} × ${l.z1-l.z0}`}let a=$t("#size");a.textContent=o,a.style.cssText=`display:block;left:${Ae(n.clientX,50,innerWidth-50)}px;top:${Math.max(n.clientY,80)}px`,os()}function Ry(n){let t=L.tool,e=dt.floors[L.f];if(t){if(t.k==="room"){let i=go(Ar(n.a),Ar(n.b));if(i.x1===i.x0||i.z1===i.z0)return tn("房間至少要 1 × 1 格");On(s=>Kn(s,i))}if(t.k==="balcony"&&On(i=>Mr(i,yl(n.a,n.b),Qd())),t.k==="edge"){let i=xu(n);i.length&&On(s=>br(s,i,t.kind))}if(t.k==="demo"){let i=xu(n).filter(s=>e.w[s]);i.length&&On(s=>i.forEach(r=>vr(s,r)))}if(t.k==="floor"||t.k==="unfloor"){let i=yl(n.a,n.b),s=tp();On(r=>{for(let o=i.x0;o<i.x1;o++)for(let a=i.z0;a<i.z1;a++)t.k==="floor"?r.t[o+","+a]=s:delete r.t[o+","+a]})}}}function Py(n,t){let e=L.tool,i=dt.floors[L.f],s=t.a;if(e.k==="room")return tn("拖曳拉出房間大小");if(!fo(Math.floor(s.x),Math.floor(s.z))&&e.k!=="demo")return;if(e.k==="balcony")return On(h=>Mr(h,yl(s,s),Qd()));if(e.k==="edge"){let h=_l(i,s.x,s.z,.5);h&&On(f=>br(f,[h],e.kind));return}if(e.k==="demo"){let h=Ao(n);if(!h)return;if(h.kind==="item")return On(()=>{let u=dt.floors[h.f];u.i=u.i.filter(p=>p!==h.it)});if(h.kind==="wall")return On(()=>{let u=dt.floors[h.f],p=Ui(u,h.k);u.w[p]?.o?es(u,p):vr(u,h.k)});let f=_l(i,s.x,s.z,.3,!0);f&&On(u=>vr(u,f));return}let r=Math.floor(s.x)+","+Math.floor(s.z),o=Qe(i);if(e.k==="unfloor")return On(h=>{delete h.t[r]});let[a,l]=r.split(",").map(Number),c=o.has(r)?Ps(i,a,l).cells:eu(i,r);On(h=>{for(let f of c)h.t[f]=tp()})}function Iy(n){let t=L.tool,e=Ao(n,t?"item":null);if(e){if(t?.k==="open"){if(e.kind!=="wall")return tn("請點在牆面上");let i=Xe[t.id],s=dt.floors[e.f];if(s.w[e.k]?.k!=="wall")return tn("門窗要裝在牆上");if(!mo(s,e.k,t.id,i.len,L.openC||i.c))return tn("這裡需要連續兩格空牆");on(),an();return}if(t?.k==="paint"){if(e.kind!=="wall")return tn("請點在牆面上");hi(dt.floors[e.f],e.k,e.side,Ty(),L.whole),on(),an();return}if(e.kind==="item")return Oi({f:e.f,id:e.it.id});if(e.kind==="wall"){let i=dt.floors[e.f],s=Ui(i,e.k);if(i.w[s]?.o)return Oi({f:e.f,k:s})}L.sel&&Oi(null)}}var Au=()=>L.sel?.id?dt.floors[L.sel.f].i.find(n=>n.id===L.sel.id):null;function Oi(n){L.sel=n,n&&(L.tool=null,Cr(!1)),ln(),Ie(),An()}function ip(){let n=L.sel;if(mn.visible=!1,!n||L.walk)return;let t=Au();if(t){let e=te[t.t],i=zn.get(t.id);if(!i)return;let s=e.wall!=null;mn.scale.set(e.w+.1,s?.6:.03,s?.1:e.d+.1),mn.position.copy(i.position),mn.position.y+=s?.3:e.hang?0:.03,mn.rotation.y=i.rotation.y,mn.visible=!0}else if(n.k){let e=dt.floors[n.f].w[n.k];if(!e?.o){L.sel=null;return}let i=we(n.k),s=Xe[e.o]?.len||1;mn.rotation.y=0,mn.scale.set(i.o==="h"?s:.3,rn,i.o==="h"?.3:s),mn.position.set(i.x+(i.o==="h"?s/2:0),n.f*rn+rn/2,i.z+(i.o==="h"?0:s/2)),mn.visible=!0}}var Ds=n=>Math.round(n*8)/8;function Ly(n){let t=Wt.it,e=L.sel.f,i=te[t.t],s=zn.get(t.id);if(i.wall!=null){let r=Ao(n,t.id),o=null,a,l=r?.p;if(r?.kind==="wall"&&r.f===e&&dt.floors[e].w[r.k].k==="wall")o=r.k,a=r.side;else{let c=Tr(n,e*rn+1);if(c&&(o=_l(dt.floors[e],c.x,c.z,1.2,!0),l=c,o&&dt.floors[e].w[o].k!=="wall"&&(o=null),o)){let h=we(o);a=(h.o==="h"?Dt.position.z-h.z:Dt.position.x-h.x)>0?"b":"a"}}if(!o)return;is(t,o,a,Ds(we(o).o==="h"?l.x:l.z))}else{let r=Tr(n,Wt.y);if(!r)return;t.x=Ae(Ds(r.x+Wt.off.x),0,Xt),t.z=Ae(Ds(r.z+Wt.off.z),0,Xt),i.stair&&Cu(t);for(let o of Wt.ride)o.o.x=t.x+o.x,o.o.z=t.z+o.z,mu(zn.get(o.o.id),e,o.o)}mu(s,e,t),ip(),Sl(),i.stair&&(Wt.stair=!0)}function Cu(n){let t=n.r%4===2;n.r-=n.r%2,n.x=Math.floor(n.x)+.5,n.z=Math.floor(n.z)+.5}function sp(){let n=Au();if(!n)return;let t=te[n.t],e=dt.floors[L.sel.f];if(t.wall!=null){let i=we(n.e);is(n,n.e,n.s==="a"?"b":"a",i.o==="h"?n.x:n.z)}else{let i=ol(e,n),s=t.stair?2:1,r=-s*Math.PI/4;n.r=(n.r+8-s)%8,t.stair&&Cu(n);for(let o of i){let a=o.x-n.x,l=o.z-n.z;o.x=n.x+a*Math.cos(r)+l*Math.sin(r),o.z=n.z-a*Math.sin(r)+l*Math.cos(r),o.r=(o.r+8-s)%8}}on(),an()}function rp(){let n=L.sel;if(!n)return;let t=dt.floors[n.f];n.id?t.i=t.i.filter(e=>e.id!==n.id):es(t,n.k),L.sel=null,on(),an(),Ie(),An()}function op(n){let t=te[n],e=L.view==="out"&&nl.garden.some(a=>a[0]===t.g)?0:L.f,i=dt.floors[e],s=pe.target,r={id:Di(),t:n,x:0,z:0,r:0,c:t.c};if(t.wall!=null){let a=null,l=99,c=L.view==="in",h=So[e];for(let f in i.w){if(i.w[f].k!=="wall")continue;let u=we(f),p=u.x+(u.o==="h"?.5:0),g=u.z+(u.o==="v"?.5:0),x=(u.o==="h"?Dt.position.z-u.z:Dt.position.x-u.x)>0,m=c&&L.cut&&h.inside(...x?u.o==="h"?[u.x,u.z-1]:[u.x-1,u.z]:[u.x,u.z]),d=i.w[Ui(i,f)].o||i.i.some(v=>v.e===f),w=Math.hypot(p-s.x,g-s.z)+(m?40:0)+(d&&n!=="curtain"?8:0);w<l&&(l=w,a=[f,x?"b":"a",u.o==="h"?p:g])}if(!a)return tn("先蓋一面牆，才能掛上去");is(r,...a)}else{let a=(g,x)=>i.i.some(m=>{let d=te[m.t];return!d.flat&&!d.hang&&d.wall==null&&Math.abs(m.x-g)<(Math.max(d.w,d.d)+t.w)/2&&Math.abs(m.z-x)<(Math.max(d.w,d.d)+t.d)/2}),l=Qe(i),c=nl.garden.some(g=>g[0]===t.g),h=Ae(s.x,1,Xt-1),f=Ae(s.z,1,Xt-1),u=!1,p=(g,x)=>g>.5&&x>.5&&g<Xt-.5&&x<Xt-.5&&(!l.size||(c&&e===0?![[-1,-1],[1,-1],[-1,1],[1,1]].some(([m,d])=>l.has(Math.floor(g+m*t.w/2)+","+Math.floor(x+d*t.d/2))):[[-1,-1],[1,-1],[-1,1],[1,1]].every(([m,d])=>l.has(Math.floor(g+m*t.w*.45)+","+Math.floor(x+d*t.d*.45)))));for(let g=0;g<700&&!u;g++){let x=.24*Math.sqrt(g),m=g*2.4,d=Ds(h+Math.cos(m)*x),w=Ds(f+Math.sin(m)*x);p(d,w)&&(t.flat||t.hang||!a(d,w))&&(r.x=d,r.z=w,u=!0)}u||(r.x=Ds(h),r.z=Ds(f)),t.stair&&Cu(r)}i.i.push(r),on(),an(),Oi({f:e,id:r.id});let o=new R(r.x,e*rn,r.z).project(Dt);if(Math.abs(o.x)>.8||o.y>.85||o.y<-1+2*(gl+30)/innerHeight){let a=Tn?.b||Dt.position,l=Tn?.d||pe.target,c=new R(r.x-l.x,0,r.z-l.z);Tn={t:performance.now(),a:Dt.position.clone(),b:a.clone().add(c),c:pe.target.clone(),d:l.clone().add(c)}}Mu||(zn.get(r.id).userData.pop=performance.now(),Zd=performance.now()+260),xl.move||(xl.move=1,tn("拖曳物件可以移動"))}var xo,Er,hl,fu={};function Tl(n,t){if(fu[n])return fu[n];if(!xo){xo=new Zr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),xo.setSize(168,154,!1),Er=new $r,Er.add(new no("#fff","#e5ded2",2.2));let r=new io("#fff4e2",1.8);r.position.set(2,4,3),Er.add(r),hl=new He(24,168/154,.1,60)}let e=t();Er.add(e);let i=new wn().setFromObject(e).getBoundingSphere(new ai),s=i.radius/Math.sin(.2);return hl.position.copy(i.center).add(new R(.5,.42,1).normalize().multiplyScalar(s)),hl.lookAt(i.center),xo.render(Er,hl),Er.remove(e),fu[n]=xo.domElement.toDataURL()}var Al=n=>`<img src="${n}" alt="" draggable="false">`,ap=n=>Al(Tl(n,()=>$d(n,te[n].c))),Dy=n=>Al(Tl("o"+n,()=>{let t=new pn(Xe[n].c);return Xe[n].b(t,1),$n(t,new Le)})),Vd=n=>Al(Tl("r"+n,()=>{let t=new pn;if(n==="wall")t.box(1.6,1.5,.14,.5,0,0,"#f7f3ec",.01);else for(let e of[0,1])t.base=new Kt().makeTranslation(e,0,0),ou(t,n,{hedge:"#8fa983",iron:"#55534f",glass:"#cdb59a"}[n]||"#dcc9b0");return $n(t,new Le)})),Uy=n=>Al(Tl("f"+n,()=>{let t=ns("");Kn(t.floors[0],{x0:7,z0:8,x1:13,z1:12}),t.roof={s:n,p:"shingle",c:"#c98f8a"};let e=new Le,i=new pn;return i.box(6,2.6,4,10,0,10,"#f7f3ec",0),$n(i,e),e.add(au(t,0)),e})),Ny=[["build","格局","brick-wall"],["open","門窗","door-open"],["wall","牆面","paint-roller"],["floor","地板","grid-3x3"],["indoor","家具","sofa"],["garden","庭院","trees"],["roof","屋頂","house"]],Gd;function tn(n){let t=$t("#tip");t.textContent=n,t.classList.add("on"),clearTimeout(Gd),Gd=setTimeout(()=>t.classList.remove("on"),2600)}var Nn=(n="")=>Ht("div","row "+n);function di(n,t,e,i,s){let r=Ht("button","chip",(s?ze(s):"")+t);r.setAttribute("aria-pressed",!!e),r.onclick=i,n.append(r)}function Un(n,t,e,i,s){let r=Ht("button","tile"),o=Ht("div","pic");typeof e=="string"?o.innerHTML=e:o.append(e),r.append(o,t),r.setAttribute("aria-pressed",!!i),r.onclick=s,n.append(r)}function Mo(n,t){let e=Nn("cols");e.dataset.keep="col";for(let r of Zh){let o=Ht("button","sw");o.style.background=r,o.setAttribute("aria-label","顏色 "+r),o.setAttribute("aria-pressed",r===n),o.onclick=()=>t(r),e.append(o)}let i=Ht("label","sw any");n&&!Zh.includes(n)&&(i.style.background=n,i.setAttribute("aria-pressed",!0));let s=Ht("input");return s.type="color",s.value=n||"#ffffff",s.setAttribute("aria-label","自訂顏色"),s.onchange=()=>t(s.value),i.append(s),e.append(i),e}var du="";function Ie(){let n=$t("#tray"),t=L.sel?"sel"+(L.sel.id||L.sel.k):L.tab+JSON.stringify(L.grp),e=t===du?[...n.querySelectorAll(".row")].map(s=>s.scrollLeft):[],i=t===du?n.scrollTop:0;du=t,n.innerHTML="",L.sel?Oy(n):L.tab&&Fy[L.tab](n),n.querySelectorAll(".row").forEach((s,r)=>{e[r]&&(s.scrollLeft=e[r])}),n.scrollTop=i,document.querySelectorAll("#tabs button").forEach(s=>s.setAttribute("aria-selected",s.dataset.t===L.tab)),To()}function Oy(n){let t=Au(),e=dt.floors[L.sel.f],i=!t&&e.w[L.sel.k];if(!t&&!i?.o){L.sel=null;return}let s=Ht("div","sel");s.append(Ht("b","",t?te[t.t].n:Xe[i.o].n));let r=Ht("div","acts"),o=(a,l,c,h="")=>{let f=Ht("button","ic "+h,ze(a));f.setAttribute("aria-label",l),f.title=l,f.onclick=c,r.append(f)};if(t){let a=te[t.t];if(a.wall!=null||a.hang)for(let[l,c,h]of[["arrow-up","往上",.1],["arrow-down","往下",-.1]])o(l,c,()=>{let f=a.wall??a.hang;t.y=Ae((t.y||0)+h,.05-f,2.5-f),on(),an()});a.hang||o("rotate-cw",a.wall!=null?"換到牆的另一面":"旋轉",sp),o("copy","複製",()=>{let l={...t,id:Di()};if(t.e){let c=we(t.e);is(l,t.e,t.s,(c.o==="h"?t.x:t.z)+a.w*.6)}else{let c=a.stair?1:.1+a.w;l.x=Ae(t.x+c,.5,Xt-.5)}e.i.push(l),on(),an(),Oi({f:L.sel.f,id:l.id})})}o("trash-2","刪除",rp),o("check","完成",()=>Oi(null),"ok"),s.append(r),n.append(s),n.append(Mo(t?t.c:i.oc,a=>{t?t.c=a:i.oc=a,on(),an(),Ie()}))}var Fy={build(n){let t=Nn(),e=L.tool,i=(r,o)=>e?.k===r&&e.kind===o,s=(r,o)=>()=>rs(i(r,o)?null:{k:r,kind:o});Un(t,"房間",ze("square-dashed"),i("room"),s("room")),Un(t,"陽台",Vd("rail"),i("balcony"),s("balcony")),Un(t,"拆除",ze("eraser"),i("demo"),s("demo"));for(let r in uo)Un(t,uo[r].n,Vd(r),i("edge",r),()=>{L.lastRail=r,s("edge",r)()});for(let r of["stair","pillar"])Un(t,te[r].n,ap(r),!1,()=>op(r));n.append(t)},open(n){let t=Nn(),e=L.grp;di(t,"門",e.open==="door",()=>{e.open="door",Ie()}),di(t,"窗",e.open==="win",()=>{e.open="win",Ie()}),n.append(t);let i=Nn();for(let s in Xe)Xe[s].g===e.open&&Un(i,Xe[s].n,Dy(s),L.tool?.id===s,()=>{L.openC=null,rs(L.tool?.id===s?null:{k:"open",id:s})});n.append(i),L.tool?.k==="open"&&n.append(Mo(L.openC||Xe[L.tool.id].c,s=>{L.openC=s,Ie()}))},wall(n){let t=Nn();di(t,"整間換",L.whole,()=>{L.whole=!0,Ie()}),di(t,"只換一格",!L.whole,()=>{L.whole=!1,Ie()}),n.append(t);let e=Nn();for(let i in ao)Un(e,ao[i].n,$h("w",i,L.wallC),L.tool?.k==="paint"&&L.wall===i,()=>{L.wall=i,rs({k:"paint"})});n.append(e),n.append(Mo(L.wallC,i=>{L.wallC=i,rs({k:"paint"})}))},floor(n){let t=L.grp,e=Nn();di(e,"室內",t.floor==="in",()=>{t.floor="in",Ie()}),di(e,"戶外",t.floor==="out",()=>{t.floor="out",Ie()}),n.append(e);let i=Nn();for(let s in Jn)if(!!Jn[s].out==(t.floor==="out")){let r=L.tool?.k==="floor"&&L.floor===s;Un(i,Jn[s].n,$h("f",s,r&&L.floorC?L.floorC:Jn[s].c),r,()=>{L.floor=s,L.floorC=null,rs(r?null:{k:"floor"})})}Un(i,"移除",ze("eraser"),L.tool?.k==="unfloor",()=>rs(L.tool?.k==="unfloor"?null:{k:"unfloor"})),n.append(i),L.tool?.k==="floor"&&n.append(Mo(L.floorC||Jn[L.floor].c,s=>{L.floorC=s,Ie()}))},indoor(n){Wd(n,"indoor")},garden(n){Wd(n,"garden")},roof(n){let t=dt.roof,e=()=>{Jd(),ln(),an(),Ie()},i=Nn();for(let[r,o]of[["hip","四坡"],["gx","山形橫向"],["gz","山形直向"],["steep","尖頂"],["flat","平頂"],["none","不加"]])Un(i,o,r==="none"?ze("x"):Uy(r),t.s===r,()=>{t.s=r,e()});if(n.append(i),t.s==="none")return;let s=Nn();di(s,"煙囪",t.ch,()=>{t.ch=t.ch?0:1,e()},t.ch?"check":"plus");for(let r in tl)di(s,tl[r].n,t.p===r,()=>{t.p=r,e()});n.append(s),n.append(Mo(t.c,r=>{t.c=r,e()}))}};function Wd(n,t){let e=Nn(),i=L.grp;for(let[r,o]of nl[t])di(e,o,i[t]===r,()=>{i[t]=r,Ie()});t==="garden"&&di(e,"地面",i.garden==="ground",()=>{i.garden="ground",Ie()}),n.append(e);let s=Nn();if(i[t]==="ground")for(let r in gr)Un(s,gr[r].n,(()=>{let o=Ht("div");return o.style.cssText=`width:100%;height:100%;background:${gr[r].c}`,o})(),dt.ground===r,()=>{dt.ground=r,bu(),os(),an(),Ie()});else for(let r in te)te[r].g===i[t]&&Un(s,te[r].n,ap(r),!1,()=>op(r));n.append(s)}function lp(n){L.tab=L.tab===n&&!L.sel?null:n,L.sel=null,L.tool=null,Cr(!1),["build","floor","indoor"].includes(L.tab)&&yu("in"),["roof","garden"].includes(L.tab)&&yu("out"),ln(),Ie(),An()}function yu(n){L.view!==n&&(L.view=n,n==="out"&&dt.floors[L.f]&&L.tab==="garden"&&(L.f=0),as(),bl(),ln(),requestAnimationFrame(()=>Eu()))}function zy(n){L.f=n,L.sel&&(L.sel=null);let t=n*rn;if(L.view==="in"){let e=t-pe.target.y;pe.target.y=t,Dt.position.y+=e}as(),bl(),ln(),Ie(),An()}var yo=(n,t,e,i)=>{let s=$t(n);s.innerHTML=ze(t)+e,s.setAttribute("aria-label",i||e)};function as(){$t("#house").innerHTML=ze("house"),$t("#house").append(dt.name),$t("#undo").disabled=pi<=0,$t("#redo").disabled=pi>=Fn.length-1,yo("#view",L.view==="in"?"sofa":"house",L.view==="in"?"室內":"外觀",L.view==="in"?"目前室內，切換到外觀":"目前外觀，切換到室內"),yo("#cut",L.cut?"brick-wall":"eye",L.cut?"透視":"全牆",L.cut?"前牆已降低，切換成完整牆面":"完整牆面，切換成降低前牆"),$t("#cut").hidden=L.view!=="in",yo("#time",gu[L.time].i,gu[L.time].n),yo("#walk","footprints","參觀"),yo("#shot","camera","拍照");let n=$t("#floors");if(n.innerHTML="",dt.floors.forEach((t,e)=>{let i=Ht("button","",e+1+"F");i.setAttribute("aria-pressed",e===L.f),i.setAttribute("aria-label",e+1+" 樓"),i.onclick=()=>zy(e),n.append(i)}),dt.floors.length<sl){let t=Ht("button","",ze("plus"));t.setAttribute("aria-label","加蓋樓層"),t.onclick=ky,n.append(t)}}var wo=!1,cp;function Cl(n,t){let e=$t("#modal");e.innerHTML="";let i=Ht("div","sheet");i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label",n);let s=Ht("div","hd");s.append(Ht("h2","",n));let r=Ht("button","ic",ze("x"));r.setAttribute("aria-label","關閉"),r.onclick=Qn,s.append(r),i.append(s),t(i),e.append(i),wo||(cp=document.activeElement),e.hidden=!1,wo=!0,r.focus({preventScroll:!0}),An()}function Qn(){$t("#modal").hidden=!0,wo=!1,cp?.focus?.({preventScroll:!0}),An()}$t("#modal").addEventListener("click",n=>{n.target.id==="modal"&&Qn()});function By(n,t,e){Cl(n,i=>{let s=Ht("div","two"),r=Ht("button","wide","取消"),o=Ht("button","wide bad",t);r.onclick=Qn,o.onclick=()=>{Qn(),e()},s.append(r,o),i.append(s)})}function ky(){Cl(`加蓋 ${dt.floors.length+1} 樓`,n=>{let t=Ht("div","two"),e=Ht("button","wide main","沿用樓下格局"),i=Ht("button","wide","空白樓層"),s=r=>{let o=Rs(),a=dt.floors[dt.floors.length-1];if(r){let l=Qe(a);l.forEach(c=>{o.t[c]="plank|#cda780"});for(let c in a.w){let h=a.w[c],f=we(c);if(h.k!=="wall")continue;let u=l.has(f.x+","+f.z),p=l.has(f.o==="h"?f.x+","+(f.z-1):f.x-1+","+f.z);u!==p&&(o.w[c]={k:"wall",a:p?Li:h.a,b:u?Li:h.b})}}dt.floors.push(o),L.f=dt.floors.length-1,L.view="in",Qn(),on(),an(),Eu(),r||tn("用「房間」在格線上拉出範圍")};e.onclick=()=>s(!0),i.onclick=()=>s(!1),t.append(i,e),n.append(t)})}function hp(n,t,e){mn.visible=!1,Fi.visible=!1,zi.render(ei,Dt);let i=document.createElement("canvas");i.width=n,i.height=t;let s=Bn.width,r=Bn.height,o=L.walk||wl()?r:r*(1-gl/innerHeight),a=Math.max(n/s,t/o),l=n/a,c=t/a;return i.getContext("2d").drawImage(Bn,(s-l)/2,(o-c)/2,l,c,0,0,n,t),ln(),i.toDataURL("image/jpeg",e)}function up(n,t){let e=Ht("a");e.href=n,e.download=t,document.body.append(e),e.click(),e.remove()}function fp(){try{ve.list[ve.cur].im=hp(252,186,.7)}catch{}Cl("我的房子",n=>{Object.entries(ve.list).sort((r,o)=>o[1].at-r[1].at).forEach(([r,o])=>{let a=r===ve.cur,l=Ht("div","house"+(a?" cur":"")),c=Ht("button","go");if(o.im){let u=Ht("img");u.src=o.im,u.alt="",c.append(u)}else c.append(Ht("div","no"));let h=Ht("span");h.textContent=o.s.name,c.append(h),c.onclick=()=>{Qn(),a||ml(r)},l.append(c);let f=(u,p,g)=>{let x=Ht("button","ic",ze(u));x.setAttribute("aria-label",p),x.onclick=g,l.append(x)};f("pencil","改名",()=>Hy(r)),a||f("trash-2","刪除",()=>By(`刪除「${o.s.name.replace(/[<>&]/g,"")}」？無法復原`,"刪除",()=>{delete ve.list[r],Eo(),fp()})),n.append(l)}),n.append(Ht("h3","","蓋新房子"));let t=Ht("div","opts");cu.forEach(r=>{let o=Ht("button","",r.n+`<small>${r.d}</small>`);o.onclick=()=>{Qn(),L.view=r.n==="空地"?"in":"out",wu(r.f()),r.n==="空地"&&(L.tab=null,lp("build"),rs({k:"room"}))},t.append(o)}),n.append(t),n.append(Ht("h3","","備份"));let e=Ht("div","two"),i=Ht("button","wide",ze("download")+"匯出這間"),s=Ht("button","wide",ze("upload")+"匯入");if(i.onclick=()=>{let r=URL.createObjectURL(new Blob([JSON.stringify(dt)],{type:"application/json"}));up(r,dt.name+".json"),setTimeout(()=>URL.revokeObjectURL(r),5e3)},s.onclick=()=>$t("#file").click(),e.append(i,s),n.append(e),dt.floors.length>1){let r=Ht("button","wide",ze("trash-2")+`拆掉 ${dt.floors.length} 樓`);r.style.marginTop="8px",r.onclick=()=>{Qn(),dt.floors.pop(),L.f=Math.min(L.f,dt.floors.length-1),L.sel=null,on(),an(),Ie(),tn("已拆除，可按復原還原")},n.append(r)}})}function Hy(n){let t=ve.list[n];Cl("房子名稱",e=>{let i=Ht("input");i.type="text",i.maxLength=20,i.value=t.s.name,i.setAttribute("aria-label","房子名稱");let s=Ht("button","wide","儲存"),r=()=>{let o=i.value.trim();if(!o)return i.focus();n===ve.cur?(dt.name=o,an()):(t.s.name=o,Eo()),Qn()};s.onclick=r,i.onkeydown=o=>{o.key==="Enter"&&!o.isComposing&&r()},e.append(i,s)})}$t("#file").onchange=async n=>{let t=n.target.files[0];if(n.target.value="",!t)return;let e=null;try{e=al(JSON.parse(await t.text()))}catch{}if(!e)return tn("這不是小屋日和的備份檔");Qn(),wu(e),tn("已匯入")};var Ye={yaw:0,pitch:0,to:null},Ru=1.5,vu=null,En=new Set;function Vy(){vu={p:Dt.position.clone(),t:pe.target.clone()},L.walk=!0,L.sel=null,L.tool=null,Tn=null,pe.enabled=!1,document.body.classList.add("walking"),$t("#walkbar").hidden=!1,Dt.fov=innerWidth<innerHeight?78:62,Dt.near=.05;let n=dt.floors[L.f],t=Qe(n),e=null,i=-1;t.forEach(a=>{let[l,c]=a.split(",").map(Number),h=!n.i.some(u=>!te[u.t].flat&&!te[u.t].hang&&te[u.t].wall==null&&Sr(u,.25)(l+.5,c+.5)),f=Ps(n,l,c).cells.size+(h?50:0)+c*.3;f>i&&(i=f,e=[l+.5,c+.5])});let[s,r]=e||[Xt/2,Xt-2];Dt.position.set(s,L.f*rn+.08+Ru,r);let o=new R(Xt/2,0,Xt/2);if(e){o.set(0,0,0);let a=[...Ps(n,Math.floor(s),Math.floor(r)).cells];a.forEach(l=>{let[c,h]=l.split(",").map(Number);o.x+=(c+.5)/a.length,o.z+=(h+.5)/a.length})}Ye.yaw=Math.atan2(s-o.x,r-o.z),Math.hypot(s-o.x,r-o.z)<.8&&(Ye.yaw=0),Ye.pitch=-.1,Ye.to=null,To(),ln(),An(),dp(),tn("拖曳轉頭，點地板走過去")}function Pu(){L.walk=!1,En.clear(),pe.enabled=!0,document.body.classList.remove("walking"),$t("#walkbar").hidden=!0,Dt.fov=32,Dt.near=.5,Dt.position.copy(vu.p),pe.target.copy(vu.t),To(),pe.update(),ln(),An()}function dp(){$t("#wup").hidden=L.f>=dt.floors.length-1,$t("#wdown").hidden=L.f<=0}function pp(n){L.f+=n;let t=dt.floors[L.f],e=[...Qe(t)],i=_o(dt,L.f),s=Math.floor(Dt.position.x)+","+Math.floor(Dt.position.z);if(L.f&&(!t.t[s]||i.has(s))){let r=e.filter(l=>t.t[l]&&!i.has(l));r.length&&(s=r[r.length>>1]);let[o,a]=s.split(",").map(Number);Dt.position.x=o+.5,Dt.position.z=a+.5}Dt.position.y=L.f*rn+.08+Ru,Ye.to=null,dp(),ln(),as()}function Gy(n){let t=Ao(n,"item");if(!t)return;let e=Dt.position,i=t.p.x,s=t.p.z;if(t.kind==="wall"){let r=dt.floors[t.f],o=Ui(r,t.k),a=r.w[o],l=we(o),c=a.o&&Xe[a.o].g==="door"?.9:-.6;if(c>0){let h=Xe[a.o].len/2;l.o==="h"?(i=l.x+h,s=l.z+Math.sign(l.z-e.z)*c):(s=l.z+h,i=l.x+Math.sign(l.x-e.x)*c)}else l.o==="h"?s=l.z+Math.sign(l.z-e.z)*c:i=l.x+Math.sign(l.x-e.x)*c}t.kind!=="roof"&&(i=Ae(i,.2,Xt-.2),s=Ae(s,.2,Xt-.2),Ye.to={a:e.clone(),b:new R(i,L.f*rn+(L.f?.08:.05)+Ru,s),t:performance.now(),d:Mu?1:Ae(Math.hypot(i-e.x,s-e.z)*260,250,1600)},os())}var ul=!!history.state?.guard,vl=!1,Iu=()=>wo?Qn:L.walk?Pu:L.sel?()=>Oi(null):L.tool?()=>rs(null):L.tab?()=>{L.tab=null,Ie(),An()}:null;function An(){if(vl)return;let n=!!Iu();n&&!ul?(history.pushState({guard:1},""),ul=!0):!n&&ul&&(vl=!0,history.back())}addEventListener("popstate",()=>{if(ul=!!history.state?.guard,vl){vl=!1,An();return}let n=Iu();n&&(n(),An())});for(let[n,t,e]of Ny){let i=Ht("button","",ze(e)+t);i.dataset.t=n,i.setAttribute("role","tab"),i.onclick=()=>lp(n),$t("#tabs").append(i)}$t("#undo").innerHTML=ze("undo-2");$t("#redo").innerHTML=ze("redo-2");$t("#undo").onclick=()=>pl(-1);$t("#redo").onclick=()=>pl(1);$t("#house").onclick=fp;$t("#view").onclick=()=>{L.sel&&Oi(null),yu(L.view==="in"?"out":"in")};$t("#cut").onclick=()=>{L.cut=!L.cut,as(),bl(),ln()};$t("#time").onclick=()=>{L.time={day:"dusk",dusk:"night",night:"day"}[L.time],as(),bl(),ln()};$t("#walk").onclick=Vy;$t("#wexit").onclick=Pu;$t("#wup").innerHTML=ze("chevron-up");$t("#wdown").innerHTML=ze("chevron-down");$t("#wup").onclick=()=>pp(1);$t("#wdown").onclick=()=>pp(-1);$t("#shot").onclick=()=>{let n=wl()?[1600,1200]:[1080,1080];up(hp(n[0],n[1],.92),dt.name+".jpg"),tn("照片已儲存")};addEventListener("keydown",n=>{if(n.target.matches?.("input"))return;let t=n.key.toLowerCase();if(L.walk){t==="escape"?Pu():(En.add(t),os());return}if((n.ctrlKey||n.metaKey)&&t==="z")n.preventDefault(),pl(n.shiftKey?1:-1);else if((n.ctrlKey||n.metaKey)&&t==="y")n.preventDefault(),pl(1);else if(t==="escape")Iu()?.();else{if(wo)return;t==="r"?sp():(t==="delete"||t==="backspace")&&rp()}});addEventListener("keyup",n=>En.delete(n.key.toLowerCase()));addEventListener("blur",()=>En.clear());addEventListener("resize",To);var Xd=n=>1-(1-n)**3,qd=0;function mp(n){requestAnimationFrame(mp);let t=Math.min(.05,(n-qd)/1e3);if(qd=n,L.walk){if(En.size){let i=0,s=0;(En.has("w")||En.has("arrowup"))&&(i=1),(En.has("s")||En.has("arrowdown"))&&(i=-1),En.has("a")&&(s=-1),En.has("d")&&(s=1),En.has("arrowleft")&&(Ye.yaw+=t*1.6),En.has("arrowright")&&(Ye.yaw-=t*1.6);let r=Ye.yaw,o=t*2.6;Dt.position.x=Ae(Dt.position.x+(-Math.sin(r)*i+Math.cos(r)*s)*o,.2,Xt-.2),Dt.position.z=Ae(Dt.position.z+(-Math.cos(r)*i-Math.sin(r)*s)*o,.2,Xt-.2),Ye.to=null,Ls=!0}let e=Ye.to;if(e){let i=Math.min(1,(n-e.t)/e.d);Dt.position.lerpVectors(e.a,e.b,i*i*(3-2*i)),i===1&&(Ye.to=null,Su()),Ls=!0}Dt.rotation.set(Ye.pitch,Ye.yaw,0,"YXZ")}else{if(Tn){let i=Ae((n-Tn.t)/520,0,1),s=Xd(i);Dt.position.lerpVectors(Tn.a,Tn.b,s),pe.target.lerpVectors(Tn.c,Tn.d,s),i===1&&(Tn=null),Ls=!0}pe.update(),(Dt.position.x-pe.target.x>0?1:0)+","+(Dt.position.z-pe.target.z>0?1:0)!==Kd&&ln()}if(n<Zd+60){for(let e of zn.values())if(e.userData.pop){let i=Ae((n-e.userData.pop)/240,0,1);e.scale.setScalar(.7+.3*Xd(i)),i===1&&(e.userData.pop=0)}Sl()}Ls&&(Ls=!1,zi.render(ei,Dt))}Cr(!1);for(let n in ve.list){let t=al(ve.list[n].s);t?ve.list[n].s=t:delete ve.list[n]}To();ve.list[ve.cur]?ml(ve.cur):Object.keys(ve.list).length?ml(Object.keys(ve.list)[0]):wu(cu[0].f());An();requestAnimationFrame(mp);"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js");})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
